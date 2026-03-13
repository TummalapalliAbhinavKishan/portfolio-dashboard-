
let yahooFinanceInstance = null;

async function getYahooFinance() {
  if (!yahooFinanceInstance) {
    
    const module = await import("yahoo-finance2");
    yahooFinanceInstance = module.default;
  }
  return yahooFinanceInstance;
}


const cache = {};


const CACHE_DURATION_MS = 15000;


async function fetchStockPrice(symbol) {
  const now = Date.now();


  if (cache[symbol] && now - cache[symbol].fetchedAt < CACHE_DURATION_MS) {
    console.log(`Cache hit for ${symbol}`);
    return cache[symbol].price;
  }

  try {
  
    const yf = await getYahooFinance();

   
    const result = await yf.quote(symbol);

   
    const price = result.regularMarketPrice;

  
    cache[symbol] = { price, fetchedAt: now };

    return price;
  } catch (error) {
    console.error(`Error fetching price for ${symbol}:`, error.message);

    
    if (cache[symbol]) {
      console.log(`Using stale cache for ${symbol}`);
      return cache[symbol].price;
    }

   
    return null;
  }
}


async function fetchAllStockPrices(symbols) {
 
  const pricePromises = symbols.map((symbol) => fetchStockPrice(symbol));
  const prices = await Promise.all(pricePromises);

  
  const priceMap = {};
  symbols.forEach((symbol, index) => {
    priceMap[symbol] = prices[index];
  });

  return priceMap;
}

module.exports = { fetchAllStockPrices };
