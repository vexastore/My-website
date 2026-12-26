import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { findProduct, SLUG_REMAPS, canonicalProductSlug } from '../lib/productSeo.ts';
import { STATIC_PRODUCTS } from '../lib/staticProducts.ts';
import nextConfig from '../next.config.mjs';

const vercelJson = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));

const GSC_FAILED_SLUGS = [
  'dildos-silicone-custom-colors-in-lebanon',
  'beaded-dual-penetrator-vibrating-silicone-toy',
  'luxecurve-silicone-dildo-in-lebanon',
  'premium-adjustable-strap-on-harness-with-interchangeable-rin',
  'silicone-vibrating-cock-ring-comfortable-adjustable-cock-rin',
  'silicone-strap-on-dildo-in-lebanon-',
  'penis-sleeve-reusable-silicone-extender-enhancer',
  'double-ended-flexible-silicone-intimate-wellness-toy-ultra-s',
];

test('SLUG_REMAPS contains all GSC legacy slugs and mappings', () => {
  assert.equal(
    SLUG_REMAPS['dildos-silicone-custom-colors-in-lebanon'],
    'silicone-dildo-custom-colors-lebanon'
  );
  assert.equal(
    SLUG_REMAPS['beaded-dual-penetrator-vibrating-silicone-toy'],
    'beaded-dual-silicone-toy-lebanon'
  );
  assert.equal(
    SLUG_REMAPS['luxecurve-silicone-dildo-in-lebanon'],
    'luxecurve-silicone-dildo'
  );
  assert.equal(
    SLUG_REMAPS['premium-adjustable-strap-on-harness-with-interchangeable-rin'],
    'premium-strap-on-harness-set-interchangeable-o-ring-system-f'
  );
  assert.equal(
    SLUG_REMAPS['silicone-vibrating-cock-ring-comfortable-adjustable-cock-rin'],
    'zoro-vibrating-cock-ring-delay-control-ring'
  );
  assert.equal(
    SLUG_REMAPS['silicone-strap-on-dildo-in-lebanon-'],
    'strap-on-harness-kit-with-silicone-dildo'
  );
  assert.equal(
    SLUG_REMAPS['silicone-strap-on-dildo-in-lebanon'],
    'strap-on-harness-kit-with-silicone-dildo'
  );
  assert.equal(
    SLUG_REMAPS['silicone-strap-on-dildo'],
    'strap-on-harness-kit-with-silicone-dildo'
  );
  assert.equal(
    SLUG_REMAPS['penis-sleeve-reusable-silicone-extender-enhancer'],
    'silicone-textured-enhancement-sleeve'
  );
  assert.equal(
    SLUG_REMAPS['double-ended-flexible-silicone-intimate-wellness-toy-ultra-s'],
    'beaded-dual-silicone-toy-lebanon'
  );
});

test('product name cleanup (1.7.1): the two typo slugs redirect to the corrected URLs everywhere', async () => {
  const renamed = [
    ['/male-toys/chasity-cage-in-lebanon', '/male-toys/metal-chastity-cage-3-ring-sizes'],
    ['/vibrators/remote-contro-dildo-wearable-prostate-massager-purple-silico', '/vibrators/remote-control-wearable-prostate-massager-purple-silicone'],
  ];
  const nextRedirects = await nextConfig.redirects();
  for (const [source, destination] of renamed) {
    const oldSlug = source.split('/').pop();
    assert.equal(SLUG_REMAPS[oldSlug], destination.split('/').pop(), `remap ${oldSlug}`);
    const next = nextRedirects.find(rule => rule.source === source);
    assert.ok(next && next.permanent && next.destination === destination, `next.config ${source}`);
    const vercel = vercelJson.redirects.find(rule => rule.source === source);
    assert.ok(vercel && vercel.statusCode === 301 && vercel.destination === `https://vexatoys.com${destination}`, `vercel.json ${source}`);
    // The old slug still resolves to the product, so nothing 404s between the SQL run and the deploy.
    const product = findProduct(STATIC_PRODUCTS, oldSlug);
    if (product) assert.equal(canonicalProductSlug(product), destination.split('/').pop(), `findProduct ${oldSlug}`);
  }
  // No cleaned-up name survives in the fallback catalog.
  for (const product of STATIC_PRODUCTS) {
    for (const name of [product.nameEn, product.name]) {
      assert.doesNotMatch(name || '', /Chasity|Remote Contro |Vexa Store|\*\s*$|Set of bdsm|2026 upgraded|\| Anal Plugs in Lebanon|bdsm in lebanon/, `${product.id}: ${name}`);
    }
  }
});

