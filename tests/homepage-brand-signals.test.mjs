import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { splitArabicHeroHeading, splitHeroHeading } from '../src/utils/heroHeading.ts';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

// 1.8.11: after the December 2026 paid-link episode (305 posts anchored on the
// exact phrase) the homepage leads with the brand. The query stays in the
// title, description and intro; the H1 and our own anchors stop repeating it.
test('the hero H1 leads with the brand and splits into two lines', async () => {
  const home = await read('src/routes/home.tsx');
  assert.match(home, /HERO_HEADING_EN = 'Vexa Toys \| Discreet Adult Store in Lebanon'/);
  assert.match(home, /HERO_HEADING_AR = 'فيكسا تويز \| متجر سري للكبار في لبنان'/);
  assert.deepEqual(splitHeroHeading('Vexa Toys | Discreet Adult Store in Lebanon'), { primary: 'VEXA TOYS', secondary: 'DISCREET ADULT STORE IN LEBANON' });
  assert.deepEqual(splitArabicHeroHeading('فيكسا تويز | متجر سري للكبار في لبنان'), { primary: 'فيكسا تويز', secondary: 'متجر سري للكبار في لبنان' });
  // The query itself stays where it belongs.
  assert.match(home, /SEO_TITLE = 'Sex Toys in Lebanon \| Discreet Adult Toys \| Vexa Toys'/);
  const hero = await read('src/components/HeroSection.tsx');
  assert.match(hero, /intro:\s*'Vexa Toys sells sex toys in Lebanon online:/);
  assert.doesNotMatch(hero, /eyebrow: 'Discreet adult store, Lebanon'/, 'the eyebrow no longer paraphrases the H1');
});

test('the homepage says who we are with facts that match the policy pages', async () => {
  const who = await read('src/components/WhoWeAreSection.tsx');
  assert.match(who, /Vexa Toys: a Lebanese online store for adults/);
  assert.match(who, /run from Beirut/);
  assert.match(who, /Same day in Beirut and its suburbs, 24 to 72 hours elsewhere/);
  assert.match(who, /Pay the courier in USD or LBP/);
  assert.match(who, /Unopened items can be returned within 7 days/);
  assert.match(who, /localizeHref\('\/about'\)/);
  assert.doesNotMatch(who, /\d{3,}\+|founded in|since 20\d\d|customers trust|#1/i, 'no counts, founding claims or superlatives');
  const list = await read('src/components/ProductList.tsx');
  assert.match(list, /<AssuranceSection \/>\s*<WhoWeAreSection \/>\s*<HomeReviewsSection \/>\s*<BuyingGuideBanner \/>/, 'both blocks sit in the home-only branch after the assurances');
});

test('the reviews block shows only approved reviews and nothing when there are none', async () => {
  const reviews = await read('lib/productReviews.ts');
  assert.match(reviews, /export async function fetchRecentApprovedReviews/);
  const start = reviews.indexOf('export async function fetchRecentApprovedReviews');
  const block = reviews.slice(start, reviews.indexOf('export const fetchRecentReviewsServer'));
  assert.ok(block.includes("searchParams.set('status', 'eq.approved')"), 'strict status filter');
  assert.match(reviews, /unstable_cache\(\s*\(\) => fetchRecentApprovedReviews\(6\),\s*\[CACHE_KEYS\.REVIEWS, 'recent'\],\s*\{ revalidate: 1800/);
  const section = await read('src/components/HomeReviewsSection.tsx');
  assert.match(section, /if \(reviews\.length === 0\) return null;/);
  assert.doesNotMatch(section, /AggregateRating|ratingValue|reviewCount/, 'no aggregate claims on the homepage');
  assert.match(section, /review\.verified && \(/, 'verified badge only for verified purchases');
  const home = await read('src/routes/home.tsx');
  assert.match(home, /const recent = await fetchRecentReviewsServer\(\);/);
  assert.match(home, /productHref: canonicalProductPath\(product\)/);
  assert.match(home, /homeReviews=\{homeReviews\}/);
  const context = await read('src/context/ShopContext.tsx');
  assert.match(context, /seoHeading, categoryEditorial, homeReviews,/);
});

test('the footer links the store profiles the schema already lists as sameAs', async () => {
  const footer = await read('src/components/SiteFooter.tsx');
  assert.match(footer, /import \{ SOCIAL_PROFILES \} from '@\/lib\/socialProfiles'/);
  assert.match(footer, /SOCIAL_PROFILES\.filter\(\(profile\) => profile\.name !== 'about\.me'\)\.map/);
  assert.match(footer, /rel="noopener noreferrer me"/);
});

test('our own anchors to the home page carry the brand, not the query (About page)', async () => {
  const about = await read('src/components/About.tsx');
  assert.match(about, /'Browse the Vexa Toys shop'/);
  assert.match(about, /className=\{storyLink\}>Vexa Toys home page<\/a>/);
  assert.match(about, /className=\{storyLink\}>الصفحة الرئيسية لفيكسا تويز<\/a>/);
  assert.doesNotMatch(about, /className=\{storyLink\}>sex toys in Lebanon<\/a>/);
  assert.doesNotMatch(about, /'Browse sex toys in Lebanon'/);
});
