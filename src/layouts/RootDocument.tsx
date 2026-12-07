import type { Metadata } from 'next';
import MetaPixel from '@/src/components/MetaPixel';
import { Analytics } from '@vercel/analytics/next';
import type { StoreLocale } from '@/lib/storeLocaleShared';
import { SOCIAL_PROFILE_URLS } from '@/lib/socialProfiles';

/**
 * The `<html>` document shared by the two root layouts.
 *
 * English pages live under `app/(en)` and Arabic pages under `app/(ar)/ar`.
 * Each route group has its own root layout so the server can emit the right
 * `lang` and `dir` on `<html>` from the URL alone; no page reads a cookie,
 * which keeps every public page static and CDN-cacheable.
 */

const BASE = 'https://vexatoys.com';
/** Same number as the WhatsApp links and the Business Profile. */
const STORE_PHONE = '+961 76 730 767';
const STORE_WHATSAPP = 'https://wa.me/96176730767';

const baseMetadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'Luxury Sex Toys in Lebanon | Vexa Toys',
    template: '%s | Vexa Toys Lebanon',
  },
  description: 'Luxury sex toys in Lebanon, curated for quality. Premium vibrators, dildos & lingerie. Discreet same-day delivery, cash on delivery.',
  keywords: 'luxury sex toys lebanon, sex toys in lebanon, premium vibrators lebanon, high-end adult toys lebanon, designer lingerie beirut, luxury intimacy lebanon, curated sex toys lebanon, premium dildos lebanon, vexa toys, ألعاب جنسية فاخرة لبنان, لانجري فاخر بيروت',
  authors: [{ name: 'Vexa Toys Lebanon' }],
  creator: 'Vexa Toys',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'ar_LB',
    url: BASE,
    siteName: 'Vexa Toys Lebanon',
    title: 'Luxury Sex Toys in Lebanon | Vexa Toys',
    description: 'Luxury sex toys in Lebanon, curated for quality. Premium vibrators, dildos & lingerie. Discreet same-day delivery, cash on delivery.',
    images: [{ url: `${BASE}/opengraph.jpg`, width: 1200, height: 630, alt: 'Vexa Toys Lebanon, Sex Toys & Lingerie' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@vexatoys',
    images: [`${BASE}/opengraph.jpg`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  // Google Merchant Center domain verification (20 Nov 2026). Search Console
  // is verified separately; keep this tag or the Merchant Center claim lapses.
  verification: { google: '2RvVW58INu-IGaDumjtdQXGjxnbO_WF3EGlXpO0URf0' },
  // Trustprofile webshop claim (7 Dec 2026, release 1.8.3): proves ownership of vexatoys.com for the
  // trustprofile.com listing. Keep it or the claim lapses. `other` is for plain <meta name=...> tags;
  // never put the adult rating tag here (see the note below).
  other: { 'tp-claim': 'f793f25be6138a' },
  // No `rating: adult` meta tag (removed 4 Dec 2026, release 1.8.2). Google filters every page that
  // carries it under SafeSearch regardless of content, and the site-wide tag hid the home page, blog
  // and policies too: the site was absent even for the query "vexatoys". Google classifies explicit
  // pages on its own, as it does for every competitor (none of them use the tag). Do not add it back
  // site-wide; if it is ever wanted, it belongs on explicit product pages only.
};

export function rootMetadata(locale: StoreLocale): Metadata {
  if (locale === 'en') return baseMetadata;
  return {
    ...baseMetadata,
    title: { default: 'متجر ألعاب زوجية في لبنان | Vexa Toys', template: '%s | متجر فيكسا لبنان' },
    openGraph: { ...baseMetadata.openGraph, locale: 'ar_LB', alternateLocale: 'en_US', url: `${BASE}/ar` },
  };
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    // OnlineStore is an Organization subtype, so the WebSite publisher link
    // and Google's Organization markup still resolve. Name, phone and service
    // area match every directory listing exactly; sameAs lists the store's own
    // public profiles (lib/socialProfiles.ts) so Google ties them to this entity.
    { '@type': 'OnlineStore', '@id': `${BASE}/#organization`, name: 'Vexa Toys', alternateName: 'Vexa Toys Lebanon',
      url: BASE, logo: `${BASE}/vexa-logo.png`, image: `${BASE}/opengraph.jpg`,
      sameAs: SOCIAL_PROFILE_URLS,
      description: 'Online sex shop for Lebanon: sex toys, vibrators, dildos and lingerie with plain sealed packaging, delivery across Lebanon and cash on delivery.',
      telephone: STORE_PHONE,
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: STORE_PHONE,
        url: STORE_WHATSAPP, availableLanguage: ['en', 'ar'], areaServed: 'LB' },
      address: { '@type': 'PostalAddress', addressCountry: 'LB' },
      areaServed: { '@type': 'Country', name: 'Lebanon' },
      currenciesAccepted: 'USD', paymentAccepted: 'Cash on delivery', priceRange: '$$' },
    { '@type': 'WebSite', '@id': `${BASE}/#website`, name: 'Vexa Toys', alternateName: 'Vexa Toys Lebanon', url: BASE,
      inLanguage: ['en', 'ar'], publisher: { '@id': `${BASE}/#organization` } },
  ],
};

export function RootDocument({ locale, children }: { locale: StoreLocale; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {process.env.NEXT_PUBLIC_SUPABASE_URL ? <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} /> : null}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#050101]">
        {children}
        <MetaPixel />
        <Analytics />
      </body>
    </html>
  );
}