test('findProduct strips trailing hyphens and resolves remapped slugs', () => {
  const mockProducts = [
    {
      id: 'prod-custom-dildo',
      slug: 'silicone-dildo-custom-colors-lebanon',
      nameEn: 'Silicone Dildo with Custom Colors',
      categorySlug: 'dildos',
    },
    {
      id: 'prod-beaded-dual',
      slug: 'beaded-dual-silicone-toy-lebanon',
      nameEn: 'Beaded Dual Penetrator',
      categorySlug: 'male-toys',
    },
    {
      id: 'prod-luxecurve',
      slug: 'luxecurve-silicone-dildo',
      nameEn: 'LuxeCurve Silicone Dildo',
      categorySlug: 'sex-toys',
    },
    {
      id: 'prod-strap',
      slug: 'strap-on-harness-kit-with-silicone-dildo',
      nameEn: 'Strap-On Harness Kit with Silicone Dildo',
      categorySlug: 'dildos',
    },
    {
      id: 'prod-harness',
      slug: 'premium-strap-on-harness-set-interchangeable-o-ring-system-f',
      nameEn: 'Premium Strap-On Harness Set',
      categorySlug: 'sex-toys',
    },
    {
      id: 'prod-zoro',
      slug: 'zoro-vibrating-cock-ring-delay-control-ring',
      nameEn: 'Zoro Vibrating Cock Ring',
      categorySlug: 'sex-toys',
    },
    {
      id: 'prod-sleeve',
      slug: 'silicone-textured-enhancement-sleeve',
      nameEn: 'Silicone Textured Enhancement Sleeve',
      categorySlug: 'sex-toys',
    },
    {
      id: 'prod-dual',
      slug: 'beaded-dual-silicone-toy-lebanon',
      nameEn: 'Beaded Dual Penetrator',
      categorySlug: 'male-toys',
    },
  ];

  for (const slug of GSC_FAILED_SLUGS) {
    const product = findProduct(mockProducts, slug);
    assert.ok(product, `Expected findProduct to match for slug: ${slug}`);
  }
});

test('next.config.mjs defines permanent redirects for all reported GSC routes', async () => {
  const redirects = await nextConfig.redirects();
  const redirectMap = new Map(redirects.map((r) => [r.source, r]));

  const requiredSources = [
    '/dildos/dildos-silicone-custom-colors-in-lebanon',
    '/dildos/dildos-silicone-custom-colors-in-lebanon-',
    '/male-toys/beaded-dual-penetrator-vibrating-silicone-toy',
    '/sex-toys/luxecurve-silicone-dildo-in-lebanon',
    '/sex-toys/dolphin-suckling-female-adult-sex',
    '/dildos/premium-adjustable-strap-on-harness-with-interchangeable-rin',
    '/sex-toys/premium-adjustable-strap-on-harness-with-interchangeable-rin',
    '/sex-toys/silicone-vibrating-cock-ring-comfortable-adjustable-cock-rin',
    '/dildos/silicone-strap-on-dildo-in-lebanon-',
    '/dildos/silicone-strap-on-dildo-in-lebanon',
    '/dildos/silicone-strap-on-dildo',
    '/sex-toys/penis-sleeve-reusable-silicone-extender-enhancer',
    '/sex-toys/double-ended-flexible-silicone-intimate-wellness-toy-ultra-s',
    '/sex-toys/lingerie-in-lebanon-luxury-sexy-lingerie-collection-vexa-sto',
  ];

  for (const source of requiredSources) {
    const entry = redirectMap.get(source);
    assert.ok(entry, `next.config.mjs must contain redirect for ${source}`);
    assert.equal(entry.permanent, true, `Redirect for ${source} must be permanent (301)`);
    assert.ok(entry.destination.startsWith('/'), `Destination for ${source} must be an absolute path`);
  }
});

