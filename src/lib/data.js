import populationData from "../../data/population.json";

/**
 * Kuwait governorates with basic metadata.
 * This acts as the canonical registry until a dedicated governorates.json exists.
 */
const GOVERNORATES = [
  {
    name: "Al Asimah",
    nameAr: "\u0627\u0644\u0639\u0627\u0635\u0645\u0629",
    slug: "al-asimah",
    areas: [],
  },
  {
    name: "Hawalli",
    nameAr: "\u062D\u0648\u0644\u064A",
    slug: "hawalli",
    areas: [],
  },
  {
    name: "Farwaniya",
    nameAr: "\u0627\u0644\u0641\u0631\u0648\u0627\u0646\u064A\u0629",
    slug: "farwaniya",
    areas: [],
  },
  {
    name: "Mubarak Al-Kabeer",
    nameAr: "\u0645\u0628\u0627\u0631\u0643 \u0627\u0644\u0643\u0628\u064A\u0631",
    slug: "mubarak-al-kabeer",
    areas: [],
  },
  {
    name: "Ahmadi",
    nameAr: "\u0627\u0644\u0623\u062D\u0645\u062F\u064A",
    slug: "ahmadi",
    areas: [],
  },
  {
    name: "Jahra",
    nameAr: "\u0627\u0644\u062C\u0647\u0631\u0627\u0621",
    slug: "jahra",
    areas: [],
  },
];

/**
 * Return the flat list of governorates.
 * @returns {Array<{name:string, nameAr:string, slug:string, areas:Array}>}
 */
export function getAllGovernoratesList() {
  return GOVERNORATES;
}

/**
 * Return a flat list of all areas across every governorate.
 * Each area object includes a `governorate` key referencing the parent slug.
 * @returns {Array}
 */
export function getAllAreasList() {
  return GOVERNORATES.flatMap((gov) =>
    gov.areas.map((area) => ({ ...area, governorate: gov.slug }))
  );
}

/**
 * Find a governorate by its slug.
 * @param {string} slug
 * @returns {object|undefined}
 */
export function getGovernorateBySlug(slug) {
  return GOVERNORATES.find((g) => g.slug === slug);
}

/**
 * Find an area by governorate slug + area slug.
 * @param {string} govSlug
 * @param {string} areaSlug
 * @returns {object|undefined}
 */
export function getAreaBySlug(govSlug, areaSlug) {
  const gov = getGovernorateBySlug(govSlug);
  if (!gov) return undefined;
  return gov.areas.find((a) => a.slug === areaSlug);
}

/**
 * Return data for a given category slug.
 * Currently supports "population"; extend as new JSON files are added.
 * @param {string} categorySlug
 * @returns {object|null}
 */
export function getCategoryData(categorySlug) {
  const map = {
    population: populationData,
  };
  return map[categorySlug] ?? null;
}

/**
 * Format a number with commas. Optionally convert digits to Arabic-Indic.
 * @param {number} num
 * @param {"en"|"ar"} locale
 * @returns {string}
 */
export function formatNumber(num, locale = "en") {
  if (num == null || isNaN(num)) return "\u2014";
  const loc = locale === "ar" ? "ar-KW" : "en-US";
  return new Intl.NumberFormat(loc).format(num);
}

/**
 * Return a random element from an array of fact strings.
 * @param {string[]} facts
 * @returns {string}
 */
export function getRandomFact(facts) {
  if (!facts || facts.length === 0) return "";
  return facts[Math.floor(Math.random() * facts.length)];
}
