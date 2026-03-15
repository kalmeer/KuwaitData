"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StatCard from "@/components/charts/StatCard";
import BarChart from "@/components/charts/BarChart";
import PieChart from "@/components/charts/PieChart";
import LineChart from "@/components/charts/LineChart";
import EmptyState from "@/components/ui/EmptyState";

import populationData from "../../../../../data/population.json";
import housingData from "../../../../../data/housing.json";
import restaurantsData from "../../../../../data/restaurants.json";
import marketsData from "../../../../../data/markets.json";
import educationData from "../../../../../data/education.json";
import healthcareData from "../../../../../data/healthcare.json";
import economyData from "../../../../../data/economy.json";

const CATEGORY_MAP = {
  population: populationData,
  housing: housingData,
  restaurants: restaurantsData,
  markets: marketsData,
  education: educationData,
  healthcare: healthcareData,
  economy: economyData,
};

// ─── Population Category ─────────────────────────────────────
function PopulationCategory({ data, t, locale }) {
  const ageGroupData = data.ageGroups.map((g) => ({
    group: g.group,
    total: g.total,
  }));

  const nationalityData = data.topNationalities.slice(0, 8).map((n) => ({
    nationality: n.nationality,
    population: n.population,
  }));

  const genderData = [
    { name: locale === "ar" ? "ذكور" : "Male", value: data.gender.male.total },
    { name: locale === "ar" ? "إناث" : "Female", value: data.gender.female.total },
  ];

  const breakdownData = [
    { name: t("stats.kuwaiti"), value: data.breakdown.kuwaiti.total },
    { name: t("stats.nonKuwaiti"), value: data.breakdown.nonKuwaiti.total },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("stats.totalPopulation")} value={data.totalPopulation} trend="up" />
        <StatCard title={t("stats.kuwaiti")} value={data.breakdown.kuwaiti.total} subtitle={`${data.breakdown.kuwaiti.percentageOfTotal}%`} trend="neutral" />
        <StatCard title={t("stats.nonKuwaiti")} value={data.breakdown.nonKuwaiti.total} subtitle={`${data.breakdown.nonKuwaiti.percentageOfTotal}%`} trend="neutral" />
        <StatCard title={locale === "ar" ? "متوسط العمر" : "Median Age"} value={data.medianAge.total} subtitle={`${locale === "ar" ? "سنة" : "years"}`} trend="neutral" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={breakdownData} nameKey="name" valueKey="value" title={locale === "ar" ? "كويتي / غير كويتي" : "Kuwaiti vs Non-Kuwaiti"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={genderData} nameKey="name" valueKey="value" title={locale === "ar" ? "الجنس" : "Gender Distribution"} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={ageGroupData} xKey="group" yKey="total" title={locale === "ar" ? "الفئات العمرية" : "Age Groups"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={nationalityData} xKey="nationality" yKey="population" title={locale === "ar" ? "أبرز الجنسيات" : "Top Nationalities"} color="#D4AF37" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
        <LineChart data={data.historicalPopulation} xKey="year" yKey="total" title={locale === "ar" ? "النمو السكاني التاريخي" : "Historical Population Growth"} />
      </div>
    </>
  );
}

// ─── Housing Category ────────────────────────────────────────
function HousingCategory({ data, t, locale }) {
  const typeData = data.housingTypes.map((h) => ({
    type: locale === "ar" ? h.typeAr : h.type,
    count: h.count,
  }));

  const govData = data.byGovernorate.map((g) => ({
    governorate: g.governorate,
    totalUnits: g.totalUnits,
  }));

  const rentData = [
    { type: locale === "ar" ? "غرفة واحدة" : "1 Bed", rent: data.averageRentKWD.oneBedApartment },
    { type: locale === "ar" ? "غرفتين" : "2 Bed", rent: data.averageRentKWD.twoBedApartment },
    { type: locale === "ar" ? "3 غرف" : "3 Bed", rent: data.averageRentKWD.threeBedApartment },
    { type: locale === "ar" ? "فيلا صغيرة" : "Small Villa", rent: data.averageRentKWD.smallVilla },
    { type: locale === "ar" ? "فيلا كبيرة" : "Large Villa", rent: data.averageRentKWD.largeVilla },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("stats.totalHousingUnits")} value={data.totalHousingUnits} trend="neutral" />
        <StatCard title={t("stats.averageHouseholdSize")} value={data.averageHouseholdSize.overall} trend="neutral" />
        <StatCard title={locale === "ar" ? "معدل الإشغال" : "Occupancy Rate"} value={`${data.occupancyRate.overall}%`} trend="neutral" />
        <StatCard title={locale === "ar" ? "طلبات إسكان معلقة" : "Pending Housing Apps"} value={data.kuwaitiHousingWelfare.applicationsPending} trend="up" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={typeData} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المساكن" : "Housing Types"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={govData} xKey="governorate" yKey="totalUnits" title={locale === "ar" ? "الوحدات حسب المحافظة" : "Units by Governorate"} color="#D4AF37" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
        <BarChart data={rentData} xKey="type" yKey="rent" title={locale === "ar" ? "متوسط الإيجار الشهري (د.ك)" : "Average Monthly Rent (KWD)"} color="#CE1126" />
      </div>
    </>
  );
}

