#!/usr/bin/env node

/**
 * Seed script — migrates all JSON data files into Supabase.
 *
 * Usage:
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/seed-database.js
 *
 * Or with .env.local loaded:
 *   node -r dotenv/config scripts/seed-database.js dotenv_config_path=.env.local
 */

import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = join(__dirname, '..', 'data');
const GEOJSON_DIR = join(__dirname, '..', 'public', 'geojson');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

function loadJSON(filename) {
  return JSON.parse(readFileSync(join(DATA_DIR, filename), 'utf-8'));
}

function loadGeoJSON() {
  try {
    return JSON.parse(readFileSync(join(GEOJSON_DIR, 'governorates.json'), 'utf-8'));
  } catch {
    console.warn('No GeoJSON file found, skipping geometry data');
    return null;
  }
}

async function upsert(table, data) {
  const { error } = await supabase.from(table).upsert(data, { onConflict: 'id' });
  if (error) throw new Error(`Failed to upsert into ${table}: ${error.message}`);
}

async function seedCategories() {
  console.log('Seeding categories...');

  const categories = [
    // Tier 1: Existing + public data
    { id: 1, slug: 'population', name: 'Population', name_ar: 'السكان', icon: 'users', tier: 1, sort_order: 1 },
    { id: 2, slug: 'economy', name: 'Economy', name_ar: 'الاقتصاد', icon: 'trending-up', tier: 1, sort_order: 2 },
    { id: 3, slug: 'education', name: 'Education', name_ar: 'التعليم', icon: 'book-open', tier: 1, sort_order: 3 },
    { id: 4, slug: 'health', name: 'Healthcare', name_ar: 'الصحة', icon: 'heart', tier: 1, sort_order: 4 },
    { id: 5, slug: 'housing', name: 'Housing', name_ar: 'الإسكان', icon: 'home', tier: 1, sort_order: 5 },
    { id: 6, slug: 'restaurants', name: 'Restaurants', name_ar: 'المطاعم', icon: 'utensils', tier: 1, sort_order: 6 },
    { id: 7, slug: 'markets', name: 'Markets & Retail', name_ar: 'الأسواق والتجزئة', icon: 'shopping-cart', tier: 1, sort_order: 7 },
    { id: 8, slug: 'transportation', name: 'Transportation', name_ar: 'النقل', icon: 'truck', tier: 1, sort_order: 8 },
    { id: 9, slug: 'crime', name: 'Crime & Safety', name_ar: 'الجريمة والأمان', icon: 'shield', tier: 1, sort_order: 9 },
    { id: 10, slug: 'environment', name: 'Environment', name_ar: 'البيئة', icon: 'cloud', tier: 1, sort_order: 10 },
    { id: 11, slug: 'energy', name: 'Energy & Utilities', name_ar: 'الطاقة والمرافق', icon: 'zap', tier: 1, sort_order: 11 },
    { id: 12, slug: 'telecom', name: 'Telecom & Internet', name_ar: 'الاتصالات والإنترنت', icon: 'wifi', tier: 1, sort_order: 12 },
    { id: 13, slug: 'banking', name: 'Banking & Finance', name_ar: 'البنوك والمالية', icon: 'credit-card', tier: 1, sort_order: 13 },
    { id: 14, slug: 'real-estate', name: 'Real Estate', name_ar: 'العقارات', icon: 'building', tier: 1, sort_order: 14 },
    { id: 15, slug: 'tourism', name: 'Tourism', name_ar: 'السياحة', icon: 'map-pin', tier: 1, sort_order: 15 },
    { id: 16, slug: 'sports', name: 'Sports & Fitness', name_ar: 'الرياضة واللياقة', icon: 'activity', tier: 1, sort_order: 16 },
    { id: 17, slug: 'religion', name: 'Religion', name_ar: 'الدين', icon: 'moon', tier: 1, sort_order: 17 },
    { id: 18, slug: 'government', name: 'Government', name_ar: 'الحكومة', icon: 'landmark', tier: 1, sort_order: 18 },
    { id: 19, slug: 'labor', name: 'Labor Market', name_ar: 'سوق العمل', icon: 'briefcase', tier: 1, sort_order: 19 },
    { id: 20, slug: 'civil-society', name: 'Civil Society', name_ar: 'المجتمع المدني', icon: 'users', tier: 1, sort_order: 20 },
    { id: 21, slug: 'media', name: 'Media & Press', name_ar: 'الإعلام والصحافة', icon: 'tv', tier: 1, sort_order: 21 },
    { id: 22, slug: 'agriculture', name: 'Agriculture & Food', name_ar: 'الزراعة والغذاء', icon: 'leaf', tier: 1, sort_order: 22 },
    // Tier 2: Scraped from government portals
    { id: 23, slug: 'fuel-stations', name: 'Fuel Stations', name_ar: 'محطات الوقود', icon: 'fuel', tier: 2, sort_order: 23 },
    { id: 24, slug: 'pharmacies', name: 'Pharmacies', name_ar: 'الصيدليات', icon: 'pill', tier: 2, sort_order: 24 },
    { id: 25, slug: 'parks', name: 'Parks & Recreation', name_ar: 'الحدائق والترفيه', icon: 'trees', tier: 2, sort_order: 25 },
    { id: 26, slug: 'mosques', name: 'Mosques', name_ar: 'المساجد', icon: 'moon', tier: 2, sort_order: 26 },
    { id: 27, slug: 'business-licenses', name: 'Business Licenses', name_ar: 'التراخيص التجارية', icon: 'file-text', tier: 2, sort_order: 27 },
    // Tier 3: Google Places API
    { id: 28, slug: 'cafes', name: 'Cafes & Coffee', name_ar: 'المقاهي والقهوة', icon: 'coffee', tier: 3, sort_order: 28 },
    { id: 29, slug: 'gyms', name: 'Gyms & Fitness', name_ar: 'الصالات الرياضية', icon: 'dumbbell', tier: 3, sort_order: 29 },
    { id: 30, slug: 'salons', name: 'Salons & Spas', name_ar: 'الصالونات والسبا', icon: 'scissors', tier: 3, sort_order: 30 },
    { id: 31, slug: 'atms', name: 'ATMs & Exchanges', name_ar: 'الصرافات والصرافة', icon: 'banknote', tier: 3, sort_order: 31 },
    { id: 32, slug: 'schools-places', name: 'Schools (Map)', name_ar: 'المدارس (خريطة)', icon: 'school', tier: 3, sort_order: 32 },
    { id: 33, slug: 'supermarkets', name: 'Supermarkets', name_ar: 'السوبرماركت', icon: 'shopping-bag', tier: 3, sort_order: 33 },
    { id: 34, slug: 'hospitals-places', name: 'Hospitals (Map)', name_ar: 'المستشفيات (خريطة)', icon: 'hospital', tier: 3, sort_order: 34 },
  ];

  await upsert('categories', categories);
  console.log(`  ✓ ${categories.length} categories`);
}

