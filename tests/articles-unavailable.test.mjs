import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

// 1.8.10: during the December 2026 Supabase restriction the article reader
// returned [] on a 402, unstable_cache stored the empty list, and every blog
// article URL became a cached 404. A failed read must throw so the pages
// answer 5xx (kept by Google) instead of 404 (dropped by Google).
test('a failed articles read throws instead of returning an empty list', async () => {
  const src = await read('lib/fetchArticles.ts');
  assert.match(src, /export class ArticlesUnavailableError extends Error/);
  assert.match(src, /if \(!response\.ok\) \{\s*(\/\/[^\n]*\n\s*)*throw new ArticlesUnavailableError/);
  assert.match(src, /if \(!base \|\| !key\) throw new ArticlesUnavailableError/);
  assert.doesNotMatch(src, /return \[\];/, 'readArticles must never hand an empty list to the cache on failure');
  assert.doesNotMatch(src, /catch \(err\)/, 'a network failure must propagate like a bad status');
});

test('the poisoned articles cache entry is retired by a new key part', async () => {
  const src = await read('lib/fetchArticles.ts');
  assert.match(src, /unstable_cache\(readArticles, \[CACHE_KEYS\.ARTICLES, 'fail-loud'\]/);
});

test('the sitemap stays up without article entries while articles are unavailable', async () => {
  const src = await read('app/sitemap.ts');
  assert.match(src, /fetchBlogPostsServer\(\)\.catch\(\(\) => \[\]\)/);
});

test('the article page still 404s only for a slug the readable list lacks', async () => {
  const src = await read('src/routes/blogArticle.tsx');
  assert.match(src, /const post = await fetchBlogPostServer\(slug\);\s*if \(!post \|\| post\.categorySlug !== blogCategory\) notFound\(\);/);
  assert.doesNotMatch(src, /catch/, 'the page must not swallow ArticlesUnavailableError into a 404');
});
