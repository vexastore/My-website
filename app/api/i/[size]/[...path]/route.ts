import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { STORE_MEDIA_PATH, THUMB_OBJECT_PATH, THUMB_SIZES, type ThumbSize } from '@/lib/imageVariants';

// Resizes a product picture from the public store-media bucket to one of the
// widths in THUMB_SIZES and returns it as WebP. The response is immutable (the
// object names carry a content hash), so the CDN keeps each variant for a year
// and the function runs only on a miss. Anything outside the two product
// folders, or any other width, is a 404: this is not an open image proxy.
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const IMMUTABLE = 'public, max-age=31536000, s-maxage=31536000, immutable';
const WEBP_QUALITY = 80;

export async function GET(_request: NextRequest, { params }: { params: Promise<{ size: string; path: string[] }> }) {
  const { size, path } = await params;
  const width = Number(size);
  const objectPath = path.join('/');
  if (!(THUMB_SIZES as readonly number[]).includes(width) || !THUMB_OBJECT_PATH.test(objectPath)) {
    return new NextResponse(null, { status: 404 });
  }
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return new NextResponse(null, { status: 503 });

  const source = `${base}${STORE_MEDIA_PATH}${objectPath.split('/').map(encodeURIComponent).join('/')}`;
  let upstream: Response;
  try {
    upstream = await fetch(source, { cache: 'no-store' });
  } catch {
    return new NextResponse(null, { status: 502 });
  }
  if (upstream.status === 404 || upstream.status === 400) {
    return new NextResponse(null, { status: 404, headers: { 'Cache-Control': 'public, s-maxage=60' } });
  }
  if (!upstream.ok) return new NextResponse(null, { status: 502 });

  try {
    const original = Buffer.from(await upstream.arrayBuffer());
    const body = await sharp(original)
      .rotate()
      .resize(width as ThumbSize, width as ThumbSize, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toBuffer();
    return new NextResponse(new Uint8Array(body), {
      headers: {
        'Content-Type': 'image/webp',
        'Content-Length': String(body.length),
        'Cache-Control': IMMUTABLE,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new NextResponse(null, { status: 502 });
  }
}