async function seedGovernorates() {
  console.log('Seeding governorates...');

  const govData = loadJSON('governorates.json');
  const geoJSON = loadGeoJSON();

  // Build a map of governorate name -> GeoJSON feature
  const geoMap = {};
  if (geoJSON?.features) {
    for (const feature of geoJSON.features) {
      const name = feature.properties?.NAME_1;
      if (name) geoMap[name] = feature.geometry;
    }
  }

  // Map GeoJSON names to our slugs
  const geoNameToSlug = {
    'Al Ahmadi': 'ahmadi',
    'Al Farwaniyah': 'farwaniya',
    'Al Jahrah': 'jahra',
    'Al Kuwayt': 'capital',
    'Hawalli': 'hawalli',
    'Mubarak al Kabir': 'mubarak-al-kabeer',
  };

  const slugToGeo = {};
  for (const [geoName, slug] of Object.entries(geoNameToSlug)) {
    if (geoMap[geoName]) slugToGeo[slug] = geoMap[geoName];
  }

  const governorates = govData.governorates.map((g, i) => ({
    id: i + 1,
    slug: g.slug,
    name: g.name,
    name_ar: g.nameAr,
    capital: g.capital,
    capital_ar: g.capitalAr,
    area_km2: g.areaKm2,
    population: g.population,
    population_density: g.populationDensity,
    number_of_areas: g.numberOfAreas,
    key_facts: g.keyFacts,
    geojson: slugToGeo[g.slug] || null,
  }));

  await upsert('governorates', governorates);
  console.log(`  ✓ ${governorates.length} governorates`);

  // Seed areas
  console.log('Seeding areas...');
  let areaId = 1;
  const areas = [];
  for (let gi = 0; gi < govData.governorates.length; gi++) {
    const gov = govData.governorates[gi];
    for (const area of gov.majorAreas) {
      areas.push({
        id: areaId++,
        governorate_id: gi + 1,
        slug: area.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        name: area.name,
        name_ar: area.nameAr,
        population: area.population,
      });
    }
  }

  await upsert('areas', areas);
  console.log(`  ✓ ${areas.length} areas`);
}

