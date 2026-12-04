import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass, ShieldCheck, BadgeCheck, MessageCircle } from 'lucide-react';
import heroImg from '../assets/images/haram-hero-2026.jpg';
import flightHeroImg from '../assets/images/flight-hero-2026.jpg';
import { AGENCY_INFO } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onExploreClick: () => void;
}

const HERO_SLIDES = [
  {
    src: heroImg,
    alt: {
      ar: 'الكعبة المشرفة في الحرم المكي وسط المعتمرين',
      en: 'The Kaaba in the Grand Mosque in Makkah, surrounded by pilgrims',
    },
    position: 'center 22%',
  },
  {
    src: flightHeroImg,
    alt: {
      ar: 'جناح طائرة فوق السحاب في رحلة طيران',
      en: 'An aircraft wing above the clouds on a flight',
    },
    position: 'center 50%',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const { lang, isRtl } = useLanguage();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  const whatsappHref = `${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(
    isRtl
      ? 'مرحباً وايت بالاس، عايز أستفسر عن حجز عمرة أو حج أو تذكرة طيران.'
      : 'Hello White Palace, I would like to ask about Umrah, Hajj or a flight ticket.'
  )}`;

  const trust = [
    {
      icon: ShieldCheck,
      title: { ar: 'أكتر من 40 سنة', en: 'More than 40 years' },
      sub: { ar: 'في خدمة ضيوف الرحمن', en: 'Serving pilgrims' },
    },
    {
      icon: BadgeCheck,
      title: { ar: 'ترخيص وزارة السياحة 476', en: 'Ministry of Tourism licence 476' },
      sub: { ar: 'فئة (أ)', en: 'Category A' },
    },
    {
      icon: Compass,
      title: { ar: 'فرع مدينة 6 أكتوبر', en: '6th of October branch' },
      sub: { ar: 'الجيزة', en: 'Giza' },
    },
  ];

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((item, index) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt[lang]}
            referrerPolicy="no-referrer"
            style={{ objectPosition: item.position }}
            className={`absolute inset-0 w-full h-full object-cover transform scale-105 brightness-[0.92] transition-opacity duration-[1400ms] ease-in-out ${
              index === slide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/50 to-neutral-950/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(3,10,8,0.55)_0%,rgba(3,10,8,0.28)_45%,rgba(3,10,8,0)_72%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center flex flex-col items-center">
        <div
          className={`flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-medium text-[#dac9ac] mb-5 ${
            isRtl ? 'font-cairo tracking-normal' : 'tracking-widest uppercase'
          }`}
        >
          <span>{AGENCY_INFO.name[lang]}</span>
          <span aria-hidden="true">·</span>
          <span>{isRtl ? 'شركة سياحة فئة (أ)' : 'Category A tourism company'}</span>
        </div>

        <h1
          className={`text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 max-w-4xl ${
            isRtl
              ? 'font-cairo font-extrabold leading-snug tracking-normal'
              : 'font-serif tracking-tight leading-[1.15]'
          }`}
          style={{ textWrap: 'balance' }}
        >
          {isRtl ? 'حجز طيران وعمرة وحج وتأشيرات في 6 أكتوبر' : 'Hajj, Umrah, flight tickets and visas'}
        </h1>

        <p
          className={`text-base sm:text-xl text-neutral-200 max-w-2xl leading-relaxed mb-8 ${
            isRtl ? 'font-cairo font-normal' : 'font-light'
          }`}
        >
          {isRtl
            ? 'إحنا شركة سياحة فئة (أ) من أكتر من 40 سنة. بنرتب الحج والعمرة كاملة، ونجيب تذاكر الطيران، ونساعدك في التأشيرات، ونظّم رحلات على حسب طلبك.'
            : 'A Category A tourism company for more than 40 years. We arrange complete Hajj and Umrah trips, book flight tickets, help with visas, and plan custom journeys.'}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#25D366] hover:bg-[#1ebe5b] text-neutral-950 font-bold text-sm rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isRtl ? 'كلمنا على واتساب' : 'Chat on WhatsApp'}</span>
            <span dir="ltr" className="font-mono text-xs opacity-80">
              {AGENCY_INFO.phoneFormatted}
            </span>
          </a>

          <a
            href="#hajj-umrah"
            className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/25 font-medium text-sm rounded-lg transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <span>{isRtl ? 'شوف برامج العمرة' : 'See Umrah programs'}</span>
            <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </a>
        </div>

        <div
          className={`w-full max-w-3xl pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 ${
            isRtl ? 'text-right' : 'text-left'
          }`}
        >
          {trust.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-[#dac9ac] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">{item.title[lang]}</div>
                  <div className="text-xs text-neutral-300">{item.sub[lang]}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#FAF9F6] to-transparent pointer-events-none" />
    </section>
  );
};
