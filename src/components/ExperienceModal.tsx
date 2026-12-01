import React from 'react';
import { X, Check, Clock, Sparkles, Send } from 'lucide-react';
import { TravelExperience, SHOW_PRICES } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

interface ExperienceModalProps {
  experience: TravelExperience | null;
  onClose: () => void;
  onInquire: (experienceId: string) => void;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  experience,
  onClose,
  onInquire,
}) => {
  const { lang, isRtl } = useLanguage();

  if (!experience) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden border border-neutral-200 relative flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-headline"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 end-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-neutral-800 flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
          aria-label={isRtl ? 'إغلاق النافذة' : 'Close dialog'}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-64 sm:h-72 shrink-0 bg-neutral-900">
          <img
            src={experience.image}
            alt={experience.alt[lang]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-5 start-6 end-6 text-white">
            <div
              className={`flex flex-wrap items-center gap-2 text-xs text-[#dac9ac] font-semibold mb-1.5 ${
                isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
              }`}
            >
              <span>{experience.location[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{experience.duration[lang]}</span>
            </div>
            <h2
              id="modal-headline"
              className={`${
                isRtl ? 'font-cairo leading-snug' : 'font-serif leading-tight'
              } text-2xl sm:text-3xl font-bold`}
            >
              {experience.title[lang]}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-neutral-700">
          {/* Summary Strip (Price hidden while SHOW_PRICES is false) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-100">
            {SHOW_PRICES ? (
              <div>
                <div
                  className={`text-xs text-neutral-400 font-medium ${
                    isRtl ? '' : 'uppercase tracking-wider'
                  }`}
                >
                  {isRtl ? 'السعر التقديري المخصص' : 'Bespoke Estimate'}
                </div>
                <div className="text-xl font-bold text-neutral-900 tabular-nums">
                  {experience.priceEstimate[lang]}
                </div>
              </div>
            ) : (
              <div>
                <div
                  className={`text-xs text-neutral-400 font-medium ${
                    isRtl ? '' : 'uppercase tracking-wider'
                  }`}
                >
                  {isRtl ? 'مدة البرنامج' : 'Duration'}
                </div>
                <div className="text-sm font-semibold text-neutral-900">
                  {experience.duration[lang]}
                </div>
              </div>
            )}
            <div className={isRtl ? 'text-left' : 'text-right'}>
              <div
                className={`text-xs text-neutral-400 font-medium ${
                  isRtl ? '' : 'uppercase tracking-wider'
                }`}
              >
                {isRtl ? 'مصممة لـ' : 'Crafted For'}
              </div>
              <div className="text-sm font-semibold text-neutral-900">
                {experience.idealFor[lang]}
              </div>
            </div>
          </div>

          {/* Overview */}
          <div>
            <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-lg font-bold text-neutral-900 mb-2`}>
              {isRtl ? 'نظرة عامة على التجربة' : 'Experience Overview'}
            </h3>
            <p className="text-sm leading-relaxed text-neutral-600">
              {experience.overview[lang]}
            </p>
          </div>

          {/* Key Highlights */}
          <div>
            <h3
              className={`${
                isRtl ? 'font-cairo' : 'font-serif'
              } text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2`}
            >
              <Sparkles className="w-4 h-4 text-[#c5a059]" />
              <span>{isRtl ? 'أبرز مميزات الرحلة' : 'Journey Highlights'}</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {experience.highlights[lang].map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-700">
                  <span className="w-4 h-4 rounded-full bg-amber-50 text-[#b08d46] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                    ✓
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary Schedule */}
          <div>
            <h3
              className={`${
                isRtl ? 'font-cairo' : 'font-serif'
              } text-lg font-bold text-neutral-900 mb-3 flex items-center gap-2`}
            >
              <Clock className="w-4 h-4 text-[#c5a059]" />
              <span>{isRtl ? 'نموذج البرنامج اليومي' : 'Sample Day-by-Day Schedule'}</span>
            </h3>
            <div className="space-y-3">
              {experience.itinerary.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-neutral-50 border border-neutral-100">
                  <div
                    className={`text-xs font-semibold text-[#b08d46] mb-0.5 ${
                      isRtl ? '' : 'uppercase tracking-wider'
                    }`}
                  >
                    {item.day[lang]}: {item.title[lang]}
                  </div>
                  <p className="text-xs text-neutral-600 leading-relaxed">{item.desc[lang]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions */}
          <div className="pt-4 border-t border-neutral-100">
            <h4
              className={`text-xs font-bold text-neutral-900 mb-2 ${
                isRtl ? '' : 'uppercase tracking-wider'
              }`}
            >
              {isRtl ? 'ما تشمله الرحلة' : 'What is Included'}
            </h4>
            <div className="flex flex-wrap gap-2 text-xs text-neutral-600">
              {experience.included[lang].map((inc, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 py-1 px-2.5 bg-neutral-100 rounded-md">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>{inc}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-neutral-50 border-t border-neutral-200/80 flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
          >
            {isRtl ? 'إغلاق' : 'Close'}
          </button>

          <button
            type="button"
            onClick={() => {
              onInquire(experience.id);
              onClose();
            }}
            className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08d46] text-neutral-950 font-semibold text-xs rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {isRtl ? 'تخصيص والاستفسار عن هذه الرحلة' : 'Customize & Inquire About This Trip'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