async function seedCategoryData() {
  console.log('Seeding category data...');

  const files = [
    { file: 'population.json', categoryId: 1 },
    { file: 'economy.json', categoryId: 2 },
    { file: 'education.json', categoryId: 3 },
    { file: 'healthcare.json', categoryId: 4 },
    { file: 'housing.json', categoryId: 5 },
    { file: 'restaurants.json', categoryId: 6 },
    { file: 'markets.json', categoryId: 7 },
  ];

  const rows = files.map(({ file, categoryId }) => {
    const data = loadJSON(file);
    const { lastUpdated, source, ...rest } = data;
    return {
      category_id: categoryId,
      data: rest,
      last_updated: lastUpdated || null,
      sources: typeof source === 'string' ? source.split(', ') : (source || []),
    };
  });

  // Also add facts as a special entry under a general key
  const factsData = loadJSON('facts.json');
  // We won't assign facts to a specific category — they're cross-cutting

  const { error } = await supabase.from('category_data').upsert(rows, { onConflict: 'category_id' });
  if (error) throw new Error(`Failed to seed category_data: ${error.message}`);
  console.log(`  ✓ ${rows.length} category data blobs`);
}

async function seedGovernorateStats() {
  console.log('Seeding governorate stats...');

  const stats = [];
  const govData = loadJSON('governorates.json');

  // Population stats per governorate
  for (let i = 0; i < govData.governorates.length; i++) {
    const g = govData.governorates[i];
    stats.push(
      { governorate_id: i + 1, category_id: 1, metric_key: 'population', metric_label: 'Population', metric_label_ar: 'السكان', value: g.population, unit: 'people' },
      { governorate_id: i + 1, category_id: 1, metric_key: 'area_km2', metric_label: 'Area', metric_label_ar: 'المساحة', value: g.areaKm2, unit: 'km²' },
      { governorate_id: i + 1, category_id: 1, metric_key: 'population_density', metric_label: 'Population Density', metric_label_ar: 'الكثافة السكانية', value: g.populationDensity, unit: 'per km²' },
      { governorate_id: i + 1, category_id: 1, metric_key: 'number_of_areas', metric_label: 'Number of Areas', metric_label_ar: 'عدد المناطق', value: g.numberOfAreas, unit: 'areas' },
    );
  }

  // Housing stats per governorate
  const housingData = loadJSON('housing.json');
  if (housingData.byGovernorate) {
    for (const h of housingData.byGovernorate) {
      const govIndex = govData.governorates.findIndex(g => g.name.startsWith(h.governorate) || g.slug === h.governorate.toLowerCase());
      if (govIndex === -1) continue;
      stats.push(
        { governorate_id: govIndex + 1, category_id: 5, metric_key: 'total_housing_units', metric_label: 'Total Housing Units', metric_label_ar: 'إجمالي الوحدات السكنية', value: h.totalUnits, unit: 'units' },
        { governorate_id: govIndex + 1, category_id: 5, metric_key: 'apartments', metric_label: 'Apartments', metric_label_ar: 'شقق', value: h.apartments, unit: 'units' },
        { governorate_id: govIndex + 1, category_id: 5, metric_key: 'villas_houses', metric_label: 'Villas & Houses', metric_label_ar: 'فلل ومنازل', value: h.villasHouses, unit: 'units' },
      );
    }
  }

  // Education stats per governorate
  const eduData = loadJSON('education.json');
  if (eduData.byGovernorate) {
    for (const e of eduData.byGovernorate) {
      const govIndex = govData.governorates.findIndex(g => g.name.startsWith(e.governorate) || g.slug === e.governorate.toLowerCase());
      if (govIndex === -1) continue;
      stats.push(
        { governorate_id: govIndex + 1, category_id: 3, metric_key: 'public_schools', metric_label: 'Public Schools', metric_label_ar: 'المدارس الحكومية', value: e.publicSchools, unit: 'schools' },
        { governorate_id: govIndex + 1, category_id: 3, metric_key: 'private_schools', metric_label: 'Private Schools', metric_label_ar: 'المدارس الخاصة', value: e.privateSchools, unit: 'schools' },
        { governorate_id: govIndex + 1, category_id: 3, metric_key: 'students', metric_label: 'Students', metric_label_ar: 'الطلاب', value: e.students, unit: 'students' },
      );
    }
  }

  // Healthcare stats per governorate
  const healthData = loadJSON('healthcare.json');
  if (healthData.primaryHealthCare?.distributionByGovernorate) {
    for (const h of healthData.primaryHealthCare.distributionByGovernorate) {
      const govIndex = govData.governorates.findIndex(g => g.name.startsWith(h.governorate) || g.slug === h.governorate.toLowerCase());
      if (govIndex === -1) continue;
      stats.push(
        { governorate_id: govIndex + 1, category_id: 4, metric_key: 'health_centers', metric_label: 'Health Centers', metric_label_ar: 'المراكز الصحية', value: h.healthCenters, unit: 'centers' },
      );
    }
  }

  const { error } = await supabase.from('governorate_stats').upsert(stats, {
    onConflict: 'governorate_id,category_id,metric_key',
  });
  if (error) throw new Error(`Failed to seed governorate_stats: ${error.message}`);
  console.log(`  ✓ ${stats.length} governorate stat rows`);
}

