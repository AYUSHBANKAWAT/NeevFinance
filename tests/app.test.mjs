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

test('parseSavedIds rejects corrupted or non-array localStorage JSON', async () => {
  const { parseSavedIds } = await loadModule(
    'src/features/notifications/feedService.ts',
    'feed-storage.mjs'
  );

  assert.deepEqual(parseSavedIds(null), []);
  assert.deepEqual(parseSavedIds(''), []);
  assert.deepEqual(parseSavedIds('{invalid json'), []);
  assert.deepEqual(parseSavedIds('{}'), []);
  assert.deepEqual(parseSavedIds('123'), []);
  assert.deepEqual(parseSavedIds('null'), []);
  assert.deepEqual(parseSavedIds('["a", 42, "", null, "b"]'), ['a', 'b']);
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
