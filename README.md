# 📈 Portfolio Dashboard

A full-stack web application to track an Indian stock portfolio with live market prices.

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Table**: TanStack React Table (react-table v8)
- **Charts**: Recharts
- **API**: Yahoo Finance (unofficial library: `yahoo-finance2`)
- **HTTP Client**: Axios

---

## Project Structure

```
portfolio-dashboard/
├── backend/
│   ├── src/
│   │   ├── index.js              # Express server entry point
│   │   ├── portfolioData.js      # All stock data (from Excel sheet)
│   │   ├── routes/
│   │   │   └── stockRoutes.js    # API route: GET /api/stocks/portfolio
│   │   └── services/
│   │       └── stockService.js   # Yahoo Finance API calls + caching
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx        # Root HTML layout
    │   │   ├── page.tsx          # Home page
    │   │   └── globals.css       # Global styles
    │   ├── components/
    │   │   ├── Dashboard.tsx     # Main container, data fetching
    │   │   ├── SummaryCards.tsx  # Total investment/value/gain cards
    │   │   ├── SectorSummary.tsx # Per-sector breakdown
    │   │   ├── PortfolioChart.tsx # Pie chart (Recharts)
    │   │   └── PortfolioTable.tsx # Main table (TanStack Table)
    │   └── types/
    │       └── portfolio.ts      # TypeScript interfaces
    ├── package.json
    ├── tailwind.config.js
    └── tsconfig.json
```

---

## Setup & Running

### Prerequisites
- Node.js v18 or higher
- npm (comes with Node.js)

### Step 1: Start the Backend

```bash
cd portfolio-dashboard/backend
npm install
npm start
```

The backend will start on **http://localhost:5000**

You can test it by visiting: http://localhost:5000/api/stocks/portfolio

### Step 2: Start the Frontend

Open a **new terminal window**:

```bash
cd portfolio-dashboard/frontend
npm install
npm run dev
```

The frontend will start on **http://localhost:3000**

Open your browser and go to **http://localhost:3000**

---

## Features

- **Live Prices**: Current Market Price (CMP) fetched from Yahoo Finance every 15 seconds
- **Auto Refresh**: Dashboard automatically updates without page reload
- **Color Coded**: Green for gains, Red for losses
- **Sector Grouping**: Stocks grouped by Financial, Technology, Consumer, Power, Pipe, Others
- **Sector Summary**: Total investment and gain/loss per sector
- **Portfolio Chart**: Pie chart showing sector allocation
- **Summary Cards**: Overall portfolio performance at a glance
- **Sortable Columns**: Click any column header to sort
- **Responsive Design**: Works on mobile and desktop

---

## How Live Prices Work

1. Frontend calls `GET /api/stocks/portfolio` every 15 seconds
2. Backend receives the request
3. Backend calls Yahoo Finance for all stock symbols in parallel
4. Prices are cached for 15 seconds to avoid rate limiting
5. Backend calculates Present Value, Gain/Loss for each stock
6. Backend sends complete data back to frontend
7. Frontend re-renders the table with new values

---

## API Endpoint

**GET** `http://localhost:5000/api/stocks/portfolio`

Response:
```json
{
  "success": true,
  "lastUpdated": "2024-01-15T10:30:00.000Z",
  "totalInvestment": 1250000,
  "stocks": [
    {
      "id": 1,
      "name": "HDFC Bank",
      "nseCode": "HDFCBANK",
      "sector": "Financial",
      "purchasePrice": 1490,
      "qty": 50,
      "investment": 74500,
      "portfolioPercent": 5.96,
      "cmp": 1750.5,
      "presentValue": 87525,
      "gainLoss": 13025,
      "gainLossPercent": 17.48,
      "pe": 18.69,
      "latestEarnings": 91.02
    }
  ],
  "sectors": [...]
}
```

---

## Known Limitations

- Yahoo Finance and Google Finance do not have official public APIs. This app uses the `yahoo-finance2` npm package which uses unofficial endpoints. These can break if Yahoo changes their website.
- P/E Ratio and Earnings data is pre-loaded from the Excel sheet, not fetched live from Google Finance (to avoid scraping issues during evaluation).
- Stock prices may have a 15-minute delay as per NSE/BSE data licensing rules.

---

## Disclaimer

This dashboard is built for educational purposes as part of an assignment. It is not financial advice. Always verify data before making investment decisions.
