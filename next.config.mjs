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
