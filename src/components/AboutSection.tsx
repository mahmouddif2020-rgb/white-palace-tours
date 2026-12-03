import React from 'react';
import { ShieldCheck, Plane, FileCheck2, Compass, BadgeCheck } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import palaceDetailImg from '../assets/images/grand_palace_architecture_1792086231271.jpg';
import { useLanguage } from '../context/LanguageContext';

export const AboutSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  const pillars = [
    {
      icon: ShieldCheck,
      title: { ar: 'الحج والعمرة', en: 'Hajj and Umrah' },
      body: {
        ar: 'برنامج كامل: تذاكر، تأشيرة، إقامة في مكة والمدينة، وانتقالات، ومتابعة من فريق الشركة.',
        en: 'A complete program: tickets, visa, accommodation in Makkah and Madinah, transfers and team follow-up.',
      },
    },
    {
      icon: Plane,
      title: { ar: 'تذاكر الطيران', en: 'Flight tickets' },
      body: {
        ar: 'بنقارنلك الرحلات حسب السعر والمواعيد، ونوضحلك شروط التذكرة قبل الحجز.',
        en: 'We compare flights by price and times, and explain the ticket conditions before booking.',
      },
    },
    {
      icon: FileCheck2,
      title: { ar: 'التأشيرات', en: 'Visas' },
      body: {
        ar: 'بنعرفك متطلبات الوجهة، ونجهز المستندات معاك، ونتابع الإجراءات.',
        en: 'We explain the requirements, prepare documents with you and follow the process.',
      },
    },
    {
      icon: Compass,
      title: { ar: 'رحلات حسب الطلب', en: 'Custom trips' },
      body: {
        ar: 'للعائلات والمجموعات، على حسب ميزانيتك ومواعيدك وعدد الأفراد.',
        en: 'For families and groups, according to your budget, dates and group size.',
      },
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF9F6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-neutral-900 border border-neutral-200">
              <img
                src={palaceDetailImg}
                alt={isRtl ? 'عمارة القصر الأبيض والبرك العاكسة الهادئة' : 'White Palace architecture and courtyard pools'}
                referrerPolicy="no-referrer"
                className="w-full h-[460px] sm:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-6 start-6 end-6 text-white">
                <div
                  className={`text-xs text-[#dac9ac] font-semibold mb-1 ${
                    isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
                  }`}
                >
                  {isRtl ? 'مكتبنا' : 'Our office'}
                </div>
                <div className={`${isRtl ? 'font-cairo' : 'font-serif'} text-2xl font-bold mb-1`}>
                  {AGENCY_INFO.name[lang]}
                </div>
                <p className="text-xs text-neutral-300">
                  {isRtl
                    ? 'مدينة 6 أكتوبر، الجيزة · ترخيص وزارة السياحة 476 فئة (أ)'
                    : '6th of October, Giza · Ministry of Tourism licence 476, Category A'}
                </p>
              </div>
            </div>

            <div className="hidden sm:block absolute -bottom-6 -end-6 bg-white p-5 rounded-xl shadow-lg border border-neutral-200 max-w-xs">
              <div className="flex items-center gap-2 text-[#b08d46] mb-1">
                <BadgeCheck className="w-4 h-4" />
                <span className={`text-xs font-semibold ${isRtl ? '' : 'uppercase tracking-wider'}`}>
                  {isRtl ? 'الترخيص' : 'Licence'}
                </span>
              </div>
              <div className={`${isRtl ? 'font-cairo' : 'font-serif'} text-sm font-bold text-neutral-900`}>
                {isRtl ? 'وزارة السياحة — رقم 476 فئة (أ)' : 'Ministry of Tourism — no. 476, Category A'}
              </div>
              <p className="text-xs text-neutral-600 mt-1">
                {isRtl
                  ? 'ومسجلة على البوابة المصرية للعمرة.'
                  : 'Also registered on the Egyptian Umrah portal.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div
              className={`text-xs font-semibold text-[#b08d46] ${
                isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
              }`}
            >
              {isRtl ? 'من نحن' : 'Who we are'}
            </div>

            <h2
              className={`${
                isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight leading-tight'
              } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900`}
              style={{ textWrap: 'balance' }}
            >
              {isRtl ? 'شركة سياحة فئة (أ) من أكتر من 40 سنة' : 'A Category A tourism company for more than 40 years'}
            </h2>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
              {AGENCY_INFO.aboutMission[lang]}
            </p>

            <p className="text-sm text-neutral-600 leading-relaxed">
              {isRtl
                ? 'شغلنا الأساسي الحج والعمرة، ومعاهم بنحجز تذاكر الطيران ونساعد في التأشيرات. ولو عايز رحلة للعيلة أو مجموعة، بنعملك برنامج على حسب ميزانيتك ومواعيدك.'
                : 'Our core work is Hajj and Umrah, alongside flight tickets and visa help. For families or groups we build a program around your budget and dates.'}
            </p>

            <div className="pt-6 border-t border-neutral-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div key={i} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                      <Icon className="w-4 h-4 text-[#c5a059]" />
                      <span>{pillar.title[lang]}</span>
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed">{pillar.body[lang]}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
