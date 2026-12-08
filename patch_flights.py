import io

p2 = 'src/pages/FlightsPage.tsx'
lines = open(p2).read().split('\n')
start = None
end = None
for i, l in enumerate(lines):
    if l.strip() == '<section className="relative overflow-hidden bg-[#FBF6EE]">' and start is None:
        start = i
    if start is not None and l.strip() == '</section>' and i > start:
        end = i
        break
assert start is not None and end is not None, (start, end)
print('replacing file lines', start + 1, 'to', end + 1)

new = r'''      <section className="relative isolate overflow-hidden bg-[#0E4A3C]">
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
                  className={`flex items-center justify-between gap-2 py-2 ${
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
      </section>'''

lines[start:end + 1] = new.split('\n')
open(p2, 'w').write('\n'.join(lines))
print('flights hero replaced')
