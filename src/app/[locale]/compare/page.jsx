"use client";

import { useState, useMemo } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ComparePanel from "@/components/ui/ComparePanel";

import governoratesData from "../../../../data/governorates.json";

const METRICS = [
  "population",
  "areaKm2",
  "populationDensity",
  "numberOfAreas",
];

const METRIC_LABELS = {
  en: {
    population: "Population",
    areaKm2: "Area (km²)",
    populationDensity: "Pop. Density (/km²)",
    numberOfAreas: "Number of Areas",
  },
  ar: {
    population: "السكان",
    areaKm2: "المساحة (كم²)",
    populationDensity: "الكثافة السكانية (/كم²)",
    numberOfAreas: "عدد المناطق",
  },
};

const COLORS = ["#007A3D", "#D4AF37", "#CE1126", "#2563eb"];

export default function ComparePage() {
  const t = useTranslations();
  const locale = useLocale();
  const govs = governoratesData.governorates;

  const [selectedSlugs, setSelectedSlugs] = useState([
    govs[0].slug,
    govs[1].slug,
  ]);

  // Selected governorate objects
  const selectedGovs = useMemo(
    () =>
      selectedSlugs
        .map((slug) => govs.find((g) => g.slug === slug))
        .filter(Boolean)
        .map((g) => ({
          name: locale === "ar" ? g.nameAr : g.name,
          population: g.population,
          areaKm2: g.areaKm2,
          populationDensity: g.populationDensity,
          numberOfAreas: g.numberOfAreas,
        })),
    [selectedSlugs, govs, locale]
  );

  // Available governorates not yet selected (for adding)
  const available = govs.filter((g) => !selectedSlugs.includes(g.slug));

  function addGovernorate(slug) {
    if (selectedSlugs.length < 4 && !selectedSlugs.includes(slug)) {
      setSelectedSlugs([...selectedSlugs, slug]);
    }
  }

  function removeGovernorate(idx) {
    if (selectedSlugs.length > 1) {
      setSelectedSlugs(selectedSlugs.filter((_, i) => i !== idx));
    }
  }

  function changeGovernorate(idx, newSlug) {
    const updated = [...selectedSlugs];
    updated[idx] = newSlug;
    setSelectedSlugs(updated);
  }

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
          <span className="font-medium text-gray-800 dark:text-gray-200">
            {t("compare.title")}
          </span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {t("compare.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("compare.description")}
          </p>
        </div>

        {/* Selectors */}
        <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <div className="flex flex-wrap items-end gap-3">
            {selectedSlugs.map((slug, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {t("compare.selectGovernorate")} {idx + 1}
                </label>
                <div className="flex items-center gap-1.5">
                  {/* Color indicator */}
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                  />
                  <select
                    value={slug}
                    onChange={(e) => changeGovernorate(idx, e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#007A3D] dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:focus:border-[#D4AF37]"
                  >
                    {govs.map((g) => (
                      <option key={g.slug} value={g.slug}>
                        {locale === "ar" ? g.nameAr : g.name}
                      </option>
                    ))}
                  </select>
                  {selectedSlugs.length > 1 && (
                    <button
                      onClick={() => removeGovernorate(idx)}
                      className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                      aria-label={t("compare.removeGovernorate")}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Add button */}
            {selectedSlugs.length < 4 && available.length > 0 && (
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-transparent">Add</label>
                <button
                  onClick={() => addGovernorate(available[0].slug)}
                  className="flex items-center gap-1.5 rounded-lg border border-dashed border-gray-300 px-3 py-2 text-sm text-gray-500 transition-colors hover:border-[#007A3D] hover:text-[#007A3D] dark:border-gray-600 dark:text-gray-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  {t("compare.addGovernorate")}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Comparison Charts */}
        {selectedGovs.length >= 2 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
            <ComparePanel areas={selectedGovs} metrics={METRICS} />
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t("compare.noSelection")}
            </p>
          </div>
        )}

        {/* Quick links to governorate pages */}
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
            {locale === "ar" ? "روابط سريعة" : "Quick Links"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {govs.map((g) => (
              <Link
                key={g.slug}
                href={`/area/${g.slug}`}
                className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 transition-colors hover:border-[#007A3D] hover:text-[#007A3D] dark:border-gray-700 dark:text-gray-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
              >
                {locale === "ar" ? g.nameAr : g.name}
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