test('vercel.json defines permanent 301 redirects for all reported GSC routes and fixes broken targets', () => {
  const redirects = vercelJson.redirects;
  assert.ok(Array.isArray(redirects));

  const redirectMap = new Map(redirects.map((r) => [r.source, r]));

  const gscChecks = [
    {
      source: '/dildos/dildos-silicone-custom-colors-in-lebanon',
      expectedDest: 'https://vexatoys.com/dildos/silicone-dildo-custom-colors-lebanon',
    },
    {
      source: '/dildos/dildos-silicone-custom-colors-in-lebanon-',
      expectedDest: 'https://vexatoys.com/dildos/silicone-dildo-custom-colors-lebanon',
    },
    {
      source: '/male-toys/beaded-dual-penetrator-vibrating-silicone-toy',
      expectedDest: 'https://vexatoys.com/male-toys/beaded-dual-silicone-toy-lebanon',
    },
    {
      source: '/sex-toys/luxecurve-silicone-dildo-in-lebanon',
      expectedDest: 'https://vexatoys.com/sex-toys/luxecurve-silicone-dildo',
    },
    {
      source: '/sex-toys/dolphin-suckling-female-adult-sex',
      expectedDest: 'https://vexatoys.com/vibrators',
    },
    {
      source: '/dildos/premium-adjustable-strap-on-harness-with-interchangeable-rin',
      expectedDest: 'https://vexatoys.com/sex-toys/premium-strap-on-harness-set-interchangeable-o-ring-system-f',
    },
    {
      source: '/sex-toys/silicone-vibrating-cock-ring-comfortable-adjustable-cock-rin',
      expectedDest: 'https://vexatoys.com/sex-toys/zoro-vibrating-cock-ring-delay-control-ring',
    },
    {
      source: '/dildos/silicone-strap-on-dildo-in-lebanon-',
      expectedDest: 'https://vexatoys.com/dildos/strap-on-harness-kit-with-silicone-dildo',
    },
    {
      source: '/sex-toys/penis-sleeve-reusable-silicone-extender-enhancer',
      expectedDest: 'https://vexatoys.com/sex-toys/silicone-textured-enhancement-sleeve',
    },
    {
      source: '/sex-toys/double-ended-flexible-silicone-intimate-wellness-toy-ultra-s',
      expectedDest: 'https://vexatoys.com/male-toys/beaded-dual-silicone-toy-lebanon',
    },
    {
      source: '/sex-toys/lingerie-in-lebanon-luxury-sexy-lingerie-collection-vexa-sto',
      expectedDest: 'https://vexatoys.com/lingerie',
    },
  ];

  for (const check of gscChecks) {
    const entry = redirectMap.get(check.source);
    assert.ok(entry, `vercel.json must contain redirect for ${check.source}`);
    assert.equal(entry.statusCode, 301, `vercel.json redirect for ${check.source} must be 301`);
    assert.equal(entry.destination, check.expectedDest);
  }

  // Verify repaired historical redirect targets in vercel.json
  const repairedChecks = [
    {
      source: '/sex-toys/realcock-premium-realistic-dildo-in-lebanon-hyper-realistic-',
      expectedDest: 'https://vexatoys.com/dildos/realcock-premium-realistic-dildo-in-lebanon-hyper-realistic',
    },
    {
      source: '/dildos/silicone-strap-on-dildo',
      expectedDest: 'https://vexatoys.com/dildos/strap-on-harness-kit-with-silicone-dildo',
    },
    {
      // 1.8.8: the earlier target was itself retired, so the rule chained into a 404.
      source: '/sex-toys/silicone-anal-plug-lebanon-smooth-beaded-plug-set',
      expectedDest: 'https://vexatoys.com/sex-toys/silicone-anal-plug-set-smooth-and-beaded-design',
    },
    {
      source: '/sex-toys/dolphin-suction-vibrator-in-lebanon-rechargeable-clitoral-st',
      expectedDest: 'https://vexatoys.com/vibrators',
    },
    {
      source: '/male-toys/cock-ring-set-in-lebanon-4-piece-textured-silicone-enhanceme',
      expectedDest: 'https://vexatoys.com/sex-toys/textured-silicone-couples-enhancement-sleeve-with-beaded-des',
    },
  ];

  for (const check of repairedChecks) {
    const entry = redirectMap.get(check.source);
    assert.ok(entry, `vercel.json must contain repaired redirect for ${check.source}`);
    assert.equal(entry.statusCode, 301);
    assert.equal(entry.destination, check.expectedDest);
  }
});

