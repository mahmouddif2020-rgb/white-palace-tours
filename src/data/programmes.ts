import type { LocalizedText } from './travelData';

export interface ProgrammeStay {
  city: LocalizedText;
  hotel: LocalizedText;
  nights?: LocalizedText;
  board?: LocalizedText;
}

export interface Programme {
  id: string;
  name: LocalizedText;
  dates?: LocalizedText;
  duration?: LocalizedText;
  stays: ProgrammeStay[];
  note?: LocalizedText;
}

export interface ProgrammeGroup {
  id: string;
  title: LocalizedText;
  subtitle?: LocalizedText;
  programs: Programme[];
  inclusions?: { ar: string[]; en: string[] };
  documents?: { ar: string[]; en: string[] };
}

export const PROGRAMMES_SECTION = {
  eyebrow: { ar: 'برامج العمرة 1448هـ / 2027', en: 'Umrah programmes 1448 AH / 2027' },
  title: { ar: 'البرامج المتاحة حالياً', en: 'Currently available programmes' },
  intro: {
    ar: 'البرامج اللي منزلينها دلوقتي، بالتواريخ والفنادق وعدد الليالي وطريقة الإقامة زي ما هي في جداول الشركة. الأسعار والمواعيد النهائية على واتساب.',
    en: 'The programmes we are running now, with dates, hotels, nights and board exactly as in our programme sheets. Prices and final dates are on WhatsApp.',
  },
  note: {
    ar: 'الأسعار والمواعيد النهائية تُحدَّد عند الحجز. التفاصيل اللي مش مكتوبة في الجدول بنأكدها لك على واتساب.',
    en: 'Prices and final dates are confirmed at booking. Anything not stated in the sheet we confirm with you on WhatsApp.',
  },
  askLabel: { ar: 'استفسار على واتساب', en: 'Enquire on WhatsApp' },
};

