"use client";

import { PortfolioResponse } from "@/types/portfolio";

interface Props {
  data: PortfolioResponse;
}


function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SummaryCards({ data }: Props) {
 
  let totalPresentValue = 0;
  let totalGainLoss = 0;

  data.stocks.forEach((stock) => {
    if (stock.presentValue !== null) {
      totalPresentValue += stock.presentValue;
    }
    if (stock.gainLoss !== null) {
      totalGainLoss += stock.gainLoss;
    }
  });


  const totalGainLossPercent =
    data.totalInvestment > 0
      ? (totalGainLoss / data.totalInvestment) * 100
      : 0;

  const isGain = totalGainLoss >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <p className="text-gray-400 text-sm mb-1">Total Investment</p>
        <p className="text-white text-2xl font-bold">
          {formatINR(data.totalInvestment)}
        </p>
        <p className="text-gray-500 text-xs mt-1">Amount invested at cost price</p>
      </div>

      {}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <p className="text-gray-400 text-sm mb-1">Present Value</p>
        <p className="text-white text-2xl font-bold">
          {formatINR(totalPresentValue)}
        </p>
        <p className="text-gray-500 text-xs mt-1">
          Current value at live market prices
        </p>
      </div>

      {}
      <div
        className={`border rounded-xl p-5 ${
          isGain
            ? "bg-green-900/20 border-green-800"
            : "bg-red-900/20 border-red-800"
        }`}
      >
        <p className="text-gray-400 text-sm mb-1">Total Gain / Loss</p>
        <p
          className={`text-2xl font-bold ${
            isGain ? "text-green-400" : "text-red-400"
          }`}
        >
          {isGain ? "+" : ""}
          {formatINR(totalGainLoss)}
        </p>
        <p
          className={`text-sm font-medium mt-1 ${
            isGain ? "text-green-500" : "text-red-500"
          }`}
        >
          {isGain ? "▲" : "▼"} {Math.abs(totalGainLossPercent).toFixed(2)}%
          overall return
        </p>
      </div>
    </div>
  );
}
