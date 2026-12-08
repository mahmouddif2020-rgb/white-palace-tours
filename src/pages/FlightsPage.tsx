import React from 'react';
import {
  MessageCircle,
  FileText,
  QrCode,
  ClipboardList,
  CheckCircle2,
  ArrowLeft,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SITE, ROUTES, VISA_CARDS, STEPS, wa } from '../data/site';
import { Header } from '../components/site/Header';
import { Footer } from '../components/site/Footer';
import {
  Credentials,
  TrustRow,
  WaButton,
  OutlineButton,
  SectionHead,
  AirlineChips,
} from '../components/site/Bits';
import flightHero from '../assets/images/flight-hero-2026.jpg';

const visaIcon = (name: string) => {
  if (name === 'qr') return QrCode;
  if (name === 'docs') return ClipboardList;
  if (name === 'check') return CheckCircle2;
  return FileText;
};

export const FlightsPage: React.FC = () => {
  const { lang, isRtl } = useLanguage();

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-[#16241E]">
      <Header active="flights" />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FBF6EE]">
        <div className="absolute inset-y-0 start-0 hidden w-[56%] bg-[#FAF3E9] lg:block" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1300px] items-start gap-9 px-5 py-9 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div>
            <Credentials />

            <h1 className="mt-6 text-[31px] font-extrabold leading-[1.5] tracking-tight text-[#16241E] sm:text-[38px] lg:text-[44px] lg:leading-[1.45]">
              {isRtl ? (
                <>
                  تذكرة طيران لأي مكان، <span className="text-[#B4512E]">وتأشيرتك معاها.</span>
                </>
              ) : (
                <>
                  A flight ticket anywhere, <span className="text-[#B4512E]">and your visa with it.</span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[540px] text-[14.5px] leading-[2] text-[#4C5C54] lg:text-[15.5px]">
              {isRtl
                ? 'بنحجز على الخطوط اللي بتشغلها فعلاً من القاهرة — جدة والمدينة وجوبا والشام والخليج وأوروبا وامريكا — ونساعدك في تأشيرة العمرة أو الزيارة والباركود والتأمين الطبي.'
                : 'We book on the airlines that actually fly from Cairo — Jeddah, Madinah, Juba, the Levant, the Gulf, Europe and the Americas — and we help with the Umrah or visit visa, the barcode and the medical insurance.'}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WaButton href={wa(isRtl ? 'استفسار عن تذكرة طيران' : 'Flight ticket enquiry')}>
                {isRtl ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
              </WaButton>
              <OutlineButton href={wa(isRtl ? 'تفاصيل رحلتي: من ... إلى ... بتاريخ ...' : 'My trip: from ... to ... on ...')}>
                {isRtl ? 'ابعتلنا تفاصيل رحلتك' : 'Send us your trip details'}
              </OutlineButton>
            </div>

            <div className="mt-8">
              <TrustRow variant="flights" />
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-[26px] border border-[#EFE3D0] shadow-[0_36px_70px_-45px_rgba(22,36,30,0.65)]">
              <img
                src={flightHero}
                alt={
                  isRtl
                    ? 'جناح طائرة فوق السحاب'
                    : 'An aircraft wing above the clouds'
                }
                className="h-[230px] w-full object-cover sm:h-[300px] lg:h-[330px]"
              />
            </div>

            <div className="mt-4 rounded-[22px] border border-[#E8DCC9] bg-white p-5 shadow-[0_18px_40px_-38px_rgba(22,36,30,0.9)]">
              <div className="text-center text-[12px] font-bold text-[#B4512E]">
                {isRtl ? 'وجهات من القاهرة — من آخر حجوزاتنا' : 'Destinations from Cairo, from our recent bookings'}
              </div>
              <div className="mt-3">
                {ROUTES.map((route, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between gap-3 py-2.5 ${
                      i > 0 ? 'border-t border-dashed border-[#E3D6C1]' : ''
                    }`}
                  >
                    <span className="flex items-center gap-2 text-[13.5px] font-extrabold text-[#16241E]">
                      {isRtl ? 'القاهرة' : 'Cairo'}
                      <ArrowLeft className="h-3.5 w-3.5 text-[#B4512E]" />
                      {route.to[lang]}
                    </span>
                    <span className="text-[12px] text-[#6B7A72]">{route.airline[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Airlines */}
      <section className="bg-[#FBF6EE] py-12 lg:py-14">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <SectionHead
            title={isRtl ? 'خطوط بنحجز عليها' : 'Airlines we book'}
            sub={
              isRtl
                ? 'دي الخطوط اللي ظاهرة في حجوزاتنا الأخيرة. لو شركتك مش في القايمة، كلّمنا — بنحجز على غيرها كمان.'
                : 'These are the airlines in our recent bookings. If yours is not on the list, message us — we book others too.'
            }
          />
          <AirlineChips className="!justify-start" />
        </div>
      </section>

      {/* Visas and documents */}
      <section className="bg-[#FBF6EE] pb-12 lg:pb-14">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <SectionHead
            title={isRtl ? 'التأشيرات والمستندات' : 'Visas and documents'}
            sub={
              isRtl
                ? 'بتمشي معاك في الورق من أول صورة الجواز لحد ما تطلع.'
                : 'We walk the paperwork with you, from the passport photo until it is issued.'
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISA_CARDS.map((card, i) => {
              const Icon = visaIcon(card.icon);
              return (
                <article key={i} className="rounded-[20px] border border-[#E8DCC9] bg-white p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECF1F0] text-[#0E4A3C]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-[14.5px] font-extrabold text-[#16241E]">{card.title[lang]}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.85] text-[#5B6A62]">{card.body[lang]}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-[#FBF6EE] pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <SectionHead title={isRtl ? 'إزاي بنحجز' : 'How we book'} />
          <div className="grid gap-4 sm:grid-cols-3">
            {STEPS.map((step) => (
              <article key={step.n} className="rounded-[20px] border border-[#E8DCC9] bg-white p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECF1F0] text-[12px] font-extrabold text-[#0E4A3C]">
                    {step.n}
                  </span>
                  <h3 className="text-[14.5px] font-extrabold text-[#16241E]">{step.title[lang]}</h3>
                </div>
                <p className="mt-2.5 text-[12.5px] leading-[1.85] text-[#5B6A62]">{step.body[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Group band */}
      <section className="bg-[#FBF6EE] pb-14 lg:pb-20">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <div className="flex flex-col gap-6 rounded-[26px] bg-[#0E4A3C] px-7 py-8 text-white sm:px-10 sm:py-9 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-[22px] font-extrabold sm:text-[26px]">
                {isRtl ? 'محتاج تذاكر لعيلة أو مجموعة؟' : 'Need tickets for a family or a group?'}
              </h2>
              <p className="mt-2 max-w-[520px] text-[13.5px] leading-relaxed text-white/80">
                {isRtl
                  ? 'بنحجز للعائلات والشركات والمجموعات، ونرتب التأشيرات معاها.'
                  : 'We book for families, companies and groups, and arrange the visas with them.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={wa(isRtl ? 'استفسار عن تذاكر مجموعة' : 'Group ticket enquiry')}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-bold text-[#0E4A3C]"
              >
                <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                {isRtl ? 'واتساب' : 'WhatsApp'}
              </a>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[14px] font-bold text-white"
              >
                <Phone className="h-4 w-4" />
                <span className="tabular-nums" dir="ltr">
                  {SITE.phoneDisplay[lang]}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
