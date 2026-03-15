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
      <span className="text-3xl font-bold text-[#007A3D] sm:text-4xl md:text-5xl">
        {display}
        {suffix && <span className="text-xl sm:text-2xl md:text-3xl">{suffix}</span>}
      </span>
      <span className="text-xs font-medium uppercase tracking-wider text-gray-500 sm:text-sm">
        {label}
      </span>
    </div>
  );
}

// SVG icon helper — all icons use the same base props
function Icon({ children }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

// Category icons as inline SVGs
const categoryIcons = {
  population: <Icon><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Icon>,
  economy: <Icon><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></Icon>,
  education: <Icon><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 10 3 12 0v-5" /></Icon>,
  health: <Icon><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></Icon>,
  housing: <Icon><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></Icon>,
  restaurants: <Icon><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></Icon>,
  markets: <Icon><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></Icon>,
  transportation: <Icon><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></Icon>,
  crime: <Icon><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></Icon>,
  environment: <Icon><path d="M17.7 7.7a7.5 7.5 0 1 0-10.6 10.6" /><path d="M20 4.5v.01" /><path d="M12 12l-8 8" /><path d="M17 2l-1.5 1.5" /><path d="M22 7l-1.5 1.5" /></Icon>,
  energy: <Icon><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></Icon>,
  telecom: <Icon><path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><line x1="12" y1="20" x2="12" y2="20" /></Icon>,
  banking: <Icon><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></Icon>,
  "real-estate": <Icon><path d="M3 21h18" /><path d="M5 21V7l8-4v18" /><path d="M19 21V11l-6-4" /><path d="M9 9h1" /><path d="M9 13h1" /><path d="M9 17h1" /></Icon>,
  tourism: <Icon><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></Icon>,
  sports: <Icon><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></Icon>,
  religion: <Icon><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></Icon>,
  government: <Icon><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" /></Icon>,
  labor: <Icon><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></Icon>,
  "civil-society": <Icon><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></Icon>,
  media: <Icon><rect x="2" y="7" width="20" height="15" rx="2" ry="2" /><polyline points="17 2 12 7 7 2" /></Icon>,
  agriculture: <Icon><path d="M12 22c-4.97 0-9-2.24-9-5v-4c0-2.76 4.03-5 9-5s9 2.24 9 5v4c0 2.76-4.03 5-9 5z" /><path d="M12 8V2" /><path d="M8 4l4-2 4 2" /></Icon>,
  "fuel-stations": <Icon><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></Icon>,
  pharmacies: <Icon><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></Icon>,
  parks: <Icon><path d="M17 14v7" /><path d="M12 2l5 10H7l5-10z" /><path d="M7 14v7" /><path d="M12 7l5 10H7" /></Icon>,
  mosques: <Icon><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></Icon>,
  "business-licenses": <Icon><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></Icon>,
  cafes: <Icon><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /></Icon>,
  gyms: <Icon><path d="M6.5 6.5h11" /><path d="M6.5 17.5h11" /><path d="M3 10V7a1 1 0 0 1 1-1h1.5v12H4a1 1 0 0 1-1-1v-3" /><path d="M21 10V7a1 1 0 0 0-1-1h-1.5v12H20a1 1 0 0 0 1-1v-3" /><path d="M5.5 6v12" /><path d="M18.5 6v12" /><line x1="5.5" y1="12" x2="18.5" y2="12" /></Icon>,
  salons: <Icon><circle cx="6" cy="6" r="3" /><path d="M8.12 8.12L12 12" /><path d="M20 4L8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8L20 20" /></Icon>,
  atms: <Icon><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01" /><path d="M8 12h8" /><path d="M10 16h4" /></Icon>,
  supermarkets: <Icon><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></Icon>,
  areas: <Icon><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></Icon>,
};

const CATEGORY_NAMES = {
  population: { en: "Population", ar: "السكان" },
  economy: { en: "Economy", ar: "الاقتصاد" },
  education: { en: "Education", ar: "التعليم" },
  health: { en: "Healthcare", ar: "الصحة" },
  housing: { en: "Housing", ar: "الإسكان" },
  restaurants: { en: "Restaurants", ar: "المطاعم" },
  markets: { en: "Markets & Retail", ar: "الأسواق والتجزئة" },
  transportation: { en: "Transportation", ar: "النقل" },
  crime: { en: "Crime & Safety", ar: "الجريمة والأمان" },
  environment: { en: "Environment", ar: "البيئة" },
  energy: { en: "Energy & Utilities", ar: "الطاقة والمرافق" },
  telecom: { en: "Telecom & Internet", ar: "الاتصالات والإنترنت" },
  banking: { en: "Banking & Finance", ar: "البنوك والمالية" },
  "real-estate": { en: "Real Estate", ar: "العقارات" },
  tourism: { en: "Tourism", ar: "السياحة" },
  sports: { en: "Sports & Fitness", ar: "الرياضة واللياقة" },
  religion: { en: "Religion", ar: "الدين" },
  government: { en: "Government", ar: "الحكومة" },
  labor: { en: "Labor Market", ar: "سوق العمل" },
  "civil-society": { en: "Civil Society", ar: "المجتمع المدني" },
  media: { en: "Media & Press", ar: "الإعلام والصحافة" },
  agriculture: { en: "Agriculture", ar: "الزراعة والغذاء" },
  "fuel-stations": { en: "Fuel Stations", ar: "محطات الوقود" },
  pharmacies: { en: "Pharmacies", ar: "الصيدليات" },
  parks: { en: "Parks & Recreation", ar: "الحدائق والترفيه" },
  mosques: { en: "Mosques", ar: "المساجد" },
  "business-licenses": { en: "Business Licenses", ar: "التراخيص التجارية" },
  cafes: { en: "Cafes & Coffee", ar: "المقاهي والقهوة" },
  gyms: { en: "Gyms & Fitness", ar: "الصالات الرياضية" },
  salons: { en: "Salons & Spas", ar: "الصالونات والسبا" },
  atms: { en: "ATMs & Exchanges", ar: "الصرافات والصرافة" },
  supermarkets: { en: "Supermarkets", ar: "السوبرماركت" },
  areas: { en: "Map & Areas", ar: "الخريطة والمناطق" },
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

  // All 34 category definitions
  const categories = [
    // Tier 1: Public data (existing + new)
    { key: "population", href: "/category/population", description: locale === "ar" ? "بيانات السكان والتركيبة السكانية" : "Demographics and population data" },
    { key: "economy", href: "/category/economy", description: locale === "ar" ? "الناتج المحلي والنفط والتجارة" : "GDP, oil, trade, and labor" },
    { key: "education", href: "/category/education", description: locale === "ar" ? "المدارس والجامعات" : "Schools, universities, and literacy" },
    { key: "health", href: "/category/health", description: locale === "ar" ? "المستشفيات والرعاية الصحية" : "Hospitals, clinics, and workforce" },
    { key: "housing", href: "/category/housing", description: locale === "ar" ? "الوحدات السكنية والإيجارات" : "Housing units, rent, and occupancy" },
    { key: "restaurants", href: "/category/restaurants", description: locale === "ar" ? "المطاعم وتوصيل الطعام" : "Restaurants and food delivery" },
    { key: "markets", href: "/category/markets", description: locale === "ar" ? "الأسواق والمجمعات التجارية" : "Malls, co-ops, and retail" },
    { key: "transportation", href: "/category/transportation", description: locale === "ar" ? "المركبات والطرق والمطار" : "Vehicles, roads, and airport" },
    { key: "crime", href: "/category/crime", description: locale === "ar" ? "الجريمة ومعدلات الأمان" : "Crime rates and safety index" },
    { key: "environment", href: "/category/environment", description: locale === "ar" ? "المناخ والتلوث والمياه" : "Climate, pollution, and water" },
    { key: "energy", href: "/category/energy", description: locale === "ar" ? "الكهرباء والماء والطاقة" : "Electricity, water, and power" },
    { key: "telecom", href: "/category/telecom", description: locale === "ar" ? "الإنترنت والاتصالات" : "Internet and mobile data" },
    { key: "banking", href: "/category/banking", description: locale === "ar" ? "البنوك والتمويل" : "Banks and financial data" },
    { key: "real-estate", href: "/category/real-estate", description: locale === "ar" ? "العقارات والأسعار" : "Property prices and market" },
    { key: "tourism", href: "/category/tourism", description: locale === "ar" ? "السياحة والفنادق" : "Tourism and hospitality" },
    { key: "sports", href: "/category/sports", description: locale === "ar" ? "الرياضة واللياقة" : "Sports clubs and fitness" },
    { key: "religion", href: "/category/religion", description: locale === "ar" ? "المساجد والدين" : "Mosques and religious data" },
    { key: "government", href: "/category/government", description: locale === "ar" ? "الحكومة والمجلس" : "Government and parliament" },
    { key: "labor", href: "/category/labor", description: locale === "ar" ? "سوق العمل والرواتب" : "Workforce and salaries" },
    { key: "civil-society", href: "/category/civil-society", description: locale === "ar" ? "المجتمع المدني والجمعيات" : "NGOs and cooperatives" },
    { key: "media", href: "/category/media", description: locale === "ar" ? "الإعلام والصحافة" : "Media and press freedom" },
    { key: "agriculture", href: "/category/agriculture", description: locale === "ar" ? "الزراعة والأمن الغذائي" : "Farming and food security" },
    // Tier 2: Scraped
    { key: "fuel-stations", href: "/category/fuel-stations", description: locale === "ar" ? "محطات الوقود بالمنطقة" : "Gas stations by area" },
    { key: "pharmacies", href: "/category/pharmacies", description: locale === "ar" ? "الصيدليات بالمنطقة" : "Pharmacies by area" },
    { key: "parks", href: "/category/parks", description: locale === "ar" ? "الحدائق والمساحات الخضراء" : "Parks and green spaces" },
    { key: "mosques", href: "/category/mosques", description: locale === "ar" ? "المساجد بالمنطقة" : "Mosques by area" },
    { key: "business-licenses", href: "/category/business-licenses", description: locale === "ar" ? "التراخيص التجارية" : "Business licenses data" },
    // Tier 3: Google Places API
    { key: "cafes", href: "/category/cafes", description: locale === "ar" ? "المقاهي والقهوة" : "Cafes and coffee shops" },
    { key: "gyms", href: "/category/gyms", description: locale === "ar" ? "الصالات الرياضية" : "Gyms and fitness centers" },
    { key: "salons", href: "/category/salons", description: locale === "ar" ? "الصالونات والسبا" : "Salons and beauty" },
    { key: "atms", href: "/category/atms", description: locale === "ar" ? "الصرافات الآلية" : "ATMs and exchanges" },
    { key: "supermarkets", href: "/category/supermarkets", description: locale === "ar" ? "السوبرماركت" : "Supermarkets and grocery" },
    { key: "areas", href: "/map", description: locale === "ar" ? "المحافظات والمناطق" : "Governorates and areas" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar locale={locale} />

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-white">
        {/* Kuwait flag stripe accent at top */}
        <div className="absolute left-0 right-0 top-0 flex h-1">
          <div className="flex-1 bg-[#007A3D]" />
          <div className="flex-1 bg-white" />
          <div className="flex-1 bg-[#CE1126]" />
          <div className="flex-1 bg-black" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8 lg:pb-24 lg:pt-28">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#007A3D] animate-pulse" />
              <span className="text-xs font-medium text-gray-600">
                {locale === "ar" ? "بيانات محدّثة 2025" : "Updated 2025 Data"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-gray-500 sm:text-lg md:text-xl">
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
                className="inline-flex items-center gap-2 rounded-xl bg-[#007A3D] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#005c2e] hover:shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" />
                </svg>
                {t("map.title")}
              </Link>
              <Link
                href="/compare"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                {t("common.compare")}
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* ===== SEARCH SECTION ===== */}
      <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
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
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {locale === "ar" ? "استكشف البيانات" : "Explore the Data"}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {locale === "ar"
              ? "اختر فئة للبدء في استكشاف البيانات"
              : "Choose a category to start exploring"}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.key}
              title={CATEGORY_NAMES[cat.key]?.[locale] || cat.key}
              description={cat.description}
              icon={categoryIcons[cat.key]}
              href={cat.href}
            />
          ))}
        </div>
      </section>

      {/* ===== QUICK STATS OVERVIEW ===== */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {locale === "ar" ? "نظرة سريعة" : "Quick Stats Overview"}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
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
            icon={categoryIcons.health}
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
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {t("stats.governorates")}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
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
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#007A3D]/40 hover:shadow-lg"
            >
              {/* Accent bar */}
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-[#007A3D] to-[#CE1126] opacity-0 transition-opacity group-hover:opacity-100" />

              <h3 className="text-lg font-bold text-gray-800 group-hover:text-[#007A3D]">
                {locale === "ar" ? gov.nameAr : gov.name}
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                {locale === "ar" ? gov.capitalAr : gov.capital}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-bold text-[#007A3D]">
                    {gov.population.toLocaleString()}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500">
                    {t("categories.population")}
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#007A3D]">
                    {gov.areaKm2.toLocaleString()}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500">
                    km²
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-700">
                    {gov.numberOfAreas}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-gray-500">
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
