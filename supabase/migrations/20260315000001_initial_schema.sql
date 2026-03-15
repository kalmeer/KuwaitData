-- KuwaitData — Initial Database Schema
-- Hybrid design: normalized reference tables + JSONB for flexible category data

-- =============================================================================
-- REFERENCE TABLES
-- =============================================================================

-- Categories (all 34+)
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  description TEXT,
  description_ar TEXT,
  icon TEXT, -- emoji or icon name
  tier INTEGER NOT NULL DEFAULT 1, -- 1=public data, 2=scraped, 3=places API
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Governorates (6)
CREATE TABLE governorates (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  capital TEXT,
  capital_ar TEXT,
  area_km2 NUMERIC,
  population INTEGER,
  population_density NUMERIC,
  number_of_areas INTEGER,
  key_facts TEXT,
  geojson JSONB, -- GeoJSON geometry for map rendering
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Areas within governorates
CREATE TABLE areas (
  id SERIAL PRIMARY KEY,
  governorate_id INTEGER NOT NULL REFERENCES governorates(id),
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  population INTEGER,
  latitude NUMERIC,
  longitude NUMERIC,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(governorate_id, slug)
);

CREATE INDEX idx_areas_governorate ON areas(governorate_id);

-- =============================================================================
-- CATEGORY DATA (flexible JSONB storage)
-- =============================================================================

-- Main category data blobs — one row per category with all its overview data
CREATE TABLE category_data (
  id SERIAL PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  data JSONB NOT NULL DEFAULT '{}',
  last_updated DATE,
  sources TEXT[],
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(category_id)
);

-- =============================================================================
-- STRUCTURED DATA TABLES (for queries, comparisons, charts)
-- =============================================================================

-- Governorate-level statistics (for compare feature)
-- e.g. population, schools, hospitals per governorate per category
CREATE TABLE governorate_stats (
  id SERIAL PRIMARY KEY,
  governorate_id INTEGER NOT NULL REFERENCES governorates(id),
  category_id INTEGER NOT NULL REFERENCES categories(id),
  metric_key TEXT NOT NULL, -- e.g. 'population', 'public_schools', 'hospitals'
  metric_label TEXT NOT NULL,
  metric_label_ar TEXT,
  value NUMERIC,
  unit TEXT, -- e.g. 'people', 'schools', 'KWD'
  year INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(governorate_id, category_id, metric_key)
);

CREATE INDEX idx_gov_stats_category ON governorate_stats(category_id);
CREATE INDEX idx_gov_stats_metric ON governorate_stats(metric_key);

-- Time-series data (historical population, GDP, etc.)
CREATE TABLE time_series (
  id SERIAL PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  series_key TEXT NOT NULL, -- e.g. 'total_population', 'gdp_nominal'
  series_label TEXT NOT NULL,
  series_label_ar TEXT,
  year INTEGER NOT NULL,
  value NUMERIC NOT NULL,
  unit TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(category_id, series_key, year)
);

CREATE INDEX idx_time_series_category ON time_series(category_id);
CREATE INDEX idx_time_series_key ON time_series(series_key);

-- =============================================================================
-- PLACES (Google Places API + scraped data)
-- =============================================================================

CREATE TABLE places (
  id SERIAL PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  area_id INTEGER REFERENCES areas(id),
  governorate_id INTEGER REFERENCES governorates(id),
  google_place_id TEXT UNIQUE,
  name TEXT NOT NULL,
  name_ar TEXT,
  type TEXT, -- e.g. 'restaurant', 'gym', 'pharmacy'
  subtype TEXT, -- e.g. 'fast_food', 'fine_dining'
  address TEXT,
  latitude NUMERIC,
  longitude NUMERIC,
  rating NUMERIC,
  total_ratings INTEGER,
  price_level INTEGER, -- 1-4
  phone TEXT,
  website TEXT,
  opening_hours JSONB,
  is_chain BOOLEAN DEFAULT false,
  chain_name TEXT,
  scraped_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_places_category ON places(category_id);
CREATE INDEX idx_places_area ON places(area_id);
CREATE INDEX idx_places_governorate ON places(governorate_id);
CREATE INDEX idx_places_type ON places(type);
CREATE INDEX idx_places_location ON places(latitude, longitude);

-- Aggregated place counts per area (materialized for fast queries)
CREATE TABLE place_counts (
  id SERIAL PRIMARY KEY,
  area_id INTEGER NOT NULL REFERENCES areas(id),
  governorate_id INTEGER NOT NULL REFERENCES governorates(id),
  category_id INTEGER NOT NULL REFERENCES categories(id),
  place_type TEXT NOT NULL,
  count INTEGER NOT NULL DEFAULT 0,
  avg_rating NUMERIC,
  last_updated TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(area_id, category_id, place_type)
);

CREATE INDEX idx_place_counts_gov ON place_counts(governorate_id);

-- =============================================================================
-- DATA SOURCES & METADATA
-- =============================================================================

CREATE TABLE data_sources (
  id SERIAL PRIMARY KEY,
  category_id INTEGER REFERENCES categories(id),
  name TEXT NOT NULL,
  name_ar TEXT,
  url TEXT,
  description TEXT,
  last_fetched TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =============================================================================
-- UPDATED_AT TRIGGER
-- =============================================================================

CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_categories_updated BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_governorates_updated BEFORE UPDATE ON governorates FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_areas_updated BEFORE UPDATE ON areas FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_category_data_updated BEFORE UPDATE ON category_data FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_gov_stats_updated BEFORE UPDATE ON governorate_stats FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_places_updated BEFORE UPDATE ON places FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- ROW LEVEL SECURITY (public read, authenticated write)
-- =============================================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE governorates ENABLE ROW LEVEL SECURITY;
ALTER TABLE areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE category_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE governorate_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_series ENABLE ROW LEVEL SECURITY;
ALTER TABLE places ENABLE ROW LEVEL SECURITY;
ALTER TABLE place_counts ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_sources ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read" ON governorates FOR SELECT USING (true);
CREATE POLICY "Public read" ON areas FOR SELECT USING (true);
CREATE POLICY "Public read" ON category_data FOR SELECT USING (true);
CREATE POLICY "Public read" ON governorate_stats FOR SELECT USING (true);
CREATE POLICY "Public read" ON time_series FOR SELECT USING (true);
CREATE POLICY "Public read" ON places FOR SELECT USING (true);
CREATE POLICY "Public read" ON place_counts FOR SELECT USING (true);
CREATE POLICY "Public read" ON data_sources FOR SELECT USING (true);
