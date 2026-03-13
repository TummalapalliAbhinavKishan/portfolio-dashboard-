# Technical Document: Portfolio Dashboard

**Author**: T Abhinav Kishan
**Project**: Dynamic Portfolio Dashboard with React.js, TypeScript, Tailwind & Node.js  
**Company**: Octa Byte AI Pvt Ltd Assignment

---

## 1. Project Overview

I built a full-stack web application that displays a live stock portfolio. The frontend is built with Next.js (React framework) and the backend with Node.js and Express. The dashboard fetches live stock prices every 15 seconds from Yahoo Finance using an unofficial Node.js library.

---

## 2. Key Challenges and Solutions

### Challenge 1: Yahoo Finance Has No Official API

**Problem**: Yahoo Finance does not provide a public, official API. You cannot simply call an official URL to get stock prices.

**My Solution**: I used an npm package called `yahoo-finance2`. This is an unofficial library that mimics what the Yahoo Finance website does internally (it reverse-engineers their internal API endpoints). 

While this works, it can potentially break if Yahoo changes their website structure. To handle this, I:
- Wrapped every API call in a `try/catch` block
- Used an in-memory cache so if one fetch fails, we return the last known price
- Displayed a disclaimer to users about data accuracy

```javascript
try {
  const result = await yahooFinance.quote(symbol);
  return result.regularMarketPrice;
} catch (error) {
  
  if (cache[symbol]) return cache[symbol].price;
  return null;
}
```

---

### Challenge 2: Google Finance Also Has No Official API

**Problem**: Similar to Yahoo Finance, Google Finance does not have an official API.

**My Solution**: The P/E ratio and Earnings Per Share (EPS) data from the provided Excel sheet was originally fetched using Google Finance formulas (`=GOOGLEFINANCE("HDFCBANK", "PE")`). Since scraping Google Finance in a Node.js backend is complex and error-prone, I extracted these values directly from the Excel data and stored them in the backend's `portfolioData.js` file. This was a practical decision to avoid building an unreliable scraper that could break during the evaluation.

---

### Challenge 3: Rate Limiting - Too Many API Calls

**Problem**: If we fetch prices for 29 stocks every 15 seconds, that is a lot of requests. Yahoo Finance could block us.

**My Solution**: I implemented a simple in-memory cache in the backend:

```javascript
const cache = {};
const CACHE_DURATION_MS = 15000; 

function isCacheValid(symbol) {
  return cache[symbol] && Date.now() - cache[symbol].fetchedAt < CACHE_DURATION_MS;
}
```

If a price was fetched less than 15 seconds ago, we return the cached version instead of calling Yahoo Finance again. This prevents duplicate requests.

---

### Challenge 4: Slow Serial API Calls

**Problem**: If we fetch prices one by one (serially), it would take too long. 29 stocks × 1 second each = 29 seconds wait time.

**My Solution**: I used `Promise.all()` to fetch all stock prices in **parallel** (at the same time):

```javascript
const pricePromises = symbols.map((symbol) => fetchStockPrice(symbol));
const prices = await Promise.all(pricePromises);
```

This way, all 29 stocks fetch simultaneously and we only wait for the slowest one.

---

### Challenge 5: Auto-Refreshing Frontend Without Full Page Reload

**Problem**: We need the dashboard to update live prices every 15 seconds without the user having to click anything or refresh the page.

**My Solution**: I used `setInterval` inside a React `useEffect` hook:

```typescript
useEffect(() => {
  fetchData(); 

  const timer = setInterval(() => {
    fetchData(); 
  }, 15000);

  return () => clearInterval(timer); 
}, [fetchData]);
```

The `return () => clearInterval(timer)` part is important - it stops the timer if the user navigates away, preventing memory leaks.

---

### Challenge 6: TypeScript Type Safety

**Problem**: JavaScript doesn't warn you when you use the wrong property name or pass the wrong type of data. This causes runtime errors that are hard to debug.

**My Solution**: I defined TypeScript interfaces in `src/types/portfolio.ts`:

```typescript
interface Stock {
  id: number;
  name: string;
  cmp: number | null; 
  gainLoss: number | null;
  // ...
}
```

TypeScript checks these types at compile time so errors are caught before the app runs.

---

### Challenge 7: Cross-Origin Requests (CORS)

**Problem**: The frontend runs on port 3000 and the backend runs on port 5000. Browsers block requests between different ports/domains by default for security reasons (this is called the Same-Origin Policy).

**My Solution**: I added the `cors` npm package to the Express backend:

```javascript
const cors = require("cors");
app.use(cors()); 
```

This tells the browser: "It's okay to let the frontend on port 3000 talk to this backend on port 5000."

---

### Challenge 8: Handling Missing Data Gracefully

**Problem**: Some stocks (like Savani Financials) don't have P/E or earnings data. If we try to display `undefined` or crash on null values, the app breaks.

**My Solution**: Used the TypeScript `| null` type for optional fields, and used optional chaining + null checks throughout the code:

```typescript


{val !== null ? formatINR(val) : <span>N/A</span>}
```

---

## 3. Architecture Decisions

### Why Next.js instead of plain React?

Next.js gives us file-based routing, better performance with server-side features, and built-in TypeScript support. For a dashboard that could later add more pages (like stock details), Next.js scales better.

### Why keep the backend separate from Next.js?

Next.js has built-in API routes, but I kept a separate Node.js/Express backend because:
1. The assignment specifically required a Node.js backend
2. It makes it easier to scale the backend independently
3. It's clearer separation of concerns for the interview

### Why TanStack Table instead of a simple HTML table?

TanStack React Table gives us column sorting and row grouping (by sector) almost for free. The grouping feature automatically creates sector header rows without writing complex reduce/groupBy logic manually.

---

## 4. What I Would Improve Given More Time

1. **WebSockets**: Instead of polling every 15 seconds, use WebSockets (`socket.io`) for instant price push updates
2. **Redis Cache**: Replace in-memory cache with Redis for a production-ready solution that survives server restarts
3. **Database**: Store portfolio data in a database (PostgreSQL or MongoDB) instead of a hardcoded file
4. **Authentication**: Add login so multiple users can have their own portfolios
5. **Historical Chart**: Show a line chart of portfolio value over time
6. **Real Google Finance Scraping**: Implement proper scraping with `cheerio` or `puppeteer` for live P/E and earnings

---

## 5. Libraries Used and Why

| Library | Purpose |
|---|---|
| `express` | Simple, popular Node.js web framework for creating REST APIs |
| `cors` | Fixes browser security policy for frontend-backend communication |
| `yahoo-finance2` | Unofficial Yahoo Finance library (no official API exists) |
| `axios` | HTTP client for making API calls from frontend to backend |
| `next` | React framework with routing, TypeScript, and performance features |
| `@tanstack/react-table` | Powerful table with sorting and grouping built-in |
| `recharts` | React charting library for the pie/donut chart |
| `tailwindcss` | Utility-first CSS framework for fast styling |
