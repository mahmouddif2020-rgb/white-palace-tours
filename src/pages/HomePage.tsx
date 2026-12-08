import React from 'react';
import { MessageCircle, BadgeCheck, MapPin, Clock, Phone, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROGRAMME_GROUPS, type Programme } from '../data/programmes';
import { SITE, VISAS_SHORT, FAQ_VISIBLE, wa, type L } from '../data/site';
import { Header } from '../components/site/Header';
import { Footer } from '../components/site/Footer';
import { ServiceSlider } from '../components/site/ServiceSlider';
import {
  Credentials,
  TrustRow,
  WaButton,
  OutlineButton,
  SectionHead,
  AirlineChips,
  CheckList,
} from '../components/site/Bits';
import haramHero from '../assets/images/haram-hero-2026.jpg';

const SHORT_CITY: Record<string, string> = {
  'مكة المكرمة': 'مكة',
  'المدينة المنورة': 'المدينة',
  Makkah: 'Makkah',
  Madinah: 'Madinah',
};

const CARD_SUBTITLE: Record<string, L> = {
  'shaban-3star': { ar: 'اقتصادي بعناية، نفس الترتيب', en: 'Economical, same arrangement' },
  'shaban-4star': { ar: 'مكة أولاً — العودة من المدينة', en: 'Makkah first, returning from Madinah' },
  'shaban-5star': { ar: 'شعبان وإجازة نصف العام', en: "Sha'ban and the mid-year holiday" },
};

const ProgramCard: React.FC<{ program: Programme }> = ({ program }) => {
  const { lang, isRtl } = useLanguage();
  const chip = program.name[lang].replace(isRtl ? 'مستوى ' : '', '').trim();
  const subtitle = CARD_SUBTITLE[program.id];
  const enquiry = isRtl
    ? `استفسار عن ${program.name.ar}${program.dates ? ` — ${program.dates.ar}` : ''}`
    : `Enquiry about the ${program.name.en} programme`;

  return (
    <article className="flex flex-col rounded-[22px] border border-[#E8DCC9] bg-white p-5 shadow-[0_18px_40px_-38px_rgba(22,36,30,0.9)] sm:p-6">
      <div className="flex">
        <span className="rounded-full bg-[#ECF1F0] px-3.5 py-1.5 text-[11.5px] font-bold text-[#0E4A3C]">
          {chip}
        </span>
      </div>

      <div className="mt-5 text-center">
        <div className="text-[16.5px] font-extrabold text-[#16241E]">{program.dates?.[lang]}</div>
        {subtitle && <div className="mt-1.5 text-[12px] text-[#7A8781]">{subtitle[lang]}</div>}
      </div>

      <div className="my-5 border-t border-dashed border-[#E3D6C1]" />

      <div className="space-y-1">
        {program.stays.map((stay, i) => (
          <div
            key={i}
            className="flex items-center gap-3 py-2"
          >
            <span className="shrink-0 text-[13.5px] font-extrabold text-[#16241E]">
              {SHORT_CITY[stay.city[lang]] ?? stay.city[lang]}
            </span>
            <span className="min-w-0 flex-1 truncate text-center text-[12.5px] text-[#6B7A72]">
              {stay.hotel[lang]}
            </span>
            <span className="shrink-0 text-[12px] font-bold text-[#B4512E]">{stay.nights?.[lang]}</span>
          </div>
        ))}
      </div>

      <a
        href={wa(enquiry)}
        className="mt-4 flex items-center justify-between border-t border-[#EFE3D0] pt-4 text-[13px] font-bold text-[#0E4A3C] transition hover:text-[#0B3D31]"
      >
        <span>{isRtl ? 'استفسار على واتساب' : 'Enquire on WhatsApp'}</span>
        <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} />
      </a>
    </article>
  );
};

