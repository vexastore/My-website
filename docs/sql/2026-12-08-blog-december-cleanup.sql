-- Vexa Toys: retire the three December blog posts that duplicate existing
-- articles and compete with the home page (release 1.8.4, 8 Dec 2026)
--
-- Three posts were published straight into the articles table on 2 and 3 Dec,
-- outside this repository: no markdown headings, categories ("Education",
-- "Guides") that the storefront does not know, and two titles that start with
-- the exact phrase the home page targets. Each duplicates a post that already
-- ranks:
--   sex-toys-lebanon-buying-guid               -> hub sex-toys-in-lebanon-guide
--   sex-toys-prices-lebanon                    -> sex-toy-prices-lebanon (9 Nov)
--   sex-toys-in-lebanon-certified-quality-safety -> replaced by a rewritten
--     body-safe materials guide under Tips & Care (new slug below), without the
--     "certified" claim the hub article itself warns against, with headings,
--     and without the money phrase in the title.
-- Release 1.8.4 carries 301 redirects for the three URLs in both languages.
--
-- RUN ORDER: merge and deploy 1.8.4 first, then run this file right away. The
-- redirect to the new slug returns 404 until the insert below has run, and the
-- articles cache refreshes within five minutes.
--
-- Guarded: the retirements only touch rows that are still published; the insert
-- does nothing if the slug exists. Safe to rerun.

BEGIN;

UPDATE public.articles SET status = 'archived', updated_at = now()
WHERE slug IN ('sex-toys-lebanon-buying-guid', 'sex-toys-prices-lebanon', 'sex-toys-in-lebanon-certified-quality-safety')
  AND status = 'published';

INSERT INTO public.articles (
  id, legacy_id, slug, title_en, title_ar, excerpt_en, excerpt_ar, content_en, content_ar,
  category_en, category_ar, read_time_minutes, read_time_seconds, status,
  seo_title_en, seo_title_ar, seo_description_en, seo_description_ar,
  published_at, created_at, updated_at
)
SELECT
  gen_random_uuid(),
  'blog:body-safe-sex-toys-materials-standards',
  'body-safe-sex-toys-materials-standards',
  'How to Tell if a Sex Toy Is Body-Safe: Materials, ISO 3533 and CE Marks',
  'كيف تعرف أن اللعبة الجنسية آمنة للجسم: المواد ومعيار ISO 3533 وعلامة CE',
  'Not every sex toy sold in Lebanon is safe to use. A practical checklist: which materials are body-safe, which to avoid, what ISO 3533, CE, RoHS and REACH actually mean, and the questions to ask a seller before you pay.',
  'ليست كل لعبة جنسية تُباع في لبنان آمنة للاستخدام. قائمة عملية: أي المواد آمنة للجسم وأيها تتجنبها، وما تعنيه فعلاً معايير ISO 3533 وCE وRoHS وREACH، والأسئلة التي تطرحها على البائع قبل الدفع.',
  $en$The market for sex toys in Lebanon mixes imported originals, grey imports and copies, and the listing rarely tells you which is which. The good news is that you do not need a laboratory to judge a product. Material, finish, smell and the honesty of the seller's information tell you most of what you need to know. This guide gives the checklist, then explains what the standards printed on boxes actually mean.

## Why the material matters more than the brand

A sex toy touches mucous membranes, which absorb what they contact faster than skin does. Two things follow. First, porous materials hold moisture and bacteria in microscopic pockets that soap cannot reach, so they can never be fully cleaned. Second, softeners added to cheap plastics to make them squishy can leach out over time. A non-porous, stable material avoids both problems, whatever the name on the box.

## Materials that are body-safe

- **Silicone.** Non-porous, stable, easy to clean with soap and water or by boiling (for toys without electronics). The standard for most [vibrators](/vibrators) and [dildos](/dildos). Use a water-based lubricant with it; silicone lubricant can damage the surface.
- **Stainless steel.** Non-porous, heavy, holds heat or cold, cleans with any method.
- **Borosilicate glass.** Non-porous and rigid. Check for chips before each use.
- **ABS plastic.** A hard, non-porous plastic used for the bodies of many vibrators and bullets. Fine when smooth and unscented.

## Materials to avoid or treat with care

- **Jelly, "jelly rubber" and PVC.** Soft, cheap, often strongly scented. Porous, and the softeners used are the ones the EU restricts under REACH. If you already own one, use a condom over it and replace it.
- **TPE and TPR.** Common in realistic skin-like toys and [male masturbators](/masturbators). Softer and more lifelike than silicone, but porous. Acceptable with condoms, careful drying and a shorter life; not acceptable to share.
- **Anything unnamed.** A listing that says only "soft material" or "medical grade" with no material named is telling you something.

## The five-minute check before you pay

1. **The material is named.** Silicone, steel, glass or ABS, stated on the product page or box.
2. **No strong chemical smell.** Body-safe silicone has almost no smell. A sweet or plastic odour means softeners.
3. **A smooth, seamless finish.** Moulding seams and rough edges trap bacteria and irritate.
4. **A flared base on anything anal.** This is a design rule, not a material one, and it matters as much.
5. **Charging and cleaning instructions in writing.** A seller who cannot tell you how to clean a toy has not read the box either.

