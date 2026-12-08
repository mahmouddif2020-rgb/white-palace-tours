import React, { useState } from 'react';
import { Phone, Menu, X, Globe2, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SITE, NAV_ITEMS, wa } from '../../data/site';

export const Header: React.FC<{ active?: string }> = ({ active = '' }) => {
  const { lang, isRtl, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE3D0] bg-[#FBF6EE]/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <div className="flex h-[72px] items-center justify-between gap-4 lg:h-[88px]">
          {/* Brand */}
          <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="White Palace">
            <span className="text-[21px] font-extrabold leading-none text-[#16241E] lg:text-[26px]">
              {SITE.brandPrimary[lang]}
            </span>
            <span className="h-[18px] w-px bg-[#D9CBB4]" aria-hidden="true" />
            <span className="text-[12px] font-bold text-[#B4512E] lg:text-[13.5px]">
              {SITE.brandSecondary[lang]}
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 text-[14.5px] font-semibold text-[#3B4A43] lg:flex xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.key;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  className={`whitespace-nowrap pb-1 transition-colors hover:text-[#0E4A3C] ${
                    isActive
                      ? 'border-b-2 border-[#0E4A3C] text-[#0E4A3C]'
                      : 'border-b-2 border-transparent'
                  }`}
                >
                  {item.label[lang]}
                </a>
              );
            })}
          </nav>

          {/* End group */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="hidden items-center gap-2 rounded-full bg-[#0E4A3C] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#0B3D31] sm:flex lg:px-5 lg:py-3 lg:text-[14px]"
            >
              <Phone className="h-4 w-4" />
              <span className="tabular-nums" dir="ltr">
                {SITE.phoneDisplay[lang]}
              </span>
            </a>

            <a
              href={wa()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E4A3C] text-white sm:hidden"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>

            <button
              type="button"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="hidden items-center gap-1.5 rounded-full border border-[#E8DCC9] bg-white px-3.5 py-2.5 text-[12px] font-bold text-[#16241E] transition hover:border-[#C9B89B] sm:flex"
              aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe2 className="h-3.5 w-3.5" />
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DCC9] bg-white text-[#16241E] lg:hidden"
              aria-label={isRtl ? 'القائمة' : 'Menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#EFE3D0] bg-[#FBF6EE] lg:hidden">
          <nav className="mx-auto flex max-w-[1300px] flex-col px-5 py-2 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#EFE3D0] py-3 text-[15px] font-semibold text-[#22322B] last:border-0"
              >
                {item.label[lang]}
              </a>
            ))}
            <div className="flex items-center gap-2 py-3">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="flex items-center gap-2 rounded-full bg-[#0E4A3C] px-4 py-2.5 text-[13px] font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                <span className="tabular-nums" dir="ltr">
                  {SITE.phoneDisplay[lang]}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                className="flex items-center gap-1.5 rounded-full border border-[#E8DCC9] bg-white px-3.5 py-2.5 text-[12px] font-bold text-[#16241E]"
              >
                <Globe2 className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'EN' : 'AR'}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
