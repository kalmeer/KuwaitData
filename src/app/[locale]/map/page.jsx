"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import KuwaitMap from "@/components/map/KuwaitMap";
import StatCard from "@/components/charts/StatCard";

import governoratesData from "../../../../data/governorates.json";
import populationData from "../../../../data/population.json";

export default function MapPage() {
  const t = useTranslations();
  const locale = useLocale();
  const [selectedGov, setSelectedGov] = useState(null);

  // Build GeoJSON with population values for choropleth
  const geojsonUrl = "/geojson/governorates.json";
  const [geojsonData, setGeojsonData] = useState(null);

  // Load GeoJSON on mount
  useState(() => {
    fetch(geojsonUrl)
      .then((res) => res.json())
      .then((data) => {
        // Enrich GeoJSON features with population data
        const enriched = {
          ...data,
          features: data.features.map((feature) => {
            const slug = feature.properties?.slug;
            const gov = governoratesData.governorates.find(
              (g) => g.slug === slug
            );
            return {
              ...feature,
              properties: {
                ...feature.properties,
                value: gov?.populationDensity || 0,
                label:
                  locale === "ar" ? "الكثافة السكانية" : "Population Density",
                population: gov?.population || 0,
                areaKm2: gov?.areaKm2 || 0,
              },
            };
          }),
        };
        setGeojsonData(enriched);
      })
      .catch(() => {});
  });

  // Handle area click
  function handleAreaClick(feature) {
    const slug = feature.properties?.slug;
    const gov = governoratesData.governorates.find((g) => g.slug === slug);
    setSelectedGov(gov || null);
  }

  // Choropleth legend
  const CHOROPLETH_SCALE = [
    "#f7fcf5",
    "#c7e9c0",
    "#74c476",
    "#238b45",
    "#005a32",
  ];

  const densities = governoratesData.governorates.map(
    (g) => g.populationDensity
  );
  const minDensity = Math.min(...densities);
  const maxDensity = Math.max(...densities);

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A1628]">
      <Navbar locale={locale} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t("map.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("map.description")}
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Map */}
          <div className="flex-1">
            <KuwaitMap
              geojsonData={geojsonData}
              onAreaClick={handleAreaClick}
              selectedArea={selectedGov?.slug}
            />

            {/* Legend */}
            <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                {locale === "ar"
                  ? "الكثافة السكانية (لكل كم²)"
                  : "Population Density (per km²)"}
              </h3>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {minDensity}
                </span>
                {CHOROPLETH_SCALE.map((color, i) => (
                  <div
                    key={i}
                    className="h-4 flex-1 first:rounded-l last:rounded-r"
                    style={{ backgroundColor: color }}
                  />
                ))}
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {maxDensity.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Hint */}
            {!selectedGov && (
              <p className="mt-3 text-center text-sm text-gray-400 dark:text-gray-500">
                {t("map.clickToExplore")}
              </p>
            )}
          </div>

          {/* Sidebar — Selected Governorate Info */}
          <div className="w-full shrink-0 lg:w-80">
            {selectedGov ? (
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      {locale === "ar" ? selectedGov.nameAr : selectedGov.name}
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {locale === "ar"
                        ? selectedGov.capitalAr
                        : selectedGov.capital}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedGov(null)}
                    className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                    aria-label={t("common.close")}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-3">
                  <StatCard
                    title={t("stats.totalPopulation")}
                    value={selectedGov.population}
                    trend="neutral"
                  />
                  <StatCard
                    title={t("stats.totalArea")}
                    value={selectedGov.areaKm2}
                    subtitle="km²"
                    trend="neutral"
                  />
                  <StatCard
                    title={t("stats.populationDensity")}
                    value={selectedGov.populationDensity}
                    subtitle={t("stats.perSqKm")}
                    trend="neutral"
                  />
                  <StatCard
                    title={t("stats.numberOfAreas")}
                    value={selectedGov.numberOfAreas}
                    trend="neutral"
                  />
                </div>

                {/* Key facts */}
                <div className="mt-4 rounded-xl bg-[#007A3D]/5 p-3 dark:bg-[#007A3D]/10">
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                    {selectedGov.keyFacts}
                  </p>
                </div>

                {/* Top areas */}
                {selectedGov.majorAreas && selectedGov.majorAreas.length > 0 && (
                  <div className="mt-4">
                    <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {locale === "ar"
                        ? "أبرز المناطق"
                        : "Top Areas by Population"}
                    </h3>
                    <ul className="space-y-1">
                      {[...selectedGov.majorAreas]
                        .sort((a, b) => b.population - a.population)
                        .slice(0, 5)
                        .map((area) => (
                          <li
                            key={area.name}
                            className="flex items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
                          >
                            <span className="text-gray-700 dark:text-gray-300">
                              {locale === "ar" ? area.nameAr : area.name}
                            </span>
                            <span className="font-medium text-[#D4AF37]">
                              {area.population.toLocaleString()}
                            </span>
                          </li>
                        ))}
                    </ul>
                  </div>
                )}

                {/* Link to full page */}
                <Link
                  href={`/area/${selectedGov.slug}`}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#007A3D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005c2e]"
                >
                  {t("common.viewDetails")}
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </Link>
              </div>
            ) : (
              /* Empty state — list all governorates */
              <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
                <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
                  {t("stats.governorates")}
                </h2>
                <ul className="space-y-2">
                  {governoratesData.governorates.map((gov) => (
                    <li key={gov.slug}>
                      <button
                        onClick={() => setSelectedGov(gov)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <div>
                          <span className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                            {locale === "ar" ? gov.nameAr : gov.name}
                          </span>
                          <span className="text-xs text-gray-400 dark:text-gray-500">
                            {gov.population.toLocaleString()}{" "}
                            {locale === "ar" ? "نسمة" : "people"}
                          </span>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 rtl:rotate-180">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