## What the standards on the box mean

**ISO 3533:2021** is the international standard written specifically for sex toys: design, materials, instructions and risk reduction for products that contact the genitals or the anus. Few manufacturers reference it yet. If a brand does, that is a good sign; if it does not, that says nothing either way.

**CE marking** means the manufacturer declares the product meets the EU rules that apply to it. For an electronic toy that is electrical safety and electromagnetic compatibility, not the material touching your body. CE is a self-declaration, not an independent test, and the mark is easy to print on a copy.

**RoHS** restricts hazardous substances such as lead and cadmium in electronics. Relevant to the circuit board and battery of a rechargeable vibrator, not to the silicone.

**REACH** is the EU chemicals regulation. It is the rule that limits phthalate softeners in consumer products, which is why jelly toys are the ones to worry about.

**ISO 9001** is a quality-management certificate for a factory's processes. It says the factory has procedures, not that any particular product is safe.

None of these marks replaces the checklist above. A silicone toy with no CE mark is safer than a jelly toy with one.

## What a trustworthy seller shows you

A store that has read its own stock states the material on every product, the dimensions, the power source and how to clean it, and publishes a [returns policy](/returns) you can read before ordering. The same questions apply to a shop in Beirut, an Instagram page or a website; our [comparison of the three](/blog/advice/sex-shop-beirut-vs-online) goes through them. If a seller answers "it's all good quality" instead of naming the material, buy elsewhere.

## After you buy

Wash before first use and after every use, dry fully, and store toys apart so materials do not react with each other. The [cleaning and storage guide](/blog/tips/sex-toy-cleaning-care) covers each material, and the [lubricants guide](/blog/tips/lubricants-guide) explains which lubricant goes with which.$en$,
  $ar$يمزج سوق الألعاب الجنسية في لبنان بين المنتجات الأصلية المستوردة والواردات الرمادية والنسخ المقلدة، ونادراً ما تخبرك صفحة العرض أيها أمامك. الخبر الجيد أنك لا تحتاج إلى مختبر للحكم على المنتج. المادة والتشطيب والرائحة وصدق معلومات البائع تخبرك بمعظم ما تحتاج إلى معرفته. يقدّم هذا الدليل قائمة التحقق، ثم يشرح ما تعنيه فعلاً المعايير المطبوعة على العلب.

## لماذا المادة أهم من العلامة التجارية

تلامس اللعبة الجنسية الأغشية المخاطية، وهي تمتص ما يلامسها أسرع من الجلد. ويترتب على ذلك أمران. أولاً، المواد المسامية تحتفظ بالرطوبة والبكتيريا في جيوب مجهرية لا يصلها الصابون، فلا يمكن تنظيفها تماماً أبداً. ثانياً، الملدّنات المضافة إلى البلاستيك الرخيص لجعله طرياً قد تتسرب مع الوقت. المادة غير المسامية والمستقرة تتجنب المشكلتين، مهما كان الاسم على العلبة.

## المواد الآمنة للجسم

- **السيليكون.** غير مسامي، مستقر، سهل التنظيف بالماء والصابون أو بالغلي (للألعاب الخالية من الإلكترونيات). المعيار لمعظم [الهزازات](/ar/vibrators) و[الديلدو](/ar/dildos). استخدم معه مزلقاً مائياً؛ المزلق السيليكوني قد يتلف سطحه.
- **الفولاذ المقاوم للصدأ.** غير مسامي، ثقيل، يحتفظ بالحرارة أو البرودة، ويُنظف بأي طريقة.
- **زجاج البوروسيليكات.** غير مسامي وصلب. تحقق من عدم وجود شروخ قبل كل استخدام.
- **بلاستيك ABS.** بلاستيك صلب غير مسامي يُستخدم في أجسام كثير من الهزازات والرصاصات. جيد حين يكون أملس وبلا رائحة.

## مواد تتجنبها أو تتعامل معها بحذر

- **الجيلي و"المطاط الجيلي" وPVC.** طرية ورخيصة وغالباً ذات رائحة قوية. مسامية، والملدّنات المستخدمة فيها هي التي يقيّدها الاتحاد الأوروبي بموجب REACH. إن كنت تملك واحدة، استخدم واقياً فوقها واستبدلها.
- **TPE وTPR.** شائعة في الألعاب ذات الملمس الشبيه بالجلد و[الألعاب الرجالية](/ar/masturbators). أطرى وأقرب إلى الواقع من السيليكون، لكنها مسامية. مقبولة مع الواقي والتجفيف الجيد وعمر أقصر؛ وغير مقبولة للمشاركة.
- **أي مادة بلا اسم.** صفحة العرض التي تكتفي بعبارة "مادة طرية" أو "درجة طبية" دون تسمية المادة تخبرك بشيء.

## فحص الدقائق الخمس قبل الدفع