// ─── Restaurants Category ────────────────────────────────────
function RestaurantsCategory({ data, t, locale }) {
  const typeData = data.byType.map((r) => ({
    type: locale === "ar" ? r.typeAr : r.type,
    count: r.count,
  }));

  const chainData = data.popularChains.slice(0, 10).map((c) => ({
    name: c.name,
    outlets: c.outlets,
  }));

  const cuisineData = data.cuisinePopularity.map((c) => ({
    cuisine: c.cuisine,
    percentage: c.percentage,
  }));

  const deliveryData = data.foodDelivery.popularApps.map((a) => ({
    name: a.name,
    share: a.marketSharePercent,
  }));

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("stats.totalRestaurants")} value={data.totalRestaurants} trend="up" />
        <StatCard title={locale === "ar" ? "منافذ الطعام" : "Food Outlets"} value={data.totalFoodServiceOutlets} trend="up" />
        <StatCard title={locale === "ar" ? "حجم السوق" : "Market Value"} value={`$${data.marketValue.totalBillionUSD}B`} trend="up" />
        <StatCard title={locale === "ar" ? "طلبات شهرية" : "Monthly Orders"} value={data.foodDelivery.monthlyOrders} trend="up" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={typeData} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المطاعم" : "Restaurant Types"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={cuisineData} nameKey="cuisine" valueKey="percentage" title={locale === "ar" ? "المطابخ الشعبية" : "Cuisine Popularity"} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={chainData} xKey="name" yKey="outlets" title={locale === "ar" ? "أشهر السلاسل" : "Top Restaurant Chains"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={deliveryData} nameKey="name" valueKey="share" title={locale === "ar" ? "حصة تطبيقات التوصيل" : "Delivery App Market Share"} />
        </div>
      </div>
    </>
  );
}

