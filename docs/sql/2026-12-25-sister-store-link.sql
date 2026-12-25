-- Vexa Toys: one in-context link to the sister store in the article
-- "How to Buy Sex Toys Online in Lebanon Discreetly" (slug
-- how-to-buy-sex-toys-online-lebanon, indexed by Google since 10 Dec 2026).
--
-- Appends one sentence to the end of the "Step 3: What happens after you order"
-- paragraph, English and Arabic. Plain markdown link; ArticleBody renders
-- external links with rel="noopener noreferrer" (no nofollow), which is wanted.
--
-- Guarded: changes nothing if the sentence is already present. Safe to rerun.
-- Run in the Supabase SQL editor (the anon key cannot update articles).

BEGIN;

UPDATE public.articles
SET content_en = replace(
      content_en,
      'page before you commit.',
      'page before you commit. Our sister store, [Sex Toys in Lebanon](https://sextoysinlebanon.com/), ships from Beirut the same way: plain sealed box, cash on delivery, same-day in Beirut.'
    ),
    content_ar = replace(
      content_ar,
      'قبل أن تلتزم.',
      'قبل أن تلتزم. متجرنا الشقيق [Sex Toys in Lebanon](https://sextoysinlebanon.com/) يشحن من بيروت بالطريقة نفسها: علبة عادية مختومة، الدفع عند الاستلام، وتوصيل في اليوم نفسه داخل بيروت.'
    ),
    updated_at = now()
WHERE slug = 'how-to-buy-sex-toys-online-lebanon'
  AND content_en NOT LIKE '%sextoysinlebanon.com%';

-- Check: both should contain the link once.
SELECT slug,
       (length(content_en) - length(replace(content_en, 'sextoysinlebanon.com', ''))) / length('sextoysinlebanon.com') AS en_links,
       (length(content_ar) - length(replace(content_ar, 'sextoysinlebanon.com', ''))) / length('sextoysinlebanon.com') AS ar_links
FROM public.articles WHERE slug = 'how-to-buy-sex-toys-online-lebanon';

COMMIT;
