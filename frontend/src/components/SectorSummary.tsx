"use client";

import { SectorSummary as SectorSummaryType } from "@/types/portfolio";

interface Props {
  sectors: SectorSummaryType[];
}


function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}


const sectorColors: Record<string, string> = {
  Financial: "border-blue-500",
  Technology: "border-purple-500",
  Consumer: "border-yellow-500",
  Power: "border-orange-500",
  Pipe: "border-cyan-500",
  Others: "border-gray-500",
};

export default function SectorSummary({ sectors }: Props) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-gray-300 mb-3">
        Sector Summary
      </h2>
      {}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {sectors.map((sector) => {
          const isGain = sector.totalGainLoss >= 0;
          const colorClass = sectorColors[sector.sector] || "border-gray-500";

          return (
            <div
              key={sector.sector}
              className={`bg-gray-900 border-t-2 ${colorClass} border-l border-r border-b border-gray-800 rounded-xl p-4`}
            >
              <p className="text-white font-semibold text-sm mb-3">
                {sector.sector}
              </p>

              <div className="space-y-2">
                <div>
                  <p className="text-gray-500 text-xs">Invested</p>
                  <p className="text-gray-300 text-xs font-medium">
                    {formatINR(sector.totalInvestment)}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs">Present</p>
                  <p className="text-gray-300 text-xs font-medium">
                    {formatINR(sector.totalPresentValue)}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500 text-xs">Gain/Loss</p>
                  {}
                  <p
                    className={`text-xs font-bold ${
                      isGain ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isGain ? "+" : ""}
                    {formatINR(sector.totalGainLoss)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
