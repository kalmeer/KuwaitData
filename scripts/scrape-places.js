#!/usr/bin/env node

/**
 * Google Places API scraper for KuwaitData.
 * Scrapes business data by area for specified place types.
 *
 * Usage:
 *   node --env-file=.env.local scripts/scrape-places.js [--type restaurants] [--governorate capital]
 *
 * Estimated cost: ~$14 for all areas and types combined.
 */

import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

if (!googleApiKey) {
  console.error('Missing GOOGLE_PLACES_API_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Google Places type mapping to our categories
const PLACE_TYPES = {
  restaurants: { googleType: 'restaurant', categorySlug: 'restaurants', subtype: null },
  cafes: { googleType: 'cafe', categorySlug: 'cafes', subtype: null },
  gyms: { googleType: 'gym', categorySlug: 'gyms', subtype: null },
  pharmacies: { googleType: 'pharmacy', categorySlug: 'pharmacies', subtype: null },
  supermarkets: { googleType: 'supermarket', categorySlug: 'supermarkets', subtype: null },
  schools: { googleType: 'school', categorySlug: 'schools-places', subtype: null },
  hospitals: { googleType: 'hospital', categorySlug: 'hospitals-places', subtype: null },
  mosques: { googleType: 'mosque', categorySlug: 'mosques', subtype: null },
  atms: { googleType: 'atm', categorySlug: 'atms', subtype: null },
  salons: { googleType: 'beauty_salon', categorySlug: 'salons', subtype: null },
  parks: { googleType: 'park', categorySlug: 'parks', subtype: null },
  gas_stations: { googleType: 'gas_station', categorySlug: 'fuel-stations', subtype: null },
};

// Kuwait bounding box center points by area for nearby search
const KUWAIT_CENTER = { lat: 29.3759, lng: 47.9774 };
const SEARCH_RADIUS = 5000; // 5km radius per search

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function searchPlacesNearby(lat, lng, type, pageToken = null) {
  const baseUrl = 'https://maps.googleapis.com/maps/api/place/nearbysearch/json';
  const params = new URLSearchParams({
    location: `${lat},${lng}`,
    radius: SEARCH_RADIUS.toString(),
    type,
    key: googleApiKey,
  });

  if (pageToken) {
    params.set('pagetoken', pageToken);
  }

  const res = await fetch(`${baseUrl}?${params}`);
  if (!res.ok) throw new Error(`Places API error: ${res.status}`);
  return res.json();
}

async function getPlaceDetails(placeId) {
  const baseUrl = 'https://maps.googleapis.com/maps/api/place/details/json';
  const params = new URLSearchParams({
    place_id: placeId,
    fields: 'name,formatted_address,formatted_phone_number,website,opening_hours,price_level',
    key: googleApiKey,
  });

  const res = await fetch(`${baseUrl}?${params}`);
  if (!res.ok) throw new Error(`Place Details API error: ${res.status}`);
  return res.json();
}

function findNearestArea(lat, lng, areas) {
  let minDist = Infinity;
  let nearest = null;
  for (const area of areas) {
    if (!area.latitude || !area.longitude) continue;
    const dist = Math.sqrt((lat - area.latitude) ** 2 + (lng - area.longitude) ** 2);
    if (dist < minDist) {
      minDist = dist;
      nearest = area;
    }
  }
  return nearest;
}

async function scrapeType(typeKey) {
  const config = PLACE_TYPES[typeKey];
  if (!config) {
    console.error(`Unknown type: ${typeKey}. Available: ${Object.keys(PLACE_TYPES).join(', ')}`);
    return;
  }

  console.log(`\nScraping ${typeKey} (Google type: ${config.googleType})...`);

  // Get category ID
  const { data: category } = await supabase
    .from('categories')
    .select('id')
    .eq('slug', config.categorySlug)
    .single();

  if (!category) {
    console.error(`Category ${config.categorySlug} not found in database. Run seed first.`);
    return;
  }

  // Get areas for assigning places to areas
  const { data: areas } = await supabase.from('areas').select('id, governorate_id, latitude, longitude');

  // Get governorates for grid search
  const { data: governorates } = await supabase.from('governorates').select('id, slug, name');

  // Search grid: Kuwait is roughly 29.0-30.1 N, 46.5-48.5 E
  // We'll do a grid search with overlapping circles
  const gridPoints = [];
  for (let lat = 28.95; lat <= 30.15; lat += 0.08) {
    for (let lng = 46.5; lng <= 48.5; lng += 0.08) {
      gridPoints.push({ lat, lng });
    }
  }

  console.log(`  Grid points: ${gridPoints.length}`);
  let totalPlaces = 0;
  const seenPlaceIds = new Set();

  for (let i = 0; i < gridPoints.length; i++) {
    const { lat, lng } = gridPoints[i];

    try {
      let pageToken = null;
      let pageNum = 0;

      do {
        const result = await searchPlacesNearby(lat, lng, config.googleType, pageToken);

        if (result.status === 'ZERO_RESULTS') break;
        if (result.status !== 'OK' && result.status !== 'ZERO_RESULTS') {
          console.error(`  API error at (${lat}, ${lng}): ${result.status}`);
          break;
        }

        for (const place of result.results || []) {
          if (seenPlaceIds.has(place.place_id)) continue;
          seenPlaceIds.add(place.place_id);

          const placeData = {
            category_id: category.id,
            google_place_id: place.place_id,
            name: place.name,
            type: config.googleType,
            subtype: config.subtype,
            address: place.vicinity || place.formatted_address,
            latitude: place.geometry?.location?.lat,
            longitude: place.geometry?.location?.lng,
            rating: place.rating || null,
            total_ratings: place.user_ratings_total || 0,
            price_level: place.price_level || null,
            scraped_at: new Date().toISOString(),
          };

          // Try to assign to governorate based on lat/lng (rough mapping)
          // This is simplified — a proper solution would use point-in-polygon
          const placeLat = placeData.latitude;
          if (placeLat) {
            // Rough governorate assignment by latitude bands
            // In production, use PostGIS point-in-polygon
          }

          const { error } = await supabase
            .from('places')
            .upsert(placeData, { onConflict: 'google_place_id' });

          if (error) {
            console.error(`  Error inserting ${place.name}: ${error.message}`);
          } else {
            totalPlaces++;
          }
        }

        pageToken = result.next_page_token;
        pageNum++;

        // Google requires a short delay before using next_page_token
        if (pageToken) await sleep(2000);

      } while (pageToken && pageNum < 3);

      // Rate limiting: ~10 requests/second max
      await sleep(200);

    } catch (err) {
      console.error(`  Error at grid (${lat}, ${lng}): ${err.message}`);
    }

    if (i % 50 === 0) {
      console.log(`  Progress: ${i}/${gridPoints.length} grid points, ${totalPlaces} places found`);
    }
  }

  console.log(`  ✓ ${totalPlaces} unique ${typeKey} scraped`);
}

async function updatePlaceCounts() {
  console.log('\nUpdating place counts...');

  const { data: places } = await supabase
    .from('places')
    .select('category_id, area_id, governorate_id, type, rating');

  if (!places) return;

  // Group by area + category + type
  const counts = {};
  for (const p of places) {
    if (!p.area_id) continue;
    const key = `${p.area_id}-${p.category_id}-${p.type}`;
    if (!counts[key]) {
      counts[key] = {
        area_id: p.area_id,
        governorate_id: p.governorate_id,
        category_id: p.category_id,
        place_type: p.type,
        count: 0,
        totalRating: 0,
        ratedCount: 0,
      };
    }
    counts[key].count++;
    if (p.rating) {
      counts[key].totalRating += p.rating;
      counts[key].ratedCount++;
    }
  }

  const rows = Object.values(counts).map((c) => ({
    area_id: c.area_id,
    governorate_id: c.governorate_id,
    category_id: c.category_id,
    place_type: c.place_type,
    count: c.count,
    avg_rating: c.ratedCount > 0 ? c.totalRating / c.ratedCount : null,
  }));

  if (rows.length > 0) {
    const { error } = await supabase
      .from('place_counts')
      .upsert(rows, { onConflict: 'area_id,category_id,place_type' });
    if (error) console.error(`Error updating counts: ${error.message}`);
  }

  console.log(`  ✓ ${rows.length} place count rows updated`);
}

async function main() {
  const args = process.argv.slice(2);
  const typeFlag = args.indexOf('--type');
  const typeKey = typeFlag !== -1 ? args[typeFlag + 1] : null;

  console.log('=== KuwaitData — Places Scraper ===\n');

  if (typeKey) {
    await scrapeType(typeKey);
  } else {
    // Scrape all types
    for (const key of Object.keys(PLACE_TYPES)) {
      await scrapeType(key);
    }
  }

  await updatePlaceCounts();
  console.log('\n✅ Scraping complete!');
}

main();
