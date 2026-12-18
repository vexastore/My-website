'use client';
import React, { useEffect, useState } from 'react';
import { useShop } from '../context/ShopContext';

/**
 * Seasonal promo strip above the navbar: a scrolling "Christmas offers up to
 * 50%" marquee and a live countdown. It removes itself once the deadline has
 * passed, so nothing needs to be deployed on 26 December.
 *
 * The deadline is the end of 25 December 2026 in Lebanon (UTC+2 in winter).
 */
const PROMO_ENDS_AT = Date.parse('2026-12-25T23:59:59+02:00');
const PROMO_PERCENT = 50;
const PROMO_HREF = '/holiday-collection';

const COPY = {
  en: { offer: `Christmas offers up to ${PROMO_PERCENT}%`, endsIn: 'Ends in', d: 'D', h: 'H', m: 'M', s: 'S' },
  ar: { offer: `عروض الميلاد حتى ${PROMO_PERCENT}%`, endsIn: 'ينتهي خلال', d: 'ي', h: 'س', m: 'د', s: 'ث' },
} as const;

interface Remaining { days: number; hours: number; minutes: number; seconds: number }

function remainingUntil(endsAt: number, now: number): Remaining | null {
  const diff = endsAt - now;
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

export const ChristmasPromoBar: React.FC = () => {
  const { language, localizeHref } = useShop();
  const copy = COPY[language === 'ar' ? 'ar' : 'en'];
  // `undefined` until mounted so the server HTML and the first client render match.
  const [remaining, setRemaining] = useState<Remaining | null | undefined>(undefined);

  useEffect(() => {
    const tick = () => setRemaining(remainingUntil(PROMO_ENDS_AT, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Deadline passed: render nothing at all.
  if (remaining === null) return null;

  const line = `🎄 ${copy.offer} 🎄`;
  const items = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="mx-8 inline-block whitespace-nowrap">{line}</span>
  ));

  return (
    <a
      href={localizeHref(PROMO_HREF)}
      aria-label={copy.offer}
      className="block w-full border-t-4 border-[#f5c400] bg-[#c8102e] text-white no-underline"
    >
      <div className="vexa-promo-marquee overflow-hidden py-1.5" dir="ltr" aria-hidden="true">
        <div className="vexa-promo-track flex w-max text-[13px] font-black uppercase tracking-[0.14em] sm:text-sm">
          <div className="flex shrink-0">{items}</div>
          <div className="flex shrink-0">{items}</div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 pb-2 text-[11px] font-black uppercase tracking-[0.14em] sm:text-xs">
        <span>{copy.endsIn}</span>
        {([
          ['days', copy.d], ['hours', copy.h], ['minutes', copy.m], ['seconds', copy.s],
        ] as const).map(([key, unit]) => (
          <span key={key} className="flex items-center gap-1" dir="ltr">
            <span className="min-w-[2em] rounded bg-white/15 px-1.5 py-0.5 text-center tabular-nums">
              {remaining ? pad(remaining[key]) : '--'}
            </span>
            <span>{unit}</span>
          </span>
        ))}
      </div>
    </a>
  );
};