1. **المادة مذكورة بالاسم.** سيليكون أو فولاذ أو زجاج أو ABS، مكتوبة على صفحة المنتج أو العلبة.
2. **لا رائحة كيميائية قوية.** السيليكون الآمن للجسم يكاد يكون بلا رائحة. الرائحة الحلوة أو البلاستيكية تعني ملدّنات.
3. **تشطيب أملس بلا درزات.** درزات القولبة والحواف الخشنة تحبس البكتيريا وتسبب التهيج.
4. **قاعدة عريضة لأي لعبة شرجية.** هذه قاعدة تصميم لا مادة، وهي بالأهمية نفسها.
5. **تعليمات الشحن والتنظيف مكتوبة.** البائع الذي لا يستطيع إخبارك كيف تنظف اللعبة لم يقرأ العلبة هو الآخر.

## ما تعنيه المعايير على العلبة

**ISO 3533:2021** هو المعيار الدولي المكتوب خصيصاً للألعاب الجنسية: التصميم والمواد والتعليمات وتقليل المخاطر للمنتجات التي تلامس الأعضاء التناسلية أو الشرج. قليل من المصنّعين يشيرون إليه حتى الآن. إن أشارت إليه علامة، فتلك إشارة جيدة؛ وإن لم تفعل، فهذا لا يعني شيئاً في الاتجاهين.

**علامة CE** تعني أن المصنّع يعلن أن المنتج يستوفي قواعد الاتحاد الأوروبي المطبقة عليه. للعبة الإلكترونية يعني ذلك السلامة الكهربائية والتوافق الكهرومغناطيسي، لا المادة التي تلامس جسمك. CE إعلان ذاتي لا اختبار مستقل، والعلامة سهلة الطباعة على نسخة مقلدة.

**RoHS** يقيّد المواد الخطرة مثل الرصاص والكادميوم في الإلكترونيات. يخص لوحة الدارات والبطارية في الهزاز القابل للشحن، لا السيليكون.

**REACH** هو نظام المواد الكيميائية في الاتحاد الأوروبي. وهو القاعدة التي تحدّ من ملدّنات الفثالات في المنتجات الاستهلاكية، ولهذا فإن ألعاب الجيلي هي ما يستدعي القلق.

**ISO 9001** شهادة إدارة جودة لعمليات المصنع. تقول إن المصنع لديه إجراءات، لا إن منتجاً بعينه آمن.

لا تغني أي من هذه العلامات عن القائمة أعلاه. لعبة سيليكون بلا علامة CE أكثر أماناً من لعبة جيلي تحملها.

## ما يعرضه لك البائع الموثوق

المتجر الذي قرأ مخزونه يذكر المادة في كل منتج، والأبعاد، ومصدر الطاقة، وطريقة التنظيف، وينشر [سياسة استرجاع](/ar/returns) تقرؤها قبل الطلب. الأسئلة نفسها تنطبق على محل في بيروت أو صفحة إنستغرام أو موقع؛ [مقارنتنا بين الثلاثة](/ar/blog/advice/sex-shop-beirut-vs-online) تمر عليها. إن أجاب البائع "كلها جودة ممتازة" بدل تسمية المادة، فاشترِ من مكان آخر.

## بعد الشراء

اغسل اللعبة قبل الاستخدام الأول وبعد كل استخدام، وجففها تماماً، وخزّن الألعاب متباعدة حتى لا تتفاعل المواد مع بعضها. [دليل التنظيف والتخزين](/ar/blog/tips/sex-toy-cleaning-care) يغطي كل مادة، و[دليل المزلقات](/ar/blog/tips/lubricants-guide) يشرح أي مزلق يناسب أي مادة.$ar$,
  'Tips & Care',
  'نصائح وعناية',
  5,
  300,
  'published',
  'Body-Safe Sex Toys: Materials, ISO 3533 and CE | Vexa Toys',
  'الألعاب الجنسية الآمنة للجسم: المواد والمعايير | Vexa Toys',
  'How to tell if a sex toy is body-safe: silicone, steel, glass and ABS versus jelly, PVC and TPE, what ISO 3533, CE, RoHS and REACH mean, and what to ask before buying in Lebanon.',
  'كيف تعرف أن اللعبة الجنسية آمنة للجسم: السيليكون والفولاذ والزجاج وABS مقابل الجيلي وPVC وTPE، وما تعنيه ISO 3533 وCE وRoHS وREACH، وما تسأله قبل الشراء في لبنان.',
  now(), now(), now()
WHERE NOT EXISTS (SELECT 1 FROM public.articles WHERE slug = 'body-safe-sex-toys-materials-standards');

-- Verification: three archived rows and one published row with both languages.
SELECT slug, status, category_en, length(content_en) AS en_chars, length(content_ar) AS ar_chars, updated_at
FROM public.articles
WHERE slug IN ('sex-toys-lebanon-buying-guid', 'sex-toys-prices-lebanon', 'sex-toys-in-lebanon-certified-quality-safety', 'body-safe-sex-toys-materials-standards')
ORDER BY status, slug;

COMMIT;
