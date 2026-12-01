import React, { useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { EXPERIENCES, TravelExperience, AGENCY_INFO, SHOW_PRICES } from '../data/travelData';
import { ExperienceModal } from './ExperienceModal';
import { useLanguage } from '../context/LanguageContext';

interface ExperiencesSectionProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedTravelers: string;
  onInquireExperience: (experienceId: string) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedTravelers,
  onInquireExperience,
}) => {
  const { lang, isRtl } = useLanguage();
  const [activeModalExperience, setActiveModalExperience] = useState<TravelExperience | null>(null);

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (selectedCategory !== 'all' && exp.category !== selectedCategory) {
      return false;
    }
    if (
      selectedTravelers !== 'any' &&
      !exp.suitableFor.includes(selectedTravelers as 'couple' | 'family' | 'group')
    ) {
      return false;
    }
    return true;
  });

  const tabs = [
    { id: 'all', label: isRtl ? 'جميع الرحلات المختارة' : 'All Curated Escapes' },
    { id: 'couples', label: isRtl ? 'الأزواج والرومانسية' : 'Couples & Romance' },
    { id: 'family', label: isRtl ? 'الرحلات العائلية' : 'Family Expeditions' },
    { id: 'safari', label: isRtl ? 'الصحراء والواحات' : 'Desert & Oasis' },
    { id: 'coastal', label: isRtl ? 'السواحل والبحر' : 'Coastal & Marine' },
  ];

  return (
    <section id="experiences" className="py-24 bg-[#FAF9F6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-3 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {isRtl ? 'برامج سفر مختارة' : 'Bespoke Portfolios'}
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight leading-tight'
            } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-5`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl ? 'اكتشف تجارب سفر مصممة خصيصاً لك' : 'Discover Tailored Travel Experiences'}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {AGENCY_INFO.aboutMission[lang]}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectCategory(tab.id)}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategory === tab.id
                  ? 'bg-neutral-900 text-white shadow-xs'
                  : 'bg-white text-neutral-600 border border-neutral-200/80 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Experience Cards Grid */}
        {filteredExperiences.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-neutral-200 max-w-lg mx-auto">
            <Compass className="w-10 h-10 text-neutral-400 mx-auto mb-3" />
            <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-lg font-bold text-neutral-900 mb-1`}>
              {isRtl ? 'لا توجد رحلات مطابقة لهذا التصنيف' : 'No journeys match the exact filter'}
            </h3>
            <p className="text-xs text-neutral-500 mb-4">
              {isRtl
                ? 'جرّب اختيار نوع تجربة آخر أو عرض جميع البرامج المتاحة.'
                : 'Try selecting another experience type or party size.'}
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="px-4 py-2 text-xs font-medium bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {isRtl ? 'عرض جميع الرحلات' : 'View All Experiences'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredExperiences.map((exp, index) => (
              <article
                key={exp.id}
                className={`bg-white rounded-xl overflow-hidden border border-neutral-200/80 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group ${
                  index === 0 && selectedCategory === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Media Container */}
                <div
                  className={`relative overflow-hidden bg-neutral-900 cursor-pointer ${
                    index === 0 && selectedCategory === 'all' ? 'h-72 sm:h-80' : 'h-60'
                  }`}
                  onClick={() => setActiveModalExperience(exp)}
                >
                  <img
                    src={exp.image}
                    alt={exp.alt[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  <div className="absolute bottom-4 start-4 end-4 flex items-center justify-between gap-2 text-xs text-white">
                    <span className="flex items-center gap-1.5 font-medium truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#dac9ac] shrink-0" />
                      <span className="truncate">{exp.location[lang]}</span>
                    </span>
                    <span className="text-[#dac9ac] font-medium whitespace-nowrap shrink-0">
                      {exp.duration[lang]}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div
                      className={`flex items-center gap-2 text-xs text-[#b08d46] font-semibold mb-2 ${
                        isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
                      }`}
                    >
                      <span>{exp.idealFor[lang]}</span>
                    </div>

                    <h3
                      onClick={() => setActiveModalExperience(exp)}
                      className={`${
                        isRtl ? 'font-cairo' : 'font-serif'
                      } text-xl font-bold text-neutral-900 group-hover:text-[#b08d46] transition-colors cursor-pointer mb-2 leading-snug`}
                    >
                      {exp.title[lang]}
                    </h3>

                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed mb-4">
                      {exp.subtitle[lang]}
                    </p>

                    {/* Highlights snippet */}
                    <div className="space-y-1.5 mb-6 pt-3 border-t border-neutral-100">
                      {exp.highlights[lang].slice(0, 2).map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-neutral-600">
                          <span className="text-[#b08d46] font-bold">·</span>
                          <span className="line-clamp-1">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Strip */}
                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-3">
                    {SHOW_PRICES ? (
                      <div>
                        <span
                          className={`text-[11px] text-neutral-400 block font-medium ${
                            isRtl ? '' : 'uppercase tracking-wider'
                          }`}
                        >
                          {isRtl ? 'السعر التقديري' : 'Bespoke Rate'}
                        </span>
                        <span className="text-xs font-bold text-neutral-900 tabular-nums">
                          {exp.priceEstimate[lang]}
                        </span>
                      </div>
                    ) : (
                      <div className="text-xs font-medium text-neutral-500">
                        {isRtl ? 'برنامج مخصص حسب الطلب' : 'Tailored upon request'}
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveModalExperience(exp)}
                        className="px-3 py-1.5 text-xs font-medium text-neutral-700 hover:text-neutral-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isRtl ? 'التفاصيل' : 'Details'}
                      </button>

                      <button
                        type="button"
                        onClick={() => onInquireExperience(exp.id)}
                        className="px-3.5 py-1.5 text-xs font-semibold bg-[#c5a059] hover:bg-[#b08d46] text-neutral-950 rounded-lg transition-colors flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{isRtl ? 'استفسار' : 'Inquire'}</span>
                        <ArrowUpRight className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Itinerary / Detail Modal */}
      <ExperienceModal
        experience={activeModalExperience}
        onClose={() => setActiveModalExperience(null)}
        onInquire={onInquireExperience}
      />
    </section>
  );
};
