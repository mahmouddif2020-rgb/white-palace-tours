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
      <section className="relative isolate overflow-hidden bg-[#0E4A3C]">
        <img
          src={flightHero}
          alt={
            isRtl
              ? 'جناح طائرة فوق السحاب في رحلة من القاهرة'
              : 'An aircraft wing above the clouds on a flight from Cairo'
          }
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#04170F]/95 via-[#04170F]/70 to-[#04170F]/40"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-l from-[#04170F]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-[#04170F]/60 via-[#04170F]/25 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[600px] max-w-[1300px] flex-col justify-end px-5 pb-7 pt-20 sm:px-8 sm:pb-10 lg:min-h-[700px] lg:justify-center lg:pb-14">
          <div className="max-w-[610px]">
            <Credentials onImage />

            <h1 className="mt-5 text-[30px] font-extrabold leading-[1.45] text-white sm:text-[38px] lg:text-[46px] lg:leading-[1.35]">
              {isRtl ? (
                <>
                  تذكرة طيران لأي مكان، <span className="text-[#E8A87C]">وتأشيرتك معاها.</span>
                </>
              ) : (
                <>
                  A flight ticket anywhere, <span className="text-[#E8A87C]">and your visa with it.</span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-[540px] text-[13.5px] leading-[1.95] text-white/85 sm:text-[15px]">
              {isRtl
                ? 'بنحجز على الخطوط اللي بتشغلها فعلاً من القاهرة — جدة والمدينة وجوبا والشام والخليج وأوروبا وامريكا — ونساعدك في تأشيرة العمرة أو الزيارة والباركود والتأمين الطبي.'
                : 'We book on the airlines that actually fly from Cairo — Jeddah, Madinah, Juba, the Levant, the Gulf, Europe and the Americas — and we help with the Umrah or visit visa, the barcode and the medical insurance.'}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WaButton
                href={wa(isRtl ? 'استفسار عن تذكرة طيران' : 'Flight ticket enquiry')}
                className="!bg-white !text-[#0E4A3C] hover:!bg-[#FBF6EE]"
              >
                {isRtl ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
              </WaButton>
              <OutlineButton
                href={wa(isRtl ? 'تفاصيل رحلتي: من ... إلى ... بتاريخ ...' : 'My trip: from ... to ... on ...')}
                className="!border-white/40 !bg-white/10 !text-white backdrop-blur-sm hover:!border-white/70"
              >
                {isRtl ? 'ابعتلنا تفاصيل رحلتك' : 'Send us your trip details'}
              </OutlineButton>
            </div>

            <div className="mt-7 hidden lg:block">
              <TrustRow variant="flights" onImage />
            </div>
          </div>

          <div className="mt-7 w-full rounded-2xl border border-white/20 bg-white/95 p-4 shadow-[0_20px_50px_-30px_rgba(4,23,15,0.9)] backdrop-blur-sm sm:max-w-[360px] lg:absolute lg:bottom-12 lg:end-8 lg:mt-0 lg:w-[330px] lg:p-5">
            <div className="text-center text-[11px] font-bold text-[#B4512E]">
              {isRtl ? 'وجهات من القاهرة — من آخر حجوزاتنا' : 'Destinations from Cairo, from our recent bookings'}
            </div>
            <div className="mt-2">
              {ROUTES.map((route, i) => (
                <div
                  key={i}
                  className={`${i > 3 ? 'hidden lg:flex' : 'flex'} items-center justify-between gap-2 py-2 ${
                    i > 0 ? 'border-t border-dashed border-[#E3D6C1]' : ''
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#16241E]">
                    {isRtl ? 'القاهرة' : 'Cairo'}
                    <ArrowLeft className="h-3 w-3 text-[#B4512E]" />
                    {route.to[lang]}
                  </span>
                  <span className="text-[11px] text-[#6B7A72]">{route.airline[lang]}</span>
                </div>
              ))}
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

      <section className="bg-[#FBF6EE] pb-14">
        <div className="mx-auto max-w-[1300px] px-5 text-center sm:px-8">
          <a
            href="/faq.html"
            className="text-[14px] font-extrabold text-[#0E4A3C] underline decoration-[#B4512E] decoration-2 underline-offset-4"
          >
            {isRtl ? 'شوف كل الأسئلة الشائعة' : 'See all frequently asked questions'}
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};
