'use client';
import React from 'react';
import { useShop } from '../context/ShopContext';
import { BadgeCheck, Star } from 'lucide-react';

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_AR = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];

/** Month and year only, from UTC fields, so server and client render the same text. */
function reviewDate(iso: string, isArabic: boolean): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const months = isArabic ? MONTHS_AR : MONTHS_EN;
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

/**
 * The newest approved customer reviews, homepage only (1.8.11). Real reviews
 * from the product pages, read server-side in src/routes/home.tsx and passed
 * through the shop context. Renders nothing when there are none: no
 * placeholder quotes, no aggregate score, no counts.
 */
export const HomeReviewsSection: React.FC = () => {
  const { language, localizeHref, homeReviews } = useShop();
  const isArabic = language === 'ar';
  const reviews = homeReviews || [];
  if (reviews.length === 0) return null;

  return (
    <section className="vexa-section border-t border-white/10 bg-vexa-ink" aria-labelledby="home-reviews-heading">
      <div className="vexa-container">
        <div className="mb-8 max-w-2xl">
          <p className="vexa-eyebrow">{isArabic ? 'آراء العملاء' : 'Customer reviews'}</p>
          <h2 id="home-reviews-heading" className="vexa-h2 mt-2">
            {isArabic ? 'ماذا يقول العملاء عن فيكسا تويز' : 'What customers say about Vexa Toys'}
          </h2>
          <div className="vexa-h2-bar" />
          <p className="mt-4 text-sm leading-7 text-stone-400">
            {isArabic
              ? 'تقييمات كتبها عملاء على صفحات المنتجات وتُنشر بعد المراجعة.'
              : 'Written by customers on the product pages and published after moderation.'}
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="vexa-card flex flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="inline-flex items-center gap-0.5 text-vexa-pink"
                  role="img"
                  aria-label={isArabic ? `${review.rating} من 5 نجوم` : `${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={14}
                      aria-hidden="true"
                      className={index < review.rating ? 'fill-current' : 'opacity-30'}
                    />
                  ))}
                </span>
                {review.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <BadgeCheck size={14} aria-hidden="true" />
                    {isArabic ? 'شراء موثّق' : 'Verified purchase'}
                  </span>
                )}
              </div>
              {review.title && <h3 className="mt-3 font-bold text-white">{review.title}</h3>}
              <blockquote className="mt-2 flex-1 text-sm leading-7 text-stone-300">{review.body}</blockquote>
              <footer className="mt-4 border-t border-white/10 pt-3 text-xs text-stone-400">
                <span className="font-semibold text-stone-200">{review.author}</span>
                {reviewDate(review.createdAt, isArabic) && <span>, {reviewDate(review.createdAt, isArabic)}</span>}
                <span className="block mt-1">
                  {isArabic ? 'عن ' : 'On '}
                  <a href={localizeHref(review.productHref)} className="font-semibold text-vexa-pink transition hover:text-white">
                    {isArabic ? review.productNameAr : review.productName}
                  </a>
                </span>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
