const RSS_FEEDS = [
  {
    url: 'https://rbi.org.in/pressreleases_rss.xml',
    authority: 'RBI',
    defaultCategory: 'rbi',
    referencePrefix: 'RBI/PR',
    limit: 6,
  },
  {
    url: 'https://www.sebi.gov.in/sebirss.xml',
    authority: 'SEBI',
    defaultCategory: 'sebi',
    referencePrefix: 'SEBI/RSS',
    limit: 6,
  },
  {
    url: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms',
    authority: 'ET Markets',
    defaultCategory: 'markets',
    referencePrefix: 'ET/MKT',
    limit: 6,
  },
  {
    url: 'https://www.livemint.com/rss/markets',
    authority: 'Mint',
    defaultCategory: 'markets',
    referencePrefix: 'MINT/MKT',
    limit: 6,
  },
];

const FETCH_TIMEOUT_MS = 6000;
const ALLOWED_LINK_HOSTS = new Set([
  'rbi.org.in',
  'www.rbi.org.in',
  'rbidocs.rbi.org.in',
  'sebi.gov.in',
  'www.sebi.gov.in',
  'economictimes.indiatimes.com',
  'www.livemint.com',
  'livemint.com',
]);

export function decodeHtmlEntities(input) {
  return String(input ?? '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : '';
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const n = parseInt(hex, 16);
      return Number.isFinite(n) ? String.fromCharCode(n) : '';
    })
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'");
}

export function stripHtml(raw) {
  const decoded = decodeHtmlEntities(raw);
  return decoded
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncateText(text, maxLen = 210) {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > 120 ? slice.slice(0, lastSpace) : slice).trim()}…`;
}

export function sanitizeOfficialUrl(raw) {
  const cleaned = decodeHtmlEntities(raw).trim();
  if (!cleaned) return undefined;
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined;
    if (!ALLOWED_LINK_HOSTS.has(parsed.hostname.toLowerCase())) return undefined;
    parsed.protocol = 'https:';
    return parsed.toString();
  } catch {
    return undefined;
  }
}

export function parseRssDate(raw) {
  let cleaned = decodeHtmlEntities(raw)
    .trim()
    // SEBI uses "31 Dec, 2026 +0530" (comma after month and no time before TZ offset)
    .replace(/([A-Za-z]+),\s*(\d{4})/, '$1 $2');

  if (/^\d{1,2}\s+[A-Za-z]+\s+\d{4}\s+[+-]\d{4}$/.test(cleaned)) {
    cleaned = cleaned.replace(/\s+([+-]\d{4})$/, ' 00:00:00 $1');
  }

  const ms = Date.parse(cleaned);
  if (!Number.isFinite(ms)) return null;

  const dt = new Date(ms);
  const sortDate = dt.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const date = dt.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
  return { date, sortDate };
}

function classifyNotice(title, authority, defaultCategory) {
  const lower = title.toLowerCase();
  if (/\b(fema|nri|lrs|forex|foreign exchange|overseas)\b/.test(lower)) {
    return {
      category: 'fema',
      impactArea: 'Cross-border & NRI flows',
      actionNote: 'Verify LRS, NRE/NRO, or FEMA compliance impact for cross-border holdings.',
    };
  }
  if (/\b(tax|tds|gst|income tax|budget|finance act)\b/.test(lower)) {
    return {
      category: 'tax',
      impactArea: 'Taxation & reporting',
      actionNote: 'Confirm applicability to interest, dividend, or capital gains filings.',
    };
  }
  if (/\b(sgb|gold bond|g-sec|treasury|repo|monetary|nbfc|fd|deposit|interest rate|liquidity)\b/.test(lower)) {
    return {
      category: 'rbi',
      impactArea: 'Fixed income & gold',
      actionNote: 'Check redemption timelines, coupon rates, or duration positioning.',
    };
  }
  if (/\b(mutual fund|amfi|sip|nav|etf|aif|pms|mutual|equity fund)\b/.test(lower)) {
    return {
      category: 'amfi',
      impactArea: 'Mutual funds & managed products',
      actionNote: 'Review scheme category rules, disclosures, or expense impacts.',
    };
  }
  if (/\b(ipo|equity|index|stock|front running|market|exchange|listing|settlement)\b/.test(lower)) {
    return {
      category: 'markets',
      impactArea: 'Equity & market structure',
      actionNote: 'Read the full official release to evaluate investor or intermediary impact.',
    };
  }
  return {
    category: defaultCategory,
    impactArea: authority === 'RBI' ? 'Banking & fixed income' : 'Capital markets & compliance',
    actionNote: `Open the official ${authority} release for complete circular wording and dates.`,
  };
}

function extractTagValue(itemXml, tagName) {
  const regex = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = regex.exec(itemXml);
  return match ? match[1] : '';
}

function stableId(authority, title, sortDate) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${authority.toLowerCase()}-${sortDate}-${slug || 'update'}`;
}

export function parseRssItems(xml, feedMeta) {
  const items = [];
  const itemMatches = String(xml ?? '').matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi);
  for (const match of itemMatches) {
    const block = match[1];
    const title = stripHtml(extractTagValue(block, 'title'));
    if (!title) continue;

    const rawDesc = extractTagValue(block, 'description');
    const cleanSummary = truncateText(stripHtml(rawDesc) || title, 210);
    const parsedDate = parseRssDate(extractTagValue(block, 'pubDate'));
    const fallbackToday = new Date().toISOString().slice(0, 10);
    const date = parsedDate?.date ?? 'Recent';
    const sortDate = parsedDate?.sortDate ?? fallbackToday;
    const sourceUrl = sanitizeOfficialUrl(extractTagValue(block, 'link'));
    const meta = classifyNotice(title, feedMeta.authority, feedMeta.defaultCategory);

    items.push({
      id: stableId(feedMeta.authority, title, sortDate),
      date,
      sortDate,
      category: meta.category,
      authority: feedMeta.authority,
      title,
      summary: cleanSummary,
      impactArea: meta.impactArea,
      actionNote: meta.actionNote,
      referenceCode: `${feedMeta.referencePrefix} · ${date}`,
      ...(sourceUrl ? { sourceUrl } : {}),
    });

    if (items.length >= (feedMeta.limit ?? 8)) break;
  }
  return items;
}

async function fetchSingleFeed(feedMeta) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(feedMeta.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; NeevWealthFeed/1.0)',
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8',
      },
      signal: controller.signal,
    });
    if (!res.ok) return [];
    const xml = await res.text();
    if (!xml.includes('<item')) return [];
    return parseRssItems(xml, feedMeta);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export async function GET() {
  const results = await Promise.allSettled(RSS_FEEDS.map(fetchSingleFeed));
  const seen = new Set();
  const merged = [];

  for (const r of results) {
    if (r.status !== 'fulfilled') continue;
    for (const item of r.value) {
      const key = item.title.toLowerCase().trim();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
  }

  merged.sort((a, b) => b.sortDate.localeCompare(a.sortDate));
  const payload = merged.slice(0, 18);

  if (payload.length === 0) {
    return new Response(JSON.stringify({ error: 'Upstream regulatory feeds unavailable' }), {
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
      'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=1800',
    },
  });
}
