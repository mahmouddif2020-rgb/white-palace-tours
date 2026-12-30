import React from 'react';
import { MessageCircle, Phone, MapPin, Clock, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SITE, SERVICE_LINKS, ARTICLE_LINKS, NAV_ITEMS, wa } from '../../data/site';

export const Footer: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  return (
    <footer className="border-t border-[#EFE3D0] bg-[#FBF6EE]">
      <div className="mx-auto max-w-[1300px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[22px] font-extrabold text-[#16241E]">{SITE.brandPrimary[lang]}</span>
              <span className="h-4 w-px bg-[#D9CBB4]" aria-hidden="true" />
              <span className="text-[12.5px] font-bold text-[#B4512E]">{SITE.brandSecondary[lang]}</span>
            </div>
            <p className="mt-4 max-w-[330px] text-[13px] leading-relaxed text-[#5B6A62]">
              {isRtl
                ? 'شركة سياحة فئة (أ) — ترخيص وزارة السياحة 476. حج وعمرة وتذاكر طيران وتأشيرات، ومتابعة من الحجز لحد العودة.'
                : 'Category (A) tourism company, Ministry of Tourism licence 476. Hajj, Umrah, flight tickets and visas, with follow-up from booking to return.'}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DCC9] bg-white text-[#3B4A43] transition hover:border-[#C9B89B]"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DCC9] bg-white text-[#3B4A43] transition hover:border-[#C9B89B]"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DCC9] bg-white text-[#3B4A43] transition hover:border-[#C9B89B]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <div className="text-[12px] font-bold text-[#B4512E]">{isRtl ? 'خدماتنا' : 'Services'}</div>
              <ul className="mt-4 space-y-2.5">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[13px] text-[#3B4A43] transition hover:text-[#0E4A3C]">
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
                {NAV_ITEMS.filter((n) => ['flights', 'about', 'contact'].includes(n.key)).map((n) => (
                  <li key={n.key}>
                    <a href={n.href} className="text-[13px] text-[#3B4A43] transition hover:text-[#0E4A3C]">
                      {n.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[12px] font-bold text-[#B4512E]">{isRtl ? 'مقالات تفيدك' : 'Guides'}</div>
              <ul className="mt-4 space-y-2.5">
                {ARTICLE_LINKS.slice(0, 8).map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-[13px] text-[#3B4A43] transition hover:text-[#0E4A3C]">
                      {link.label[lang]}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/articles.html" className="text-[13px] font-bold text-[#3B4A43] transition hover:text-[#0E4A3C]">
                    {isRtl ? 'كل المقالات' : 'All articles'}
                  </a>
                </li>
                <li>
                  <a href="/faq.html" className="text-[13px] font-bold text-[#3B4A43] transition hover:text-[#0E4A3C]">
                    {isRtl ? 'الأسئلة الشائعة' : 'FAQ'}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[12px] font-bold text-[#B4512E]">{isRtl ? 'تواصل معانا' : 'Contact'}</div>
              <ul className="mt-4 space-y-3 text-[13px] text-[#3B4A43]">
                <li>
                  <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-2 hover:text-[#0E4A3C]">
                    <Phone className="h-4 w-4 shrink-0 text-[#0E4A3C]" />
                    <span className="tabular-nums" dir="ltr">
                      {SITE.phoneDisplay[lang]}
                    </span>
                  </a>
                </li>
              <li>
                <a href={`tel:${SITE.phone2Tel}`} className="flex items-center gap-2 hover:text-[#0E4A3C]">
                  <Phone className="h-4 w-4 shrink-0 text-[#0E4A3C]" />
                  <span className="tabular-nums" dir="ltr">
                    {SITE.phone2Display[lang]}
                  </span>
                </a>
              </li>

                <li>
                  <a href={wa()} className="flex items-center gap-2 hover:text-[#0E4A3C]">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#0E4A3C]" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-[#0E4A3C]">
                    <Mail className="h-4 w-4 shrink-0 text-[#0E4A3C]" />
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 hover:text-[#0E4A3C]"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4A3C]" />
                    {SITE.address[lang]}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0E4A3C]" />
                  {SITE.hours[lang]}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-black/10">
          <iframe
            title={isRtl ? 'موقع وايت بالاس للسياحة على خرائط جوجل' : 'White Palace Tours location on Google Maps'}
            src={SITE.mapsEmbedUrl}
            className="block h-[180px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-[12.5px] font-bold text-[#0E4A3C] hover:underline"
        >
          <MapPin className="h-4 w-4" />
          {isRtl ? 'افتح اللوكيشن على خرائط جوجل' : 'Open location in Google Maps'}
        </a>
        <div className="mt-10 flex flex-col gap-2 border-t border-[#EFE3D0] pt-6 text-[12px] text-[#7A8781] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {isRtl ? 'وايت بالاس للسياحة' : 'White Palace Tours'} ·{' '}
            {SITE.licence[lang]}
          </span>
          <span>
            {isRtl
              ? 'المواعيد والفنادق من جداول الشركة — التفاصيل على واتساب.'
              : 'Dates and hotels are from our programme sheets — details on WhatsApp.'}
          </span>
        </div>
        <p className="mt-2 text-[12px] text-[#7A8781]">
          {isRtl
            ? 'الاستفسار مش تأكيد حجز، ومفيش دفع من خلال الموقع.'
            : 'An enquiry is not a confirmed booking, and no payment is taken on the website.'}
        </p>
        <p className="mt-2 text-[12px] text-[#7A8781]">
          {isRtl
            ? 'الصور تعريفية من مكتبات صور مجانية، وليست صور رحلات الشركة.'
            : 'Photos are illustrative stock images, not photos of our trips.'}
        </p>
      </div>
    </footer>
  );
};
