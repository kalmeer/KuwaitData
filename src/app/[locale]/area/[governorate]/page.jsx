"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/charts/StatCard";
import BarChart from "@/components/charts/BarChart";
import PieChart from "@/components/charts/PieChart";
import KuwaitMap from "@/components/map/KuwaitMap";
import EmptyState from "@/components/ui/EmptyState";

import governoratesData from "../../../../../data/governorates.json";

export default function GovernoratePage() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const slug = params.governorate;

  const gov = governoratesData.governorates.find((g) => g.slug === slug);

  // Highlighted map GeoJSON
  const [geojsonData, setGeojsonData] = useState(null);
  useState(() => {
    fetch("/geojson/governorates.json")
      .then((res) => res.json())
      .then((data) => {
        // Enrich with population density
        const enriched = {
          ...data,
          features: data.features.map((feature) => {
            const fSlug = feature.properties?.slug;
            const fGov = governoratesData.governorates.find(
              (g) => g.slug === fSlug
            );
            return {
              ...feature,
              properties: {
                ...feature.properties,
                value: fGov?.populationDensity || 0,
                label:
                  locale === "ar" ? "الكثافة السكانية" : "Population Density",
              },
            };
          }),
        };
        setGeojsonData(enriched);
      })
      .catch(() => {});
  });

  if (!gov) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0A1628]">
        <Navbar locale={locale} />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <EmptyState
            title={t("common.noData")}
            message={locale === "ar" ? "المحافظة غير موجودة" : "Governorate not found"}
          />
        </main>
        <Footer />
      </div>
    );
  }

  // Sort areas by population
  const sortedAreas = [...(gov.majorAreas || [])].sort(
    (a, b) => b.population - a.population
  );

  // Chart data
  const areaChartData = sortedAreas.slice(0, 15).map((area) => ({
    name: locale === "ar" ? area.nameAr : area.name,
    population: area.population,
  }));

  // Population share pie
  const totalGovPop = sortedAreas.reduce((s, a) => s + a.population, 0);
  const topAreas = sortedAreas.slice(0, 6);
  const otherPop = sortedAreas
    .slice(6)
    .reduce((s, a) => s + a.population, 0);
  const pieData = [
    ...topAreas.map((a) => ({
      name: locale === "ar" ? a.nameAr : a.name,
      value: a.population,
    })),
    ...(otherPop > 0
      ? [{ name: locale === "ar" ? "أخرى" : "Other", value: otherPop }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A1628]">
      <Navbar locale={locale} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Link
            href="/"
            className="transition-colors hover:text-[#007A3D] dark:hover:text-[#D4AF37]"
          >
            {t("nav.home")}
          </Link>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <Link
            href="/map"
            className="transition-colors hover:text-[#007A3D] dark:hover:text-[#D4AF37]"
          >
            {t("map.title")}
          </Link>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="font-medium text-gray-800 dark:text-gray-200">
            {locale === "ar" ? gov.nameAr : gov.name}
          </span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {locale === "ar" ? gov.nameAr : gov.name}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {locale === "ar"
              ? `العاصمة: ${gov.capitalAr}`
              : `Capital: ${gov.capital}`}
          </p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title={t("stats.totalPopulation")}
            value={gov.population}
            trend="neutral"
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            }
          />
          <StatCard
            title={t("stats.totalArea")}
            value={gov.areaKm2}
            subtitle="km²"
            trend="neutral"
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
              </svg>
            }
          />
          <StatCard
            title={t("stats.populationDensity")}
            value={gov.populationDensity}
            subtitle={t("stats.perSqKm")}
            trend="neutral"
          />
          <StatCard
            title={t("stats.numberOfAreas")}
            value={gov.numberOfAreas}
            trend="neutral"
          />
        </div>

        {/* Key Facts */}
        <div className="mt-6 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-4 dark:border-[#D4AF37]/20 dark:bg-[#D4AF37]/5">
          <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            {gov.keyFacts}
          </p>
        </div>

        {/* Map + Charts */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Small map highlighting this governorate */}
          <div>
            <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-gray-200">
              {locale === "ar" ? "الموقع على الخريطة" : "Location on Map"}
            </h2>
            <KuwaitMap
              geojsonData={geojsonData}
              selectedArea={gov.slug}
              onAreaClick={() => {}}
            />
          </div>

          {/* Population share pie */}
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
            <PieChart
              data={pieData}
              nameKey="name"
              valueKey="value"
              title={
                locale === "ar"
                  ? "توزيع السكان حسب المنطقة"
                  : "Population Distribution by Area"
              }
            />
          </div>
        </div>

        {/* Bar chart of areas */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart
            data={areaChartData}
            xKey="name"
            yKey="population"
            title={
              locale === "ar"
                ? "السكان حسب المنطقة"
                : "Population by Area"
            }
          />
        </div>

        {/* Areas List */}
        <div className="mt-10">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            {locale === "ar" ? "المناطق" : "Areas & Districts"}{" "}
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
              ({sortedAreas.length})
            </span>
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sortedAreas.map((area, index) => (
              <div
                key={area.name}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition-colors hover:border-[#007A3D]/30 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-[#D4AF37]/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#007A3D]/10 text-xs font-bold text-[#007A3D] dark:bg-[#D4AF37]/10 dark:text-[#D4AF37]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {locale === "ar" ? area.nameAr : area.name}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      {locale === "ar" ? area.name : area.nameAr}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#D4AF37]">
                    {area.population.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500">
                    {((area.population / gov.population) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compare CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 rounded-xl border border-[#007A3D] px-5 py-2.5 text-sm font-semibold text-[#007A3D] transition-colors hover:bg-[#007A3D] hover:text-white dark:border-[#D4AF37] dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
            </svg>
            {locale === "ar" ? "قارن مع محافظات أخرى" : "Compare with Other Governorates"}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
