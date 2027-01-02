import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'neev-tests-'));

test.after(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

async function loadModule(entryPoint, outfileName, define = {}) {
  const outfile = path.join(tmpDir, outfileName);
  await build({
    entryPoints: [entryPoint],
    outfile,
    bundle: true,
    format: 'esm',
    target: 'es2022',
    define: {
      'import.meta.env.MODE': JSON.stringify('production'),
      'import.meta.env.VITE_APP_ENV': JSON.stringify('production'),
      'import.meta.env.VITE_NOTIFICATIONS_API_URL': JSON.stringify(''),
      'import.meta.env.VITE_ENABLE_DEMO_PORTAL': JSON.stringify('false'),
      'import.meta.env.VITE_ENABLE_DEV_BANNER': JSON.stringify('false'),
      ...define,
    },
  });
  return import(`${pathToFileURL(outfile).href}?t=${Date.now()}-${Math.random()}`);
}

test('resolveEnvConfig separates development and production safely', async () => {
  const { resolveEnvConfig, isAllowedFeedUrl } = await loadModule(
    'src/shared/config/env.ts',
    'env.mjs'
  );

  const dev = resolveEnvConfig(
    {
      VITE_APP_ENV: 'development',
      VITE_ENABLE_DEMO_PORTAL: 'true',
      VITE_ENABLE_DEV_BANNER: 'true',
      VITE_NOTIFICATIONS_API_URL: 'https://api.example.com/feed.json',
    },
    'development'
  );
  assert.equal(dev.appEnv, 'development');
  assert.equal(dev.isDev, true);
  assert.equal(dev.isProd, false);
  assert.equal(dev.enableDemoPortal, true);
  assert.equal(dev.enableDevBanner, true);
  assert.equal(dev.notificationsApiUrl, 'https://api.example.com/feed.json');

  const prod = resolveEnvConfig({}, 'production');
  assert.equal(prod.appEnv, 'production');
  assert.equal(prod.isDev, false);
  assert.equal(prod.isProd, true);
  assert.equal(prod.enableDemoPortal, false);
  assert.equal(prod.enableDevBanner, false);
  assert.equal(prod.notificationsApiUrl, undefined);

  // Reject unsafe/non-HTTPS URLs
  assert.equal(isAllowedFeedUrl('http://insecure.example.com/feed'), undefined);
  assert.equal(isAllowedFeedUrl('javascript:alert(1)'), undefined);
  assert.equal(isAllowedFeedUrl('//evil.example.com/feed'), undefined);
  assert.equal(isAllowedFeedUrl('/api/notices.json'), '/api/notices.json');
  assert.equal(isAllowedFeedUrl('https://cdn.example.com/notices.json'), 'https://cdn.example.com/notices.json');
});

test('paginateItems caps pages at 5 records and clamps page bounds', async () => {
  const { paginateItems, NOTIFICATIONS_PER_PAGE } = await loadModule(
    'src/features/notifications/feedService.ts',
    'feed-pagination.mjs'
  );

  assert.equal(NOTIFICATIONS_PER_PAGE, 5);

  // Empty input
  assert.deepEqual(paginateItems([], 1), {
    pageItems: [],
    currentPage: 1,
    totalPages: 1,
    startIndex: 0,
    endIndex: 0,
    totalItems: 0,
  });

  // Exactly 5 records stays on 1 page
  const five = ['a', 'b', 'c', 'd', 'e'];
  assert.deepEqual(paginateItems(five, 1), {
    pageItems: five,
    currentPage: 1,
    totalPages: 1,
    startIndex: 1,
    endIndex: 5,
    totalItems: 5,
  });

  // 12 records split into 5, 5, 2 with clamping
  const twelve = Array.from({ length: 12 }, (_, idx) => idx + 1);
  assert.deepEqual(paginateItems(twelve, 1), {
    pageItems: [1, 2, 3, 4, 5],
    currentPage: 1,
    totalPages: 3,
    startIndex: 1,
    endIndex: 5,
    totalItems: 12,
  });
  assert.deepEqual(paginateItems(twelve, 2), {
    pageItems: [6, 7, 8, 9, 10],
    currentPage: 2,
    totalPages: 3,
    startIndex: 6,
    endIndex: 10,
    totalItems: 12,
  });
  assert.deepEqual(paginateItems(twelve, 99), {
    pageItems: [11, 12],
    currentPage: 3,
    totalPages: 3,
    startIndex: 11,
    endIndex: 12,
    totalItems: 12,
  });
  assert.deepEqual(paginateItems(twelve, 0), {
    pageItems: [1, 2, 3, 4, 5],
    currentPage: 1,
    totalPages: 3,
    startIndex: 1,
    endIndex: 5,
    totalItems: 12,
  });
});

test('fetchNotifications validates schema and content-type and falls back cleanly', async () => {
  const { fetchNotifications, isValidNotification } = await loadModule(
    'src/features/notifications/feedService.ts',
    'feed-live.mjs',
    {
      'import.meta.env.VITE_NOTIFICATIONS_API_URL': JSON.stringify('https://example.invalid/feed.json'),
    }
  );

  const originalFetch = globalThis.fetch;
  try {
    // Malformed items fall back to bundled demo data
    globalThis.fetch = async () => ({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => [{ id: 'bad-1' }],
    });
    const badResult = await fetchNotifications();
    assert.equal(badResult.source, 'demo');
    assert.ok(badResult.items.length > 0);
    assert.equal(isValidNotification({ id: 'bad-1' }), false);

    // Wrong content-type falls back
    globalThis.fetch = async () => ({
      ok: true,
      headers: new Headers({ 'content-type': 'text/html' }),
      json: async () => [],
    });
    const htmlResult = await fetchNotifications();
    assert.equal(htmlResult.source, 'demo');

    // Valid live payload is accepted
    const validItem = {
      id: 'live-1',
      date: '28 Dec 2026',
      sortDate: '2026-12-28',
      category: 'rbi',
      authority: 'RBI',
      title: 'Test live circular',
      summary: 'Summary text',
      impactArea: 'Fixed income',
      actionNote: 'Review duration',
      referenceCode: 'RBI/TEST/1',
    };
    globalThis.fetch = async (_url, opts) => {
      assert.equal(opts.credentials, 'omit');
      assert.equal(opts.referrerPolicy, 'no-referrer');
      return {
        ok: true,
        headers: new Headers({ 'content-type': 'application/json; charset=utf-8' }),
        json: async () => [validItem, { id: 'partial-dropped' }],
      };
    };
    const liveResult = await fetchNotifications();
    assert.equal(liveResult.source, 'live');
    assert.deepEqual(liveResult.items, [validItem]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('calculator math and INR formatting handle normal and edge cases', async () => {
  const math = await loadModule('src/features/calculators/math.ts', 'math.mjs');
  const fmt = await loadModule('src/shared/utils/format.ts', 'format.mjs');

  const sip = math.computeSip(25000, 12, 15);
  assert.equal(Math.round(sip.metricA), 4500000);
  assert.ok(sip.finalValue > 12000000 && sip.finalValue < 13000000);

  const sipZero = math.computeSip(10000, 0, 5);
  assert.equal(Math.round(sipZero.finalValue), 600000);
  assert.equal(sipZero.metricB, 0);

  const stepUp = math.computeStepUpSip(25000, 10, 12, 15);
  assert.ok(stepUp.finalValue > sip.finalValue);

  const swpExhaust = math.computeSwp(1000000, 100000, 0, 2);
  assert.equal(swpExhaust.finalValue, 0);
  assert.equal(Math.round(swpExhaust.metricA), 1000000);

  const retZero = math.computeRetirement(32, 60, 100000, 6, 0);
  assert.ok(Number.isFinite(retZero.metricB) && retZero.metricB > 0);

  const retClamped = math.computeRetirement(60, 50, 100000, 6, 12);
  assert.equal(retClamped.horizonYears, 1);

  assert.equal(fmt.formatINR(50000), 'INR 50,000');
  assert.equal(fmt.formatINR(250000), 'INR 2.50 L');
  assert.equal(fmt.formatINR(15000000), 'INR 1.50 Cr');
  assert.equal(fmt.formatINR(-15000000), 'INR -1.50 Cr');
});

test('calculator inverse solvers and INR amount parser handle normal and edge cases', async () => {
  const math = await loadModule('src/features/calculators/math.ts', 'math-inverse.mjs');

  // 1. SIP reverse solve matches target corpus closely
  const sipMonthly = math.solveSipMonthly(20000000, 12, 15);
  const sipCheck = math.computeSip(sipMonthly, 12, 15);
  assert.ok(Math.abs(sipCheck.finalValue - 20000000) < 1000, `SIP drift: ${sipCheck.finalValue}`);

  const sipZeroRate = math.solveSipMonthly(600000, 0, 5);
  assert.equal(sipZeroRate, 10000);

  // 2. Step-up SIP reverse solve matches target corpus closely
  const stepMonthly = math.solveStepUpSipMonthly(30000000, 10, 12, 15);
  const stepCheck = math.computeStepUpSip(stepMonthly, 10, 12, 15);
  assert.ok(Math.abs(stepCheck.finalValue - 30000000) < 2000, `Step-up drift: ${stepCheck.finalValue}`);

  // 3. SWP reverse solve: preserve corpus, deplete to 0, zero rate, and infeasible target clamp
  const swpPreserve = math.solveSwpWithdrawal(15000000, 15000000, 8, 15);
  assert.equal(swpPreserve.isClampedToZero, false);
  const swpPreserveCheck = math.computeSwp(15000000, swpPreserve.withdrawal, 8, 15);
  assert.ok(Math.abs(swpPreserveCheck.finalValue - 15000000) < 1000, `SWP preserve drift: ${swpPreserveCheck.finalValue}`);

  const swpDeplete = math.solveSwpWithdrawal(15000000, 0, 8, 15);
  assert.equal(swpDeplete.isClampedToZero, false);
  const swpDepleteCheck = math.computeSwp(15000000, swpDeplete.withdrawal, 8, 15);
  assert.ok(swpDepleteCheck.finalValue < 1000, `SWP deplete residual: ${swpDepleteCheck.finalValue}`);

  const swpZeroRate = math.solveSwpWithdrawal(12000000, 0, 0, 10);
  assert.equal(swpZeroRate.withdrawal, 100000);

  const swpTooHigh = math.solveSwpWithdrawal(15000000, 90000000, 8, 15);
  assert.equal(swpTooHigh.isClampedToZero, true);
  assert.equal(swpTooHigh.withdrawal, 0);

  // 4. Retirement reverse solve matches target corpus closely
  const retExpense = math.solveRetirementMonthlyExpense(100000000, 32, 60, 6);
  const retCheck = math.computeRetirement(32, 60, retExpense, 6, 12);
  assert.ok(Math.abs(retCheck.finalValue - 100000000) < 2000, `Retirement drift: ${retCheck.finalValue}`);

  // 5. INR amount parser accepts plain numbers, commas, prefixes, and Indian units
  assert.equal(math.parseInrAmount('15000000'), 15000000);
  assert.equal(math.parseInrAmount('1,50,00,000'), 15000000);
  assert.equal(math.parseInrAmount('INR 2.5 Cr'), 25000000);
  assert.equal(math.parseInrAmount('₹ 85 lakh'), 8500000);
  assert.equal(math.parseInrAmount('.5 cr'), 5000000);
  assert.equal(math.parseInrAmount('75 L'), 7500000);
  assert.equal(math.parseInrAmount('50k'), 50000);
  assert.equal(math.parseInrAmount('0'), 0);
  assert.equal(math.parseInrAmount('-500'), null);
  assert.equal(math.parseInrAmount('abc'), null);
  assert.equal(math.parseInrAmount(''), null);
});

test('fetchMarketSnapshot validates quotes and indices and falls back cleanly', async () => {
  const { fetchMarketSnapshot, isValidTickerQuote, isValidIndexSummary } = await loadModule(
    'src/features/markets/marketService.ts',
    'market-live.mjs',
    {
      'import.meta.env.VITE_MARKET_DATA_API_URL': JSON.stringify('https://example.invalid/markets.json'),
    }
  );

  const originalFetch = globalThis.fetch;
  try {
    // Reject malformed payloads
    assert.equal(isValidTickerQuote({ symbol: 'TCS', name: 'TCS', price: 'bad' }), false);
    assert.equal(isValidIndexSummary({ id: 'nifty', name: 'Nifty 50', asOf: 'now', value: Number.NaN, change: 0, changePct: 0 }), false);

    globalThis.fetch = async () => ({
      ok: true,
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ asOf: 'bad', indices: [{ id: 'broken' }], tickerGroups: [] }),
    });
    const badResult = await fetchMarketSnapshot();
    assert.equal(badResult.source, 'sample');
    assert.ok(badResult.payload.indices.length > 0);
    assert.ok(badResult.payload.tickerGroups.length > 0);

    // Accept valid live snapshot
    const livePayload = {
      asOf: '28 Dec · 3:30 PM',
      indices: [{ id: 'nifty-50', name: 'Nifty 50', asOf: '28 Dec', value: 24200, change: 100, changePct: 0.41 }],
      tickerGroups: [
        {
          id: 'nifty-50',
          label: 'Nifty 50',
          kind: 'index',
          quotes: [{ symbol: 'TCS', name: 'TCS', price: 4200, change: 50, changePct: 1.2 }],
        },
      ],
    };
    globalThis.fetch = async (_url, opts) => {
      assert.equal(opts.credentials, 'omit');
      assert.equal(opts.referrerPolicy, 'no-referrer');
      return {
        ok: true,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => livePayload,
      };
    };
    const liveResult = await fetchMarketSnapshot();
    assert.equal(liveResult.source, 'live');
    assert.deepEqual(liveResult.payload, livePayload);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('vercel.json includes required security headers', () => {
  const cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  const globalRule = cfg.headers.find((entry) => entry.source === '/(.*)');
  assert.ok(globalRule, 'missing /(.*) header rule');
  const keys = new Set(globalRule.headers.map((h) => h.key));
  for (const required of [
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Strict-Transport-Security',
    'Permissions-Policy',
    'Cross-Origin-Opener-Policy',
    'Content-Security-Policy',
  ]) {
    assert.ok(keys.has(required), `missing header ${required}`);
  }
});

test('25-year compounding scenarios compute accurate values, diffs, multiples, drag, and delays', async () => {
  const {
    computeCompoundingScenarios,
    computeGrowthSeries,
    computeDragScenarios,
    computeDelayScenarios,
    computeSummaryInsights,
    defaultCompoundingScenarios,
    formatCrores,
    COMPOUNDING_YEARS,
  } = await loadModule('src/features/home/compoundingData.ts', 'compounding.mjs');

  assert.equal(COMPOUNDING_YEARS, 25);
  assert.equal(defaultCompoundingScenarios.length, 4);

  const [r6, r12, r18, r24] = defaultCompoundingScenarios;
  assert.equal(formatCrores(r6.displayValueCr), '₹4.29 cr');
  assert.equal(r6.comparisonLine, 'Starting point');
  assert.equal(r6.multipleLine, '₹1 cr grows about 4.3×');
  assert.equal(r6.doublingYears.toFixed(1), '11.9');

  assert.equal(formatCrores(r12.displayValueCr), '₹17.00 cr');
  assert.equal(r12.comparisonLine, '+₹12.71 cr over 6%');
  assert.equal(r12.multipleLine, '3.96× the 6% outcome');
  assert.equal(r12.doublingYears.toFixed(1), '6.1');
  assert.equal(r12.lastTenYearGainSharePct.toFixed(1), '72.0');

  assert.equal(formatCrores(r18.displayValueCr), '₹62.67 cr');
  assert.equal(r18.comparisonLine, '+₹45.67 cr over 12%');
  assert.equal(r18.multipleLine, '3.69× the 12% outcome');
  assert.equal(r18.doublingYears.toFixed(1), '4.2');

  assert.equal(formatCrores(r24.displayValueCr), '₹216.54 cr');
  assert.equal(r24.comparisonLine, '+₹153.87 cr over 18%');
  assert.equal(r24.multipleLine, '3.46× the 18% outcome');
  assert.equal(r24.ratioOfMax, 1);
  assert.equal(r24.multipleOverBase.toFixed(2), '50.45');
  assert.equal(formatCrores(r24.finalYearGainCr), '₹41.91 cr');
  assert.equal(r24.doublingYears.toFixed(1), '3.2');

  // Inflation-adjusted (6% annual inflation) over 25 years
  const real25 = computeCompoundingScenarios(1, 25, [6, 12, 18, 24], true, 6);
  assert.equal(formatCrores(real25[0].displayValueCr), '₹1.00 cr');
  assert.equal(real25[0].multipleLine, 'No real gain vs inflation');
  assert.equal(formatCrores(real25[1].displayValueCr), '₹3.96 cr');
  assert.equal(formatCrores(real25[2].displayValueCr), '₹14.60 cr');
  assert.equal(formatCrores(real25[3].displayValueCr), '₹50.45 cr');

  // Growth series spans Year 0..25 inclusive
  const series = computeGrowthSeries(1, 25, [6, 12, 18, 24], false, 6);
  assert.equal(series.length, 26);
  assert.equal(series[0].valuesByRate[12], 1);
  assert.equal(formatCrores(series[25].valuesByRate[24]), '₹216.54 cr');

  // Annual drag vs 12% reference over 25 years
  const drag = computeDragScenarios(1, 25, 12, [12, 11, 10, 9, 6]);
  assert.equal(formatCrores(drag[0].lostCr), '₹0.00 cr');
  assert.equal(formatCrores(drag[1].finalValueCr), '₹13.59 cr');
  assert.equal(formatCrores(drag[1].lostCr), '₹3.41 cr');
  assert.equal(formatCrores(drag[4].lostCr), '₹12.71 cr');

  // Delay cost at 12% reference
  const delay = computeDelayScenarios(1, 25, 12, [0, 5, 10]);
  assert.equal(formatCrores(delay[1].finalValueCr), '₹9.65 cr');
  assert.equal(formatCrores(delay[1].lostCr), '₹7.35 cr');
  assert.equal(formatCrores(delay[2].lostCr), '₹11.53 cr');

  // Summary insights
  const insights = computeSummaryInsights(1, 25, 12, 6);
  assert.equal(formatCrores(insights.onePctDragCostCr), '₹3.41 cr');
  assert.equal(insights.lastTenYearsGainSharePct.toFixed(1), '72.0');
  assert.equal(formatCrores(insights.baseRealValueCr), '₹1.00 cr');
  assert.equal(formatCrores(insights.fiveYearDelayCostCr), '₹7.35 cr');

  // Verify 24-year baseline matches the original reference chart
  const y24 = computeCompoundingScenarios(1, 24, [6, 12, 18, 24]);
  assert.equal(formatCrores(y24[0].displayValueCr), '₹4.05 cr');
  assert.equal(formatCrores(y24[1].displayValueCr), '₹15.18 cr');
  assert.equal(formatCrores(y24[2].displayValueCr), '₹53.11 cr');
  assert.equal(formatCrores(y24[3].displayValueCr), '₹174.63 cr');
});

test('Google Form validation and submission service handle all states safely', async () => {
  const { isAllowedGoogleFormUrl, isValidGoogleFormEntryId, resolveGoogleFormConfig } =
    await loadModule('src/shared/config/env.ts', 'env-gform.mjs');
  const { submitInquiryToGoogleForm } = await loadModule(
    'src/features/contact/googleFormService.ts',
    'gform-service.mjs'
  );

  const sampleViewUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeAbC_123-xyz/viewform?usp=pp_url';
  const expectedActionUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSeAbC_123-xyz/formResponse';

  // Accepts valid Google Forms URLs and normalizes /viewform -> /formResponse
  assert.equal(isAllowedGoogleFormUrl(sampleViewUrl), expectedActionUrl);
  assert.equal(isAllowedGoogleFormUrl(expectedActionUrl), expectedActionUrl);

  // Rejects non-HTTPS, non-Google hosts, and malformed paths
  assert.equal(isAllowedGoogleFormUrl('http://docs.google.com/forms/d/e/abc/formResponse'), undefined);
  assert.equal(isAllowedGoogleFormUrl('https://evil.example.com/forms/d/e/abc/formResponse'), undefined);
  assert.equal(isAllowedGoogleFormUrl('https://docs.google.com/document/d/abc/edit'), undefined);

  assert.equal(isValidGoogleFormEntryId('entry.123456789'), 'entry.123456789');
  assert.equal(isValidGoogleFormEntryId('bad_field'), undefined);
  assert.equal(isValidGoogleFormEntryId('entry.abc'), undefined);

  const config = resolveGoogleFormConfig({
    actionUrl: sampleViewUrl,
    name: 'entry.1',
    email: 'entry.2',
    mobile: 'entry.3',
    topic: 'entry.4',
    message: 'entry.5',
  });
  assert.ok(config);
  assert.equal(config.actionUrl, expectedActionUrl);

  // Unconfigured returns unconfigured status without calling fetch
  const unconfRes = await submitInquiryToGoogleForm(
    { name: 'A', email: 'a@b.com', mobile: '9999999999', topic: 'SIP', message: 'Hi' },
    undefined
  );
  assert.deepEqual(unconfRes, { status: 'unconfigured' });

  const originalFetch = globalThis.fetch;
  try {
    let fetchCalls = 0;
    let capturedUrl = '';
    let capturedOpts = null;

    globalThis.fetch = async (url, opts) => {
      fetchCalls += 1;
      capturedUrl = url;
      capturedOpts = opts;
      return { ok: true, type: 'opaque' };
    };

    // Honeypot stops submission silently
    const botRes = await submitInquiryToGoogleForm(
      { name: 'Bot', email: 'b@c.com', mobile: '9999999999', topic: 'SIP', message: 'Spam', honeypot: 'http://spam' },
      config
    );
    assert.deepEqual(botRes, { status: 'submitted' });
    assert.equal(fetchCalls, 0);

    // Legit submission sends exact form-encoded body with privacy-safe options
    const okRes = await submitInquiryToGoogleForm(
      { name: '  Priya  ', email: 'priya@example.com', mobile: '9876543210', topic: 'Mutual funds and SIP', message: 'Need review' },
      config
    );
    assert.deepEqual(okRes, { status: 'submitted' });
    assert.equal(fetchCalls, 1);
    assert.equal(capturedUrl, expectedActionUrl);
    assert.equal(capturedOpts.method, 'POST');
    assert.equal(capturedOpts.mode, 'no-cors');
    assert.equal(capturedOpts.credentials, 'omit');
    assert.equal(capturedOpts.referrerPolicy, 'no-referrer');
    const parsedBody = new URLSearchParams(capturedOpts.body);
    assert.equal(parsedBody.get('entry.1'), 'Priya');
    assert.equal(parsedBody.get('entry.2'), 'priya@example.com');
    assert.equal(parsedBody.get('entry.3'), '9876543210');
    assert.equal(parsedBody.get('entry.4'), 'Mutual funds and SIP');
    assert.equal(parsedBody.get('entry.5'), 'Need review');

    // Network error returns error status
    globalThis.fetch = async () => {
      throw new TypeError('Failed to fetch');
    };
    const errRes = await submitInquiryToGoogleForm(
      { name: 'Priya', email: 'priya@example.com', mobile: '9876543210', topic: 'SIP', message: 'Hi' },
      config
    );
    assert.equal(errRes.status, 'error');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('api/notifications RSS parser handles RBI CDATA and SEBI comma dates safely', async () => {
  const { parseRssItems, parseRssDate, sanitizeOfficialUrl } = await import(
    '../api/notifications.js'
  );

  // Handles SEBI date format with comma after month
  const sebiDate = parseRssDate('31 Dec, 2026 +0530');
  assert.ok(sebiDate);
  assert.equal(sebiDate.sortDate, '2026-12-31');

  // Upgrades official RBI HTTP links to HTTPS and rejects untrusted hosts
  assert.equal(
    sanitizeOfficialUrl('http://rbidocs.rbi.org.in/rdocs/sample.pdf'),
    'https://rbidocs.rbi.org.in/rdocs/sample.pdf'
  );
  assert.equal(sanitizeOfficialUrl('https://evil.example.com/phish'), undefined);
  assert.equal(sanitizeOfficialUrl('javascript:alert(1)'), undefined);

  const sampleXml = `
    <rss version="2.0"><channel>
      <item>
        <title><![CDATA[Final redemption under Sovereign Gold Bond (SGB) Scheme]]></title>
        <description><![CDATA[<table><tr><td><p>Redemption price notice for SGB 2018-19 Series-IV.</p></td></tr></table>]]></description>
        <link>http://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx</link>
        <pubDate>31 Dec 2026 14:30:00 +0530</pubDate>
      </item>
    </channel></rss>`;

  const items = parseRssItems(sampleXml, {
    authority: 'RBI',
    defaultCategory: 'rbi',
    referencePrefix: 'RBI/PR',
    limit: 5,
  });
  assert.equal(items.length, 1);
  assert.equal(items[0].authority, 'RBI');
  assert.equal(items[0].category, 'rbi');
  assert.equal(items[0].summary, 'Redemption price notice for SGB 2018-19 Series-IV.');
  assert.equal(items[0].sourceUrl, 'https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx');
});

test('api/markets Yahoo chart parser builds indices, tickers, and 4 stat tables', async () => {
  const { parseYahooChartMeta, buildMarketPayloadFromQuotes } = await import(
    '../api/markets.js'
  );

  const sampleJson = {
    chart: {
      result: [
        {
          meta: {
            regularMarketPrice: 25309.9,
            fulldayChange: 231.25,
            regularMarketChangePercent: 0.922,
            regularMarketVolume: 0,
            fiftyTwoWeekHigh: 26373.2,
            fiftyTwoWeekLow: 22179.9,
            regularMarketTime: 1798711874,
          },
        },
      ],
    },
  };
  const parsed = parseYahooChartMeta(sampleJson);
  assert.ok(parsed);
  assert.equal(parsed.price, 25309.9);
  assert.equal(parsed.change, 231.25);
  assert.equal(parsed.changePct, 0.92);

  const quoteMap = {
    '^NSEI': parsed,
    '^BSESN': { price: 82500, change: 450, changePct: 0.55, volume: 0, high52: 85000, low52: 74000, marketTime: 1798711874 },
    '^NSEBANK': { price: 54200, change: -120, changePct: -0.22, volume: 0, high52: 56000, low52: 48000, marketTime: 1798711874 },
    '^GSPC': { price: 6100, change: 20, changePct: 0.33, volume: 0, high52: 6200, low52: 5200, marketTime: 1798711874 },
    'RELIANCE.NS': { price: 1231, change: 10.3, changePct: 0.84, volume: 8136961, high52: 1611.8, low52: 1152.2, marketTime: 1798711874 },
    'TCS.NS': { price: 4100, change: -40, changePct: -0.97, volume: 2100000, high52: 4500, low52: 3600, marketTime: 1798711874 },
  };
  const payload = buildMarketPayloadFromQuotes(quoteMap);
  assert.equal(payload.indices.length, 3);
  assert.ok(payload.tickerGroups.length >= 1);
  assert.equal(payload.tables.movers.NSE.gainers[0].name, 'Reliance Ind.');
  assert.equal(payload.tables.movers.NSE.losers[0].name, 'TCS');
  assert.equal(payload.tables.indicesTable.global[0].name, 'S&P 500 (US)');
  assert.equal(payload.tables.activity.NSE.volume[0].name, 'Reliance Ind.');
});
