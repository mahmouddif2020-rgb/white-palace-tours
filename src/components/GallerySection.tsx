import React, { useState } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, MapPin, Camera } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/travelData';
import { useLanguage } from '../context/LanguageContext';

export const GallerySection: React.FC = () => {
  const { lang, isRtl } = useLanguage();
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const activePhoto: GalleryPhoto | null =
    activePhotoIndex !== null ? GALLERY_PHOTOS[activePhotoIndex] : null;

  const handleNext = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex((activePhotoIndex + 1) % GALLERY_PHOTOS.length);
  };

  const handlePrev = () => {
    if (activePhotoIndex === null) return;
    setActivePhotoIndex(
      (activePhotoIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  };

  return (
    <section id="gallery" className="py-24 bg-white border-y border-neutral-200/70 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div
            className={`text-xs font-semibold text-[#b08d46] mb-3 flex items-center justify-center gap-1.5 ${
              isRtl ? 'font-cairo tracking-normal' : 'uppercase tracking-widest'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{isRtl ? 'لقطات مختارة' : 'Curated Visuals'}</span>
          </div>
          <h2
            className={`${
              isRtl ? 'font-cairo leading-snug tracking-normal' : 'font-serif tracking-tight'
            } text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4`}
            style={{ textWrap: 'balance' }}
          >
            {isRtl
              ? 'استكشف معرض صور رحلاتنا الساحرة'
              : 'Explore our breathtaking travel photo gallery'}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl mx-auto">
            {isRtl
              ? 'لمحات من وجهاتنا العالمية المختارة، والخلجان الساحلية الهادئة، ومياه الجزر الخاصة، ورحلات الشفق الصحراوية من تصميم وايت بالاس.'
              : 'Glimpses into bespoke global destinations, calm coastal enclaves, private island waters, and majestic desert twilight expeditions crafted by White Palace.'}
          </p>
        </div>

        {/* Visual Asymmetric Bento Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {GALLERY_PHOTOS.map((photo, index) => {
            const spanClass =
              index === 0
                ? 'lg:col-span-8 h-80 sm:h-96'
                : index === 1
                ? 'lg:col-span-4 h-80 sm:h-96'
                : 'lg:col-span-4 h-80';

            return (
              <div
                key={photo.id}
                onClick={() => setActivePhotoIndex(index)}
                className={`relative rounded-xl overflow-hidden group cursor-pointer bg-neutral-950 ${spanClass}`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-4 end-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 start-4 end-4 text-white">
                  <div
                    className={`text-[11px] font-semibold text-[#dac9ac] mb-1 flex items-center gap-1.5 ${
                      isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
                    }`}
                  >
                    <MapPin className="w-3 h-3 text-[#c5a059] shrink-0" />
                    <span>{photo.location[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{photo.category[lang]}</span>
                  </div>
                  <h3 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-lg sm:text-xl font-bold leading-snug`}>
                    {photo.title[lang]}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            className="absolute top-5 end-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label={isRtl ? 'إغلاق معرض الصور' : 'Close photo gallery'}
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={isRtl ? handleNext : handlePrev}
            className="absolute left-4 sm:left-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label={isRtl ? 'الصورة التالية' : 'Previous photo'}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={isRtl ? handlePrev : handleNext}
            className="absolute right-4 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label={isRtl ? 'الصورة السابقة' : 'Next photo'}
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl w-full flex flex-col items-center">
            <div className="max-h-[75vh] w-full flex items-center justify-center mb-4">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>

            <div className="text-center text-white max-w-2xl px-4">
              <div
                className={`text-xs text-[#dac9ac] font-semibold mb-1 ${
                  isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
                }`}
              >
                {activePhoto.location[lang]} · {activePhoto.category[lang]}
              </div>
              <h4 className={`${isRtl ? 'font-cairo' : 'font-serif'} text-xl sm:text-2xl font-bold mb-2`}>
                {activePhoto.title[lang]}
              </h4>
              <p className="text-xs sm:text-sm text-neutral-300">
                {activePhoto.caption[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
