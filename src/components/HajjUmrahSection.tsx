import React from 'react';
import { Moon, Star, ShieldCheck, BadgeCheck, Globe2, MapPin, Plane, BedDouble, CarFront, MessageCircle } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import { HAJJ_UMRAH_SECTION, PILGRIMAGE_PROGRAMS, PROGRAM_TIERS } from '../data/hajjUmrah';
import { useLanguage } from '../context/LanguageContext';

export const HajjUmrahSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const section = HAJJ_UMRAH_SECTION;
  const programIcons = [Moon, Star];
  const serviceIcons = [Plane, BedDouble, CarFront];
  const trustIcons = [ShieldCheck, BadgeCheck, Globe2, MapPin];

  return (
    <section
      id="hajj-umrah"
      className="relative py-24 bg-[#0b3b2e] text-white scroll-mt-20 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #c5a059 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div
            className={`text-xs font-semibold text-[#dac9ac] mb-3 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {section.eyebrow[lang]}
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight leading-tight'
            } text-3xl sm:text-4xl lg:text-5xl font-bold mb-5`}
            style={{ textWrap: 'balance' }}
          >
            {section.title[lang]}
          </h2>
          <p className="text-base text-white/75 leading-relaxed">{section.intro[lang]}</p>
        </div>

        {/* Trust points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          {section.trust.map((item, index) => {
            const Icon = trustIcons[index % trustIcons.length];
            return (
              <div
                key={index}
                className="flex items-start gap-2.5 rounded-lg border border-[#c5a059]/25 bg-white/[0.04] px-4 py-3"
              >
                <Icon className="w-4 h-4 text-[#dac9ac] mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed text-white/85">{item[lang]}</span>
              </div>
            );
          })}
        </div>

        {/* Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PILGRIMAGE_PROGRAMS.map((program, index) => {
            const Icon = programIcons[index % programIcons.length];
            return (
              <article
                key={program.id}
                className="flex flex-col rounded-xl border border-[#c5a059]/30 bg-white/[0.05] p-6 sm:p-8"
              >
                <div className="flex items-center gap-3.5 mb-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#c5a059]/40 bg-[#c5a059]/15">
                    <Icon className="h-5 w-5 text-[#dac9ac]" />
                  </span>
                  <div>
                    <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-xl font-bold leading-snug`}>
                      {program.title[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-[#dac9ac] leading-relaxed">{program.subtitle[lang]}</p>
                  </div>
                </div>

                <ul className="mb-6 space-y-2.5">
                  {program.bullets[lang].map((bullet, bulletIndex) => {
                    const BulletIcon = serviceIcons[bulletIndex % serviceIcons.length];
                    return (
                      <li key={bulletIndex} className="flex items-start gap-2.5 text-sm text-white/80">
                        <BulletIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#c5a059]" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
                    isRtl
                      ? `مرحباً وايت بالاس، عايز أعرف تفاصيل ${program.title.ar} والمواعيد المتاحة.`
                      : `Hello White Palace, I would like the details and available dates for the ${program.title.en}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#c5a059] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-[#b08d46] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{isRtl ? 'استفسار على واتساب' : 'Enquire on WhatsApp'}</span>
                </a>
              </article>
            );
          })}
        </div>

        {/* Link to dated programmes */}
        <div className="mb-12 text-center">
          <a
            href="#programmes"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#c5a059]/50 px-5 py-2.5 text-sm font-semibold text-[#dac9ac] transition-colors hover:bg-[#c5a059]/10"
          >
            {isRtl ? 'شوف البرامج المتاحة بالتواريخ' : 'See the available programmes and dates'}
          </a>
        </div>

        {/* Program levels + pricing note */}
        <div className="mt-12 rounded-xl border border-[#c5a059]/25 bg-white/[0.04] p-6 sm:p-8">
          <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-xl font-bold mb-2`}>
            {PROGRAM_TIERS.title[lang]}
          </h3>
          <p className="text-sm text-white/75 leading-relaxed mb-5">{PROGRAM_TIERS.intro[lang]}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PROGRAM_TIERS.tiers.map((tier, i) => (
              <div key={i} className="rounded-lg border border-[#c5a059]/20 bg-[#0b3b2e]/60 p-4">
                <div className="text-sm font-bold text-[#dac9ac] mb-1">{tier.name[lang]}</div>
                <p className="text-xs text-white/75 leading-relaxed">{tier.desc[lang]}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <p className="text-xs text-white/70 leading-relaxed">{PROGRAM_TIERS.priceNote[lang]}</p>
            <a
              href={PROGRAM_TIERS.linkHref}
              className="text-xs font-semibold text-[#dac9ac] underline underline-offset-4 hover:text-white whitespace-nowrap"
            >
              {PROGRAM_TIERS.linkLabel[lang]}
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-white/60">{section.note[lang]}</p>
      </div>
    </section>
  );
};
