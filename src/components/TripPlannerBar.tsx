import React from 'react';
import { Users, Calendar, MapPin, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface TripPlannerBarProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedTravelers: string;
  onSelectTravelers: (travelers: string) => void;
  matchedCount: number;
  onResetFilters: () => void;
}

export const TripPlannerBar: React.FC<TripPlannerBarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedTravelers,
  onSelectTravelers,
  matchedCount,
  onResetFilters,
}) => {
  const { isRtl } = useLanguage();

  return (
    <div className="relative -mt-8 sm:-mt-12 z-20 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="bg-white rounded-xl shadow-xl border border-neutral-200/90 p-4 sm:p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Experience Type */}
          <div className="space-y-1.5 border-b md:border-b-0 md:border-e border-neutral-100 pb-3 md:pb-0 md:pe-4">
            <label
              className={`flex items-center gap-1.5 text-xs font-semibold text-neutral-500 ${
                isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
              }`}
            >
              <MapPin className="w-3.5 h-3.5 text-[#b08d46]" />
              <span>{isRtl ? 'نوع التجربة' : 'Experience Type'}</span>
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value)}
              className="w-full text-sm font-medium text-neutral-800 bg-transparent border-0 focus:ring-0 cursor-pointer p-0"
            >
              <option value="all">{isRtl ? 'جميع الرحلات المختارة' : 'All Curated Escapes'}</option>
              <option value="couples">{isRtl ? 'الأزواج والرومانسية' : 'Couples & Romantic'}</option>
              <option value="family">{isRtl ? 'الرحلات العائلية' : 'Family Expeditions'}</option>
              <option value="safari">{isRtl ? 'الصحراء والواحات' : 'Desert & Oasis'}</option>
              <option value="coastal">{isRtl ? 'السواحل والرحلات البحرية' : 'Coastal & Marine'}</option>
            </select>
          </div>

          {/* Travel Party */}
          <div className="space-y-1.5 border-b md:border-b-0 md:border-e border-neutral-100 pb-3 md:pb-0 md:pe-4">
            <label
              className={`flex items-center gap-1.5 text-xs font-semibold text-neutral-500 ${
                isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-[#b08d46]" />
              <span>{isRtl ? 'المسافرون' : 'Travel Party'}</span>
            </label>
            <select
              value={selectedTravelers}
              onChange={(e) => onSelectTravelers(e.target.value)}
              className="w-full text-sm font-medium text-neutral-800 bg-transparent border-0 focus:ring-0 cursor-pointer p-0"
            >
              <option value="any">{isRtl ? 'جميع الأعداد' : 'Any Party Size'}</option>
              <option value="couple">{isRtl ? 'زوجان (ضيفان)' : 'Couple (2 Guests)'}</option>
              <option value="family">{isRtl ? 'عائلة مع أطفال' : 'Family with Children'}</option>
              <option value="group">{isRtl ? 'مجموعة عائلية خاصة (5+)' : 'Private Family Group (5+)'}</option>
            </select>
          </div>

          {/* Destination Reach */}
          <div className="space-y-1.5 border-b md:border-b-0 md:border-e border-neutral-100 pb-3 md:pb-0 md:pe-4">
            <label
              className={`flex items-center gap-1.5 text-xs font-semibold text-neutral-500 ${
                isRtl ? 'tracking-normal' : 'uppercase tracking-wider'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-[#b08d46]" />
              <span>{isRtl ? 'نطاق الوجهات' : 'Destination Reach'}</span>
            </label>
            <div className="text-sm font-medium text-neutral-800">
              {isRtl ? 'وجهات عالمية وتخصص في الإمارات' : 'Worldwide & UAE Specialty'}
            </div>
          </div>

          {/* Action / Result */}
          <div className="flex items-center justify-between sm:justify-end gap-3 pt-1 md:pt-0">
            <div className="text-xs text-neutral-500">
              <span className="font-semibold text-neutral-900 tabular-nums">{matchedCount}</span>{' '}
              {isRtl ? 'برامج رحلات' : 'itineraries'}
            </div>

            {(selectedCategory !== 'all' || selectedTravelers !== 'any') && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs text-[#b08d46] hover:underline whitespace-nowrap cursor-pointer"
              >
                {isRtl ? 'إعادة ضبط' : 'Reset'}
              </button>
            )}

            <a
              href="#experiences"
              className="px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{isRtl ? 'عرض النتائج' : 'Explore Results'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
