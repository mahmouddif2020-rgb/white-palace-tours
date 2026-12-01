import React, { useState } from 'react';
import { BookOpen, Bell, Check, ArrowRight } from 'lucide-react';
import { BLOG_PREVIEWS } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

export const BlogSection: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const [subscribedArticleId, setSubscribedArticleId] = useState<string | null>(null);

  const handleNotifyMe = (id: string) => {
    setSubscribedArticleId(id);
    setTimeout(() => {
      setSubscribedArticleId(null);
    }, 4000);
  };

  return (
    <section id="blog" className="py-24 bg-white border-t border-neutral-200/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-3 flex items-center justify-center gap-1.5 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isRtl ? 'مقالات وتوصيات السفر' : 'Travel Dispatches'}</span>
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight'
            } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl ? 'مدونتنا — حكايات وتوصيات من قلب الرحلات' : 'My Blog — Notes from the Field'}
          </h2>
          <p className="text-base text-neutral-600 leading-relaxed max-w-xl mx-auto">
            {isRtl
              ? 'المقالات قادمة قريباً! نجهّز لكم نخبة من التوصيات الحصرية حول أهدأ الملاذات الفاخرة والرحلات العائلية وأرقى التجارب المحلية.'
              : 'Posts coming soon! We are curating our insider recommendations on secluded desert pavilions, quiet family retreats, and the finest local dining.'}
          </p>
        </div>

        {/* Blog Coming Soon Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_PREVIEWS.map((post) => (
            <article
              key={post.id}
              className="bg-[#FAF9F6] p-7 rounded-xl border border-neutral-200/80 flex flex-col justify-between hover:border-[#c5a059]/40 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 mb-3">
                  <span>{post.date[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#b08d46] font-medium">
                    {isRtl ? 'قريباً' : 'Coming Soon'}
                  </span>
                </div>

                <h3
                  className={`${
                    isRtl ? 'font-cairo' : 'font-serif'
                  } text-xl font-bold text-neutral-900 mb-3 leading-snug`}
                >
                  {post.title[lang]}
                </h3>

                <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                  {post.excerpt[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-200/60">
                {subscribedArticleId === post.id ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>
                      {isRtl
                        ? 'سنقوم بإشعارك فور نشر المقال'
                        : "You'll be notified when published"}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleNotifyMe(post.id)}
                    className="flex items-center gap-2 text-xs font-semibold text-neutral-800 hover:text-[#b08d46] transition-colors cursor-pointer group"
                  >
                    <Bell className="w-3.5 h-3.5 text-[#b08d46]" />
                    <span>{isRtl ? 'أشعرني عند النشر' : 'Notify Me on Release'}</span>
                    <ArrowRight
                      className={`w-3 h-3 transition-transform ${
                        isRtl
                          ? 'rotate-180 group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                    />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
