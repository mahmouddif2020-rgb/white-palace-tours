import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

export const FaqSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#FAF9F6] border-t border-neutral-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-2 flex items-center justify-center gap-1.5 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{isRtl ? 'الأسئلة الشائعة' : 'Frequently Asked'}</span>
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif'
            } text-3xl sm:text-4xl font-bold text-neutral-900`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl ? 'خطّط لرحلتك بكل ثقة واطمئنان' : 'Planning Your Journey with Confidence'}
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-neutral-200/80 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className={`w-full py-4 px-6 flex items-center justify-between gap-4 ${
                    isRtl ? 'text-right font-cairo' : 'text-left font-serif'
                  } text-base font-bold text-neutral-900 hover:text-[#b08d46] transition-colors cursor-pointer`}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q[lang]}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#b08d46]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3 animate-in fade-in duration-150">
                    {faq.a[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
