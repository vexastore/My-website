'use client';
import React from 'react';
import { useShop } from '../context/ShopContext';
import { ArrowLeft, ArrowRight, Banknote, MapPin, RotateCcw, Truck } from 'lucide-react';

/**
 * Who runs the store and how an order is handled (1.8.11). The homepage
 * ranked behind /about for the store's own queries because /about was the only
 * page that said who we are. Every fact here matches the delivery, returns and
 * privacy pages; no founder names, dates, counts or awards we cannot prove.
 */
const FACTS = [
  {
    icon: MapPin,
    en: { title: 'Based in Beirut', body: 'An online store run from Beirut, serving every governorate of Lebanon.' },
    ar: { title: 'من بيروت', body: 'متجر إلكتروني يُدار من بيروت ويخدم كل المحافظات اللبنانية.' },
  },
  {
    icon: Truck,
    en: { title: 'Delivery across Lebanon', body: 'Same day in Beirut and its suburbs, 24 to 72 hours elsewhere, timing confirmed when you order.' },
    ar: { title: 'توصيل إلى كل لبنان', body: 'في نفس اليوم داخل بيروت وضواحيها، وخلال 24 إلى 72 ساعة إلى باقي المناطق، ويُؤكَّد التوقيت عند الطلب.' },
  },
  {
    icon: Banknote,
    en: { title: 'Cash on delivery', body: 'Pay the courier in USD or LBP when the sealed parcel arrives. No card, no online payment.' },
    ar: { title: 'الدفع عند الاستلام', body: 'ادفع للمندوب بالدولار أو الليرة عند وصول الطرد المغلق. لا بطاقة ولا دفع إلكتروني.' },
  },
  {
    icon: RotateCcw,
    en: { title: '7-day returns', body: 'Unopened items can be returned within 7 days; damaged deliveries are replaced.' },
    ar: { title: 'استرجاع خلال 7 أيام', body: 'يمكن إرجاع المنتجات غير المفتوحة خلال 7 أيام، وتُستبدل الطلبات التي تصل متضررة.' },
  },
];

export const WhoWeAreSection: React.FC = () => {
  const { language, localizeHref } = useShop();
  const isArabic = language === 'ar';
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section className="vexa-section bg-vexa-ink" aria-labelledby="who-we-are-heading">
      <div className="vexa-container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
          <div className="max-w-2xl">
            <p className="vexa-eyebrow">{isArabic ? 'من نحن' : 'Who we are'}</p>
            <h2 id="who-we-are-heading" className="vexa-h2 mt-2">
              {isArabic ? 'فيكسا تويز: متجر لبناني إلكتروني للكبار' : 'Vexa Toys: a Lebanese online store for adults'}
            </h2>
            <div className="vexa-h2-bar" />
            <div className="mt-6 space-y-4 text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
              {isArabic ? (
                <>
                  <p>
                    فيكسا تويز متجر إلكتروني للكبار يُدار من بيروت. نعرض الهزازات والديلدو وألعاب الأزواج واللانجري ومنتجات العناية الحميمية، ونكتب صفحة كل منتج بأنفسنا حتى تعرف ما تطلبه بالضبط: المقاس والخامة والشحن وطريقة التنظيف.
                  </p>
                  <p>
                    هكذا يسير الطلب: تطلب من الموقع، يُؤكَّد موعد التوصيل، ويخرج الطرد في كرتون عادي مغلق لا يحمل شعاراً ولا اسم المتجر. تدفع للمندوب نقداً عند الاستلام. الأسئلة قبل الشراء وبعده عبر واتساب فقط، بسرية تامة.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Vexa Toys is an online adult store run from Beirut. We list vibrators, dildos, couples toys, lingerie and intimate care, and we write every product page ourselves so you know exactly what you are ordering: size, material, charging and how to clean it.
                  </p>
                  <p>
                    An order works like this: you order on the site, delivery timing is confirmed, and the parcel leaves in a plain sealed box with no logo and no store name. You pay the courier in cash on delivery. Questions before or after you buy go through WhatsApp only, in confidence.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={localizeHref('/about')} className="vexa-btn-secondary">
                {isArabic ? 'اقرأ قصة المتجر' : 'Read our story'}
                <ArrowIcon size={14} aria-hidden="true" />
              </a>
              <a href={localizeHref('/delivery')} className="vexa-btn-secondary">
                {isArabic ? 'تفاصيل التوصيل' : 'Delivery details'}
              </a>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2" aria-label={isArabic ? 'كيف نعمل' : 'How we work'}>
            {FACTS.map((fact) => {
              const Icon = fact.icon;
              const copy = isArabic ? fact.ar : fact.en;
              return (
                <li key={copy.title} className="vexa-card p-5">
                  <Icon size={18} className="text-vexa-pink" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-white">{copy.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-stone-400">{copy.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