export const PROGRAMME_GROUPS: ProgrammeGroup[] = [
  {
    id: 'shaban-halfyear',
    title: { ar: 'رحلات شعبان وإجازة نصف العام الدراسي', en: "Sha'ban and mid-year holiday trips" },
    subtitle: { ar: 'مكة أولا — العودة مباشرة من المدينة المنورة', en: 'Makkah first, returning directly from Madinah' },
    programs: [
      {
        id: 'shaban-5star',
        name: { ar: 'مستوى 5 نجوم', en: '5-star level' },
        dates: { ar: '13 / 20 / 27 يناير 2027', en: '13 / 20 / 27 January 2027' },
        stays: [
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'فندق الصفوة برج', en: 'Al Safwa Burj Hotel' },
            nights: { ar: '4 ليالي', en: '4 nights' },
            board: { ar: 'بالإفطار', en: 'Breakfast included' },
          },
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'مادن طيبة / مادن الروضة', en: 'Maden Taiba / Maden Al Rawda' },
            nights: { ar: '3 ليالي', en: '3 nights' },
            board: { ar: 'بالإفطار', en: 'Breakfast included' },
          },
        ],
        note: { ar: 'الانتقال من مكة إلى المدينة بقطار الحرمين السريع، الدرجة السياحية.', en: 'Makkah to Madinah transfer on the Haramain high-speed train, tourist class.' },
      },
      {
        id: 'shaban-4star',
        name: { ar: 'مستوى 4 نجوم', en: '4-star level' },
        dates: { ar: '12 / 19 / 26 يناير 2027', en: '12 / 19 / 26 January 2027' },
        stays: [
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'إعمار جراند', en: 'Emaar Grand' },
            nights: { ar: '6 ليالي', en: '6 nights' },
            board: { ar: 'بالإفطار', en: 'Breakfast included' },
          },
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'رويال إن', en: 'Royal Inn' },
            nights: { ar: '3 ليالي', en: '3 nights' },
            board: { ar: 'بالإفطار', en: 'Breakfast included' },
          },
        ],
      },
      {
        id: 'shaban-3star',
        name: { ar: 'مستوى 3 نجوم', en: '3-star level' },
        dates: { ar: '12 / 19 / 26 يناير 2027', en: '12 / 19 / 26 January 2027' },
        stays: [
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'إعمار المنار', en: 'Emaar Al Manar' },
            nights: { ar: '6 ليالي', en: '6 nights' },
            board: { ar: 'بالإفطار', en: 'Breakfast included' },
          },
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'قصر الأنصار وما يماثله', en: 'Qasr Al Ansar or similar' },
            nights: { ar: '3 ليالي', en: '3 nights' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
        ],
      },
    ],
  },
  {
    id: 'ramadan-start',
    title: { ar: 'عمرة آخر شعبان وأول رمضان وعمرة شهر رمضان المبارك', en: 'Late Sha\'ban, start of Ramadan and Ramadan Umrah' },
    subtitle: { ar: 'برامج عمرة لموسم 1448هـ / 2027', en: 'Umrah programmes for the 1448 AH / 2027 season' },
    programs: [
      {
        id: 'ramadan-7-lulua',
        name: { ar: '7 رمضان 1448هـ — لؤلؤة التوحيد', en: "7 Ramadan 1448 AH, Lu'lu'at Al Tawhid" },
        stays: [
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'جوهرة الرشيد — المركزية الغربية', en: 'Jawharat Al Rashid, central west area' },
            nights: { ar: '4 ليالي', en: '4 nights' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'لؤلؤة التوحيد - إبراهيم الخليل', en: "Lu'lu'at Al Tawhid - Ibrahim Al Khalil" },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
        ],
      },
      {
        id: 'ramadan-7-kswa',
        name: { ar: '7 رمضان 1448هـ — أبراج الكسوة (4 نجوم)', en: '7 Ramadan 1448 AH, Abraj Al Kiswa (4-star)' },
        stays: [
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'جوهرة الرشيد — المركزية الغربية', en: 'Jawharat Al Rashid, central west area' },
            nights: { ar: '4 ليالي', en: '4 nights' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'أبراج الكسوة', en: 'Abraj Al Kiswa' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
        ],
      },
      {
        id: 'ramadan-feb-2027',
        name: { ar: '2 فبراير 2027 — شعبان ورمضان', en: '2 February 2027, Sha\'ban into Ramadan' },
        stays: [
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'جوهرة الرشيد', en: 'Jawharat Al Rashid' },
            nights: { ar: '5 ليالي', en: '5 nights' },
          },
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'لؤلؤة التوحيد - إبراهيم الخليل', en: "Lu'lu'at Al Tawhid - Ibrahim Al Khalil" },
            nights: { ar: '6 ليالي', en: '6 nights' },
          },
        ],
      },
    ],
    inclusions: {
      ar: [
        'استخراج التأشيرات والباركود وتذاكر الطيران والتأمين الطبي',
        'تنفيذ مزارات المدينة المنورة ومكة المكرمة',
        'التحركات داخل المملكة بأتوبيسات مكيفة ومجهزة، والانتقالات من وإلى مطار القاهرة',
        'مشرف يرافق الرحلة في جميع مراحلها',
        'هدايا للمعتمر: شنطة ظهر، كتيب لشرح المناسك، كاب باسم الشركة، وسكارف للسيدات',
      ],
      en: [
        'Visa and barcode processing, flight tickets and medical insurance',
        'Ziyarat in Madinah and Makkah',
        'Transport inside Saudi Arabia in air-conditioned coaches, plus transfers to and from Cairo airport',
        'A group supervisor accompanying the trip at every stage',
        'Pilgrim gifts: backpack, manasik guide, company cap and a scarf for women',
      ],
    },
    documents: {
      ar: [
        'جواز سفر صالح لمدة 6 شهور',
        'صورة شخصية بخلفية بيضاء',
        'شهادة صحية',
        'تصريح سفر للذكور في سن التجنيد',
      ],
      en: [
        'Passport valid for 6 months',
        'Personal photo with a white background',
        'Health certificate',
        'Travel permit for men of conscription age',
      ],
    },
  },
  {
    id: 'khatm-quran',
    title: { ar: 'برامج العمرة ختام القرآن الكريم بمكة المكرمة', en: 'End-of-Qur\'an Umrah programmes in Makkah' },
    subtitle: { ar: 'المدينة أولا — ذهاب مباشر إلى المدينة المنورة', en: 'Madinah first, direct flight to Madinah' },
    programs: [
      {
        id: 'khatm-16-maysan',
        name: { ar: '16 رمضان 1448هـ — ميسان الحارثية', en: '16 Ramadan 1448 AH, Maysan Al Harithiya' },
        duration: { ar: '15 يوم / 14 ليلة', en: '15 days / 14 nights' },
        stays: [
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'ميسان الحارثية', en: 'Maysan Al Harithiya' },
            nights: { ar: '4 ليالي (من 16 لـ 20 رمضان)', en: '4 nights (16 to 20 Ramadan)' },
            board: { ar: 'بالسحور', en: 'Suhoor included' },
          },
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'الصفوة برج 3', en: 'Al Safwa Burj 3' },
            nights: { ar: '10 ليالي (من 20 لـ 30 رمضان)', en: '10 nights (20 to 30 Ramadan)' },
            board: { ar: 'إفطار وسحور', en: 'Ifar and suhoor' },
          },
        ],
      },
      {
        id: 'khatm-16-shatha',
        name: { ar: '16 رمضان 1448هـ — شذي ريجنسي', en: '16 Ramadan 1448 AH, Shatha Regency' },
        duration: { ar: '15 يوم / 14 ليلة', en: '15 days / 14 nights' },
        stays: [
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'شذي ريجنسي', en: 'Shatha Regency' },
            nights: { ar: '4 ليالي (من 16 لـ 20 رمضان)', en: '4 nights (16 to 20 Ramadan)' },
            board: { ar: 'بالسحور', en: 'Suhoor included' },
          },
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'أجياد مكارم — الملحق', en: 'Ajyad Makarem, annex' },
            nights: { ar: '10 ليالي (من 20 لـ 30 رمضان)', en: '10 nights (20 to 30 Ramadan)' },
            board: { ar: 'بالإفطار أو السحور', en: 'Ifar or suhoor' },
          },
        ],
      },
      {
        id: 'khatm-16-grandplaza',
        name: { ar: '16 رمضان 1448هـ — جراند بلازا', en: '16 Ramadan 1448 AH, Grand Plaza' },
        duration: { ar: '15 يوم / 14 ليلة', en: '15 days / 14 nights' },
        stays: [
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'جراند بلازا المدينة', en: 'Grand Plaza Madinah' },
            nights: { ar: '4 ليالي (من 16 لـ 20 رمضان)', en: '4 nights (16 to 20 Ramadan)' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'رمادا دار الغفران', en: 'Ramada Dar Al Ghufran' },
            nights: { ar: '10 ليالي (من 20 لـ 30 رمضان)', en: '10 nights (20 to 30 Ramadan)' },
            board: { ar: 'إفطار أو سحور', en: 'Ifar or suhoor' },
          },
        ],
      },
    ],
    inclusions: {
      ar: [
        'مزارات المدينة المنورة والانتقالات الداخلية بأتوبيسات مكيفة مع خدمة الحقائب',
        'مشرف يرافق الرحلة في جميع المراحل، والشركة تتولى المصروفات النثرية والإكراميات وتأكيد الحجز',
        'هدايا لكل معتمر: شنطة باسم الشركة وكتيب لشرح المناسك، ومياه وعصائر خلال التحركات الداخلية',
      ],
      en: [
        'Ziyarat in Madinah and internal transport in air-conditioned coaches, with luggage service',
        'A supervisor accompanying the trip at every stage; the company covers incidental expenses, tips and booking confirmation',
        'Gifts for each pilgrim: a company bag and a manasik guide, with water and juice during internal transfers',
      ],
    },
    documents: {
      ar: [
        'جواز سفر صالح لمدة 6 شهور من تاريخ السفر',
        'صورة شخصية بخلفية بيضاء',
        'شهادة صحية',
        'تصريح سفر للذكور في سن التجنيد',
      ],
      en: [
        'Passport valid for 6 months from the travel date',
        'Personal photo with a white background',
        'Health certificate',
        'Travel permit for men of conscription age',
      ],
    },
  },
  {
    id: 'halfyear-10',
    title: { ar: 'برنامج نصف العام الدراسي', en: 'Mid-year school holiday programme' },
    subtitle: { ar: 'المدينة أولا', en: 'Madinah first' },
    programs: [
      {
        id: 'halfyear-10-card',
        name: { ar: '10 أيام — المدينة أولا', en: '10 days, Madinah first' },
        dates: { ar: 'ذهاب 25 يناير — عودة 3 فبراير', en: 'Departure 25 January, return 3 February' },
        stays: [
          {
            city: { ar: 'مكة المكرمة', en: 'Makkah' },
            hotel: { ar: 'فندق آفاق السد', en: 'Afaq Al Sadd Hotel' },
            nights: { ar: '6 ليالي', en: '6 nights' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
          {
            city: { ar: 'المدينة المنورة', en: 'Madinah' },
            hotel: { ar: 'فندق بلازا إن أحد', en: 'Plaza Inn Ohud Hotel' },
            nights: { ar: '3 ليالي', en: '3 nights' },
            board: { ar: 'إقامة فقط', en: 'Room only' },
          },
        ],
      },
    ],
  },
];
