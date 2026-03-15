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

// Dynamic imports for new categories — wrapped in try/catch via optional chaining
let transportationData, crimeData, environmentData, energyData, telecomData;
let bankingData, realEstateData, tourismData, sportsData, religionData;
let governmentData, laborData, civilSocietyData, mediaData, agricultureData;

try { transportationData = require("../../../../../data/transportation.json"); } catch {}
try { crimeData = require("../../../../../data/crime.json"); } catch {}
try { environmentData = require("../../../../../data/environment.json"); } catch {}
try { energyData = require("../../../../../data/energy.json"); } catch {}
try { telecomData = require("../../../../../data/telecom.json"); } catch {}
try { bankingData = require("../../../../../data/banking.json"); } catch {}
try { realEstateData = require("../../../../../data/real-estate.json"); } catch {}
try { tourismData = require("../../../../../data/tourism.json"); } catch {}
try { sportsData = require("../../../../../data/sports.json"); } catch {}
try { religionData = require("../../../../../data/religion.json"); } catch {}
try { governmentData = require("../../../../../data/government.json"); } catch {}
try { laborData = require("../../../../../data/labor.json"); } catch {}
try { civilSocietyData = require("../../../../../data/civil-society.json"); } catch {}
try { mediaData = require("../../../../../data/media.json"); } catch {}
try { agricultureData = require("../../../../../data/agriculture.json"); } catch {}