export const HomePage: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const programmes = PROGRAMME_GROUPS[0].programs;
  const cards = [...programmes].reverse();
  const featured = programmes.find((p) => p.id === 'shaban-5star') ?? programmes[0];

  const staysLine = featured.stays
    .map(
      (s) =>
        `${SHORT_CITY[s.city[lang]] ?? s.city[lang]} ${s.nights?.[lang] ?? ''}`.trim(),
    )
    .join(' · ');

  return (
    <div className="min-h-screen bg-[#FBF6EE] text-[#16241E]">
      <Header active="home" />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#0E4A3C]">
        <img
          src={haramHero}
          alt={
            isRtl
              ? 'الكعبة المشرفة والحرم المكي'
              : 'The Kaaba and the Grand Mosque in Makkah'
          }
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#04170F]/95 via-[#04170F]/60 to-[#04170F]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-l from-[#04170F]/70 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[600px] max-w-[1300px] flex-col justify-end px-5 pb-7 pt-20 sm:px-8 sm:pb-10 lg:min-h-[700px] lg:justify-center lg:pb-14">
          <div className="max-w-[610px]">
            <Credentials onImage />

            <h1 className="mt-5 text-[30px] font-extrabold leading-[1.45] text-white sm:text-[38px] lg:text-[46px] lg:leading-[1.35]">
              {isRtl ? (
                <>
                  يقولنا 40 سنة بنرتب <span className="text-[#E8A87C]">رحلة العمر</span>، وبنمشيها معاك
                  خطوة بخطوة.
                </>
              ) : (
                <>
                  Forty years of arranging <span className="text-[#E8A87C]">the trip of a lifetime</span>, and
                  we walk it with you step by step.
                </>
              )}
            </h1>

            <p className="mt-4 max-w-[520px] text-[13.5px] leading-[1.95] text-white/85 sm:text-[15px]">
              {isRtl
                ? 'حج وعمرة وتذاكر طيران وتأشيرات، من أول المكالمة لحد رجوعك بالسلام: تأشيرة، طيران، فنادق قريبة من الحرم، انتقالات، ومشرف من الشركة معاك في كل خطوة.'
                : 'Hajj, Umrah, flight tickets and visas, from the first call to your safe return: visa, flights, hotels close to the Haram, transfers, and a guide from the company with you at every step.'}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <WaButton
                href={wa(isRtl ? 'استفسار عن العمرة' : 'Umrah enquiry')}
                className="!bg-white !text-[#0E4A3C] hover:!bg-[#FBF6EE]"
              >
                {isRtl ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
              </WaButton>
              <OutlineButton
                href="#programmes"
                className="!border-white/40 !bg-white/10 !text-white backdrop-blur-sm hover:!border-white/70"
              >
                {isRtl ? 'شوف برامج العمرة' : 'See the Umrah programmes'}
              </OutlineButton>
            </div>

            <div className="mt-7 hidden lg:block">
              <TrustRow variant="home" onImage />
            </div>
          </div>

          <div className="mt-7 w-full rounded-2xl border border-white/20 bg-white/95 p-4 shadow-[0_20px_50px_-30px_rgba(4,23,15,0.9)] backdrop-blur-sm sm:max-w-[360px] lg:absolute lg:bottom-12 lg:end-8 lg:mt-0 lg:w-[330px] lg:p-5">
            <div className="text-[11px] font-bold text-[#B4512E]">
              {isRtl ? 'أقرب برنامج' : 'Next programme'}
            </div>
            <div className="mt-1 text-[15.5px] font-extrabold text-[#16241E]">
              {isRtl ? 'عمرة يناير 2027' : 'Umrah, January 2027'}
            </div>
            <div className="mt-1 text-[11.5px] text-[#5B6A62]">
              {featured.name[lang].replace(isRtl ? 'مستوى ' : '', '')} · {staysLine}
            </div>
            <div className="mt-1 text-[10.5px] text-[#8A958F]">
              {isRtl ? 'من جداول الشركة' : 'From our programme sheets'}
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="scroll-mt-24 bg-[#FBF6EE] py-12 lg:py-16">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <SectionHead
            title={isRtl ? 'برامج متاحة دلوقتي' : 'Programmes available now'}
            sub={
              isRtl
                ? 'بالمواعيد والفنادق من جداول الشركة. وكل التفاصيل على واتساب.'
                : 'Dates and hotels from our programme sheets. Every detail is on WhatsApp.'
            }
            action={{ href: '/umrah.html', label: isRtl ? 'كل البرامج' : 'All programmes' }}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Services slider */}
      <ServiceSlider />

      {/* Flights and visas block */}
      <section className="bg-[#FBF6EE] pb-12 lg:pb-16">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <div className="rounded-[30px] bg-gradient-to-b from-[#F7EDDC] to-[#F1E5D1] px-6 py-9 sm:px-10 sm:py-11">
            <div className="grid gap-9 lg:grid-cols-3 lg:items-center lg:gap-8">
              <div>
                <div className="text-[12px] font-bold text-[#B4512E]">
                  {isRtl ? 'طيران وتأشيرات' : 'Flights and visas'}
                </div>
                <h2 className="mt-3 text-[24px] font-extrabold leading-snug text-[#16241E] sm:text-[27px]">
                  {isRtl
                    ? 'تذاكر على الخطوط اللي بنحجز عليها فعلاً من القاهرة'
                    : 'Tickets on the airlines we actually book from Cairo'}
                </h2>
                <p className="mt-3 text-[13.5px] leading-[1.9] text-[#4C5C54]">
                  {isRtl
                    ? 'بنقارن الأوقات والأسعار ونطلعك التذكرة، ونساعدك في التأشيرة والباركود والتأمين الطبي — من نفس المكان.'
                    : 'We compare times and fares, issue the ticket, and help with the visa, barcode and medical insurance, all in one place.'}
                </p>
                <div className="mt-5">
                  <WaButton
                    href={wa(isRtl ? 'استفسار عن تذكرة طيران' : 'Flight ticket enquiry')}
                    className="!px-6 !py-3.5 !text-[13.5px]"
                  >
                    {isRtl ? 'كلّمنا على واتساب' : 'Message us on WhatsApp'}
                  </WaButton>
                </div>
              </div>

              <div>
                <div className="text-center text-[12px] font-bold text-[#B4512E]">
                  {isRtl ? 'خطوط من آخر حجوزاتنا' : 'Airlines from our recent bookings'}
                </div>
                <AirlineChips className="mt-4" />
              </div>

              <div className="lg:ps-4">
                <div className="text-[12px] font-bold text-[#B4512E] lg:text-start">
                  {isRtl ? 'التأشيرات' : 'Visas'}
                </div>
                <CheckList items={VISAS_SHORT} className="mt-4" />
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-[12px] text-[#8A958F]">
            {isRtl
              ? 'المواعيد والفنادق من جداول الشركة — التفاصيل على واتساب.'
              : 'Dates and hotels come from our programme sheets — details on WhatsApp.'}
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 border-t border-[#EFE3D0] bg-[#FBF6EE] py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1300px] gap-9 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="text-[12px] font-bold text-[#B4512E]">{isRtl ? 'من نحن' : 'About us'}</div>
            <h2 className="mt-3 text-[26px] font-extrabold leading-snug text-[#16241E] sm:text-[30px]">
              {isRtl
                ? 'شركة سياحة فئة (أ)، وأكتر من 40 سنة في خدمة ضيوف الرحمن'
                : 'A category (A) tourism company, more than 40 years serving pilgrims'}
            </h2>
            <p className="mt-4 text-[14px] leading-[2] text-[#4C5C54]">
              {isRtl
                ? 'وايت بالاس للسياحة شركة سياحة فئة (أ) بترخيص وزارة السياحة 476. من أكتر من 40 سنة بنخدم ضيوف الرحمن: عائلات جابت أولادها بعدها، وشركات ومجموعات سافرت معانا كل سنة. بنرتب الحج والعمرة كاملة، ونجيب تذاكر الطيران، ونساعد في التأشيرات، ونظّم رحلات على حسب الطلب.'
                : 'White Palace Tourism is a category (A) tourism company holding Ministry of Tourism licence 476. For more than 40 years we have served pilgrims: families who brought their children back to us, and companies and groups that travel with us every year. We arrange Hajj and Umrah in full, book flight tickets, help with visas and plan custom trips.'}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: BadgeCheck, title: isRtl ? 'أكتر من 40 سنة' : '40+ years', body: isRtl ? 'في خدمة ضيوف الرحمن' : 'Serving pilgrims' },
                { icon: BadgeCheck, title: SITE.licence[lang], body: SITE.category[lang] },
                { icon: MapPin, title: isRtl ? 'فرع واحد' : 'One branch', body: isRtl ? 'مدينة 6 أكتوبر، الجيزة' : '6th of October, Giza' },
                { icon: BadgeCheck, title: isRtl ? 'البوابة المصرية للعمرة' : 'Egyptian Umrah portal', body: isRtl ? 'مسجلة عليها' : 'Registered' },
              ].map((item, i) => (
                <div key={i} className="rounded-2xl border border-[#E8DCC9] bg-white p-4">
                  <item.icon className="h-4 w-4 text-[#0E4A3C]" />
                  <div className="mt-2.5 text-[13px] font-extrabold text-[#16241E]">{item.title}</div>
                  <div className="mt-0.5 text-[12px] text-[#6B7A72]">{item.body}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#EFE3D0] bg-[#FBF6EE] py-12 lg:py-16">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h2 className="text-[26px] font-extrabold text-[#16241E] sm:text-[30px]">
            {isRtl ? 'أسئلة بتتكرر' : 'Questions we get'}
          </h2>
          <div className="mt-6 divide-y divide-[#EFE3D0] border-y border-[#EFE3D0]">
            {FAQ_VISIBLE.map((item, i) => (
              <div key={i} className="py-5">
                <h3 className="text-[15px] font-extrabold text-[#16241E]">{item.q[lang]}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.9] text-[#4C5C54]">{item.a[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 border-t border-[#EFE3D0] bg-[#FBF6EE] py-12 lg:py-16">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
          <div className="grid gap-8 rounded-[30px] bg-[#0E4A3C] px-7 py-9 text-white sm:px-10 sm:py-11 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-[24px] font-extrabold leading-snug sm:text-[28px]">
                {isRtl ? 'اتصل بنا أو كلّمنا على واتساب' : 'Call us or message us on WhatsApp'}
              </h2>
              <p className="mt-2.5 max-w-[460px] text-[13.5px] leading-relaxed text-white/80">
                {isRtl
                  ? 'فريق الشركة بيرد عليك خلال مواعيد العمل، من 10 الصبح لـ 7 بالليل، السبت للخميس.'
                  : 'Our team answers during working hours, 10 am to 7 pm, Saturday to Thursday.'}
              </p>
              <div className="mt-5 flex flex-col gap-2.5 text-[13px] text-white/90">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {SITE.address[lang]}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0" />
                  {SITE.hours[lang]}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-bold text-[#0E4A3C]"
              >
                <Phone className="h-4 w-4" />
                <span className="tabular-nums" dir="ltr">
                  {SITE.phoneDisplay[lang]}
                </span>
              </a>
              <a
                href={wa(isRtl ? 'استفسار من الموقع' : 'Website enquiry')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[14px] font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} />
                WhatsApp
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold text-white/80 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {isRtl ? 'الموقع على الخريطة' : 'Find us on the map'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
