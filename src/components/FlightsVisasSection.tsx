import React from 'react';
import { Plane, FileCheck2, Check, MessageCircle, ArrowLeft } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';
import flightsImg from '../assets/images/flight-section-2026.jpg';

interface ServiceCard {
  id: string;
  icon: typeof Plane;
  title: { ar: string; en: string };
  intro: { ar: string; en: string };
  bullets: { ar: string[]; en: string[] };
  cta: { ar: string; en: string };
  href: string;
  linkLabel: { ar: string; en: string };
  waText: { ar: string; en: string };
  image?: { src: string; alt: { ar: string; en: string } };
}

const SERVICES: ServiceCard[] = [
  {
    id: 'flights',
    icon: Plane,
    title: { ar: 'تذاكر الطيران', en: 'Flight tickets' },
    intro: {
      ar: 'قولنا رايح فين ومتى، ونقارنلك الرحلات حسب السعر والمواعيد وشركة الطيران والتوقفات.',
      en: 'Tell us where and when, and we compare flights by price, times, airline and stops.',
    },
    bullets: {
      ar: [
        'رحلات ذهاب وعودة أو ذهاب فقط',
        'مقارنة شركات الطيران والمواعيد',
        'حجز للأفراد والعائلات والمجموعات',
        'بنوضحلك شروط التذكرة قبل الحجز: الأمتعة، التغيير، والإلغاء',
      ],
      en: [
        'Return or one-way tickets',
        'Airline and schedule comparison',
        'Booking for individuals, families and groups',
        'Ticket conditions explained before booking: baggage, changes, cancellation',
      ],
    },
    cta: { ar: 'استفسار عن تذكرة', en: 'Ask about a ticket' },
    href: '/flights.html',
    linkLabel: { ar: 'تفاصيل أكتر', en: 'More details' },
    waText: {
      ar: 'مرحباً وايت بالاس، عايز أستفسر عن تذكرة طيران.',
      en: 'Hello White Palace, I would like to ask about a flight ticket.',
    },
    image: {
      src: flightsImg,
      alt: {
        ar: 'طائرة فوق السحاب عند الغروب',
        en: 'An aircraft above the clouds at sunset',
      },
    },
  },
  {
    id: 'visas',
    icon: FileCheck2,
    title: { ar: 'التأشيرات', en: 'Visas' },
    intro: {
      ar: 'نساعدك تعرف المتطلبات وتجهز المستندات وتتابع الإجراءات خطوة بخطوة.',
      en: 'We help you learn the requirements, prepare documents and follow the process step by step.',
    },
    bullets: {
      ar: [
        'معرفة المتطلبات حسب الوجهة',
        'تجهيز المستندات',
        'متابعة الإجراءات',
        'القرار النهائي في قبول التأشيرة للجهة المختصة، ومش بنضمن النتيجة',
      ],
      en: [
        'Requirements by destination',
        'Document preparation',
        'Following up the process',
        'The decision rests with the authority; approval is not guaranteed',
      ],
    },
    cta: { ar: 'استفسار عن تأشيرة', en: 'Ask about a visa' },
    href: '/visas.html',
    linkLabel: { ar: 'تفاصيل أكتر', en: 'More details' },
    waText: {
      ar: 'مرحباً وايت بالاس، عايز أستفسر عن تأشيرة.',
      en: 'Hello White Palace, I would like to ask about a visa.',
    },
  },
];

export const FlightsVisasSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  return (
    <section id="flights-visas" className="py-20 bg-white border-t border-neutral-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-3 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            {isRtl ? 'خدماتنا' : 'Our services'}
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight'
            } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl ? 'تذاكر الطيران والتأشيرات' : 'Flight tickets and visas'}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed">
            {isRtl
              ? 'خدمتين بنعملهم كل يوم في المكتب: نحجزلك تذكرة الطيران، ونساعدك في التأشيرة.'
              : 'Two things we do every day: booking your flight ticket and helping with your visa.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-[#FAF9F6] p-6 sm:p-8"
              >
                {service.image && (
                  <img
                    src={service.image.src}
                    alt={service.image.alt[lang]}
                    loading="lazy"
                    className="-mx-6 -mt-6 mb-6 h-40 w-[calc(100%+3rem)] object-cover sm:-mx-8 sm:-mt-8 sm:mb-7 sm:h-44 sm:w-[calc(100%+4rem)]"
                  />
                )}
                <div className="flex items-center gap-3.5 mb-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#c5a059]/15 border border-[#c5a059]/30">
                    <Icon className="h-5 w-5 text-[#b08d46]" />
                  </span>
                  <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-xl font-bold text-neutral-900`}>
                    {service.title[lang]}
                  </h3>
                </div>

                <p className="text-sm text-neutral-700 leading-relaxed mb-5">{service.intro[lang]}</p>

                <ul className="mb-6 space-y-2.5">
                  {service.bullets[lang].map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-neutral-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#b08d46]" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-200/70">
                  <a
                    href={`${AGENCY_INFO.whatsappUrl}?text=${encodeURIComponent(service.waText[lang])}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0b3b2e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f4b3a]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{service.cta[lang]}</span>
                  </a>
                  <a
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-800 hover:text-[#b08d46] transition-colors"
                  >
                    <span>{service.linkLabel[lang]}</span>
                    <ArrowLeft className={`h-4 w-4 ${isRtl ? '' : 'rotate-180'}`} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">
          {isRtl
            ? 'الاستفسار مش تأكيد حجز، ومفيش دفع من خلال الموقع.'
            : 'An enquiry is not a booking, and no payment is taken on the website.'}
        </p>
      </div>
    </section>
  );
};
