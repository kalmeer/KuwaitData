"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const DATA_SOURCES = [
  {
    name: "PACI (Public Authority for Civil Information)",
    nameAr: "الهيئة العامة للمعلومات المدنية",
    url: "https://www.paci.gov.kw",
    description: "Population and demographics data",
    descriptionAr: "بيانات السكان والتركيبة السكانية",
  },
  {
    name: "Kuwait Central Statistical Bureau (CSB)",
    nameAr: "الإدارة المركزية للإحصاء",
    url: "https://www.csb.gov.kw",
    description: "Economic, social, and vital statistics",
    descriptionAr: "الإحصاءات الاقتصادية والاجتماعية والحيوية",
  },
  {
    name: "Central Bank of Kuwait (CBK)",
    nameAr: "بنك الكويت المركزي",
    url: "https://www.cbk.gov.kw",
    description: "Financial and monetary data",
    descriptionAr: "البيانات المالية والنقدية",
  },
  {
    name: "Kuwait Ministry of Health (MOH)",
    nameAr: "وزارة الصحة",
    url: "https://www.moh.gov.kw",
    description: "Healthcare facilities and statistics",
    descriptionAr: "المرافق الصحية والإحصاءات",
  },
  {
    name: "Kuwait Ministry of Education",
    nameAr: "وزارة التربية",
    url: "https://www.moe.edu.kw",
    description: "Education data and school statistics",
    descriptionAr: "بيانات التعليم وإحصاءات المدارس",
  },
  {
    name: "IMF (International Monetary Fund)",
    nameAr: "صندوق النقد الدولي",
    url: "https://www.imf.org",
    description: "GDP and economic outlook data",
    descriptionAr: "بيانات الناتج المحلي والتوقعات الاقتصادية",
  },
  {
    name: "World Bank",
    nameAr: "البنك الدولي",
    url: "https://data.worldbank.org",
    description: "Development indicators",
    descriptionAr: "مؤشرات التنمية",
  },
  {
    name: "OPEC",
    nameAr: "أوبك",
    url: "https://www.opec.org",
    description: "Oil production and reserves data",
    descriptionAr: "بيانات إنتاج واحتياطيات النفط",
  },
];

