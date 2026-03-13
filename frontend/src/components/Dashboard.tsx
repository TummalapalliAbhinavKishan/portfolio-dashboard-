"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { PortfolioResponse } from "@/types/portfolio";
import PortfolioTable from "./PortfolioTable";
import SectorSummary from "./SectorSummary";
import PortfolioChart from "./PortfolioChart";
import SummaryCards from "./SummaryCards";


const API_URL = "http://localhost:5000/api/stocks/portfolio";


const REFRESH_INTERVAL = 15000;

export default function Dashboard() {
 
  const [portfolioData, setPortfolioData] = useState<PortfolioResponse | null>(
    null
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [countdown, setCountdown] = useState<number>(REFRESH_INTERVAL / 1000);

  
  const fetchData = useCallback(async () => {
    try {
      setError(null); 

    
      const response = await axios.get<PortfolioResponse>(API_URL);

      if (response.data.success) {
        setPortfolioData(response.data);
        setLastUpdated(new Date().toLocaleTimeString("en-IN"));
        setCountdown(REFRESH_INTERVAL / 1000); 
      } else {
        setError(response.data.message || "Something went wrong");
      }
    } catch (err) {
     
      setError(
        "Cannot connect to server. Make sure the backend is running on port 5000."
      );
      console.error("Fetch error:", err);
    } finally {
     
      setLoading(false);
    }
  }, []);

 
  useEffect(() => {
    fetchData(); 

   
    const refreshTimer = setInterval(() => {
      fetchData();
    }, REFRESH_INTERVAL);

   
    const countdownTimer = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? REFRESH_INTERVAL / 1000 : prev - 1));
    }, 1000);

   
    return () => {
      clearInterval(refreshTimer);
      clearInterval(countdownTimer);
    };
  }, [fetchData]);

  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg">Loading portfolio data...</p>
          <p className="text-gray-600 text-sm mt-2">
            Fetching live prices from Yahoo Finance
          </p>
        </div>
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <div className="bg-red-900/30 border border-red-500 rounded-lg p-8 max-w-md text-center">
          <div className="text-red-400 text-5xl mb-4">⚠️</div>
          <h2 className="text-red-400 text-xl font-bold mb-2">
            Error Loading Data
          </h2>
          <p className="text-gray-300 text-sm mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

 
  return (
    <div className="min-h-screen bg-gray-950 p-4 md:p-6">
      {}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              📈 Portfolio Dashboard
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Live Indian Stock Market Tracker
            </p>
          </div>

          {}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center gap-2">
                {}
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-green-400 text-sm font-medium">LIVE</span>
              </div>
              <p className="text-gray-500 text-xs">
                Last updated: {lastUpdated}
              </p>
              <p className="text-gray-500 text-xs">
                Next refresh in: {countdown}s
              </p>
            </div>
            <button
              onClick={fetchData}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
            >
              🔄 Refresh
            </button>
          </div>
        </div>
      </div>

      {}
      {portfolioData && <SummaryCards data={portfolioData} />}

      {}
      {portfolioData && <SectorSummary sectors={portfolioData.sectors} />}

      {}
      {portfolioData && (
        <div className="mb-6">
          <PortfolioChart stocks={portfolioData.stocks} />
        </div>
      )}

      {}
      {portfolioData && <PortfolioTable stocks={portfolioData.stocks} />}

      {}
      <div className="mt-6 text-center text-gray-600 text-xs">
        <p>
          ⚠️ Disclaimer: Prices are fetched via unofficial APIs and may have
          slight delays. Not financial advice.
        </p>
      </div>
    </div>
  );
}
