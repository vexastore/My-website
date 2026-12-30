import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('homepage targets "sex toys lebanon" with one title, description and hero heading', async () => {
  const home = await read('src/routes/home.tsx');

  assert.match(home, /SEO_TITLE = 'Sex Toys in Lebanon \| Discreet Adult Toys \| Vexa Toys'/);
  assert.match(home, /Shop sex toys in Lebanon at Vexa Toys\./);
  assert.match(home, /HERO_HEADING_EN = 'Vexa Toys \| Discreet Adult Store in Lebanon'/);
  assert.match(home, /title: \{ absolute: title \}/);
  assert.match(home, /pageAlternates\('\/', locale\)/);
  // The homepage ships lightweight cards, not the full catalog, and no appended SEO layer.
  assert.match(home, /allProducts\.map\(toCardProduct\)/);
  assert.doesNotMatch(home, /seoContent=/);
});

test('shared catalog hero splits a page-specific heading into two lines', async () => {
  const hero = await read('src/components/HeroSection.tsx');
  const productList = await read('src/components/ProductList.tsx');

  assert.match(hero, /interface HeroSectionProps[\s\S]*heading\?: string/);
  assert.match(hero, /splitHeroHeading\(heading \|\| 'Vexa Toys \| Discreet Adult Store in Lebanon'\)/);
  assert.match(hero, /<h1[\s\S]*aria-label=\{\[heroHeading\.primary, heroHeading\.secondary\]/);
  assert.match(productList, /activeCategory[\s\S]*getCategoryTitle\(activeCategory/);
  assert.match(productList, /<HeroSection[\s\S]*?heading=\{pageHeading\}[\s\S]*?isHome=\{isHome\}[\s\S]*?\/>/);
});

test('adult-toys has persistent crawlable navigation and homepage has descriptive self-link text', async () => {
  const navbar = await read('src/components/Navbar.tsx');
  const footer = await read('src/components/SiteFooter.tsx');
  const app = await read('src/App.tsx');

  assert.match(navbar, /href=\{localizeHref\('\/adult-toys'\)\}[\s\S]*All Adult Toys/);
  assert.match(footer, /slug: 'adult-toys'[\s\S]*en: 'Adult Toys Lebanon'/);
  assert.match(footer, /href=\{localizeHref\('\/'\)\}[\s\S]*Sex toys in Lebanon, delivered discreetly/);
  // The storefront shell renders the shared footer, so every view and every SiteFrame page carries these links.
  assert.match(app, /<SiteFooter \/>/);
});

test('category navigation performs a real Next route transition', async () => {
  const context = await read('src/context/ShopContext.tsx');

  assert.match(context, /import \{ useRouter \} from 'next\/navigation'/);
  assert.match(context, /router\.push\(localizePath\(catPath, language\)\);[\s\S]*return;/);
  assert.doesNotMatch(context, /window\.history\.pushState\(null, '', catPath\)/);
});

test('published category SEO copy is normalized to the current brand', async () => {
  const categories = await read('lib/fetchCategories.ts');

  // Both the legacy "Vexa Store" brand and the lowercase "Vexa toys" casing are normalized.
  assert.match(categories, /value\.replace\(\/vexa\\s\+\(store\|toys\)\/gi, 'Vexa Toys'\)/);
  assert.match(categories, /seoTitleEn: categoryCopy\(row\.seo_title_en\)/);
  assert.match(categories, /seoDescriptionEn: categoryCopy\(row\.seo_description_en\)/);
});

test('about route keeps one primary page heading for sitemap-wide SEO validation', async () => {
  const about = await read('src/components/About.tsx');

  assert.match(about, /<h1 className="text-3xl/);
  assert.match(about, /<\/h1>/);
});

test('about story links the home page by brand name and makes no product-count claim', async () => {
  const about = await read('src/components/About.tsx');

  // Brand-name anchors to the home page in both languages, inside the story copy (1.8.11).
  assert.match(about, /<a href=\{localizeHref\('\/'\)\} className=\{storyLink\}>Vexa Toys home page<\/a>/);
  assert.match(about, /<a href=\{localizeHref\('\/'\)\} className=\{storyLink\}>الصفحة الرئيسية لفيكسا تويز<\/a>/);
  assert.doesNotMatch(about, /className=\{storyLink\}>sex toys in Lebanon<\/a>/, 'no exact-match anchor to the home page');
  // Category names link to their own pages.
  for (const slug of ['vibrators', 'dildos', 'lingerie', 'bdsm', 'male-toys']) {
    assert.match(about, new RegExp(`localizeHref\\('/${slug}'\\)`), slug);
  }
  // 167 products are published; "200+" was false and counts are not claimed anywhere on the site.
  assert.doesNotMatch(about, /200\+|أكثر من 200|top international brands/);
});

test('hero H1 keeps a space between its two lines in the raw text', async () => {
  const hero = await read('src/components/HeroSection.tsx');

  // Without it, text extraction reads "DILDOSIN LEBANON" / "LEBANONDISCREET ADULT TOYS".
  assert.match(hero, /<span className="block text-white">\{heroHeading\.secondary \? `\$\{heroHeading\.primary\} ` : heroHeading\.primary\}<\/span>/);
});
