import React from 'react';
import { ArrowRight, Compass, ShieldCheck, HeartHandshake } from 'lucide-react';
import heroImg from '../assets/images/hero_uae_luxury_oasis_1792086229711.jpg';
import { AGENCY_INFO } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onPlanTripClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanTripClick, onExploreClick }) => {
  const { lang, isRtl } = useLanguage();

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-neutral-950 text-white">
      {/* Background Image with Measured Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt={
            isRtl
              ? 'واحة فاخرة بمسبح هادئ يطل على الكثبان الرملية عند الغسق'
              : 'Luxury desert oasis with tranquil plunge pool overlooking dunes at twilight'
          }
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transform scale-105 animate-in fade-in zoom-in-95 duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-black/50" />
        <div className="absolute inset-0 bg-neutral-950/20" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center flex flex-col items-center">
        {/* Clean unboxed editorial kicker */}
        <div
          className={`flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#dac9ac] mb-6 ${
            isRtl ? 'font-cairo tracking-normal' : 'tracking-widest uppercase'
          }`}
        >
          <span>{AGENCY_INFO.name[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{isRtl ? 'عطلات مصممة خصيصاً حول العالم' : 'Tailored Vacations Across the World'}</span>
          <span aria-hidden="true">·</span>
          <span>{isRtl ? 'خدمة كونسيرج خاصة' : 'Bespoke Concierge'}</span>
        </div>

        {/* Primary Hero Headline with Google Cairo in Arabic */}
        <h1
          className={`text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-4xl ${
            isRtl
              ? 'font-cairo font-extrabold leading-snug tracking-normal'
              : 'font-serif tracking-tight leading-[1.15]'
          }`}
          style={{
            textWrap: 'balance',
            fontFamily: isRtl ? "'Cairo', 'Segoe UI', Tahoma, sans-serif" : undefined,
          }}
        >
          {AGENCY_INFO.tagline[lang]}
        </h1>

        {/* Value Proposition Subtitle */}
        <p
          className={`text-base sm:text-xl text-neutral-200 max-w-2xl leading-relaxed mb-10 ${
            isRtl ? 'font-cairo font-normal' : 'font-light'
          }`}
        >
          {isRtl
            ? 'اكتشف تجارب سفر مصممة خصيصاً للأزواج والعائلات. في وايت بالاس، يتولى فريق خبرائنا عناء التخطيط لتقديم عطلات استثنائية حول العالم — من الشواطئ الساحرة إلى أروع المغامرات في الإمارات.'
            : `${AGENCY_INFO.subtagline.en}. At White Palace, our expert team takes the hassle out of planning, crafting bespoke vacations across the globe — from serene coastal escapes to unique adventures in the UAE.`}
        </p>

        {/* Action Pair */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
          <button
            type="button"
            onClick={onPlanTripClick}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#c5a059] hover:bg-[#b08d46] text-neutral-950 font-semibold text-sm rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isRtl ? 'خطّط رحلتك اليوم' : 'Plan Your Trip Today'}</span>
            <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={onExploreClick}
            className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 font-medium text-sm rounded-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>{isRtl ? 'استكشف رحلات لا تُنسى' : 'Explore Unforgettable Journeys'}</span>
          </button>
        </div>

        {/* Proof & Trust Markers Strip */}
        <div
          className={`w-full max-w-3xl pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-[#dac9ac] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                {isRtl ? 'كونسيرج شخصي خاص' : 'Private Concierge'}
              </div>
              <div className="text-xs text-neutral-300">
                {isRtl
                  ? 'برامج مصممة حصرياً للأزواج والعائلات'
                  : 'Tailored exclusively for couples and families'}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#dac9ac] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                {isRtl ? 'تنظيم سلس ومتكامل' : 'Seamless Logistics'}
              </div>
              <div className="text-xs text-neutral-300">
                {isRtl
                  ? 'توصيلات VIP ودعم ميداني على مدار 24/7'
                  : 'VIP transfers and 24/7 on-ground assistance'}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <HeartHandshake className="w-5 h-5 text-[#dac9ac] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                {isRtl ? 'خبرة سفر عالمية' : 'Worldwide Expertise'}
              </div>
              <div className="text-xs text-neutral-300">
                {isRtl
                  ? 'وكالة معتمدة في الجيزة بشراكات دولية حصرية'
                  : 'Certified Giza agency with private global partners'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom gradient separator */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FAF9F6] to-transparent pointer-events-none" />
    </section>
  );
};
