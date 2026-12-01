import React from 'react';
import { Shield, Sparkles, Heart, Compass } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import palaceDetailImg from '../assets/images/grand_palace_architecture_1792086231271.jpg';
import { useLanguage } from '../context/LanguageContext';

export const AboutSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  return (
    <section id="about" className="py-24 bg-[#FAF9F6] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left/Start Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-neutral-900 border border-neutral-200">
              <img
                src={palaceDetailImg}
                alt={
                  isRtl
                    ? 'عمارة القصر الأبيض والبرك العاكسة الهادئة'
                    : 'White Palace architecture and serene courtyard pools'
                }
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
                  {isRtl ? 'وكالة سفر خاصة' : 'Private Travel Atelier'}
                </div>
                <div className={`${isRtl ? 'font-cairo' : 'font-serif'} text-2xl font-bold mb-1`}>
                  {AGENCY_INFO.name[lang]}
                </div>
                <p className="text-xs text-neutral-300">
                  {isRtl
                    ? 'مقرنا في مدينة 6 أكتوبر، الجيزة · نصمم رحلات لا تُنسى حول العالم.'
                    : 'Headquartered in 6th of October, Giza · Delivering unforgettable bespoke journeys worldwide.'}
                </p>
              </div>
            </div>

            {/* Subtle decorative offset card */}
            <div className="hidden sm:block absolute -bottom-6 -end-6 bg-white p-5 rounded-xl shadow-lg border border-neutral-200 max-w-xs">
              <div
                className={`text-xs font-semibold text-neutral-400 mb-1 ${
                  isRtl ? '' : 'uppercase tracking-wider'
                }`}
              >
                {isRtl ? 'ضماننا لك' : 'Our Guarantee'}
              </div>
              <div className={`${isRtl ? 'font-cairo' : 'font-serif'} text-sm font-bold text-neutral-900`}>
                {isRtl ? 'بلا أي عناء · تخصيص 100%' : 'Zero hassle. 100% Tailored.'}
              </div>
              <p className="text-xs text-neutral-600 mt-1">
                {isRtl
                  ? 'يتم تنسيق كل حجز وتوصيل وجولة خاصة مباشرة بواسطة خبراء سفر متمرسين.'
                  : 'Every reservation, transfer, and private tour is coordinated directly by seasoned travel architects.'}
              </p>
            </div>
          </div>

          {/* Right/End Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div
              className={`text-xs font-semibold text-[#b08d46] ${
                isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
              }`}
            >
              {isRtl ? 'من نحن' : 'Who We Are'}
            </div>

            <h2
              className={`${
                isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight leading-tight'
              } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900`}
              style={{ textWrap: 'balance' }}
            >
              {isRtl
                ? 'نصنع رحلات لا تُنسى بكل سلاسة وراحة'
                : 'Crafting Unforgettable Journeys with Pure Ease'}
            </h2>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-light">
              {AGENCY_INFO.aboutMission[lang]}
            </p>

            <p className="text-sm text-neutral-600 leading-relaxed">
              {isRtl
                ? 'سواء كنت تحلم بهدوء الكثبان الصحراوية عند الغسق، أو الإبحار الخاص بالكاتاماران عبر الخلجان الجبلية الهادئة، أو الجولات الثقافية الراقية في أجمل العواصم مع أحبائك، فإننا نصوغ كل لحظة بعناية وضيافة استثنائية.'
                : 'Whether you yearn for the secluded serenity of Arabian red dunes at twilight, private catamaran sailing through tranquil mountain coves, or grand cultural tours of marble capitals with your loved ones, we curate each moment with meticulous hospitality.'}
            </p>

            {/* Core Pillars */}
            <div className="pt-6 border-t border-neutral-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                  <Heart className="w-4 h-4 text-[#c5a059]" />
                  <span>{isRtl ? 'للأزواج المغامرين' : 'Adventurous Couples'}</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {isRtl
                    ? 'عشاء خاص تحت النجوم، جولات سفاري كلاسيكية، ملاذات شاطئية رومانسية ومفاجآت للمناسبات الخاصة.'
                    : 'Private stargazing dinners, vintage safari dune rides, romantic beach hideaways, and anniversary surprises.'}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                  <Shield className="w-4 h-4 text-[#c5a059]" />
                  <span>{isRtl ? 'الرحلات العائلية' : 'Family Expeditions'}</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {isRtl
                    ? 'برامج ملائمة للأطفال، فلل خاصة واسعة، جولات ثقافية منتقاة ومواصلات خاصة مريحة.'
                    : 'Kid-friendly itineraries, spacious private villas, curated cultural walks, and comfortable private transport.'}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                  <Compass className="w-4 h-4 text-[#c5a059]" />
                  <span>{isRtl ? 'كونسيرج شامل من البداية للنهاية' : 'End-to-End Concierge'}</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {isRtl
                    ? 'من لحظة مغادرتك من مصر أو من الخارج حتى وصولك لوجهتك، يدير منسّقك الخاص كافة التفاصيل.'
                    : 'From your departure in Egypt or abroad to your vacation arrival, your dedicated host manages every detail.'}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900">
                  <Sparkles className="w-4 h-4 text-[#c5a059]" />
                  <span>{isRtl ? 'شفافية وتجربة حصرية' : 'Tailored & Transparent'}</span>
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {isRtl
                    ? 'بلا رسوم مخفية ولا رحلات جماعية تقليدية — فقط سفر فاخر مصمم خصيصاً لراحتكم.'
                    : 'No hidden fees, no standard commercial tour groups — only authentic, bespoke luxury travel.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
