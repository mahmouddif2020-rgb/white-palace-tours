import React from 'react';
import { CalendarDays, BedDouble, Utensils, MapPin, MessageCircle, Check, FileText, Gift } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import { PROGRAMME_GROUPS, PROGRAMMES_SECTION } from '../data/programmes';
import { useLanguage } from '../context/LanguageContext';

export const ProgrammesSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const section = PROGRAMMES_SECTION;
  const headingFont = isRtl ? 'font-cairo' : 'font-serif';

  return (
    <section id="programmes" className="relative py-20 sm:py-24 bg-[#f6f2ea] scroll-mt-20">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div
            className={`text-xs font-semibold text-[#a8873f] mb-3 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {section.eyebrow[lang]}
          </div>
          <h2
            className={`${headingFont} ${isRtl ? 'leading-snug' : 'tracking-tight leading-tight'} text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0b3b2e] mb-4`}
            style={{ textWrap: 'balance' }}
          >
            {section.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">{section.intro[lang]}</p>
        </div>

        <div className="space-y-14">
          {PROGRAMME_GROUPS.map((group) => (
            <div key={group.id}>
              <div className="mb-5">
                <h3 className={`${headingFont} text-xl sm:text-2xl font-bold text-[#0b3b2e]`}>
                  {group.title[lang]}
                </h3>
                {group.subtitle && (
                  <p className="mt-1 text-xs sm:text-sm text-[#a8873f] font-semibold">{group.subtitle[lang]}</p>
                )}
              </div>

              <div className={`grid grid-cols-1 gap-5 ${group.programs.length === 1 ? 'md:max-w-md' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                {group.programs.map((program) => (
                  <article
                    key={program.id}
                    className="flex flex-col rounded-xl border border-[#c5a059]/35 bg-white p-5 sm:p-6 shadow-[0_1px_0_rgba(0,0,0,0.03)]"
                  >
                    <h4 className={`${headingFont} text-base sm:text-lg font-bold text-[#0b3b2e] leading-snug`}>
                      {program.name[lang]}
                    </h4>

                    {(program.dates || program.duration) && (
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600">
                        {program.dates && (
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3.5 w-3.5 text-[#a8873f]" />
                            {program.dates[lang]}
                          </span>
                        )}
                        {program.duration && (
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3.5 w-3.5 text-[#a8873f]" />
                            {program.duration[lang]}
                          </span>
                        )}
                      </div>
                    )}

                    <ul className="mt-4 space-y-3 border-t border-neutral-200 pt-4">
                      {program.stays.map((stay, i) => (
                        <li key={i} className="text-sm text-neutral-800">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0b3b2e]">
                            <MapPin className="h-3.5 w-3.5 text-[#a8873f]" />
                            {stay.city[lang]}
                          </div>
                          <div className="mt-1 font-semibold leading-relaxed">{stay.hotel[lang]}</div>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-600">
                            {stay.nights && (
                              <span className="inline-flex items-center gap-1">
                                <BedDouble className="h-3.5 w-3.5 text-neutral-400" />
                                {stay.nights[lang]}
                              </span>
                            )}
                            {stay.board && (
                              <span className="inline-flex items-center gap-1">
                                <Utensils className="h-3.5 w-3.5 text-neutral-400" />
                                {stay.board[lang]}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>

                    {program.note && (
                      <p className="mt-3 text-xs text-neutral-600 leading-relaxed">{program.note[lang]}</p>
                    )}

                    <a
                      href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
                        isRtl
                          ? `مرحباً وايت بالاس، عايز أعرف تفاصيل ${group.title.ar} — ${program.name.ar}.`
                          : `Hello White Palace, I would like the details of ${group.title.en} — ${program.name.en}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto pt-5"
                    >
                      <span className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0b3b2e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4b3a] cursor-pointer">
                        <MessageCircle className="h-4 w-4 text-[#dac9ac]" />
                        {section.askLabel[lang]}
                      </span>
                    </a>
                  </article>
                ))}
              </div>

              {(group.inclusions || group.documents) && (
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                  {group.inclusions && (
                    <div className="rounded-xl border border-[#c5a059]/30 bg-white/70 p-5">
                      <div className={`flex items-center gap-2 text-sm font-bold text-[#0b3b2e] ${isRtl ? 'font-cairo' : ''}`}>
                        <Gift className="h-4 w-4 text-[#a8873f]" />
                        {isRtl ? 'البرنامج يشمل' : 'The programme includes'}
                      </div>
                      <ul className="mt-3 space-y-2">
                        {group.inclusions[lang].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a8873f]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {group.documents && (
                    <div className="rounded-xl border border-[#c5a059]/30 bg-white/70 p-5">
                      <div className={`flex items-center gap-2 text-sm font-bold text-[#0b3b2e] ${isRtl ? 'font-cairo' : ''}`}>
                        <FileText className="h-4 w-4 text-[#a8873f]" />
                        {isRtl ? 'المستندات المطلوبة' : 'Required documents'}
                      </div>
                      <ul className="mt-3 space-y-2">
                        {group.documents[lang].map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a8873f]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-neutral-600 leading-relaxed max-w-2xl mx-auto">
          {section.note[lang]}
        </p>
      </div>
    </section>
  );
};
