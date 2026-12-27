import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Release 1.8.5: /api/products is cached at the CDN for the same five minutes
// as the SEO pages. Before that it was no-store and the client added a
// per-request timestamp, so every page load ran the function and shipped the
// full catalog from the origin; that exhausted the Hobby plan's origin
// transfer cap in November 2026.

const route = fs.readFileSync(new URL('../app/api/products/route.ts', import.meta.url), 'utf8');
const ctx = fs.readFileSync(new URL('../src/context/ShopContext.tsx', import.meta.url), 'utf8');

test('products API is cacheable at the CDN for 30 minutes with stale-while-revalidate', () => {
  const m = route.match(/const PRODUCTS_CACHE_CONTROL = '([^']+)'/);
  assert.ok(m, 'cache-control constant present');
  const directives = m[1].split(',').map(d => d.trim());
  assert.ok(directives.includes('public'));
  assert.ok(directives.includes('s-maxage=1800'), 'CDN keeps the response for 1800 s, like the pages (1.8.9)');
  assert.ok(directives.some(d => /^stale-while-revalidate=\d+$/.test(d)));
  const code = route.split('\n').filter(l => !l.trimStart().startsWith('//')).join('\n');
  assert.ok(!/no-store|no-cache|max-age=0|Pragma|Expires/.test(code), 'no anti-caching headers remain');
  assert.ok(route.includes("'Cache-Control': PRODUCTS_CACHE_CONTROL"), 'the constant is what the response sends');
  assert.ok(route.includes("export const dynamic = 'force-dynamic'"), 'route stays out of the static build');
});

test('client fetch of /api/products carries only CACHE_VERSION, never a timestamp', () => {
  const calls = [...ctx.matchAll(/fetch\(`\/api\/products([^`]*)`/g)].map(m => m[1]);
  assert.equal(calls.length, 1, 'one catalog fetch');
  assert.equal(calls[0], '?_v=${CACHE_VERSION}');
  assert.ok(!/api\/products[^\n]*Date\.now/.test(ctx), 'no cache-busting timestamp');
  assert.ok(!/api\/products[^\n]*no-store/.test(ctx), "no 'no-store' on the catalog fetch");
});

test('the next.config no-store rule does not cover the public catalog routes', async () => {
  process.env.NODE_ENV = 'production';
  const nextConfig = (await import('../next.config.mjs')).default;
  const rules = await nextConfig.headers();
  const noStore = rules.filter(r => r.headers.some(h => h.key === 'Cache-Control' && h.value.includes('no-store')));
  const apiRule = noStore.find(r => r.source.startsWith('/api/'));
  assert.ok(apiRule, 'private API routes are still forced to no-store');
  assert.notEqual(apiRule.source, '/api/:path*', 'the catch-all API rule overrode every route handler header');
  // path-to-regexp syntax: the custom pattern after the param name is a plain regex.
  const pattern = new RegExp('^/api/' + apiRule.source.replace(/^\/api\/:path\((.*)\)$/, '$1') + '$');
  for (const open of ['/api/products', '/api/articles', '/api/store-settings']) {
    assert.ok(!pattern.test(open), `${open} must not be forced to no-store`);
  }
  for (const closed of ['/api/orders', '/api/orders/status', '/api/reviews', '/api/img/abc']) {
    assert.ok(pattern.test(closed), `${closed} must stay no-store`);
  }
});
