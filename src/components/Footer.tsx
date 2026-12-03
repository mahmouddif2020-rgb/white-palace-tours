import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp, Facebook } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

export const Footer: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-neutral-800">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-baseline gap-1.5">
              <span
                className={`${
                  isRtl ? 'font-cairo tracking-normal' : 'font-serif tracking-tight'
                } text-2xl font-bold text-white`}
              >
                {AGENCY_INFO.brandPrimary[lang]}
              </span>
              <span
                className={`text-xs text-[#dac9ac] font-semibold ${
                  isRtl ? 'font-cairo tracking-normal' : 'font-sans uppercase tracking-widest'
                }`}
              >
                {AGENCY_INFO.brandSecondary[lang]}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              {isRtl
                ? 'شركة سياحة في مدينة 6 أكتوبر، الجيزة. حج وعمرة وتذاكر طيران وتأشيرات، ورحلات حسب الطلب.'
                : 'A travel company in 6th of October, Giza. Hajj, Umrah, flight tickets, visas and custom trips.'}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-colors"
                title={isRtl ? 'واتساب' : 'WhatsApp'}
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
              </a>
              <a
                href="https://www.facebook.com/whitepalaceegy/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-colors"
                title={isRtl ? 'فيسبوك' : 'Facebook'}
                aria-label={isRtl ? 'صفحة فيسبوك' : 'Facebook page'}
              >
                <Facebook className="w-4 h-4 text-[#8ab4f8]" />
              </a>
              <a
                href={`tel:${AGENCY_INFO.phone}`}
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-colors"
                title={isRtl ? 'اتصال مباشر' : 'Call Directly'}
              >
                <Phone className="w-4 h-4 text-[#dac9ac]" />
              </a>
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                className="w-9 h-9 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white flex items-center justify-center border border-neutral-800 transition-colors"
                title={isRtl ? 'راسلنا بالبريد' : 'Email Us'}
              >
                <Mail className="w-4 h-4 text-neutral-300" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <div
              className={`text-xs text-[#dac9ac] font-semibold ${
                isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
              }`}
            >
              {isRtl ? 'روابط سريعة' : 'Navigation'}
            </div>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <a href="#hajj-umrah" className="hover:text-white transition-colors">
                  {isRtl ? 'الحج والعمرة' : 'Hajj & Umrah'}
                </a>
              </li>
              <li>
                <a href="/umrah.html" className="hover:text-white transition-colors">
                  {isRtl ? 'العمرة والحج — التفاصيل' : 'Umrah & Hajj details'}
                </a>
              </li>
              <li>
                <a href="/as3ar-el-omra-2026.html" className="hover:text-white transition-colors">
                  {isRtl ? 'أسعار العمرة 2026' : 'Umrah prices 2026'}
                </a>
              </li>
              <li>
                <a href="/flights.html" className="hover:text-white transition-colors">
                  {isRtl ? 'حجز تذاكر طيران' : 'Flight tickets'}
                </a>
              </li>
              <li>
                <a href="/visas.html" className="hover:text-white transition-colors">
                  {isRtl ? 'التأشيرات' : 'Visas'}
                </a>
              </li>
              <li>
                <a href="#experiences" className="hover:text-white transition-colors">
                  {isRtl ? 'رحلات وتجارب' : 'Trips & experiences'}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {isRtl ? 'اتصل بنا' : 'Contact us'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <div
              className={`text-xs text-[#dac9ac] font-semibold ${
                isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
              }`}
            >
              {isRtl ? 'المقر ومواعيد العمل' : 'Headquarters & Hours'}
            </div>

            <div className="space-y-2.5 text-xs text-neutral-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#dac9ac] shrink-0 mt-0.5" />
                <span>{AGENCY_INFO.address[lang]}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#dac9ac] shrink-0" />
                <a
                  href={`tel:${AGENCY_INFO.phone}`}
                  dir="ltr"
                  className="hover:text-white transition-colors font-mono tabular-nums"
                >
                  {AGENCY_INFO.phoneFormatted}
                </a>
              </div>

              <div className="text-neutral-500 pt-1 leading-relaxed">
                {isRtl ? 'مواعيد العمل:' : 'Hours:'}{' '}
                {AGENCY_INFO.workingHours.days[lang]} ·{' '}
                <span className="font-mono tabular-nums" dir="ltr">
                  {AGENCY_INFO.workingHours.time}
                </span>{' '}
                ({AGENCY_INFO.workingHours.timezone[lang]})
                <br />
                {AGENCY_INFO.workingHours.closed[lang]}
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            {isRtl
              ? `جميع الحقوق محفوظة © ${AGENCY_INFO.copyrightYear} وايت بالاس للرحلات والسياحة.`
              : `Copyright © ${AGENCY_INFO.copyrightYear} White Palace Tours Agency - All Rights Reserved.`}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>{isRtl ? 'العودة للأعلى' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