test('blog consolidation (1.7.5): retired "sex toys in Lebanon" posts redirect to the hub in both languages', async () => {
  const retired = ['sex-toys-lebanon-guide', 'buy-sex-toys-lebanon-guide', 'where-to-buy-sex-toys-lebanon-trusted-store', 'sex-toys-in-lebanon-faq'];
  const hub = '/blog/advice/sex-toys-in-lebanon-guide';
  const nextRedirects = await nextConfig.redirects();
  for (const slug of retired) {
    for (const prefix of ['', '/ar']) {
      const source = `${prefix}/blog/advice/${slug}`;
      const destination = `${prefix}${hub}`;
      const next = nextRedirects.find(rule => rule.source === source);
      assert.ok(next && next.permanent && next.destination === destination, `next.config ${source}`);
      const vercel = vercelJson.redirects.find(rule => rule.source === source);
      assert.ok(vercel && vercel.statusCode === 301 && vercel.destination === `https://vexatoys.com${destination}`, `vercel.json ${source}`);
    }
  }
  // The hub itself is never redirected, or the chain would loop.
  assert.ok(!nextRedirects.some(rule => rule.source === hub || rule.source === `/ar${hub}`));
});

test('blog cleanup (1.8.4): the three December duplicates redirect to their replacements in both languages', async () => {
  const moves = [
    ['/blog/advice/sex-toys-lebanon-buying-guid', '/blog/advice/sex-toys-in-lebanon-guide'],
    ['/blog/advice/sex-toys-prices-lebanon', '/blog/advice/sex-toy-prices-lebanon'],
    ['/blog/advice/sex-toys-in-lebanon-certified-quality-safety', '/blog/tips/body-safe-sex-toys-materials-standards'],
  ];
  const nextRedirects = await nextConfig.redirects();
  for (const [from, to] of moves) {
    for (const prefix of ['', '/ar']) {
      const source = `${prefix}${from}`;
      const destination = `${prefix}${to}`;
      const next = nextRedirects.find(rule => rule.source === source);
      assert.ok(next && next.permanent && next.destination === destination, `next.config ${source}`);
      const vercel = vercelJson.redirects.find(rule => rule.source === source);
      assert.ok(vercel && vercel.statusCode === 301 && vercel.destination === `https://vexatoys.com${destination}`, `vercel.json ${source}`);
      // No destination is itself redirected, or the chain would loop.
      assert.ok(!nextRedirects.some(rule => rule.source === destination), `${destination} must not redirect`);
    }
  }
});

