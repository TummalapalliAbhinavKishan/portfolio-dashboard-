

const express = require("express");
const router = express.Router();
const portfolioData = require("../portfolioData");
const { fetchAllStockPrices } = require("../services/stockService");


router.get("/portfolio", async (req, res) => {
  try {
   
    const symbols = portfolioData.map((stock) => stock.symbol);

   
    const priceMap = await fetchAllStockPrices(symbols);

   
    let totalInvestment = 0;
    portfolioData.forEach((stock) => {
      totalInvestment += stock.purchasePrice * stock.qty;
    });

   
    const enrichedStocks = portfolioData.map((stock) => {
      const cmp = priceMap[stock.symbol]; 
      const investment = stock.purchasePrice * stock.qty;
      const presentValue = cmp ? cmp * stock.qty : null;
      const gainLoss = presentValue !== null ? presentValue - investment : null;
      const gainLossPercent =
        gainLoss !== null ? (gainLoss / investment) * 100 : null;
      const portfolioPercent = (investment / totalInvestment) * 100;

      return {
        id: stock.id,
        name: stock.name,
        nseCode: stock.nseCode,
        sector: stock.sector,
        purchasePrice: stock.purchasePrice,
        qty: stock.qty,
        investment: investment, 
        portfolioPercent: parseFloat(portfolioPercent.toFixed(2)),
        cmp: cmp, 
        presentValue: presentValue, 
        gainLoss: gainLoss, 
        gainLossPercent: gainLossPercent
          ? parseFloat(gainLossPercent.toFixed(2))
          : null,
        pe: stock.pe, 
        latestEarnings: stock.latestEarnings, 
      };
    });

  
    const sectorSummaries = {};

    enrichedStocks.forEach((stock) => {
      if (!sectorSummaries[stock.sector]) {
        sectorSummaries[stock.sector] = {
          sector: stock.sector,
          totalInvestment: 0,
          totalPresentValue: 0,
          totalGainLoss: 0,
        };
      }

      sectorSummaries[stock.sector].totalInvestment += stock.investment;

      if (stock.presentValue !== null) {
        sectorSummaries[stock.sector].totalPresentValue += stock.presentValue;
        sectorSummaries[stock.sector].totalGainLoss += stock.gainLoss;
      }
    });

    
    Object.values(sectorSummaries).forEach((s) => {
      s.totalInvestment = parseFloat(s.totalInvestment.toFixed(2));
      s.totalPresentValue = parseFloat(s.totalPresentValue.toFixed(2));
      s.totalGainLoss = parseFloat(s.totalGainLoss.toFixed(2));
    });

  
    res.json({
      success: true,
      lastUpdated: new Date().toISOString(),
      totalInvestment: parseFloat(totalInvestment.toFixed(2)),
      stocks: enrichedStocks,
      sectors: Object.values(sectorSummaries),
    });
  } catch (error) {
    console.error("Error in /portfolio route:", error.message);

   
    res.status(500).json({
      success: false,
      message: "Failed to fetch portfolio data. Please try again.",
      error: error.message,
    });
  }
});

module.exports = router;
