const FETCH_TIMEOUT_MS = 6000;
const YAHOO_CHART_BASE = 'https://query1.finance.yahoo.com/v8/finance/chart';

const MAJOR_INDICES = [
  { id: 'nifty-50', name: 'Nifty 50', yahoo: '^NSEI' },
  { id: 'bse-sensex', name: 'BSE Sensex', yahoo: '^BSESN' },
  { id: 'bank-nifty', name: 'Bank Nifty', yahoo: '^NSEBANK' },
  { id: 'nifty-500', name: 'Nifty 500', yahoo: '^CRSLDX' },
];

const EXTRA_INDIAN_INDICES = [{ id: 'nifty-it', name: 'Nifty IT', yahoo: '^CNXIT' }];

const GLOBAL_INDICES = [
  { id: 'sp-500', name: 'S&P 500 (US)', yahoo: '^GSPC' },
  { id: 'nasdaq-100', name: 'Nasdaq 100 (US)', yahoo: '^NDX' },
  { id: 'ftse-100', name: 'FTSE 100 (UK)', yahoo: '^FTSE' },
  { id: 'nikkei-225', name: 'Nikkei 225 (JP)', yahoo: '^N225' },
];

const NSE_STOCKS = [
  { symbol: 'RELIANCE', name: 'Reliance Ind.', yahoo: 'RELIANCE.NS' },
  { symbol: 'TCS', name: 'TCS', yahoo: 'TCS.NS' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', yahoo: 'HDFCBANK.NS' },
  { symbol: 'INFY', name: 'Infosys', yahoo: 'INFY.NS' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', yahoo: 'ICICIBANK.NS' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', yahoo: 'BHARTIARTL.NS' },
  { symbol: 'ITC', name: 'ITC', yahoo: 'ITC.NS' },
  { symbol: 'LT', name: 'Larsen & Toubro', yahoo: 'LT.NS' },
  { symbol: 'SUNPHARMA', name: 'Sun Pharma', yahoo: 'SUNPHARMA.NS' },
  { symbol: 'TITAN', name: 'Titan Company', yahoo: 'TITAN.NS' },
  { symbol: 'SBIN', name: 'State Bank', yahoo: 'SBIN.NS' },
  { symbol: 'KOTAKBANK', name: 'Kotak Bank', yahoo: 'KOTAKBANK.NS' },
  { symbol: 'M&M', name: 'Mahindra & M.', yahoo: 'M&M.NS' },
  { symbol: 'MARUTI', name: 'Maruti Suzuki', yahoo: 'MARUTI.NS' },
  { symbol: 'HCLTECH', name: 'HCL Tech', yahoo: 'HCLTECH.NS' },
  { symbol: 'WIPRO', name: 'Wipro', yahoo: 'WIPRO.NS' },
  { symbol: 'HINDUNILVR', name: 'Hindustan Uni.', yahoo: 'HINDUNILVR.NS' },
  { symbol: 'ASIANPAINT', name: 'Asian Paints', yahoo: 'ASIANPAINT.NS' },
  { symbol: 'NTPC', name: 'NTPC', yahoo: 'NTPC.NS' },
  { symbol: 'TRENT', name: 'Trent Ltd.', yahoo: 'TRENT.NS' },
  { symbol: 'BEL', name: 'Bharat Elec.', yahoo: 'BEL.NS' },
];

const BSE_STOCKS = [
  { symbol: 'RELIANCE', name: 'Reliance Ind.', yahoo: 'RELIANCE.BO' },
  { symbol: 'TCS', name: 'TCS', yahoo: 'TCS.BO' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', yahoo: 'HDFCBANK.BO' },
  { symbol: 'INFY', name: 'Infosys', yahoo: 'INFY.BO' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', yahoo: 'ICICIBANK.BO' },
  { symbol: 'SBIN', name: 'State Bank', yahoo: 'SBIN.BO' },
  { symbol: 'M&M', name: 'Mahindra & M.', yahoo: 'M&M.BO' },
  { symbol: 'ITC', name: 'ITC', yahoo: 'ITC.BO' },
  { symbol: 'ASIANPAINT', name: 'Asian Paints', yahoo: 'ASIANPAINT.BO' },
  { symbol: 'KOTAKBANK', name: 'Kotak Bank', yahoo: 'KOTAKBANK.BO' },
];

const TICKER_GROUP_DEFS = [
  {
    id: 'nifty-50',
    label: 'Nifty 50',
    kind: 'index',
    symbols: ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'BHARTIARTL', 'ITC', 'LT', 'SUNPHARMA', 'TITAN'],
  },
  {
    id: 'bank-nifty',
    label: 'Bank Nifty',
    kind: 'index',
    symbols: ['HDFCBANK', 'ICICIBANK', 'SBIN', 'KOTAKBANK'],
  },
  {
    id: 'bse-sensex',
    label: 'BSE Sensex',
    kind: 'index',
    symbols: ['M&M', 'MARUTI', 'NTPC', 'HCLTECH', 'ASIANPAINT', 'RELIANCE'],
  },
  {
    id: 'sector-it',
    label: 'IT & Tech',
    kind: 'sector',
    symbols: ['TCS', 'INFY', 'HCLTECH', 'WIPRO'],
  },
  {
    id: 'sector-fmcg',
    label: 'FMCG',
    kind: 'sector',
    symbols: ['ITC', 'HINDUNILVR'],
  },
  {
    id: 'sector-auto',
    label: 'Automobiles',
    kind: 'sector',
    symbols: ['M&M', 'MARUTI'],
  },
];

export function formatInrCompact(value) {
  if (!Number.isFinite(value) || value <= 0) return '—';
  if (value >= 1e7) return `${(value / 1e7).toFixed(2)} Cr`;
  if (value >= 1e5) return `${(value / 1e5).toFixed(2)} L`;
  if (value >= 1e3) return `${(value / 1e3).toFixed(1)} K`;
  return Math.round(value).toLocaleString('en-IN');
}

export function formatTurnoverCr(valueInr) {
  if (!Number.isFinite(valueInr) || valueInr <= 0) return '—';
  const cr = valueInr / 1e7;
  return `₹${Math.round(cr).toLocaleString('en-IN')} Cr`;
}

export function formatInrPrice(price) {
  return `₹${price.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatIndexPoints(value) {
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatIstTimestamp(unixSeconds) {
  if (!Number.isFinite(unixSeconds) || unixSeconds <= 0) return 'Latest';
  const dt = new Date(unixSeconds * 1000);
  const datePart = dt.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    timeZone: 'Asia/Kolkata',
  });
  const timePart = dt.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  });
  return `${datePart} · ${timePart} IST`;
}

export function parseYahooChartMeta(json) {
  const result = json?.chart?.result?.[0];
  const meta = result?.meta;
  if (!meta) return null;

  const price = Number(meta.regularMarketPrice);
  if (!Number.isFinite(price) || price <= 0) return null;

  let change = Number(meta.fulldayChange);
  let changePct = Number(meta.regularMarketChangePercent ?? meta.fulldayChangePercent);

  if (!Number.isFinite(change)) {
    const prevClose = Number(meta.chartPreviousClose ?? meta.previousClose);
    if (Number.isFinite(prevClose) && prevClose > 0) {
      change = price - prevClose;
    } else {
      change = 0;
    }
  }
  if (!Number.isFinite(changePct)) {
    const prev = price - change;
    changePct = prev > 0 ? (change / prev) * 100 : 0;
  }

  return {
    price: Number(price.toFixed(2)),
    change: Number(change.toFixed(2)),
    changePct: Number(changePct.toFixed(2)),
    volume: Number.isFinite(Number(meta.regularMarketVolume)) ? Number(meta.regularMarketVolume) : 0,
    high52: Number.isFinite(Number(meta.fiftyTwoWeekHigh)) ? Number(meta.fiftyTwoWeekHigh) : 0,
    low52: Number.isFinite(Number(meta.fiftyTwoWeekLow)) ? Number(meta.fiftyTwoWeekLow) : 0,
    marketTime: Number.isFinite(Number(meta.regularMarketTime)) ? Number(meta.regularMarketTime) : 0,
  };
}

function buildExchangeTables(stocks) {
  const byPctDesc = [...stocks].sort((a, b) => b.changePct - a.changePct);
  const gainers = byPctDesc.slice(0, 5).map((s) => ({
    name: s.name,
    col1: formatInrPrice(s.price),
    col2: formatInrCompact(s.volume),
    change: s.change,
    changePct: s.changePct,
  }));
  const losers = [...byPctDesc]
    .reverse()
    .slice(0, 5)
    .map((s) => ({
      name: s.name,
      col1: formatInrPrice(s.price),
      col2: formatInrCompact(s.volume),
      change: s.change,
      changePct: s.changePct,
    }));

  const with52 = stocks.filter((s) => s.high52 > 0 && s.low52 > 0);
  const highs = [...with52]
    .sort((a, b) => (b.high52 - b.price) / b.high52 - (a.high52 - a.price) / a.high52)
    .reverse()
    .slice(0, 5)
    .map((s) => ({
      name: s.name,
      col1: formatInrPrice(s.price),
      col2: formatInrPrice(s.high52),
      change: s.change,
      changePct: s.changePct,
    }));
  const lows = [...with52]
    .sort((a, b) => (a.price - a.low52) / a.low52 - (b.price - b.low52) / b.low52)
    .slice(0, 5)
    .map((s) => ({
      name: s.name,
      col1: formatInrPrice(s.price),
      col2: formatInrPrice(s.low52),
      change: s.change,
      changePct: s.changePct,
    }));

  const volume = [...stocks]
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 5)
    .map((s) => ({
      name: s.name,
      col1: formatInrPrice(s.price),
      col2: formatInrCompact(s.volume),
      change: s.change,
      changePct: s.changePct,
    }));

  const value = [...stocks]
    .sort((a, b) => b.price * b.volume - a.price * a.volume)
    .slice(0, 5)
    .map((s) => ({
      name: s.name,
      col1: formatInrPrice(s.price),
      col2: formatTurnoverCr(s.price * s.volume),
      change: s.change,
      changePct: s.changePct,
    }));

  return {
    movers: { gainers, losers },
    week52: { highs, lows },
    activity: { volume, value },
  };
}

export function buildMarketPayloadFromQuotes(quoteMap) {
  let latestTime = 0;
  for (const def of MAJOR_INDICES) {
    const val = quoteMap[def.yahoo];
    if (val && val.marketTime > latestTime) latestTime = val.marketTime;
  }
  if (latestTime === 0) {
    for (const val of Object.values(quoteMap)) {
      if (val && val.marketTime > latestTime) latestTime = val.marketTime;
    }
  }
  const asOf = formatIstTimestamp(latestTime);

  const indices = MAJOR_INDICES.map((def) => {
    const q = quoteMap[def.yahoo];
    if (!q) return null;
    return {
      id: def.id,
      name: def.name,
      asOf: formatIstTimestamp(q.marketTime).split(' · ')[0],
      value: q.price,
      change: q.change,
      changePct: q.changePct,
    };
  }).filter(Boolean);

  const nseParsed = NSE_STOCKS.map((def) => {
    const q = quoteMap[def.yahoo];
    return q ? { ...def, ...q } : null;
  }).filter(Boolean);

  const bseParsed = BSE_STOCKS.map((def) => {
    const q = quoteMap[def.yahoo];
    return q ? { ...def, ...q } : null;
  }).filter(Boolean);

  const nseBySymbol = new Map(nseParsed.map((s) => [s.symbol, s]));
  const tickerGroups = TICKER_GROUP_DEFS.map((grp) => {
    const quotes = grp.symbols
      .map((sym) => nseBySymbol.get(sym))
      .filter(Boolean)
      .map((s) => ({
        symbol: s.symbol,
        name: s.name,
        price: s.price,
        change: s.change,
        changePct: s.changePct,
      }));
    return quotes.length > 0 ? { id: grp.id, label: grp.label, kind: grp.kind, quotes } : null;
  }).filter(Boolean);

  const nseTables = buildExchangeTables(nseParsed);
  const bseTables = buildExchangeTables(bseParsed.length >= 5 ? bseParsed : nseParsed);

  const indianIndexRows = [...MAJOR_INDICES, ...EXTRA_INDIAN_INDICES]
    .map((def) => {
      const q = quoteMap[def.yahoo];
      if (!q) return null;
      return {
        name: def.name,
        col1: formatIndexPoints(q.price),
        col2: formatIndexPoints(q.price - q.change),
        change: q.change,
        changePct: q.changePct,
      };
    })
    .filter(Boolean);

  const globalIndexRows = GLOBAL_INDICES.map((def) => {
    const q = quoteMap[def.yahoo];
    if (!q) return null;
    return {
      name: def.name,
      col1: formatIndexPoints(q.price),
      col2: formatIndexPoints(q.price - q.change),
      change: q.change,
      changePct: q.changePct,
    };
  }).filter(Boolean);

  return {
    asOf,
    indices,
    tickerGroups,
    tables: {
      movers: { NSE: nseTables.movers, BSE: bseTables.movers },
      week52: { NSE: nseTables.week52, BSE: bseTables.week52 },
      indicesTable: { indian: indianIndexRows, global: globalIndexRows },
      activity: { NSE: nseTables.activity, BSE: bseTables.activity },
    },
  };
}

async function fetchYahooQuote(yahooSymbol) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const url = `${YAHOO_CHART_BASE}/${encodeURIComponent(yahooSymbol)}?range=2d&interval=1d`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NeevWealthMarkets/1.0)',
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
    if (!res.ok) return [yahooSymbol, null];
    const json = await res.json();
    return [yahooSymbol, parseYahooChartMeta(json)];
  } catch {
    return [yahooSymbol, null];
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  const allSymbols = Array.from(
    new Set([
      ...MAJOR_INDICES.map((i) => i.yahoo),
      ...EXTRA_INDIAN_INDICES.map((i) => i.yahoo),
      ...GLOBAL_INDICES.map((i) => i.yahoo),
      ...NSE_STOCKS.map((s) => s.yahoo),
      ...BSE_STOCKS.map((s) => s.yahoo),
    ])
  );

  const settled = await Promise.allSettled(allSymbols.map(fetchYahooQuote));
  const quoteMap = {};
  for (const entry of settled) {
    if (entry.status !== 'fulfilled') continue;
    const [symbol, data] = entry.value;
    if (data) quoteMap[symbol] = data;
  }

  const payload = buildMarketPayloadFromQuotes(quoteMap);

  if (payload.indices.length < 2 || payload.tickerGroups.length === 0) {
    return new Response(JSON.stringify({ error: 'Upstream market quote feed unavailable' }), {
      status: 502,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    });
  }

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300',
    },
  });
}