// ─── Markets Category ────────────────────────────────────────
function MarketsCategory({ data, t, locale }) {
  const mallData = data.malls.majorMalls.slice(0, 8).map((m) => ({
    name: m.name,
    stores: m.stores,
  }));

  const retailBreakdown = [
    { type: locale === "ar" ? "هايبرماركت" : "Hypermarkets", count: data.supermarketsHypermarkets.hypermarkets },
    { type: locale === "ar" ? "سوبرماركت" : "Supermarkets", count: data.supermarketsHypermarkets.supermarkets },
    { type: locale === "ar" ? "بقالات" : "Convenience/Grocery", count: data.supermarketsHypermarkets.convenienceGrocery },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={locale === "ar" ? "حجم سوق التجزئة" : "Retail Market"} value={`$${data.retailMarketValue.totalBillionUSD}B`} trend="up" />
        <StatCard title={locale === "ar" ? "المجمعات التجارية" : "Major Malls"} value={data.malls.totalMajorMalls} trend="neutral" />
        <StatCard title={locale === "ar" ? "الجمعيات التعاونية" : "Co-op Societies"} value={data.cooperativeSocieties.total} trend="neutral" />
        <StatCard title={locale === "ar" ? "الأسواق التقليدية" : "Traditional Markets"} value={data.traditionalMarkets.total} trend="neutral" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={mallData} xKey="name" yKey="stores" title={locale === "ar" ? "أكبر المجمعات التجارية" : "Largest Malls by Store Count"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={retailBreakdown} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المتاجر" : "Retail Store Breakdown"} />
        </div>
      </div>

      {/* Traditional Markets */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
          {locale === "ar" ? "الأسواق التقليدية" : "Traditional Markets"}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.traditionalMarkets.markets.map((market) => (
            <div key={market.name} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
              <h4 className="font-semibold text-[#007A3D] dark:text-[#D4AF37]">
                {locale === "ar" && market.nameAr ? market.nameAr : market.name}
              </h4>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{market.location}</p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{market.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── Education Category ──────────────────────────────────────
function EducationCategory({ data, t, locale }) {
  const schoolBreakdown = [
    { type: locale === "ar" ? "حكومية" : "Public", count: data.schools.publicSchools.total },
    { type: locale === "ar" ? "خاصة" : "Private", count: data.schools.privateSchools.total },
    { type: locale === "ar" ? "دولية" : "International", count: data.schools.internationalSchools.total },
  ];

  const govData = data.byGovernorate.map((g) => ({
    governorate: g.governorate,
    students: g.students,
  }));

  const intlSchools = data.schools.internationalSchools.bySystem.map((s) => ({
    system: s.system,
    count: s.count,
  }));

  const studyAbroad = data.studentsAbroadScholarship.topDestinations.slice(0, 7).map((d) => ({
    country: d.country,
    students: d.students,
  }));

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("stats.totalSchools")} value={data.schools.total} trend="neutral" />
        <StatCard title={locale === "ar" ? "إجمالي الطلاب" : "Total Students"} value={data.totalStudents} trend="up" />
        <StatCard title={locale === "ar" ? "الجامعات" : "Universities"} value={data.universities.total} trend="neutral" />
        <StatCard title={locale === "ar" ? "نسبة معرفة القراءة" : "Literacy Rate"} value={`${data.overview.literacyRate.total}%`} trend="neutral" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={schoolBreakdown} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المدارس" : "School Types"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={govData} xKey="governorate" yKey="students" title={locale === "ar" ? "الطلاب حسب المحافظة" : "Students by Governorate"} color="#D4AF37" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={intlSchools} nameKey="system" valueKey="count" title={locale === "ar" ? "المدارس الدولية حسب النظام" : "International Schools by System"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={studyAbroad} xKey="country" yKey="students" title={locale === "ar" ? "الطلاب في الخارج" : "Students Abroad by Destination"} color="#CE1126" />
        </div>
      </div>
    </>
  );
}

// ─── Healthcare Category ─────────────────────────────────────
function HealthcareCategory({ data, t, locale }) {
  const hospitalBreakdown = [
    { type: locale === "ar" ? "حكومية" : "Public", count: data.hospitals.public },
    { type: locale === "ar" ? "خاصة" : "Private", count: data.hospitals.private },
  ];

  const govData = data.primaryHealthCare.distributionByGovernorate.map((g) => ({
    governorate: g.governorate,
    centers: g.centers,
  }));

  const workforceData = [
    { role: locale === "ar" ? "أطباء" : "Doctors", count: data.workforce.totalDoctors },
    { role: locale === "ar" ? "ممرضون" : "Nurses", count: data.workforce.totalNurses },
    { role: locale === "ar" ? "أطباء أسنان" : "Dentists", count: data.workforce.totalDentists },
    { role: locale === "ar" ? "صيادلة" : "Pharmacists", count: data.workforce.totalPharmacists },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("stats.totalHospitals")} value={data.hospitals.total} trend="neutral" />
        <StatCard title={locale === "ar" ? "إجمالي الأسرّة" : "Total Beds"} value={data.hospitals.totalBeds} trend="neutral" />
        <StatCard title={locale === "ar" ? "متوسط العمر" : "Life Expectancy"} value={data.overview.lifeExpectancy.total} subtitle={locale === "ar" ? "سنة" : "years"} trend="up" />
        <StatCard title={t("stats.totalClinics")} value={data.primaryHealthCare.healthCenters} trend="neutral" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={hospitalBreakdown} nameKey="type" valueKey="count" title={locale === "ar" ? "المستشفيات" : "Hospitals (Public vs Private)"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={govData} xKey="governorate" yKey="centers" title={locale === "ar" ? "المراكز الصحية حسب المحافظة" : "Health Centers by Governorate"} color="#CE1126" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
        <BarChart data={workforceData} xKey="role" yKey="count" title={locale === "ar" ? "القوى العاملة الصحية" : "Healthcare Workforce"} color="#D4AF37" />
      </div>
    </>
  );
}

// ─── Economy Category ────────────────────────────────────────
function EconomyCategory({ data, t, locale }) {
  const gdpSectors = data.gdpComposition.nonOilSector.majorComponents.map((s) => ({
    sector: s.sector,
    percentage: s.percentageOfGDP,
  }));

  const exportDest = data.trade.topExportDestinations.map((d) => ({
    country: d.country,
    percentage: d.percentage,
  }));

  const importSrc = data.trade.topImportSources.map((s) => ({
    country: s.country,
    percentage: s.percentage,
  }));

  const oilVsNonOil = [
    { sector: locale === "ar" ? "النفط" : "Oil Sector", value: data.gdpComposition.oilSector.percentageOfGDP },
    { sector: locale === "ar" ? "غير النفطي" : "Non-Oil Sector", value: data.gdpComposition.nonOilSector.percentageOfGDP },
  ];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title={t("stats.gdp")} value={`$${data.gdp.nominalBillionUSD}B`} subtitle={`${data.gdp.realGrowthRatePercent}% ${t("stats.growth")}`} trend="up" />
        <StatCard title={t("stats.gdpPerCapita")} value={`$${data.gdp.pppPerCapitaUSD.toLocaleString()}`} subtitle="PPP" trend="up" />
        <StatCard title={locale === "ar" ? "احتياطي النفط" : "Oil Reserves"} value={`${data.oil.provenReservesBillionBarrels}B`} subtitle={locale === "ar" ? "برميل" : "barrels"} trend="neutral" />
        <StatCard title={locale === "ar" ? "الصندوق السيادي" : "Sovereign Wealth"} value={`$${data.foreignReserves.kuwaitInvestmentAuthorityEstimatedBillionUSD}B`} trend="up" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <PieChart data={oilVsNonOil} nameKey="sector" valueKey="value" title={locale === "ar" ? "تركيب الناتج المحلي" : "GDP Composition (Oil vs Non-Oil)"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={gdpSectors} xKey="sector" yKey="percentage" title={locale === "ar" ? "القطاعات غير النفطية" : "Non-Oil GDP Sectors (%)"} color="#D4AF37" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={exportDest} xKey="country" yKey="percentage" title={locale === "ar" ? "وجهات التصدير" : "Top Export Destinations (%)"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
          <BarChart data={importSrc} xKey="country" yKey="percentage" title={locale === "ar" ? "مصادر الاستيراد" : "Top Import Sources (%)"} color="#CE1126" />
        </div>
      </div>

      {/* Major Economic Projects */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
          {locale === "ar" ? "المشاريع الاقتصادية الكبرى" : "Major Economic Projects"}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.majorEconomicProjects.map((project) => (
            <div key={project.name} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
              <div className="flex items-start justify-between">
                <h4 className="font-semibold text-[#007A3D] dark:text-[#D4AF37]">{project.name}</h4>
                {project.status && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    project.status === "Operational"
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : project.status === "Under construction"
                      ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                  }`}>
                    {project.status}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── Main Page Component ─────────────────────────────────────
export default function CategoryPage() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const slug = params.slug;

  const data = CATEGORY_MAP[slug];
  const categoryName = t(`categories.${slug}`) || slug;

  if (!data) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0A1628]">
        <Navbar locale={locale} />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <EmptyState title={t("common.noData")} message={t("common.comingSoon")} />
        </main>
        <Footer />
      </div>
    );
  }

  const renderCategory = () => {
    switch (slug) {
      case "population":
        return <PopulationCategory data={data} t={t} locale={locale} />;
      case "housing":
        return <HousingCategory data={data} t={t} locale={locale} />;
      case "restaurants":
        return <RestaurantsCategory data={data} t={t} locale={locale} />;
      case "markets":
        return <MarketsCategory data={data} t={t} locale={locale} />;
      case "education":
        return <EducationCategory data={data} t={t} locale={locale} />;
      case "healthcare":
        return <HealthcareCategory data={data} t={t} locale={locale} />;
      case "economy":
        return <EconomyCategory data={data} t={t} locale={locale} />;
      default:
        return <EmptyState />;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A1628]">
      <Navbar locale={locale} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Link href="/" className="transition-colors hover:text-[#007A3D] dark:hover:text-[#D4AF37]">
            {t("nav.home")}
          </Link>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="font-medium text-gray-800 dark:text-gray-200">{categoryName}</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{categoryName}</h1>
          {data.source && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t("common.source")}: {data.source}
            </p>
          )}
        </div>

        {/* Category content */}
        {renderCategory()}

        {/* Data source citation */}
        <div className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900/50">
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-gray-400">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("common.source")}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {data.source}
              </p>
              {data.lastUpdated && (
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  {t("common.lastUpdated")}: {data.lastUpdated}
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
