"use client";

import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/**
 * Line chart wrapper around Recharts.
 *
 * @param {object} props
 * @param {Array} props.data
 * @param {string} props.xKey — key for x-axis
 * @param {string} props.yKey — key for y-axis values
 * @param {string} [props.title]
 * @param {string} [props.color] — line stroke color
 */
export default function LineChart({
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
        <RechartsLineChart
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
          <Line
            type="monotone"
            dataKey={yKey}
            stroke={color}
            strokeWidth={2}
            dot={{ r: 4, fill: color }}
            activeDot={{ r: 6, fill: "#D4AF37" }}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
