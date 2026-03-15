"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/charts/StatCard";
import FactCard from "@/components/ui/FactCard";
import CategoryCard from "@/components/ui/CategoryCard";
import SearchBar from "@/components/ui/SearchBar";

import populationData from "../../../data/population.json";
import governoratesData from "../../../data/governorates.json";
import housingData from "../../../data/housing.json";
import restaurantsData from "../../../data/restaurants.json";
import marketsData from "../../../data/markets.json";
import educationData from "../../../data/education.json";
import healthcareData from "../../../data/healthcare.json";
import economyData from "../../../data/economy.json";
import factsData from "../../../data/facts.json";

// Animated counter hook for hero stats
function useAnimatedCounter(end, duration = 2000, startOnView = false) {
  const [display, setDisplay] = useState("0");
  const [started, setStarted] = useState(!startOnView);
  const rafRef = useRef(null);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startOnView]);

  useEffect(() => {
    if (!started) return;
    const numericValue =
      typeof end === "number"
        ? end
        : parseFloat(String(end).replace(/,/g, ""));

    if (isNaN(numericValue)) {
      setDisplay(String(end));
      return;
    }

    const isFloat = numericValue % 1 !== 0;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericValue;

      if (isFloat) {
        setDisplay(
          current.toLocaleString("en-US", { maximumFractionDigits: 1 })
        );
      } else {
        setDisplay(Math.round(current).toLocaleString("en-US"));
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    }

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [end, duration, started]);

  return { display, ref };
}

// Hero stat item component
function HeroStat({ label, value, suffix = "", delay = 0 }) {
  const { display, ref } = useAnimatedCounter(value, 2000 + delay, true);
  return (
    <div ref={ref} className="flex flex-col items-center gap-1">
      <span className="text-3xl font-bold text-[#D4AF37] sm:text-4xl md:text-5xl">
        {display}
        {suffix && <span className="text-xl sm:text-2xl md:text-3xl">{suffix}</span>}
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-white/70 sm:text-sm">
        {label}
      </span>
    </div>
  );
}

// Category icons as inline SVGs
const categoryIcons = {
  population: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  housing: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  areas: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  ),
  restaurants: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" />
    </svg>
  ),
  markets: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  ),
  education: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 10 3 12 0v-5" />
    </svg>
  ),
  healthcare: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  economy: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
};

