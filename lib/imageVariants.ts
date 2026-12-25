/**
 * Product image variants.
 *
 * Every product picture lives in the public `store-media` bucket as an
 * 800 px WebP of about 44 KB. Until release 1.8.7 each card, gallery thumbnail
 * and cart line loaded that full file straight from Supabase, which is what
 * exhausted the free plan's 5 GB of cached egress in December 2026.
 *
 * `thumbUrl` rewrites a bucket URL to the site's own resize route
 * (/api/i/{size}/{object path}). That route shrinks the picture once per size
 * and the CDN keeps the result for a year, so Supabase is asked for the
 * original only on a cache miss instead of on every page view. Any URL that
 * is not a bucket object is returned unchanged.
 */

export const STORE_MEDIA_PATH = '/storage/v1/object/public/store-media/';

/** Width in pixels of the variants the resize route will produce. */
export const THUMB_SIZES = [192, 480] as const;
export type ThumbSize = (typeof THUMB_SIZES)[number];

/** Card images: up to 4 columns on desktop, 2 on phones. */
export const CARD_THUMB: ThumbSize = 480;
/** Gallery strip, cart drawer, checkout and order lines (64 to 112 CSS px). */
export const SMALL_THUMB: ThumbSize = 192;

/** Object paths the resize route accepts: the two product folders only. */
export const THUMB_OBJECT_PATH = /^(legacy\/products|products\/[0-9a-f-]{36})\/[A-Za-z0-9._-]+\.(webp|jpe?g|png)$/i;

export function thumbUrl(url: string | undefined | null, size: ThumbSize): string {
  if (!url) return '';
  if (!url.startsWith('https://')) return url;
  const at = url.indexOf(STORE_MEDIA_PATH);
  if (at < 0) return url;
  const objectPath = url.slice(at + STORE_MEDIA_PATH.length);
  let decoded: string;
  try { decoded = decodeURIComponent(objectPath); } catch { return url; }
  if (!THUMB_OBJECT_PATH.test(decoded)) return url;
  return `/api/i/${size}/${objectPath}`;
}
