import React from 'react';
import { Globe2, ShieldCheck, Users, MessageCircle, ArrowLeft, Check, Plane } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SITE, AIRLINES, TRUST_HOME, TRUST_FLIGHTS, wa, type L } from '../../data/site';

const trustIcon = (name: string) => {
  if (name === 'shield') return ShieldCheck;
  if (name === 'users') return Users;
  return Globe2;
};

export const Credentials: React.FC<{ onImage?: boolean }> = ({ onImage = false }) => {
  const { lang } = useLanguage();
  const pill = onImage
    ? 'border-white/30 bg-[#04170F]/55 text-white backdrop-blur-sm'
    : 'border-[#EFE3D0] bg-white text-[#16241E] shadow-[0_2px_10px_-6px_rgba(22,36,30,0.25)]';
  const mark = onImage ? 'text-white' : 'text-[#0E4A3C]';
  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
      <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10.5px] font-bold sm:px-4 sm:py-2.5 sm:text-[12.5px] ${pill}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${onImage ? 'bg-white' : 'bg-[#0E4A3C]'}`} aria-hidden="true" />
        {SITE.category[lang]}
      </span>
      <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10.5px] font-bold sm:px-4 sm:py-2.5 sm:text-[12.5px] ${pill}`}>
        <ShieldCheck className={`h-3.5 w-3.5 ${mark}`} />
        {SITE.licence[lang]}
      </span>
    </div>
  );
};

export const TrustRow: React.FC<{ variant?: 'home' | 'flights'; onImage?: boolean }> = ({
  variant = 'home',
  onImage = false,
}) => {
  const { lang } = useLanguage();
  const items = variant === 'home' ? TRUST_HOME : TRUST_FLIGHTS;
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2.5 border-t pt-5 ${onImage ? 'border-white/20' : 'border-[#EFE3D0]'}`}>
      {items.map((item, i) => {
        const Icon = trustIcon(item.icon);
        return (
          <div key={i} className="flex items-center gap-2">
            {i > 0 && (
              <span className={`me-1 hidden h-4 w-px sm:block ${onImage ? 'bg-white/25' : 'bg-[#E3D6C1]'}`} aria-hidden="true" />
            )}
            <Icon className={`h-4 w-4 shrink-0 ${onImage ? 'text-white/85' : 'text-[#0E4A3C]'}`} />
            <span
              className={`whitespace-nowrap text-[11.5px] font-medium lg:text-[12px] ${
                onImage ? 'text-white/85' : 'text-[#4C5C54]'
              }`}
            >
              {item.text[lang]}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const WaButton: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({
  href,
  children,
  className = '',
}) => (
  <a
    href={href}
    className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0E4A3C] px-7 py-4 text-[14.5px] font-bold text-white shadow-[0_14px_30px_-16px_rgba(14,74,60,0.9)] transition hover:bg-[#0B3D31] ${className}`}
  >
    {children}
    <MessageCircle className="h-[18px] w-[18px]" fill="currentColor" strokeWidth={0} />
  </a>
);

export const OutlineButton: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({
  href,
  children,
  className = '',
}) => (
  <a
    href={href}
    className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#E8DCC9] bg-white px-7 py-4 text-[14.5px] font-bold text-[#16241E] transition hover:border-[#C9B89B] ${className}`}
  >
    <ArrowLeft className="h-4 w-4" />
    {children}
  </a>
);

export const SectionHead: React.FC<{
  title: string;
  sub?: string;
  action?: { href: string; label: string };
  align?: 'start' | 'center';
}> = ({ title, sub, action, align = 'start' }) => (
  <div
    className={`mb-8 flex flex-col gap-3 sm:flex-row sm:items-end ${
      align === 'center' ? 'sm:flex-col sm:items-center sm:text-center' : 'justify-between'
    }`}
  >
    <div className={align === 'center' ? 'text-center' : ''}>
      <h2 className="text-[26px] font-extrabold leading-snug text-[#16241E] sm:text-[32px]">{title}</h2>
      {sub && <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-[#5B6A62]">{sub}</p>}
    </div>
    {action && (
      <a
        href={action.href}
        className="inline-flex items-center gap-2 whitespace-nowrap text-[14px] font-bold text-[#0E4A3C] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        {action.label}
      </a>
    )}
  </div>
);

export const AirlineChips: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang } = useLanguage();
  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      {AIRLINES.map((a) => (
        <span
          key={a.en}
          className="rounded-full border border-[#E4D7C2] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#22322B]"
        >
          {a[lang]}
        </span>
      ))}
    </div>
  );
};

export const CheckList: React.FC<{ items: L[]; className?: string }> = ({ items, className = '' }) => {
  const { lang } = useLanguage();
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4A3C]" strokeWidth={2.5} />
          <span className="text-[13.5px] leading-relaxed text-[#3B4A43]">{item[lang]}</span>
        </li>
      ))}
    </ul>
  );
};

export const PlaneIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <Plane className={className} />
);
