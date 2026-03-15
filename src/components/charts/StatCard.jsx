"use client";

import { useEffect, useRef, useState } from "react";

function TrendArrow({ trend }) {
  if (trend === "up") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-green-500"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    );
  }
  if (trend === "down") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-red-500"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    );
  }
  // neutral
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-400"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

/**
 * Animated counter that counts from 0 to `end`.
 * For non-numeric values it simply displays the value.
 */
function useAnimatedCounter(end, duration = 1500) {
  const [display, setDisplay] = useState("0");
  const rafRef = useRef(null);

  useEffect(() => {
    // If the value isn't a plain number, show it immediately
    const numericValue =
      typeof end === "number" ? end : parseFloat(String(end).replace(/,/g, ""));

    if (isNaN(numericValue)) {
      setDisplay(String(end));
      return;
    }

    const isFloat = numericValue % 1 !== 0;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericValue;

      if (isFloat) {
        setDisplay(current.toLocaleString("en-US", { maximumFractionDigits: 1 }));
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
  }, [end, duration]);

  return display;
}

/**
 * StatCard — displays a single key metric with an animated counter.
 *
 * @param {object} props
 * @param {string} props.title — metric label
 * @param {number|string} props.value — the figure to display
 * @param {string} [props.subtitle] — secondary text
 * @param {React.ReactNode} [props.icon] — optional icon element
 * @param {"up"|"down"|"neutral"} [props.trend]
 */
export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend = "neutral",
}) {
  const displayValue = useAnimatedCounter(value);

  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
          {title}
        </span>
        {icon && (
          <span className="text-[#007A3D] dark:text-[#D4AF37]">{icon}</span>
        )}
      </div>

      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold text-[#D4AF37]">
          {displayValue}
        </span>
        {trend && <TrendArrow trend={trend} />}
      </div>

      {subtitle && (
        <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
      )}
    </div>
  );
}
