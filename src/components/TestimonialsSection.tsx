import React from 'react';
import { Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CUSTOMER_REVIEWS } from '../data/travelData';

export const TestimonialsSection: React.FC = () => {
  const { isRtl } = useLanguage();

  if (!CUSTOMER_REVIEWS.length) return null;

  const single = CUSTOMER_REVIEWS.length === 1;

  return (
    <section id="reviews" className="py-20 sm:py-24 bg-white border-t border-neutral-200/70 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-3 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {isRtl ? 'آراء العملاء' : 'Customer reviews'}
          </div>
          <h2
            className={`${isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight'} text-3xl sm:text-4xl font-bold text-neutral-900`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl ? 'آراء عملائنا' : 'What our customers say'}
          </h2>
        </div>

        <div
          className={
            single
              ? 'max-w-4xl mx-auto'
              : 'grid grid-cols-1 md:grid-cols-2 gap-6'
          }
        >
          {CUSTOMER_REVIEWS.map((review, idx) => (
            <figure
              key={`${review.name}-${idx}`}
              className="relative bg-[#FAF9F6] border border-neutral-200/80 rounded-2xl p-6 sm:p-8 flex flex-col"
            >
              <Quote className="w-8 h-8 text-[#dac9ac] mb-4 shrink-0" aria-hidden="true" />
              <blockquote
                className={`text-neutral-800 text-base sm:text-lg leading-relaxed grow ${
                  isRtl ? 'font-cairo' : ''
                }`}
              >
                {review.text[isRtl ? 'ar' : 'en']}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#0f3b32] text-white text-sm font-bold flex items-center justify-center shrink-0">
                  {review.name.ar.trim().charAt(0)}
                </span>
                <span className={`text-sm font-bold text-neutral-900 ${isRtl ? 'font-cairo' : ''}`}>
                  {review.name[isRtl ? 'ar' : 'en']}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
