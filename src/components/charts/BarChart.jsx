"use client";

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * Bar chart wrapper around Recharts.
 *
 * @param {object} props
 * @param {Array} props.data — array of data objects
 * @param {string} props.xKey — key for x-axis labels
 * @param {string} props.yKey — key for bar values
 * @param {string} [props.title]
 * @param {string} [props.color] — bar fill color (default Kuwait green)
 */
export default function BarChart({
  data = [],
  xKey,
  yKey,
  title,
  color = "#007A3D",
}) {
  if (!data.length) return null;

  return (
    <div className="w-full">
      {title && (
        <h3 className="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height={320}>
        <RechartsBarChart
          data={data}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey={xKey}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={{ stroke: "#d1d5db" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => v.toLocaleString()}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "0.5rem",
              fontSize: 13,
            }}
            formatter={(value) => [value.toLocaleString(), yKey]}
            labelStyle={{ fontWeight: 600 }}
          />
          <Bar dataKey={yKey} fill={color} radius={[4, 4, 0, 0]} />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
}
