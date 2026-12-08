import React, { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { wa } from '../../data/site';
import { Credentials, TrustRow, WaButton, OutlineButton } from './Bits';
import umrahImg from '../../assets/images/umrah-kaaba-2026.jpg';
import hajjImg from '../../assets/images/hajj-2026.jpg';
import flightsImg from '../../assets/images/flight-hero-2026.jpg';
import visasImg from '../../assets/images/passport-2026.jpg';

const accent = (t: string) => <span className="text-[#E8A87C]">{t}</span>;

interface HeroSlide {
  key: string;
  img: string;
  alt: string;
  head: React.ReactNode;
  body: string;
  href: string;
  cta: string;
  enquiry: string;
}

const DURATION = 6200;

export const HeroRotator: React.FC<{ card?: React.ReactNode }> = ({ card }) => {
  const { isRtl } = useLanguage();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides: HeroSlide[] = isRtl
    ? [
        {
          key: 'umrah',
          img: umrahImg,
          alt: 'الكعبة المشرفة وسط الحرم المكي',
          head: (
            <>
              يقولنا 40 سنة بنرتب {accent('رحلة العمر')}، وبنمشيها معاك خطوة بخطوة.
            </>
          ),
          body:
            'حج وعمرة وتذاكر طيران وتأشيرات، من أول المكالمة لحد رجوعك بالسلام: تأشيرة، طيران، فنادق قريبة من الحرم، انتقالات، ومشرف من الشركة معاك في كل خطوة.',
          href: '/umrah.html',
          cta: 'شوف برامج العمرة',
          enquiry: 'استفسار عن العمرة',
        },
        {
          key: 'hajj',
          img: hajjImg,
          alt: 'جبل عرفات والحجاج في يوم الحج',
          head: (
            <>
              الحج مش رحلة بس، الحج {accent('ركن')}، وإحنا معاك من التأشيرة لحد المشاعر.
            </>
          ),
          body:
            'ترتيب كامل للحج: التأشيرة والطيران والفنادق والانتقالات، ومشرف من الشركة مع كل مجموعة من أول يوم لآخر يوم.',
          href: '/umrah.html',
          cta: 'اعرف أكتر عن الحج',
          enquiry: 'استفسار عن الحج',
        },
        {
          key: 'flights',
          img: flightsImg,
          alt: 'طائرة فوق السحاب في رحلة من القاهرة',
          head: (
            <>
              بنحجز لك {accent('تذكرة الطيران')} على الخطوط اللي بنحجز عليها فعلاً، بأوقات وأسعار واضحة.
            </>
          ),
          body:
            'تذاكر من القاهرة لكل الوجهات، بنقولك السعر قبل الحجز وبنتابع معاك التعديل والإلغاء لو حصل أي تغيير في خطتك.',
          href: '/flights',
          cta: 'صفحة الطيران',
          enquiry: 'استفسار عن تذكرة طيران',
        },
        {
          key: 'visas',
          img: visasImg,
          alt: 'جواز سفر وأختام دخول على خريطة',
          head: (
            <>
              {accent('تأشيرتك')} وتأمينك ومراجعة أوراقك قبل السفر، من غير وجع دماغ.
            </>
          ),
          body:
            'تأشيرة عمرة أو زيارة، الباركود والتأمين الطبي، ومراجعة المستندات قبل ما تسافر عشان متتوقفش في المطار.',
          href: '/visas.html',
          cta: 'شوف التأشيرات',
          enquiry: 'استفسار عن تأشيرة',
        },
      ]
    : [
        {
          key: 'umrah',
          img: umrahImg,
          alt: 'The Kaaba inside the Grand Mosque in Makkah',
          head: (
            <>
              Forty years of arranging {accent('the trip of a lifetime')}, and we walk it with you
              step by step.
            </>
          ),
          body:
            'Hajj, Umrah, flight tickets and visas, from the first call to your safe return: visa, flights, hotels close to the Haram, transfers, and a guide from the company with you at every step.',
          href: '/umrah.html',
          cta: 'See the Umrah programmes',
          enquiry: 'Umrah enquiry',
        },
        {
          key: 'hajj',
          img: hajjImg,
          alt: 'Mount Arafat and pilgrims during Hajj',
          head: (
            <>
              Hajj is not just a trip, it is {accent('a pillar')}, and we are with you from the visa
              to the holy sites.
            </>
          ),
          body:
            'The full Hajj arrangement: visa, flights, hotels and transfers, with a guide from the company with every group from the first day to the last.',
          href: '/umrah.html',
          cta: 'More about Hajj',
          enquiry: 'Hajj enquiry',
        },
        {
          key: 'flights',
          img: flightsImg,
          alt: 'An aircraft above the clouds',
          head: (
            <>
              We book {accent('your ticket')} on the airlines we actually use, with clear times and
              fares.
            </>
          ),
          body:
            'Tickets from Cairo to every destination. You hear the fare before you book, and we stay with you through changes and cancellations.',
          href: '/flights',
          cta: 'Flights page',
          enquiry: 'Flight ticket enquiry',
        },
        {
          key: 'visas',
          img: visasImg,
          alt: 'A passport with entry stamps on a map',
          head: (
            <>
              {accent('Your visa')}, your insurance and a document check before you travel, without
              the headache.
            </>
          ),
          body:
            'Umrah or visit visas, the barcode and medical insurance, and a document check before you fly so nothing stops you at the airport.',
          href: '/visas.html',
          cta: 'See the visas',
          enquiry: 'Visa enquiry',
        },
      ];

  const count = slides.length;

  const go = useCallback(
    (next: number) => {
      setActive(((next % count) + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (paused) return;
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), DURATION);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const slide = slides[active];

  return (
    <section
      className="relative isolate overflow-hidden bg-[#0E4A3C]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={isRtl ? 'خدمات الشركة' : 'Our services'}
    >
      {slides.map((s, i) => (
        <img
          key={s.key}
          src={s.img}
          alt={i === active ? s.alt : ''}
          aria-hidden={i === active ? undefined : 'true'}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[900ms] ease-out ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div
        className="absolute inset-0 bg-gradient-to-t from-[#04170F]/95 via-[#04170F]/70 to-[#04170F]/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#04170F]/60 via-[#04170F]/25 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-l from-[#04170F]/70 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[600px] max-w-[1300px] flex-col justify-end px-5 pb-7 pt-20 sm:px-8 sm:pb-10 lg:min-h-[700px] lg:justify-center lg:pb-14">
        <div className="max-w-[610px]" aria-live="polite">
          <Credentials onImage />

          <div key={slide.key} className="animate-[heroFade_600ms_ease-out]">
            <h1 className="mt-5 min-h-[132px] text-[30px] font-extrabold leading-[1.45] text-white sm:min-h-[168px] sm:text-[38px] lg:min-h-[190px] lg:text-[46px] lg:leading-[1.35]">
              {slide.head}
            </h1>

            <p className="mt-4 min-h-[104px] max-w-[520px] text-[13.5px] leading-[1.95] text-white/85 sm:min-h-[88px] sm:text-[15px]">
              {slide.body}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WaButton
                href={wa(slide.enquiry)}
                className="!bg-white !text-[#0E4A3C] hover:!bg-[#FBF6EE]"
              >
                {isRtl ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
              </WaButton>
              <OutlineButton
                href={slide.href}
                className="!border-white/40 !bg-white/10 !text-white backdrop-blur-sm hover:!border-white/70"
              >
                {slide.cta}
                <ArrowLeft className="ms-1.5 h-4 w-4 rtl:rotate-0 ltr:rotate-180" />
              </OutlineButton>
            </div>
          </div>

          <div className="mt-7 hidden lg:block">
            <TrustRow variant="home" onImage />
          </div>
        </div>

        {card && active === 0 && (
          <div className="mt-7 w-full rounded-2xl border border-white/20 bg-white/95 p-4 shadow-[0_20px_50px_-30px_rgba(4,23,15,0.9)] backdrop-blur-sm sm:max-w-[360px] lg:absolute lg:bottom-12 lg:end-8 lg:mt-0 lg:w-[330px] lg:p-5">
            {card}
          </div>
        )}

        <div className="mt-6 flex items-center gap-3 lg:mt-0">
          <div className="flex items-center gap-2" role="tablist" aria-label={isRtl ? 'شرائح الهيرو' : 'Hero slides'}>
            {slides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={s.cta}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${
                  i === active ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label={isRtl ? 'الشريحة التالية' : 'Next slide'}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition hover:border-white/70"
          >
            <ChevronLeft className="h-4 w-4 rtl:block ltr:hidden" />
            <ChevronRight className="hidden h-4 w-4 ltr:block" />
          </button>
        </div>
      </div>
    </section>
  );
};
