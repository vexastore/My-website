import { NextResponse } from 'next/server';
import { fetchProductsServer } from '@/lib/fetchProducts';

// Every full page load calls this route for the whole catalog (about 730 KB).
// Until 1.8.5 it was served with no-store, so each call ran the function and
// sent the payload from the origin: that is what exhausted the Hobby plan's
// origin-transfer cap in November 2026. The CDN now keeps the response for the
// same five minutes the SEO pages use (s-maxage), serving a stale copy while it
// refreshes in the background. Vercel strips s-maxage before the browser sees
// the header, so the browser itself still asks the CDN every time.
// `force-dynamic` keeps the route out of the static build; the function only
// runs on a CDN miss. Since 1.8.7 a miss reads the catalog through the same
// shared five-minute data cache as the pages (fetchProductsServer), so the
// CDN regions together cost one Supabase read per five minutes instead of one
// read per region per miss; that read was most of the plan's uncached egress.
export const dynamic = 'force-dynamic';
const PRODUCTS_CACHE_CONTROL = 'public, s-maxage=300, stale-while-revalidate=600';
export async function GET() {
  try {
    const products = await fetchProductsServer();
    return NextResponse.json(products, {
      headers: { 'Cache-Control': PRODUCTS_CACHE_CONTROL },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to load products' }, { status: 500 });
  }
}