export default function AboutPage() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A1628]">
      <Navbar locale={locale} />

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            {t("about.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-500 dark:text-gray-400">
            {t("about.description")}
          </p>
        </div>

        {/* Mission */}
        <section className="mb-12">
          <div className="rounded-2xl border border-[#007A3D]/20 bg-gradient-to-br from-[#007A3D]/5 to-[#D4AF37]/5 p-6 dark:border-[#007A3D]/30 dark:from-[#007A3D]/10 dark:to-[#D4AF37]/10">
            <h2 className="mb-3 text-xl font-bold text-[#007A3D] dark:text-[#D4AF37]">
              {t("about.mission")}
            </h2>
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {t("about.missionText")}
            </p>
          </div>
        </section>

        {/* What is KuwaitData */}
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            {locale === "ar" ? "ما هي بيانات الكويت؟" : "What is KuwaitData?"}
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            <p>
              {locale === "ar"
                ? "بيانات الكويت هي منصة مفتوحة المصدر مخصصة لتقديم إحصاءات شاملة ومحدثة عن دولة الكويت. نهدف إلى جعل البيانات الحكومية سهلة الوصول ومصورة بشكل جميل لكل من المواطنين والباحثين وصناع القرار."
                : "KuwaitData is an open-source platform dedicated to providing comprehensive, up-to-date statistics about the State of Kuwait. We aim to make government data accessible and beautifully visualized for citizens, researchers, and decision-makers alike."}
            </p>
            <p>
              {locale === "ar"
                ? "نغطي مجموعة واسعة من الفئات بما في ذلك السكان والإسكان والتعليم والرعاية الصحية والاقتصاد والمطاعم والأسواق والمزيد. يمكنك استكشاف البيانات عبر المحافظات الست، ومقارنة المناطق جنباً إلى جنب، وعرض المعلومات على خريطة تفاعلية."
                : "We cover a wide range of categories including population, housing, education, healthcare, economy, restaurants, markets, and more. You can explore data across all six governorates, compare areas side by side, and view information on an interactive map."}
            </p>
          </div>
        </section>

        {/* Data Sources */}
        <section className="mb-12" id="data-sources">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            {t("about.dataSourcesTitle")}
          </h2>
          <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
            {t("about.dataSourcesText")}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DATA_SOURCES.map((source) => (
              <a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-xl border border-gray-200 bg-white p-4 transition-all hover:border-[#007A3D]/40 hover:shadow-sm dark:border-gray-700 dark:bg-gray-900 dark:hover:border-[#D4AF37]/40"
              >
                <h3 className="text-sm font-semibold text-gray-800 group-hover:text-[#007A3D] dark:text-gray-200 dark:group-hover:text-[#D4AF37]">
                  {locale === "ar" ? source.nameAr : source.name}
                </h3>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {locale === "ar" ? source.descriptionAr : source.description}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs text-[#007A3D] dark:text-[#D4AF37]">
                  {source.url.replace("https://", "").replace("www.", "")}
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Methodology */}
        <section className="mb-12">
          <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
            {locale === "ar" ? "المنهجية" : "Methodology"}
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            <p>
              {locale === "ar"
                ? "يتم جمع البيانات من مصادر حكومية كويتية رسمية ومنظمات دولية موثوقة. نحرص على تحديث البيانات بانتظام وتوثيق المصادر لكل مجموعة بيانات."
                : "Data is collected from official Kuwaiti government sources and reputable international organizations. We regularly update the data and document sources for every dataset."}
            </p>
            <p>
              {locale === "ar"
                ? "جميع الأرقام السكانية مبنية على أحدث تقديرات الهيئة العامة للمعلومات المدنية (PACI). البيانات الاقتصادية مصدرها صندوق النقد الدولي والبنك المركزي الكويتي. يتم الرجوع إلى البيانات مع ذكر تاريخ آخر تحديث."
                : "All population figures are based on the latest PACI (Public Authority for Civil Information) estimates. Economic data is sourced from the IMF and Central Bank of Kuwait. Data is cross-referenced and the last update date is noted."}
            </p>
            <p>
              {locale === "ar"
                ? "ملاحظة: بعض البيانات تقريبية وقد تختلف قليلاً عن المصادر الأخرى بسبب اختلاف فترات الجمع والمنهجيات."
                : "Note: Some figures are estimates and may vary slightly from other sources due to different collection periods and methodologies."}
            </p>
          </div>
        </section>

        {/* Open Source */}
        <section className="mb-12">
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900/50">
            <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
              {t("about.openSource")}
            </h2>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              {t("about.openSourceText")}
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              {locale === "ar" ? "عرض على GitHub" : "View on GitHub"}
            </a>
          </div>
        </section>

        {/* Contact */}
        <section className="mb-12">
          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
            {t("about.contact")}
          </h2>
          <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            {t("about.contactText")}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:hello@kuwaitdata.com"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#007A3D] hover:text-[#007A3D] dark:border-gray-700 dark:text-gray-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
              </svg>
              hello@kuwaitdata.com
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#007A3D] hover:text-[#007A3D] dark:border-gray-700 dark:text-gray-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
              Twitter
            </a>
          </div>
        </section>

        {/* Built by */}
        <section>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center dark:border-gray-700 dark:bg-gray-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {locale === "ar" ? "صنع بـ" : "Built with"}{" "}
              <span className="text-[#CE1126]">&hearts;</span>{" "}
              {locale === "ar" ? "في الكويت" : "in Kuwait"}
            </p>
            <p className="mt-2 text-lg font-bold">
              <span className="text-[#007A3D]">Kuwait</span>
              <span className="text-[#D4AF37]">Data</span>
            </p>
            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
              &copy; 2026
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