test("1.8.8: the 404 and crawled-not-indexed URLs from the 26 Dec 2026 Pages report redirect in one hop", async () => {
  const moves = [
    ["/sex-toys/silicone-anal-plug-lebanon-smooth-beaded-plug-set", "/sex-toys/silicone-anal-plug-set-smooth-and-beaded-design"],
    ["/sex-toys/3-piece-anal-plug-set-s-m-l-anal-plugs-in-lebanon", "/anal-toys/3-piece-anal-plug-set"],
    ["/dildos/coocfan-realistic-giant-dildo-in-lebanon-dual-layer-silicone", "/sex-toys/coocfan-dildo-lebanon-19-5cm"],
    ["/sex-toys/coocfan-realistic-giant-dildo-in-lebanon-dual-layer-silicone", "/sex-toys/coocfan-dildo-lebanon-19-5cm"],
    ["/sex-toys/lip-style-clitoral-suction-licking-vibrating-stimulator", "/sex-toys/lip-style-clitoral-stimulator-vibrator"],
    ["/sex-toys/2026-realistic-thrusting-silicone-vibrator-multi-speed-10-mo", "/sex-toys/2026-upgraded-realistic-dildo-thrusting-intimate"],
    ["/sex-toys/stainless-steel-butt-plug-set-waterproof-metal-plug-with-pul", "/sex-toys/stainless-steel-anal-plug-waterproof-metal-butt-plug-with-er"],
    ["/sex-toys/2-in-1-thrusting-dildo-vibrator-dual-motor-waterproof-silico", "/vibrators/10-mode-thrusting-dildo-vibrator"],
    ["/vibrators/rabbit-thrusting-clitoral-licking-vibrator-in-lebanon-3-in-1", "/vibrators/3-in-1-tongue-licking-thrusting-vibrator-10-speeds-suction-g"],
    ["/male-toys/mens-automatic-thrusting-masturbator-realistic-pocket-pussy", "/sex-toys/7-in-1-male-stroker-thrusting-rotating-vibrating-suction-lic"],
    ["/male-toys/mens-automatic-thrusting-masturbator-realistic-pocket-pussy-", "/sex-toys/7-in-1-male-stroker-thrusting-rotating-vibrating-suction-lic"],
    ["/sex-toys/double-ended-flexible-silicone-dildo-40cm-body-safe-silicone", "/dildos/realistic-double-ended-silicone-dildo-36cm"],
    ["/sex-toys/premium-medical-silicone-realistic-dildo-ultra-soft", "/dildos/realcock-premium-realistic-dildo-in-lebanon-hyper-realistic"],
    ["/sex-toys/rechargeable-rabbit-vibrator-thrusting-tapping-g-spot-massag", "/sex-toys/rabbit-dildo-vibrator-clitoral-g-spot-stimulator-9-vibration"],
    ["/sex-toys/dr-hammer-realistic-thrusting-vibrating-dildo-11-inch-liquid", "/sex-toys/thrusting-heating-dildo-vibrator-with-remote-control-realist"],
    ["/dildos/super-hight-quality-medical-dildo", "/dildos"],
    ["/dildos/black-dildo-vibrtion", "/dildos"],
    ["/sex-toys/pluser", "/sex-toys"],
    ["/blog/advice/breaking-the-routine-ideas-to-revitalize-intimacy", "/blog/advice/ideas-to-revitalize-intimacy-lebanon"],
    ["/ar/blog/advice/breaking-the-routine-ideas-to-revitalize-intimacy", "/ar/blog/advice/ideas-to-revitalize-intimacy-lebanon"],
    ["/sex-toys/auxfun-thrusting-machine-6-attachments-adjustable-angles", "/sex-machines/auxfun-thrusting-machine-6-attachments-adjustable-angles"],
    ["/sex-toys/bdsm-plush-leopard-handcuffs-set-adjustable-furry-wrist-ankl", "/bdsm/bdsm-plush-leopard-handcuffs-set-adjustable-furry-wrist-ankl"],
    // Existing rule whose target was itself redirected to another category.
    ["/male-toys/idouble-strap-on-harness-set-with-realistic-silicone-dildo", "/dildos/wearable-double-strap-on-set-realistic-silicone-massager-adj"],
  ];
  const nextRedirects = await nextConfig.redirects();
  const sources = new Set(nextRedirects.map((rule) => rule.source));
  for (const [source, destination] of moves) {
    const vercel = vercelJson.redirects.find((rule) => rule.source === source);
    assert.ok(vercel && vercel.statusCode === 301 && vercel.destination === `https://vexatoys.com${destination}`, `vercel.json ${source}`);
    if (!source.includes("idouble")) {
      const next = nextRedirects.find((rule) => rule.source === source);
      assert.ok(next && next.permanent && next.destination === destination, `next.config ${source}`);
    }
    // No destination is itself a redirect source, or the chain would be two hops again.
    assert.ok(!sources.has(destination), `${destination} must not redirect`);
    assert.ok(!vercelJson.redirects.some((rule) => rule.source === destination), `${destination} must not redirect (vercel)`);
  }
  // Renamed products: the old slug still resolves to the product, in both catalogs.
  const renamed = [
    ["silicone-anal-plug-lebanon-smooth-beaded-plug-set", "silicone-anal-plug-set-smooth-and-beaded-design"],
    ["3-piece-anal-plug-set-s-m-l-anal-plugs-in-lebanon", "3-piece-anal-plug-set"],
    ["coocfan-realistic-giant-dildo-in-lebanon-dual-layer-silicone", "coocfan-dildo-lebanon-19-5cm"],
    ["lip-style-clitoral-suction-licking-vibrating-stimulator", "lip-style-clitoral-stimulator-vibrator"],
    ["2026-realistic-thrusting-silicone-vibrator-multi-speed-10-mo", "2026-upgraded-realistic-dildo-thrusting-intimate"],
    ["stainless-steel-butt-plug-set-waterproof-metal-plug-with-pul", "stainless-steel-anal-plug-waterproof-metal-butt-plug-with-er"],
  ];
  for (const [oldSlug, newSlug] of renamed) {
    assert.equal(SLUG_REMAPS[oldSlug], newSlug, `remap ${oldSlug}`);
    const product = findProduct([{ id: "x", slug: newSlug, nameEn: "x", categorySlug: "sex-toys" }], oldSlug);
    assert.ok(product, `findProduct ${oldSlug}`);
    const fallback = findProduct(STATIC_PRODUCTS, oldSlug);
    if (fallback) assert.equal(canonicalProductSlug(fallback), newSlug, `fallback ${oldSlug}`);
  }
});
