import Link from "next/link";

/**
 * Card linking to a data category — used on the homepage grid.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} [props.description]
 * @param {React.ReactNode} [props.icon]
 * @param {string} props.href
 * @param {number} [props.count] — number of datasets / data points
 */
export default function CategoryCard({ title, description, icon, href, count }) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#007A3D]/40 hover:shadow-md"
    >
      {/* Icon */}
      {icon && (
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#007A3D]/10 text-[#007A3D] transition-colors group-hover:bg-[#007A3D]/20">
          {icon}
        </span>
      )}

      <div>
        <h3 className="text-base font-semibold text-gray-800 group-hover:text-[#007A3D]">
          {title}
        </h3>
        {description && (
          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>
        )}
      </div>

      {count != null && (
        <span className="mt-auto inline-flex w-fit rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
          {count} {count === 1 ? "dataset" : "datasets"}
        </span>
      )}
    </Link>
  );
}