export default function HomePage() {
  const t = useTranslations();
  const locale = useLocale();

  // Build search areas from governorates data
  const allAreas = governoratesData.governorates.flatMap((gov) =>
    (gov.majorAreas || []).map((area) => ({
      name: area.name,
      nameAr: area.nameAr,
      population: area.population,
      governorate: gov.slug,
      slug: area.name
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]/g, ""),
    }))
  );

  // Facts array
  const facts = factsData.facts.map((f) => f.fact);

  // Category definitions
  const categories = [
    {
      key: "population",
      href: "/category/population",
      count: 10,
      description:
        locale === "ar"
          ? "بيانات السكان والتركيبة السكانية"
          : "Demographics and population data",
    },
    {
      key: "housing",
      href: "/category/housing",
      count: 6,
      description:
        locale === "ar"
          ? "الوحدات السكنية والإيجارات"
          : "Housing units, rent, and occupancy",
    },
    {
      key: "areas",
      href: "/map",
      count: 6,
      description:
        locale === "ar"
          ? "المحافظات والمناطق"
          : "Governorates and residential areas",
    },
    {
      key: "restaurants",
      href: "/category/restaurants",
      count: 5,
      description:
        locale === "ar"
          ? "المطاعم وتوصيل الطعام"
          : "Restaurants and food delivery",
    },
    {
      key: "markets",
      href: "/category/markets",
      count: 8,
      description:
        locale === "ar"
          ? "الأسواق والمجمعات التجارية"
          : "Malls, co-ops, and retail",
    },
    {
      key: "education",
      href: "/category/education",
      count: 7,
      description:
        locale === "ar"
          ? "المدارس والجامعات"
          : "Schools, universities, and literacy",
    },
    {
      key: "healthcare",
      href: "/category/healthcare",
      count: 6,
      description:
        locale === "ar"
          ? "المستشفيات والرعاية الصحية"
          : "Hospitals, clinics, and workforce",
    },
    {
      key: "economy",
      href: "/category/economy",
      count: 9,
      description:
        locale === "ar"
          ? "الناتج المحلي والنفط والتجارة"
          : "GDP, oil, trade, and labor",
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A1628]">
      <Navbar locale={locale} />

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#007A3D] via-[#005c2e] to-[#0A1628]">
        {/* Decorative elements */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#007A3D]/20 blur-3xl" />
          <div className="absolute left-1/2 top-1/4 h-48 w-48 -translate-x-1/2 rounded-full bg-[#CE1126]/5 blur-2xl" />
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-24 sm:px-6 sm:pb-28 sm:pt-32 lg:px-8 lg:pb-32 lg:pt-40">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-xs font-medium text-white/80">
                {locale === "ar" ? "بيانات محدّثة 2025" : "Updated 2025 Data"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg md:text-xl">
              {t("hero.description")}
            </p>

            {/* Hero Stats */}
            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
              <HeroStat
                label={t("stats.totalPopulation")}
                value={populationData.totalPopulation}
                delay={0}
              />
              <HeroStat
                label={t("stats.totalArea")}
                value={17818}
                suffix=" km²"
                delay={200}
              />
              <HeroStat
                label={t("stats.gdp")}
                value={economyData.gdp.nominalBillionUSD}
                suffix="B $"
                delay={400}
              />
              <HeroStat
                label={t("stats.governorates")}
                value={6}
                delay={600}
              />
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/map"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#b8962e] hover:shadow-xl"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
                </svg>
                {t("map.title")}
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                {t("common.compare")}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 40L48 36C96 32 192 24 288 28C384 32 480 48 576 52C672 56 768 48 864 40C960 32 1056 24 1152 28C1248 32 1344 48 1392 56L1440 64V80H0V40Z" className="fill-white dark:fill-[#0A1628]" />
          </svg>
        </div>
      </section>

      {/* ===== SEARCH SECTION ===== */}
      <section className="relative z-10 mx-auto -mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <SearchBar areas={allAreas} />
        </div>
      </section>

      {/* ===== DID YOU KNOW? ===== */}
      <section className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <FactCard facts={facts} />
      </section>

      {/* ===== CATEGORY GRID ===== */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            {locale === "ar" ? "استكشف البيانات" : "Explore the Data"}
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {locale === "ar"
              ? "اختر فئة للبدء في استكشاف البيانات"
              : "Choose a category to start exploring"}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.key}
              title={t(`categories.${cat.key}`)}
              description={cat.description}
              icon={categoryIcons[cat.key]}
              href={cat.href}
              count={cat.count}
            />
          ))}
        </div>
      </section>

      {/* ===== QUICK STATS OVERVIEW ===== */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            {locale === "ar" ? "نظرة سريعة" : "Quick Stats Overview"}
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {locale === "ar"
              ? "أبرز الأرقام من كل فئة"
              : "Key numbers from every category at a glance"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Population stats */}
          <StatCard
            title={t("stats.totalPopulation")}
            value={populationData.totalPopulation}
            subtitle={`${populationData.breakdown.kuwaiti.percentageOfTotal}% ${t("stats.kuwaiti")}`}
            icon={categoryIcons.population}
            trend="up"
          />

          {/* Housing stats */}
          <StatCard
            title={t("stats.totalHousingUnits")}
            value={housingData.totalHousingUnits}
            subtitle={`${housingData.occupancyRate.overall}% ${locale === "ar" ? "معدل الإشغال" : "Occupancy Rate"}`}
            icon={categoryIcons.housing}
            trend="neutral"
          />

          {/* Restaurants */}
          <StatCard
            title={t("stats.totalRestaurants")}
            value={restaurantsData.totalRestaurants}
            subtitle={`$${restaurantsData.marketValue.totalBillionUSD}B ${locale === "ar" ? "حجم السوق" : "Market"}`}
            icon={categoryIcons.restaurants}
            trend="up"
          />

          {/* GDP */}
          <StatCard
            title={t("stats.gdp")}
            value={economyData.gdp.nominalBillionUSD}
            subtitle={`$${economyData.gdp.nominalPerCapitaUSD.toLocaleString()} ${t("stats.gdpPerCapita")}`}
            icon={categoryIcons.economy}
            trend="up"
          />

          {/* Education */}
          <StatCard
            title={t("stats.totalSchools")}
            value={educationData.schools.total}
            subtitle={`${educationData.totalStudents.toLocaleString()} ${locale === "ar" ? "طالب" : "Students"}`}
            icon={categoryIcons.education}
            trend="up"
          />

          {/* Healthcare */}
          <StatCard
            title={t("stats.totalHospitals")}
            value={healthcareData.hospitals.total}
            subtitle={`${healthcareData.hospitals.totalBeds.toLocaleString()} ${locale === "ar" ? "سرير" : "Beds"}`}
            icon={categoryIcons.healthcare}
            trend="neutral"
          />

          {/* Markets */}
          <StatCard
            title={locale === "ar" ? "المجمعات التجارية" : "Major Malls"}
            value={marketsData.malls.totalMajorMalls}
            subtitle={`${marketsData.cooperativeSocieties.total} ${locale === "ar" ? "جمعية تعاونية" : "Co-ops"}`}
            icon={categoryIcons.markets}
            trend="neutral"
          />

          {/* Oil */}
          <StatCard
            title={locale === "ar" ? "إنتاج النفط" : "Oil Production"}
            value={economyData.oil.dailyProductionMillionBarrels}
            subtitle={`${locale === "ar" ? "مليون برميل/يوم" : "M barrels/day"}`}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
              </svg>
            }
            trend="neutral"
          />
        </div>
      </section>

      {/* ===== GOVERNORATES OVERVIEW ===== */}
      <section className="mx-auto mt-20 max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            {t("stats.governorates")}
          </h2>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            {locale === "ar"
              ? "تعرف على محافظات الكويت الست"
              : "Discover Kuwait's six governorates"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {governoratesData.governorates.map((gov) => (
            <Link
              key={gov.slug}
              href={`/area/${gov.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#007A3D]/40 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:hover:border-[#D4AF37]/40"
            >
              {/* Accent bar */}
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#007A3D] to-[#D4AF37] opacity-0 transition-opacity group-hover:opacity-100" />

              <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#007A3D] dark:text-gray-100 dark:group-hover:text-[#D4AF37]">
                {locale === "ar" ? gov.nameAr : gov.name}
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {locale === "ar" ? gov.capitalAr : gov.capital}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-[#D4AF37]">
                    {gov.population.toLocaleString()}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {t("categories.population")}
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#007A3D]">
                    {gov.areaKm2.toLocaleString()}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    km²
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-700 dark:text-gray-200">
                    {gov.numberOfAreas}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {t("stats.numberOfAreas")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View Map CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/map"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#007A3D] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#005c2e] hover:shadow-lg"
          >
            {t("map.title")}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
