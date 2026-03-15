"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";

const COLORS = ["#007A3D", "#D4AF37", "#CE1126", "#2563eb"];

/**
 * Side-by-side comparison of 2-4 areas across specified metrics.
 *
 * @param {object} props
 * @param {Array<object>} props.areas — area data objects (must have a `name` field)
 * @param {Array<string>} props.metrics — metric keys to compare (e.g. ["population", "density"])
 */
export default function ComparePanel({ areas = [], metrics = [] }) {
  if (!areas.length || !metrics.length) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Select at least two areas and one metric to compare.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {metrics.map((metric) => {
        const chartData = areas.map((area, idx) => ({
          name: area.name || `Area ${idx + 1}`,
          value: area[metric] ?? 0,
          fill: COLORS[idx % COLORS.length],
        }));

        return (
          <div key={metric}>
            <h3 className="mb-3 text-sm font-semibold capitalize text-gray-700 dark:text-gray-300">
              {metric.replace(/([A-Z])/g, " $1").replace(/_/g, " ")}
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                  dataKey="name"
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
                  formatter={(value) => value.toLocaleString()}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      })}

      {/* Summary table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="pb-2 pr-4 font-medium text-gray-500 dark:text-gray-400">
                Metric
              </th>
              {areas.map((area, idx) => (
                <th
                  key={idx}
                  className="pb-2 pr-4 font-medium"
                  style={{ color: COLORS[idx % COLORS.length] }}
                >
                  {area.name || `Area ${idx + 1}`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric) => (
              <tr
                key={metric}
                className="border-b border-gray-100 dark:border-gray-800"
              >
                <td className="py-2 pr-4 capitalize text-gray-600 dark:text-gray-400">
                  {metric.replace(/([A-Z])/g, " $1").replace(/_/g, " ")}
                </td>
                {areas.map((area, idx) => (
                  <td
                    key={idx}
                    className="py-2 pr-4 font-medium text-gray-800 dark:text-gray-200"
                  >
                    {area[metric] != null
                      ? typeof area[metric] === "number"
                        ? area[metric].toLocaleString()
                        : area[metric]
                      : "\u2014"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
