/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      { protocol: 'https', hostname: '**.googleusercontent.com' },
      { protocol: 'https', hostname: '**.public.blob.vercel-storage.com' },
      { protocol: 'https', hostname: 'sneihqexrinsjtzazbus.supabase.co' },
      // Allow vexatoys.com domain for Next.js Image optimisation of local images
      { protocol: 'https', hostname: 'vexatoys.com' },
    ],
    // Serve modern formats (AVIF/WebP) — reduces image payload 30-50% (LCP improvement)
    formats: ['image/webp'],
    // Cache optimised images for 24 h at the CDN edge
    minimumCacheTTL: 86400,
  },
  // Strip X-Powered-By header — minor security hardening
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  // Strict mode for better React hydration consistency (prevents CLS from mismatches)
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/terms-and-conditions',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/refund-returns',
        destination: '/returns',
        permanent: true,
      },
      {
        source: '/returns-policy',
        destination: '/returns',
        permanent: true,
      },
      // Google Search Console 404 historical redirect resolutions
      {
        // Still indexed in Nov 2026 (Search Console Pages report) but 404
        source: '/sex-toys/dildo-in-lebanon-premium-silicone-dildo',
        destination: '/dildos/dildo-in-lebanon-premium-silicone-dildo-prod-g7v7fpyt8',
        permanent: true,
      },
      {
        // Still indexed in Nov 2026 (Search Console Pages report) but 404
        source: '/dildos/realistic-silicone-dildo-lebanon-g-spot-curved-suction-cup-d',
        destination: '/dildos/realcock-premium-realistic-dildo-in-lebanon-hyper-realistic',
        permanent: true,
      },
      {
        source: '/dildos/dildos-silicone-custom-colors-in-lebanon',
        destination: '/dildos/silicone-dildo-custom-colors-lebanon',
        permanent: true,
      },
      {
        source: '/dildos/dildos-silicone-custom-colors-in-lebanon-',
        destination: '/dildos/silicone-dildo-custom-colors-lebanon',
        permanent: true,
      },
      {
        source: '/male-toys/beaded-dual-penetrator-vibrating-silicone-toy',
        destination: '/male-toys/beaded-dual-silicone-toy-lebanon',
        permanent: true,
      },
      {
        source: '/sex-toys/luxecurve-silicone-dildo-in-lebanon',
        destination: '/sex-toys/luxecurve-silicone-dildo',
        permanent: true,
      },
      {
        source: '/sex-toys/dolphin-suckling-female-adult-sex',
        destination: '/vibrators',
        permanent: true,
      },
      {
        source: '/dildos/premium-adjustable-strap-on-harness-with-interchangeable-rin',
        destination: '/sex-toys/premium-strap-on-harness-set-interchangeable-o-ring-system-f',
        permanent: true,
      },
      {
        source: '/sex-toys/premium-adjustable-strap-on-harness-with-interchangeable-rin',
        destination: '/sex-toys/premium-strap-on-harness-set-interchangeable-o-ring-system-f',
        permanent: true,
      },
      {
        source: '/sex-toys/silicone-vibrating-cock-ring-comfortable-adjustable-cock-rin',
        destination: '/sex-toys/zoro-vibrating-cock-ring-delay-control-ring',
        permanent: true,
      },
      {
        source: '/dildos/silicone-strap-on-dildo-in-lebanon-',
        destination: '/dildos/strap-on-harness-kit-with-silicone-dildo',
        permanent: true,
      },
      {
        source: '/dildos/silicone-strap-on-dildo-in-lebanon',
        destination: '/dildos/strap-on-harness-kit-with-silicone-dildo',
        permanent: true,
      },
      {
        source: '/dildos/silicone-strap-on-dildo',
        destination: '/dildos/strap-on-harness-kit-with-silicone-dildo',
        permanent: true,
      },
      {
        source: '/sex-toys/penis-sleeve-reusable-silicone-extender-enhancer',
        destination: '/sex-toys/silicone-textured-enhancement-sleeve',
        permanent: true,
      },
      {
        source: '/sex-toys/double-ended-flexible-silicone-intimate-wellness-toy-ultra-s',
        destination: '/male-toys/beaded-dual-silicone-toy-lebanon',
        permanent: true,
      },
      // Product name cleanup (1.7.1): two slugs carried the typo.
      {
        source: '/male-toys/chasity-cage-in-lebanon',
        destination: '/male-toys/metal-chastity-cage-3-ring-sizes',
        permanent: true,
      },
      {
        source: '/vibrators/remote-contro-dildo-wearable-prostate-massager-purple-silico',
        destination: '/vibrators/remote-control-wearable-prostate-massager-purple-silicone',
        permanent: true,
      },
      {
        source: '/sex-toys/lingerie-in-lebanon-luxury-sexy-lingerie-collection-vexa-sto',
        destination: '/lingerie',
        permanent: true,
      },
      // Blog consolidation (1.7.5): four overlapping "sex toys in Lebanon" posts
      // were retired; their English and Arabic URLs go to the kept hub article.
      {
        source: '/blog/advice/sex-toys-lebanon-guide',
        destination: '/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/sex-toys-lebanon-guide',
        destination: '/ar/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/blog/advice/buy-sex-toys-lebanon-guide',
        destination: '/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/buy-sex-toys-lebanon-guide',
        destination: '/ar/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/blog/advice/where-to-buy-sex-toys-lebanon-trusted-store',
        destination: '/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/where-to-buy-sex-toys-lebanon-trusted-store',
        destination: '/ar/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/blog/advice/sex-toys-in-lebanon-faq',
        destination: '/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/sex-toys-in-lebanon-faq',
        destination: '/ar/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      // 1.8.4 (8 Dec 2026): three December posts published outside the repo duplicated
      // existing articles and carried the home page's target phrase in their titles;
      // retired in docs/sql/2026-12-08-blog-december-cleanup.sql.
      {
        source: '/blog/advice/sex-toys-lebanon-buying-guid',
        destination: '/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/sex-toys-lebanon-buying-guid',
        destination: '/ar/blog/advice/sex-toys-in-lebanon-guide',
        permanent: true,
      },
      {
        source: '/blog/advice/sex-toys-prices-lebanon',
        destination: '/blog/advice/sex-toy-prices-lebanon',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/sex-toys-prices-lebanon',
        destination: '/ar/blog/advice/sex-toy-prices-lebanon',
        permanent: true,
      },
      {
        source: '/blog/advice/sex-toys-in-lebanon-certified-quality-safety',
        destination: '/blog/tips/body-safe-sex-toys-materials-standards',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/sex-toys-in-lebanon-certified-quality-safety',
        destination: '/ar/blog/tips/body-safe-sex-toys-materials-standards',
        permanent: true,
      },
      // 1.8.8 (26 Dec 2026): Search Console "Not found (404)" and "Crawled - currently
      // not indexed" lists re-checked; 18 old product and blog URLs still answered 404.
      // Renamed products go to their new slug, retired ones to the nearest product or
      // the category; two old-category URLs now reach the canonical URL in one hop.
      {
        source: '/sex-toys/silicone-anal-plug-lebanon-smooth-beaded-plug-set',
        destination: '/sex-toys/silicone-anal-plug-set-smooth-and-beaded-design',
        permanent: true,
      },
      {
        source: '/sex-toys/3-piece-anal-plug-set-s-m-l-anal-plugs-in-lebanon',
        destination: '/anal-toys/3-piece-anal-plug-set',
        permanent: true,
      },
      {
        source: '/dildos/coocfan-realistic-giant-dildo-in-lebanon-dual-layer-silicone',
        destination: '/sex-toys/coocfan-dildo-lebanon-19-5cm',
        permanent: true,
      },
      {
        source: '/sex-toys/coocfan-realistic-giant-dildo-in-lebanon-dual-layer-silicone',
        destination: '/sex-toys/coocfan-dildo-lebanon-19-5cm',
        permanent: true,
      },
      {
        source: '/sex-toys/lip-style-clitoral-suction-licking-vibrating-stimulator',
        destination: '/sex-toys/lip-style-clitoral-stimulator-vibrator',
        permanent: true,
      },
      {
        source: '/sex-toys/2026-realistic-thrusting-silicone-vibrator-multi-speed-10-mo',
        destination: '/sex-toys/2026-upgraded-realistic-dildo-thrusting-intimate',
        permanent: true,
      },
      {
        source: '/sex-toys/stainless-steel-butt-plug-set-waterproof-metal-plug-with-pul',
        destination: '/sex-toys/stainless-steel-anal-plug-waterproof-metal-butt-plug-with-er',
        permanent: true,
      },
      {
        source: '/sex-toys/2-in-1-thrusting-dildo-vibrator-dual-motor-waterproof-silico',
        destination: '/vibrators/10-mode-thrusting-dildo-vibrator',
        permanent: true,
      },
      {
        source: '/vibrators/rabbit-thrusting-clitoral-licking-vibrator-in-lebanon-3-in-1',
        destination: '/vibrators/3-in-1-tongue-licking-thrusting-vibrator-10-speeds-suction-g',
        permanent: true,
      },
      {
        source: '/male-toys/mens-automatic-thrusting-masturbator-realistic-pocket-pussy',
        destination: '/sex-toys/7-in-1-male-stroker-thrusting-rotating-vibrating-suction-lic',
        permanent: true,
      },
      {
        source: '/male-toys/mens-automatic-thrusting-masturbator-realistic-pocket-pussy-',
        destination: '/sex-toys/7-in-1-male-stroker-thrusting-rotating-vibrating-suction-lic',
        permanent: true,
      },
      {
        source: '/sex-toys/double-ended-flexible-silicone-dildo-40cm-body-safe-silicone',
        destination: '/dildos/realistic-double-ended-silicone-dildo-36cm',
        permanent: true,
      },
      {
        source: '/sex-toys/premium-medical-silicone-realistic-dildo-ultra-soft',
        destination: '/dildos/realcock-premium-realistic-dildo-in-lebanon-hyper-realistic',
        permanent: true,
      },
      {
        source: '/sex-toys/rechargeable-rabbit-vibrator-thrusting-tapping-g-spot-massag',
        destination: '/sex-toys/rabbit-dildo-vibrator-clitoral-g-spot-stimulator-9-vibration',
        permanent: true,
      },
      {
        source: '/sex-toys/dr-hammer-realistic-thrusting-vibrating-dildo-11-inch-liquid',
        destination: '/sex-toys/thrusting-heating-dildo-vibrator-with-remote-control-realist',
        permanent: true,
      },
      {
        source: '/dildos/super-hight-quality-medical-dildo',
        destination: '/dildos',
        permanent: true,
      },
      {
        source: '/dildos/black-dildo-vibrtion',
        destination: '/dildos',
        permanent: true,
      },
      {
        source: '/sex-toys/pluser',
        destination: '/sex-toys',
        permanent: true,
      },
      {
        source: '/blog/advice/breaking-the-routine-ideas-to-revitalize-intimacy',
        destination: '/blog/advice/ideas-to-revitalize-intimacy-lebanon',
        permanent: true,
      },
      {
        source: '/ar/blog/advice/breaking-the-routine-ideas-to-revitalize-intimacy',
        destination: '/ar/blog/advice/ideas-to-revitalize-intimacy-lebanon',
        permanent: true,
      },
      {
        source: '/sex-toys/auxfun-thrusting-machine-6-attachments-adjustable-angles',
        destination: '/sex-machines/auxfun-thrusting-machine-6-attachments-adjustable-angles',
        permanent: true,
      },
      {
        source: '/sex-toys/bdsm-plush-leopard-handcuffs-set-adjustable-furry-wrist-ankl',
        destination: '/bdsm/bdsm-plush-leopard-handcuffs-set-adjustable-furry-wrist-ankl',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      // Only personal or admin responses are forced to `no-store`. Public
      // storefront pages are left to Next.js: the language comes from the URL
      // (`/ar/...`), not a cookie, so they are static/ISR and edge-cached.
      // The three public read-only catalog routes (products, articles,
      // store-settings) set their own `s-maxage` and are excluded: a header
      // set here overrides the one a route handler sends, and until 1.8.5 this
      // rule silently made all three uncacheable, so every page load ran the
      // products function and shipped the full catalog from the origin.
      ...[
        '/checkout/:path*',
        '/orders/:path*',
        '/admin/:path*',
        '/api/:path((?!products|articles|store-settings).*)',
      ].map((source) => ({
        source,
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
          },
          {
            key: 'Pragma',
            value: 'no-cache',
          },
          {
            key: 'Expires',
            value: '0',
          },
        ],
      })),
      // Content-hashed production chunks can be cached immutably. In `next dev`
      // chunk names are NOT hashed (e.g. /_next/static/chunks/app/page.js), so
      // an immutable header there makes browsers keep stale client code and
      // triggers hydration mismatches after every edit. Production only.
      ...(process.env.NODE_ENV === 'production'
        ? [
            {
              source: '/_next/static/:path*',
              headers: [
                {
                  key: 'Cache-Control',
                  value: 'public, max-age=31536000, immutable',
                },
              ],
            },
          ]
        : []),
    ];
  },
};

export default nextConfig;
