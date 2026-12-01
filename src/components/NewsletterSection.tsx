import React, { useState } from 'react';
import { Mail, Check, Copy, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NewsletterSection: React.FC = () => {
  const { isRtl } = useLanguage();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(isRtl ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please provide a valid email address.');
      return;
    }
    setError('');
    setDiscountCode('WHITE10');
  };

  const handleCopy = () => {
    if (!discountCode) return;
    navigator.clipboard.writeText(discountCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-20 bg-[#FAF9F6] border-t border-neutral-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-neutral-900 text-white rounded-2xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 end-0 w-80 h-80 bg-[#c5a059]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <div
              className={`text-xs text-[#dac9ac] font-semibold flex items-center justify-center gap-1.5 ${
                isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>{isRtl ? 'مزايا حصرية' : 'Privileged Access'}</span>
            </div>

            <h3
              className={`${
                isRtl ? 'font-cairo tracking-normal' : 'font-serif tracking-tight'
              } text-2xl sm:text-3xl font-bold`}
            >
              {isRtl ? 'انضم إلى قائمتنا البريدية' : 'Join Our Mailing List'}
            </h3>

            <p className="text-sm text-neutral-300 leading-relaxed">
              {isRtl
                ? 'احصل على خصم 10% على أول حجز عند الاشتراك في نشرتنا البريدية! وتلقّ أدلة سفر عالمية منتقاة ودعوات حصرية لأرقى الوجهات.'
                : 'Get 10% off your first purchase when you sign up for our newsletter! Receive curated worldwide travel guides, private villa invitations, and seasonal inspiration.'}
            </p>

            {discountCode ? (
              <div className="pt-4 animate-in fade-in zoom-in-95">
                <div className="bg-white/10 backdrop-blur-md border border-[#c5a059]/40 rounded-xl p-5 text-center space-y-3">
                  <div className="text-xs text-[#dac9ac] font-medium">
                    {isRtl
                      ? 'مرحباً بك في مزايا وايت بالاس! كود الخصم 10% الخاص بك هو:'
                      : 'Welcome to White Palace Privileges! Your 10% voucher code is:'}
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <span
                      dir="ltr"
                      className="font-mono text-xl font-bold tracking-widest text-white px-4 py-1.5 bg-black/40 rounded-lg border border-white/20 select-all"
                    >
                      {discountCode}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="px-3 py-1.5 bg-[#c5a059] hover:bg-[#b08d46] text-neutral-950 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>
                        {copied
                          ? isRtl
                            ? 'تم النسخ!'
                            : 'Copied!'
                          : isRtl
                          ? 'نسخ الكود'
                          : 'Copy Code'}
                      </span>
                    </button>
                  </div>

                  <p className="text-[11px] text-neutral-400">
                    {isRtl
                      ? 'أضف هذا الكود في رسالتك عند حجز أي برنامج سفر مخصص.'
                      : 'Apply this code in your message when booking any bespoke itinerary.'}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-4 max-w-md mx-auto space-y-2" noValidate>
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-neutral-400 absolute start-3.5 top-3.5 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={isRtl ? 'البريد الإلكتروني' : 'Email Address'}
                      className="w-full ps-10 pe-4 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-neutral-400 text-sm focus:outline-hidden focus:border-[#c5a059] focus:bg-white/15 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#b08d46] text-neutral-950 font-semibold text-xs rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isRtl ? 'اشترك الآن' : 'Sign up'}
                  </button>
                </div>
                {error && <p className="text-xs text-rose-300 text-start ps-1">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
