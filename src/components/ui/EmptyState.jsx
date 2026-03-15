/**
 * Empty state placeholder for pages where data isn't available yet.
 *
 * @param {object} props
 * @param {string} [props.title] — heading text
 * @param {string} [props.message] — body text
 */
export default function EmptyState({
  title = "No data available",
  message = "This dataset is coming soon. Check back later!",
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-900">
      {/* Placeholder icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-gray-300 dark:text-gray-600"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>

      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
        {title}
      </h3>
      <p className="max-w-sm text-sm text-gray-500 dark:text-gray-400">
        {message}
      </p>
    </div>
  );
}
