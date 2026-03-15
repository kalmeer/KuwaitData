import { supabase } from './supabase';

/**
 * Supabase data-fetching layer for KuwaitData.
 * All functions are async and return data from the database.
 */

export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');
  if (error) throw error;
  return data;
}

export async function getCategoryBySlug(slug) {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .single();
  if (error) throw error;
  return data;
}

export async function getCategoryData(slug) {
  const { data, error } = await supabase
    .from('category_data')
    .select('*, categories!inner(slug, name, name_ar)')
    .eq('categories.slug', slug)
    .single();
  if (error) throw error;
  return data;
}

export async function getGovernorates() {
  const { data, error } = await supabase
    .from('governorates')
    .select('id, slug, name, name_ar, capital, capital_ar, area_km2, population, population_density, number_of_areas, key_facts')
    .order('population', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getGovernorateBySlug(slug) {
  const { data: gov, error: govError } = await supabase
    .from('governorates')
    .select('*')
    .eq('slug', slug)
    .single();
  if (govError) throw govError;

  const { data: areas, error: areaError } = await supabase
    .from('areas')
    .select('*')
    .eq('governorate_id', gov.id)
    .order('population', { ascending: false });
  if (areaError) throw areaError;

  return { ...gov, areas };
}

export async function getGovernorateGeoJSON() {
  const { data, error } = await supabase
    .from('governorates')
    .select('slug, name, name_ar, population, geojson');
  if (error) throw error;

  return {
    type: 'FeatureCollection',
    features: data
      .filter((g) => g.geojson)
      .map((g) => ({
        type: 'Feature',
        properties: { slug: g.slug, name: g.name, name_ar: g.name_ar, population: g.population },
        geometry: g.geojson,
      })),
  };
}

export async function getGovernorateStats(categorySlug) {
  const { data, error } = await supabase
    .from('governorate_stats')
    .select('*, governorates(slug, name, name_ar), categories!inner(slug)')
    .eq('categories.slug', categorySlug);
  if (error) throw error;
  return data;
}

export async function getTimeSeries(categorySlug, seriesKey) {
  const { data, error } = await supabase
    .from('time_series')
    .select('*, categories!inner(slug)')
    .eq('categories.slug', categorySlug)
    .eq('series_key', seriesKey)
    .order('year');
  if (error) throw error;
  return data;
}

export async function getPlaces(categorySlug, { governorateSlug, limit = 100 } = {}) {
  let query = supabase
    .from('places')
    .select('*, categories!inner(slug), governorates(slug, name), areas(slug, name)')
    .eq('categories.slug', categorySlug)
    .order('rating', { ascending: false })
    .limit(limit);

  if (governorateSlug) {
    query = query.eq('governorates.slug', governorateSlug);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getPlaceCounts(categorySlug) {
  const { data, error } = await supabase
    .from('place_counts')
    .select('*, categories!inner(slug), governorates(slug, name, name_ar), areas(slug, name, name_ar)')
    .eq('categories.slug', categorySlug)
    .order('count', { ascending: false });
  if (error) throw error;
  return data;
}

export async function getHomepageStats() {
  const { data: categories, error } = await supabase
    .from('categories')
    .select('id, slug, name, name_ar, icon, tier')
    .eq('is_active', true)
    .order('sort_order');
  if (error) throw error;

  const { count: placesCount } = await supabase
    .from('places')
    .select('*', { count: 'exact', head: true });

  const { count: areasCount } = await supabase
    .from('areas')
    .select('*', { count: 'exact', head: true });

  return {
    totalCategories: categories.length,
    totalPlaces: placesCount || 0,
    totalAreas: areasCount || 0,
    categories,
  };
}
