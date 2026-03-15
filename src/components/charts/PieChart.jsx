"use client";

import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const KUWAIT_PALETTE = [
  "#007A3D", // green
  "#D4AF37", // gold
  "#CE1126", // red (Kuwait flag)
  "#0A1628", // navy
  "#2563eb", // blue
  "#9333ea", // purple
  "#f59e0b", // amber
  "#10b981", // emerald
  "#ef4444", // red-500
  "#6366f1", // indigo
  "#14b8a6", // teal
  "#f97316", // orange
];

function renderLabel({ name, percent }) {
  return `${name} ${(percent * 100).toFixed(1)}%`;
}

/**
 * Pie chart wrapper around Recharts.
 *
 * @param {object} props
 * @param {Array} props.data
 * @param {string} props.nameKey — key for segment labels
 * @param {string} props.valueKey — key for segment values
 * @param {string} [props.title]
 */
export default function PieChart({ data = [], nameKey, valueKey, title }) {
  if (!data.length) return null;

  return (
    <div className="w-full">
      {title && (
        <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height={360}>
        <RechartsPieChart>
          <Pie
            data={data}
            dataKey={valueKey}
            nameKey={nameKey}
            cx="50%"
            cy="50%"
            outerRadius={120}
            label={renderLabel}
            labelLine
          >
            {data.map((_, idx) => (
              <Cell
                key={`cell-${idx}`}
                fill={KUWAIT_PALETTE[idx % KUWAIT_PALETTE.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
              fontSize: 13,
            }}
            formatter={(value) => value.toLocaleString()}
          />
          <Legend verticalAlign="bottom" height={36} />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  );
}
