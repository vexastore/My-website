import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CARD_THUMB, SMALL_THUMB, THUMB_OBJECT_PATH, THUMB_SIZES, thumbUrl } from '../lib/imageVariants.ts';

// Release 1.8.7: product pictures are 800 px files in the public store-media
// bucket. Cards, gallery strips and cart lines now load a resized variant from
// /api/i/{size}/... which the CDN keeps for a year, instead of pulling the
// full file from Supabase on every page view (12 GB of cached egress in
// December 2026 against a 5 GB free allowance).

const BUCKET = 'https://sneihqexrinsjtzazbus.supabase.co/storage/v1/object/public/store-media/';

test('bucket URLs are rewritten to the resize route for both product folders', () => {
  assert.equal(thumbUrl(`${BUCKET}legacy/products/abc-123.webp`, CARD_THUMB), '/api/i/480/legacy/products/abc-123.webp');
  assert.equal(
    thumbUrl(`${BUCKET}products/0d07a5d6-c2f3-4b98-af84-c6822974e17b/main.webp`, SMALL_THUMB),
    '/api/i/192/products/0d07a5d6-c2f3-4b98-af84-c6822974e17b/main.webp',
  );
});

test('anything that is not a product object in the bucket is left alone', () => {
  assert.equal(thumbUrl('', CARD_THUMB), '');
  assert.equal(thumbUrl(undefined, CARD_THUMB), '');
  assert.equal(thumbUrl('/api/img/abc', CARD_THUMB), '/api/img/abc');
  assert.equal(thumbUrl('https://images.unsplash.com/photo.jpg', CARD_THUMB), 'https://images.unsplash.com/photo.jpg');
  assert.equal(thumbUrl(`${BUCKET}banners/hero.webp`, CARD_THUMB), `${BUCKET}banners/hero.webp`);
  assert.equal(thumbUrl(`${BUCKET}legacy/products/../../secret.webp`, CARD_THUMB), `${BUCKET}legacy/products/../../secret.webp`);
});

test('the resize route accepts only the whitelisted widths and object paths', () => {
  assert.deepEqual([...THUMB_SIZES], [192, 480]);
  assert.ok(THUMB_OBJECT_PATH.test('legacy/products/7f4f860c-c65b-5491-8e8e-681a0e06a59d-9cd9c05fe108bdfc.webp'));
  assert.ok(!THUMB_OBJECT_PATH.test('legacy/products/x.svg'));
  assert.ok(!THUMB_OBJECT_PATH.test('products/not-a-uuid/x.webp'));
  assert.ok(!THUMB_OBJECT_PATH.test('legacy/products/a/b.webp'));
  const route = fs.readFileSync(new URL('../app/api/i/[size]/[...path]/route.ts', import.meta.url), 'utf8');
  assert.ok(route.includes("'public, max-age=31536000, s-maxage=31536000, immutable'"), 'variants are cached for a year');
  assert.ok(route.includes('THUMB_OBJECT_PATH.test(objectPath)'), 'route checks the object path');
});

test('cards, gallery strip and cart lines use the variants, the product hero image stays full size', () => {
  const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
  assert.ok(read('../src/components/ProductCard.tsx').includes('thumbUrl(imgSrc, CARD_THUMB)'));
  const page = read('../src/components/ProductPage.tsx');
  assert.ok(page.includes('<ProductThumb src={img} size={SMALL_THUMB}'), 'gallery strip uses the small variant');
  assert.ok(page.includes('src={selectedImg}'), 'main product image is still the original');
  for (const file of ['Navbar', 'Checkout', 'MyOrders']) {
    assert.ok(read(`../src/components/${file}.tsx`).includes('size={SMALL_THUMB}'), `${file} uses the small variant`);
  }
  const api = read('../app/api/products/route.ts');
  assert.ok(api.includes('fetchProductsServer()'), 'products API reads through the shared data cache');
  assert.ok(!api.includes('fetchPublishedProducts'), 'no direct Supabase read on every CDN miss');
});
