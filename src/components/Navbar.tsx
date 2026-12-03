import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ArrowRight, MessageCircle, Globe2 } from 'lucide-react';
import { AGENCY_INFO } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onPlanTripClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onPlanTripClick }) => {
  const { lang, isRtl, setLang } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#hajj-umrah', label: isRtl ? 'الحج والعمرة' : 'Hajj & Umrah' },
    { href: '#flights-visas', label: isRtl ? 'الطيران والتأشيرات' : 'Flights & Visas' },
    { href: '#experiences', label: isRtl ? 'رحلات' : 'Trips' },
    { href: '#about', label: isRtl ? 'من نحن' : 'About' },
    { href: '#gallery', label: isRtl ? 'معرض الصور' : 'Photo Gallery' },
    { href: '#contact', label: isRtl ? 'اتصل بنا' : 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-neutral-200/80 py-3.5'
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#"
            className={`flex items-baseline gap-1.5 whitespace-nowrap shrink-0 group ${
              isScrolled ? 'text-neutral-900' : 'text-white'
            }`}
          >
            <span
              className={`${
                isRtl ? 'font-cairo tracking-normal' : 'font-serif tracking-tight'
              } text-xl sm:text-2xl font-bold`}
            >
              {AGENCY_INFO.brandPrimary[lang]}
            </span>
            <span
              className={`text-xs font-semibold ${
                isRtl ? 'font-cairo tracking-normal' : 'font-sans uppercase tracking-widest'
              } ${isScrolled ? 'text-[#b08d46]' : 'text-[#dac9ac]'}`}
            >
              {AGENCY_INFO.brandSecondary[lang]}
            </span>
          </a>

          {/* Zone 2: Navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  isScrolled
                    ? 'text-neutral-700 hover:text-neutral-900'
                    : 'text-neutral-200 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language toggle, phone link, and primary CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Compact Language Switcher */}
            <div
              className={`flex items-center gap-0.5 p-0.5 rounded-lg border text-xs ${
                isScrolled
                  ? 'bg-neutral-100 border-neutral-200'
                  : 'bg-white/10 backdrop-blur-md border-white/20'
              }`}
              role="group"
              aria-label={isRtl ? 'تبديل اللغة' : 'Switch language'}
            >
              <Globe2
                className={`w-3.5 h-3.5 mx-1 hidden sm:block ${
                  isScrolled ? 'text-[#b08d46]' : 'text-[#dac9ac]'
                }`}
              />
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer font-cairo whitespace-nowrap shrink-0 ${
                  lang === 'ar'
                    ? 'bg-[#c5a059] text-neutral-950 shadow-xs'
                    : isScrolled
                    ? 'text-neutral-600 hover:text-neutral-950'
                    : 'text-neutral-200 hover:text-white'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer font-sans whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-[#c5a059] text-neutral-950 shadow-xs'
                    : isScrolled
                    ? 'text-neutral-600 hover:text-neutral-950'
                    : 'text-neutral-200 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={`tel:${AGENCY_INFO.phone}`}
              className={`hidden xl:flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap tracking-wide py-1.5 px-3 rounded-md transition-colors ${
                isScrolled
                  ? 'text-neutral-700 hover:bg-neutral-100'
                  : 'text-white/90 hover:bg-white/10'
              }`}
              title={isRtl ? 'اتصل بوكالة وايت بالاس للسياحة' : 'Call White Palace Tours'}
            >
              <Phone className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="tabular-nums font-mono" dir="ltr">
                {AGENCY_INFO.phoneFormatted}
              </span>
            </a>

            <button
              type="button"
              onClick={onPlanTripClick}
              className={`hidden sm:flex px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 items-center gap-1.5 cursor-pointer shadow-xs ${
                isScrolled
                  ? 'bg-neutral-900 text-white hover:bg-neutral-800'
                  : 'bg-white text-neutral-950 hover:bg-neutral-100'
              }`}
            >
              <span>{isRtl ? 'خطّط رحلتك' : 'Plan Your Trip'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg md:hidden transition-colors cursor-pointer ${
                isScrolled ? 'text-neutral-800 hover:bg-neutral-100' : 'text-white hover:bg-white/15'
              }`}
              aria-label={isRtl ? 'فتح القائمة' : 'Toggle Navigation Menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white text-neutral-900 border-b border-neutral-200 px-6 py-6 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-4 text-base font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-neutral-700 hover:text-neutral-950"
              >
                {link.label}
              </a>
            ))}

            <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3">
              <a
                href={`tel:${AGENCY_INFO.phone}`}
                className="flex items-center gap-2 text-sm text-neutral-800 font-medium py-1"
              >
                <Phone className="w-4 h-4 text-[#c5a059]" />
                <span className="tabular-nums font-mono" dir="ltr">
                  {AGENCY_INFO.phoneFormatted}
                </span>
              </a>
              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-emerald-700 font-medium py-1"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>{isRtl ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPlanTripClick();
                }}
                className="w-full mt-2 py-2.5 bg-neutral-900 text-white rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isRtl ? 'خطّط رحلتك اليوم' : 'Plan Your Trip Today'}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
