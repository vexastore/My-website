-- Vexa Toys: add the Instagram and Facebook sellers section to the
-- "Sex Shop in Beirut or Online Store" article (release 1.8.4, 8 Dec 2026)
--
-- Why: the Google AI Overview for "sex toys in Lebanon" describes the market as
-- mostly Instagram and Facebook pages with courier delivery. The site had a
-- shop-versus-online comparison but nothing on the channel most people actually
-- use, and the owner asked for a "how buying works" piece. A new article would
-- be the fourth on where to buy (hub, step-by-step, shop-vs-online); the section
-- belongs in the comparison instead. Title, excerpt and SEO fields widen to the
-- three channels. The slug does not change, so no redirect is needed.
--
-- Markdown matches lib/blogContent.ts: "## " heading, bold labels, links.
-- Guarded by the md5 of the 8 Dec rows: does nothing if the article was edited
-- since. Safe to rerun (the second run finds a different md5 and skips).

BEGIN;

UPDATE public.articles SET
  content_en = replace(replace(content_en, '## When a physical shop still makes sense', $en$## The third option: Instagram and Facebook sellers

Most sex toys in Lebanon are not sold through a shop or a website at all. They are sold from Instagram and Facebook pages: a grid of product photos, a price in the caption or on request, and an order placed by direct message or WhatsApp. It is the most common way people buy here, so it deserves the same comparison.

**Privacy.** A direct message is private, but it is tied to your account. Following the page, liking a post or messaging it leaves a trace on your profile that a website order does not. An order on a store site needs a delivery name and a phone number, nothing more.

**Information.** A caption rarely states the material, the dimensions, the charging type or how to clean the product. You have to ask, and the answer depends on who is replying that day. A product page carries those details whether or not anyone is online.

**Price.** Often lower on paper, because a page has no site, no policy pages and no returns to fund. The products are usually the same imports, so compare the brand and the material, not only the number.

**Returns and recourse.** A page can change its name, stop answering or disappear. There is rarely a written returns policy, and the only record of your order is the chat. A store site publishes its [returns policy](/returns) and keeps an order record you can refer to.

**Speed.** About the same. Most pages use the same couriers and cash on delivery as the online stores do.

Winner: online store for information and recourse. An Instagram seller makes sense when a page you already trust has the exact product in stock and you are comfortable ordering by chat. Some pages are the social front of a real store with a website; when the page links to a site with written policies, you get both.

## When a physical shop still makes sense$en$), 'deciding between two very different experiences: walking into a physical shop, or ordering from an online store like Vexa Toys.', 'deciding between three very different experiences: walking into a physical shop, messaging an Instagram seller, or ordering from an online store like Vexa Toys.'),
  content_ar = replace(replace(content_ar, '## متى يبقى المحل الفعلي منطقياً', $ar$## الخيار الثالث: بائعو إنستغرام وفيسبوك

معظم الألعاب الجنسية في لبنان لا تُباع عبر محل أو موقع أصلاً، بل عبر صفحات إنستغرام وفيسبوك: شبكة من صور المنتجات، وسعر في التعليق أو عند الطلب، وطلب يُرسل برسالة خاصة أو عبر واتساب. إنها الطريقة الأكثر شيوعاً للشراء هنا، لذلك تستحق المقارنة نفسها.

**الخصوصية.** الرسالة الخاصة سرية، لكنها مرتبطة بحسابك. متابعة الصفحة أو الإعجاب بمنشور أو مراسلتها تترك أثراً على حسابك لا يتركه الطلب من موقع. الطلب من متجر إلكتروني يحتاج اسماً للتوصيل ورقم هاتف لا أكثر.

**المعلومات.** نادراً ما يذكر التعليق المادة أو الأبعاد أو طريقة الشحن أو كيفية التنظيف. عليك أن تسأل، والجواب يعتمد على من يرد في ذلك اليوم. أما صفحة المنتج فتحمل هذه التفاصيل سواء كان أحد متصلاً أم لا.

**السعر.** غالباً أقل على الورق، لأن الصفحة بلا موقع ولا صفحات سياسات ولا استرجاع تموّله. المنتجات عادةً الواردات نفسها، فقارن العلامة والمادة لا الرقم وحده.

**الاسترجاع والمرجعية.** قد تغيّر الصفحة اسمها أو تتوقف عن الرد أو تختفي. نادراً ما توجد سياسة استرجاع مكتوبة، والسجل الوحيد لطلبك هو المحادثة. المتجر الإلكتروني ينشر [سياسة الاسترجاع](/ar/returns) ويحتفظ بسجل للطلب يمكنك الرجوع إليه.

**السرعة.** متقاربة. تستخدم معظم الصفحات شركات التوصيل نفسها والدفع عند الاستلام كما تفعل المتاجر الإلكترونية.

الفائز: المتجر الإلكتروني في المعلومات والمرجعية. بائع إنستغرام منطقي حين تملك صفحة تثق بها المنتج المطلوب متوفراً وكنت مرتاحاً للطلب عبر المحادثة. بعض الصفحات هي الواجهة الاجتماعية لمتجر حقيقي له موقع؛ حين تربط الصفحة بموقع له سياسات مكتوبة، تحصل على الاثنين.

## متى يبقى المحل الفعلي منطقياً$ar$), 'يقررون بين تجربتين مختلفتين تماماً: دخول محل فعلي، أو الطلب من متجر أونلاين مثل فيكسا تويز.', 'يقررون بين ثلاث تجارب مختلفة تماماً: دخول محل فعلي، أو مراسلة بائع على إنستغرام، أو الطلب من متجر أونلاين مثل فيكسا تويز.'),
  title_en = 'Sex Shop in Beirut, Instagram Seller or Online Store: Where to Buy Discreetly in Lebanon',
  title_ar = 'محل جنسي في بيروت أم بائع إنستغرام أم متجر أونلاين: أين تشتري بسرية في لبنان',
  excerpt_en = 'Walking into a sex shop in Beirut, ordering from an Instagram seller, or buying from an online adult store in Lebanon: an honest comparison on privacy, information, price, returns and speed.',
  excerpt_ar = 'دخول محل جنسي في بيروت أو الطلب من بائع إنستغرام أو الشراء من متجر للكبار أونلاين في لبنان: مقارنة صادقة في الخصوصية والمعلومات والسعر والاسترجاع والسرعة.',
  seo_title_en = 'Sex Shop vs Instagram Seller vs Online Store | Vexa Toys',
  seo_title_ar = 'محل جنسي أم بائع إنستغرام أم متجر أونلاين في لبنان | Vexa Toys',
  seo_description_en = 'Sex shop in Beirut, Instagram seller or online store in Lebanon? An honest comparison of privacy, product information, prices, returns and delivery speed.',
  seo_description_ar = 'محل جنسي في بيروت أم بائع إنستغرام أم متجر أونلاين في لبنان؟ مقارنة صادقة في الخصوصية ومعلومات المنتج والأسعار والاسترجاع وسرعة التوصيل.',
  read_time_minutes = 4,
  read_time_seconds = 240,
  updated_at = now()
WHERE slug = 'sex-shop-beirut-vs-online'
  AND status = 'published'
  AND md5(content_en) = '93f79e4cece06bbdff7e315cbd9510a0'
  AND md5(content_ar) = '8b04dd455de7f0cf941588ead5cb4cf8';

-- Verification: one row, nine "## " headings in each language, new title.
SELECT slug, title_en, updated_at,
  (length(content_en) - length(replace(content_en, E'\n## ', ''))) / length(E'\n## ') AS en_h2,
  (length(content_ar) - length(replace(content_ar, E'\n## ', ''))) / length(E'\n## ') AS ar_h2
FROM public.articles WHERE slug = 'sex-shop-beirut-vs-online';

COMMIT;
