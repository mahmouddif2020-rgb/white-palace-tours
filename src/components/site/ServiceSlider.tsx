import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { wa, type L } from '../../data/site';
import umrahImg from '../../assets/images/umrah-kaaba-2026.jpg';
import hajjImg from '../../assets/images/hajj-2026.jpg';
import flightsImg from '../../assets/images/flight-hero-2026.jpg';
import visasImg from '../../assets/images/passport-2026.jpg';

interface Slide {
  key: string;
  img: string;
  alt: L;
  title: L;
  body: L;
  href: string;
  cta: L;
  enquiry: L;
}

const SLIDES: Slide[] = [
  {
    key: 'umrah',
    img: umrahImg,
    alt: { ar: 'الكعبة المشرفة وسط الحرم المكي', en: 'The Kaaba inside the Grand Mosque' },
    title: { ar: 'العمرة', en: 'Umrah' },
    body: {
      ar: 'برامج عمرة بالطيران والفنادق والانتقالات، والمواعيد والفنادق من جداول الشركة.',
      en: 'Umrah programmes with flights, hotels and transfers, on dates and hotels from our own sheets.',
    },
    href: '/umrah.html',
    cta: { ar: 'شوف البرامج', en: 'See the programmes' },
    enquiry: { ar: 'استفسار عن العمرة', en: 'Umrah enquiry' },
  },
  {
    key: 'hajj',
    img: hajjImg,
    alt: { ar: 'جبل عرفات والحجاج في يوم الحج', en: 'Mount Arafat and pilgrims during Hajj' },
    title: { ar: 'الحج', en: 'Hajj' },
    body: {
      ar: 'ترتيب كامل للحج: التأشيرة والطيران والفنادق والانتقالات ومشرف مع كل مجموعة.',
      en: 'The full Hajj arrangement: visa, flights, hotels, transfers and a guide with every group.',
    },
    href: '/umrah.html',
    cta: { ar: 'اعرف أكتر', en: 'Learn more' },
    enquiry: { ar: 'استفسار عن الحج', en: 'Hajj enquiry' },
  },
  {
    key: 'flights',
    img: flightsImg,
    alt: { ar: 'طائرة فوق السحاب في رحلة من القاهرة', en: 'An aircraft above the clouds' },
    title: { ar: 'الطيران', en: 'Flights' },
    body: {
      ar: 'تذاكر على الخطوط اللي بنحجز عليها فعلاً من القاهرة، بأوقات وأسعار واضحة قبل الحجز.',
      en: 'Tickets on the airlines we actually book from Cairo, with clear times and fares before you book.',
    },
    href: '/flights',
    cta: { ar: 'صفحة الطيران', en: 'Flights page' },
    enquiry: { ar: 'استفسار عن تذكرة طيران', en: 'Flight ticket enquiry' },
  },
  {
    key: 'visas',
    img: visasImg,
    alt: { ar: 'جواز سفر وأختام دخول على خريطة', en: 'A passport with entry stamps on a map' },
    title: { ar: 'التأشيرات', en: 'Visas' },
    body: {
      ar: 'تأشيرة عمرة أو زيارة، والباركود والتأمين الطبي، ومراجعة المستندات قبل السفر.',
      en: 'Umrah or visit visas, the barcode and medical insurance, and a document check before travel.',
    },
    href: '/visas.html',
    cta: { ar: 'شوف التأشيرات', en: 'See the visas' },
    enquiry: { ar: 'استفسار عن تأشيرة', en: 'Visa enquiry' },
  },
];

const DURATION = 5600;

export const ServiceSlider: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setActive(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % SLIDES.length);
    }, DURATION);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="services"
      aria-label={isRtl ? 'خدمات وايت بالاس' : 'White Palace services'}
      className="relative isolate h-[470px] w-full scroll-mt-20 overflow-hidden bg-[#0E4A3C] sm:h-[500px] lg:h-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {SLIDES.map((slide, i) => {
        const isActive = i === active;
        return (
          <div
            key={slide.key}
            className="absolute inset-0 transition-opacity duration-[1100ms] ease-out"
            style={{ opacity: isActive ? 1 : 0, zIndex: isActive ? 1 : 0 }}
            aria-hidden={!isActive}
          >
            <img
              src={slide.img}
              alt={slide.alt[lang]}
              className="h-full w-full object-cover"
              decoding="async"
            />
          </div>
        );
      })}

      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background: isRtl
            ? 'linear-gradient(270deg, rgba(6,32,25,0.88) 0%, rgba(6,32,25,0.70) 30%, rgba(6,32,25,0.20) 60%, rgba(6,32,25,0) 100%)'
            : 'linear-gradient(90deg, rgba(6,32,25,0.88) 0%, rgba(6,32,25,0.70) 30%, rgba(6,32,25,0.20) 60%, rgba(6,32,25,0) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-64 bg-gradient-to-t from-[#062019]/95 via-[#062019]/60 to-transparent sm:h-40 sm:from-[#062019]/85 sm:via-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[#062019]/35 sm:bg-transparent"
        aria-hidden="true"
      />

      <div className="relative z-[3] mx-auto flex h-full max-w-[1300px] items-end px-6 pb-14 sm:items-center sm:pb-0 sm:px-8 lg:px-10">
        <div className="w-full max-w-[520px]">
          {SLIDES.map((slide, i) => {
            const isActive = i === active;
            return (
              <div
                key={slide.key}
                className={isActive ? 'block' : 'hidden'}
                aria-hidden={!isActive}
              >
                <h2 className="text-[32px] font-extrabold leading-tight text-white sm:text-[38px] lg:text-[44px]">
                  {slide.title[lang]}
                </h2>
                <p className="mt-3 max-w-[440px] text-[13.5px] leading-[1.95] text-white/85 sm:text-[14.5px]">
                  {slide.body[lang]}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={slide.href}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[13.5px] font-bold text-[#0E4A3C] transition hover:bg-[#FBF6EE]"
                  >
                    {slide.cta[lang]}
                    <ArrowLeft className={`h-4 w-4 ${isRtl ? '' : 'rotate-180'}`} />
                  </a>
                  <a
                    href={wa(slide.enquiry[lang])}
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-[13.5px] font-bold text-white transition hover:border-white/70"
                  >
                    <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                    {isRtl ? 'واتساب' : 'WhatsApp'}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-6 z-[4] flex items-center gap-2 end-6 sm:end-8 lg:end-10">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.key}
            type="button"
            onClick={() => go(i)}
            aria-label={`${slide.title[lang]} ${i + 1}/${SLIDES.length}`}
            aria-current={i === active}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === active ? 'w-9 bg-white' : 'w-4 bg-white/45 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
