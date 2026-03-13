"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Stock } from "@/types/portfolio";

interface Props {
  stocks: Stock[];
}


const COLORS = [
  "#3b82f6", 
  "#8b5cf6", 
  "#f59e0b", 
  "#f97316", 
  "#06b6d4", 
  "#6b7280", 
];

export default function PortfolioChart({ stocks }: Props) {
 
  const sectorMap: Record<string, number> = {};

  stocks.forEach((stock) => {
    if (!sectorMap[stock.sector]) {
      sectorMap[stock.sector] = 0;
    }
    sectorMap[stock.sector] += stock.investment;
  });

  const chartData = Object.entries(sectorMap).map(([sector, investment]) => ({
    name: sector,
    value: Math.round(investment),
  }));

 
  const CustomTooltip = ({
    active,
    payload,
  }: {
    active?: boolean;
    payload?: Array<{ name: string; value: number }>;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3">
          <p className="text-white font-medium">{payload[0].name}</p>
          <p className="text-blue-400">
            ₹{payload[0].value.toLocaleString("en-IN")}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
      <h2 className="text-lg font-semibold text-gray-300 mb-4">
        Portfolio Allocation by Sector
      </h2>
      {}
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={70} 
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ color: "#9ca3af", fontSize: "13px" }}>
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
