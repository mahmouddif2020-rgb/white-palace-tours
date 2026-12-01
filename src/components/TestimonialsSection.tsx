import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

export const TestimonialsSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  return (
    <section className="py-20 bg-[#FAF9F6] border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-2 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {isRtl ? 'آراء عملائنا' : 'Guest Testimonials'}
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif'
            } text-3xl sm:text-4xl font-bold text-neutral-900`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl
              ? 'ذكريات استثنائية يعتز بها مسافرو وايت بالاس'
              : 'Memories Cherished by Discerning Travelers'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-7 rounded-xl border border-neutral-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-[#c5a059]/40 mb-3" />
                <p
                  className={`text-xs sm:text-sm text-neutral-700 leading-relaxed mb-6 ${
                    isRtl ? 'not-italic' : 'italic'
                  }`}
                >
                  "{item.quote[lang]}"
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <div className="text-xs font-bold text-neutral-900">{item.author[lang]}</div>
                <div className="text-[11px] text-[#b08d46] font-medium">{item.type[lang]}</div>
                <div className="text-[11px] text-neutral-400">{item.location[lang]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