const CATEGORY_MAP = {
  population: populationData,
  housing: housingData,
  restaurants: restaurantsData,
  markets: marketsData,
  education: educationData,
  health: healthcareData,
  healthcare: healthcareData,
  economy: economyData,
  transportation: transportationData,
  crime: crimeData,
  environment: environmentData,
  energy: energyData,
  telecom: telecomData,
  banking: bankingData,
  "real-estate": realEstateData,
  tourism: tourismData,
  sports: sportsData,
  religion: religionData,
  government: governmentData,
  labor: laborData,
  "civil-society": civilSocietyData,
  media: mediaData,
  agriculture: agricultureData,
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={breakdownData} nameKey="name" valueKey="value" title={locale === "ar" ? "كويتي / غير كويتي" : "Kuwaiti vs Non-Kuwaiti"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={genderData} nameKey="name" valueKey="value" title={locale === "ar" ? "الجنس" : "Gender Distribution"} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={ageGroupData} xKey="group" yKey="total" title={locale === "ar" ? "الفئات العمرية" : "Age Groups"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={nationalityData} xKey="nationality" yKey="population" title={locale === "ar" ? "أبرز الجنسيات" : "Top Nationalities"} color="#CE1126" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={typeData} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المساكن" : "Housing Types"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={govData} xKey="governorate" yKey="totalUnits" title={locale === "ar" ? "الوحدات حسب المحافظة" : "Units by Governorate"} color="#CE1126" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={typeData} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المطاعم" : "Restaurant Types"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={cuisineData} nameKey="cuisine" valueKey="percentage" title={locale === "ar" ? "المطابخ الشعبية" : "Cuisine Popularity"} />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={chainData} xKey="name" yKey="outlets" title={locale === "ar" ? "أشهر السلاسل" : "Top Restaurant Chains"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={mallData} xKey="name" yKey="stores" title={locale === "ar" ? "أكبر المجمعات التجارية" : "Largest Malls by Store Count"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={retailBreakdown} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المتاجر" : "Retail Store Breakdown"} />
        </div>
      </div>

      {/* Traditional Markets */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-gray-800">
          {locale === "ar" ? "الأسواق التقليدية" : "Traditional Markets"}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.traditionalMarkets.markets.map((market) => (
            <div key={market.name} className="rounded-xl border border-gray-200 bg-white p-4">
              <h4 className="font-semibold text-[#007A3D]">
                {locale === "ar" && market.nameAr ? market.nameAr : market.name}
              </h4>
              <p className="mt-1 text-xs text-gray-500">{market.location}</p>
              <p className="mt-2 text-sm text-gray-600">{market.description}</p>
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={schoolBreakdown} nameKey="type" valueKey="count" title={locale === "ar" ? "أنواع المدارس" : "School Types"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={govData} xKey="governorate" yKey="students" title={locale === "ar" ? "الطلاب حسب المحافظة" : "Students by Governorate"} color="#CE1126" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={intlSchools} nameKey="system" valueKey="count" title={locale === "ar" ? "المدارس الدولية حسب النظام" : "International Schools by System"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={hospitalBreakdown} nameKey="type" valueKey="count" title={locale === "ar" ? "المستشفيات" : "Hospitals (Public vs Private)"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={govData} xKey="governorate" yKey="centers" title={locale === "ar" ? "المراكز الصحية حسب المحافظة" : "Health Centers by Governorate"} color="#CE1126" />
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
        <BarChart data={workforceData} xKey="role" yKey="count" title={locale === "ar" ? "القوى العاملة الصحية" : "Healthcare Workforce"} color="#CE1126" />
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
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={oilVsNonOil} nameKey="sector" valueKey="value" title={locale === "ar" ? "تركيب الناتج المحلي" : "GDP Composition (Oil vs Non-Oil)"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={gdpSectors} xKey="sector" yKey="percentage" title={locale === "ar" ? "القطاعات غير النفطية" : "Non-Oil GDP Sectors (%)"} color="#CE1126" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={exportDest} xKey="country" yKey="percentage" title={locale === "ar" ? "وجهات التصدير" : "Top Export Destinations (%)"} />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <BarChart data={importSrc} xKey="country" yKey="percentage" title={locale === "ar" ? "مصادر الاستيراد" : "Top Import Sources (%)"} color="#CE1126" />
        </div>
      </div>

      {/* Major Economic Projects */}
      <div className="mt-8">
        <h3 className="mb-4 text-lg font-semibold text-gray-800">
          {locale === "ar" ? "المشاريع الاقتصادية الكبرى" : "Major Economic Projects"}
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.majorEconomicProjects.map((project) => (
            <div key={project.name} className="rounded-xl border border-gray-200 bg-white p-4">
              <div className="flex items-start justify-between">
                <h4 className="font-semibold text-[#007A3D]">{project.name}</h4>
                {project.status && (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    project.status === "Operational"
                      ? "bg-green-100 text-green-700"
                      : project.status === "Under construction"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}>
                    {project.status}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-gray-600">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

// ─── Generic Category (auto-renders any JSON structure) ──────
function GenericCategory({ data, locale }) {
  // Extract top-level scalar stats
  const scalarStats = [];
  const arrays = [];
  const objects = [];

  for (const [key, value] of Object.entries(data)) {
    if (key === "lastUpdated" || key === "source" || key === "sources") continue;

    if (typeof value === "number") {
      scalarStats.push({ key, value });
    } else if (typeof value === "string" && !isNaN(Number(value))) {
      scalarStats.push({ key, value: Number(value) });
    } else if (Array.isArray(value) && value.length > 0 && typeof value[0] === "object") {
      arrays.push({ key, data: value });
    } else if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      // Extract nested scalars from objects
      for (const [subKey, subVal] of Object.entries(value)) {
        if (typeof subVal === "number") {
          scalarStats.push({ key: `${key}.${subKey}`, value: subVal });
        }
      }
      objects.push({ key, data: value });
    }
  }

  // Format key to readable label
  function keyToLabel(k) {
    return k
      .replace(/([A-Z])/g, " $1")
      .replace(/[._-]/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .trim();
  }

  // Pick best chart type for an array
  function renderArray(arr, key) {
    if (!arr || arr.length === 0) return null;
    const sample = arr[0];
    const keys = Object.keys(sample);

    // Find the label and value keys
    const stringKeys = keys.filter((k) => typeof sample[k] === "string");
    const numberKeys = keys.filter((k) => typeof sample[k] === "number");

    if (stringKeys.length === 0 || numberKeys.length === 0) return null;

    const labelKey = stringKeys[0];
    const valueKey = numberKeys[0];

    // If it looks like a percentage breakdown (values sum close to 100), use PieChart
    const sum = arr.reduce((s, item) => s + (item[valueKey] || 0), 0);
    const isPie = (sum > 90 && sum < 110) || key.toLowerCase().includes("breakdown") || key.toLowerCase().includes("composition");

    if (isPie && arr.length <= 10) {
      return (
        <div key={key} className="rounded-2xl border border-gray-200 bg-white p-5">
          <PieChart data={arr.slice(0, 8)} nameKey={labelKey} valueKey={valueKey} title={keyToLabel(key)} />
        </div>
      );
    }

    // If it has a 'year' key, use LineChart
    if (keys.includes("year")) {
      const yKey = numberKeys.find((k) => k !== "year") || numberKeys[0];
      return (
        <div key={key} className="rounded-2xl border border-gray-200 bg-white p-5">
          <LineChart data={arr} xKey="year" yKey={yKey} title={keyToLabel(key)} />
        </div>
      );
    }

    // Default: BarChart
    return (
      <div key={key} className="rounded-2xl border border-gray-200 bg-white p-5">
        <BarChart data={arr.slice(0, 12)} xKey={labelKey} yKey={valueKey} title={keyToLabel(key)} color={arrays.indexOf(arrays.find((a) => a.key === key)) % 2 === 0 ? "#007A3D" : "#CE1126"} />
      </div>
    );
  }

  return (
    <>
      {/* Scalar stat cards */}
      {scalarStats.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {scalarStats.slice(0, 8).map((stat) => (
            <StatCard key={stat.key} title={keyToLabel(stat.key)} value={stat.value} trend="neutral" />
          ))}
        </div>
      )}

      {/* Charts from arrays */}
      {arrays.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {arrays.slice(0, 6).map((arr) => renderArray(arr.data, arr.key))}
        </div>
      )}

      {/* Additional scalar stats from nested objects as a table */}
      {scalarStats.length > 8 && (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="mb-4 text-lg font-semibold text-gray-800">
            {locale === "ar" ? "إحصائيات إضافية" : "Additional Statistics"}
          </h3>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {scalarStats.slice(8, 24).map((stat) => (
              <div key={stat.key} className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-2">
                <span className="text-sm text-gray-600">{keyToLabel(stat.key)}</span>
                <span className="font-semibold text-[#007A3D]">
                  {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

// ─── Main Page Component ─────────────────────────────────────
export default function CategoryPage() {
  const t = useTranslations();
  const locale = useLocale();
  const params = useParams();
  const slug = params.slug;

  const NAMES = {
    population: { en: "Population", ar: "السكان" },
    economy: { en: "Economy", ar: "الاقتصاد" },
    education: { en: "Education", ar: "التعليم" },
    health: { en: "Healthcare", ar: "الصحة" },
    healthcare: { en: "Healthcare", ar: "الصحة" },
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
  };

  const data = CATEGORY_MAP[slug];
  const categoryName = NAMES[slug]?.[locale] || slug;

  if (!data) {
    return (
      <div className="min-h-screen bg-white">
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
      case "health":
      case "healthcare":
        return <HealthcareCategory data={data} t={t} locale={locale} />;
      case "economy":
        return <EconomyCategory data={data} t={t} locale={locale} />;
      default:
        // Generic auto-renderer for all new categories
        return <GenericCategory data={data} locale={locale} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar locale={locale} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="transition-colors hover:text-[#007A3D]">
            {t("nav.home")}
          </Link>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rtl:rotate-180">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span className="font-medium text-gray-800">{categoryName}</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">{categoryName}</h1>
          {data.source && (
            <p className="mt-1 text-sm text-gray-500">
              {t("common.source")}: {data.source}
            </p>
          )}
        </div>

        {/* Category content */}
        {renderCategory()}

        {/* Data source citation */}
        <div className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-4">
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-gray-400">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <div>
              <p className="text-sm font-medium text-gray-700">
                {t("common.source")}
              </p>
              <p className="text-xs text-gray-500">
                {data.source}
              </p>
              {data.lastUpdated && (
                <p className="mt-1 text-xs text-gray-400">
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
