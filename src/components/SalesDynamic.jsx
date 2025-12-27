import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { salesData } from "../data/salesData";

const SalesDynamic = () => {
  return (
    <div className="bg-white rounded-3xl p-6 mt-8 shadow-sm">
      <h3 className="text-sm font-semibold mb-4">
        Sales dynamic
      </h3>

      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={salesData}>
            <defs>
              <linearGradient
                id="salesGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ec4899" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#ec4899" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="name"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />

            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                fontSize: "12px",
              }}
            />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#ec4899"
              strokeWidth={2}
              dot={false}
              fill="url(#salesGradient)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesDynamic;