async function seedTimeSeries() {
  console.log('Seeding time series...');

  const rows = [];

  // Historical population
  const popData = loadJSON('population.json');
  for (const entry of popData.historicalPopulation) {
    rows.push({
      category_id: 1,
      series_key: 'total_population',
      series_label: 'Total Population',
      series_label_ar: 'إجمالي السكان',
      year: entry.year,
      value: entry.total,
      unit: 'people',
    });
  }

  const { error } = await supabase.from('time_series').upsert(rows, {
    onConflict: 'category_id,series_key,year',
  });
  if (error) throw new Error(`Failed to seed time_series: ${error.message}`);
  console.log(`  ✓ ${rows.length} time series rows`);
}

async function seedDataSources() {
  console.log('Seeding data sources...');

  const sources = [
    { category_id: 1, name: 'PACI', name_ar: 'الهيئة العامة للمعلومات المدنية', url: 'https://www.paci.gov.kw', description: 'Public Authority for Civil Information' },
    { category_id: 1, name: 'Kuwait CSB', name_ar: 'الجهاز المركزي للإحصاء', url: 'https://www.csb.gov.kw', description: 'Central Statistical Bureau' },
    { category_id: 2, name: 'Central Bank of Kuwait', name_ar: 'بنك الكويت المركزي', url: 'https://www.cbk.gov.kw', description: 'Central Bank monetary data' },
    { category_id: 2, name: 'World Bank', name_ar: 'البنك الدولي', url: 'https://data.worldbank.org/country/kuwait', description: 'World Bank open data' },
    { category_id: 3, name: 'MOE Kuwait', name_ar: 'وزارة التربية', url: 'https://www.moe.edu.kw', description: 'Ministry of Education' },
    { category_id: 4, name: 'MOH Kuwait', name_ar: 'وزارة الصحة', url: 'https://www.moh.gov.kw', description: 'Ministry of Health' },
    { category_id: 5, name: 'PAHW', name_ar: 'المؤسسة العامة للرعاية السكنية', url: 'https://www.housing.gov.kw', description: 'Public Authority for Housing Welfare' },
    { category_id: null, name: 'Kuwait Municipality', name_ar: 'بلدية الكويت', url: 'https://www.baladia.gov.kw', description: 'Municipal data and licensing' },
  ];

  const { error } = await supabase.from('data_sources').insert(sources);
  if (error && !error.message.includes('duplicate')) {
    throw new Error(`Failed to seed data_sources: ${error.message}`);
  }
  console.log(`  ✓ ${sources.length} data sources`);
}

async function main() {
  console.log('=== KuwaitData — Seeding Database ===\n');

  try {
    await seedCategories();
    await seedGovernorates();
    await seedCategoryData();
    await seedGovernorateStats();
    await seedTimeSeries();
    await seedDataSources();
    console.log('\n✅ Database seeded successfully!');
  } catch (err) {
    console.error('\n❌ Seed failed:', err.message);
    process.exit(1);
  }
}

main();
