/**
 * Format a number with locale-aware thousand separators.
 * @param {number} num
 * @param {string} locale — "en" or "ar"
 * @returns {string}
 */
export function formatNumber(num, locale = "en") {
  if (num == null || isNaN(num)) return "—";
  const loc = locale === "ar" ? "ar-KW" : "en-US";
  return new Intl.NumberFormat(loc).format(num);
}

/**
 * Format a number as a percentage string.
 * @param {number} num — e.g. 12.5
 * @param {number} decimals
 * @param {string} locale
 * @returns {string}
 */
export function formatPercent(num, decimals = 1, locale = "en") {
  if (num == null || isNaN(num)) return "—";
  const loc = locale === "ar" ? "ar-KW" : "en-US";
  return new Intl.NumberFormat(loc, {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num / 100);
}

/**
 * Create a URL-friendly slug from a string.
 * Handles English and Arabic text.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  if (!str) return "";
  return str
    .toString()
    .normalize("NFKD")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\u0600-\u06FF-]+/g, "") // keep Arabic chars
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Return the text direction for a given locale.
 * @param {string} locale
 * @returns {"rtl"|"ltr"}
 */
export function getDirection(locale) {
  return locale === "ar" ? "rtl" : "ltr";
}
