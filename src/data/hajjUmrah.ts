import type { LocalizedText } from './travelData';

export interface PilgrimageProgram {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  bullets: { ar: string[]; en: string[] };
}

export const HAJJ_UMRAH_SECTION = {
  eyebrow: { ar: 'خدمة ضيوف الرحمن', en: 'Pilgrimage Services' },
  title: { ar: 'برامج الحج والعمرة', en: 'Hajj & Umrah Programs' },
  intro: {
    ar: 'الحج والعمرة من خدمات وايت بالاس الأساسية: تذاكر الطيران، وترتيبات التأشيرة، والإقامة في مكة المكرمة والمدينة المنورة، والانتقالات، ومتابعة من فريق الشركة من أول الحجز لحد العودة.',
    en: 'Hajj and Umrah are core White Palace services: flights, visa arrangements, accommodation in Makkah and Madinah, transfers, and a company team following your trip from booking to return.',
  },
  trust: [
    { ar: 'أكثر من 40 سنة في خدمة ضيوف الرحمن', en: 'More than 40 years serving pilgrims' },
    { ar: 'ترخيص وزارة السياحة 476 فئة (أ)', en: 'Ministry of Tourism licence 476, Category A' },
    { ar: 'مسجلة على البوابة المصرية للعمرة', en: 'Registered on the Egyptian Umrah portal' },
    { ar: 'فريق الشركة يتابع الرحلة من الحجز لحد العودة', en: 'Our team follows your trip from booking to return' },
  ],
  note: {
    ar: 'المواعيد والأسعار حسب الموسم، وكل التفاصيل تُحدَّد عند الحجز.',
    en: 'Dates and prices depend on the season; all details are confirmed at booking.',
  },
};

export const PILGRIMAGE_PROGRAMS: PilgrimageProgram[] = [
  {
    id: 'umrah-program',
    title: { ar: 'برنامج العمرة', en: 'Umrah Program' },
    subtitle: {
      ar: 'عمرة بترتيبات كاملة، للأفراد والعائلات والمجموعات',
      en: 'A fully arranged Umrah for individuals, families and groups',
    },
    bullets: {
      ar: [
        'تذاكر الطيران وترتيبات تأشيرة العمرة',
        'الإقامة في مكة المكرمة والمدينة المنورة',
        'انتقالات داخل المملكة ومرافقة من فريق الشركة',
        'برامج للعائلات والمجموعات حسب الطلب',
      ],
      en: [
        'Flights and Umrah visa arrangements',
        'Accommodation in Makkah and Madinah',
        'Transfers inside the Kingdom with our team accompanying you',
        'Family and group programs on request',
      ],
    },
  },
  {
    id: 'hajj-program',
    title: { ar: 'برنامج الحج', en: 'Hajj Program' },
    subtitle: {
      ar: 'حج بترتيبات كاملة مع فريق متابع طوال الرحلة',
      en: 'A fully arranged Hajj with a team following you throughout',
    },
    bullets: {
      ar: [
        'تسجيل وترتيبات تأشيرة الحج',
        'تذاكر الطيران والإقامة في مكة والمدينة',
        'تنظيم الانتقالات والخدمات الميدانية خلال أيام الحج',
        'مرافقة ومتابعة من فريق الشركة',
      ],
      en: [
        'Registration and Hajj visa arrangements',
        'Flights and accommodation in Makkah and Madinah',
        'Transfers and field services during the days of Hajj',
        'Our team accompanying and following up with you',
      ],
    },
  },
];

export const PROGRAM_TIERS = {
  title: { ar: 'مستويات برامج العمرة', en: 'Umrah program levels' },
  intro: {
    ar: 'برامج العمرة بتتقسم لتلات مستويات، والفرق الأساسي بينهم في الفندق وقربه من الحرم والخدمات.',
    en: 'Umrah programs come in three levels; the main difference is the hotel, its distance from the Haram and the services.',
  },
  tiers: [
    {
      name: { ar: 'اقتصادي', en: 'Economy' },
      desc: {
        ar: 'أقل تكلفة، إقامة بسيطة وخدمات أساسية.',
        en: 'Lowest cost, simple accommodation and basic services.',
      },
    },
    {
      name: { ar: '4 نجوم', en: '4-star' },
      desc: {
        ar: 'توازن بين السعر والراحة، فنادق كويسة وخدمات أكتر.',
        en: 'A balance of price and comfort, with good hotels and more services.',
      },
    },
    {
      name: { ar: '5 نجوم', en: '5-star' },
      desc: {
        ar: 'فنادق قريبة من الحرم وخدمات مميزة.',
        en: 'Hotels close to the Haram with premium services.',
      },
    },
  ],
  priceNote: {
    ar: 'الأسعار بتتغير حسب الفندق وعدد الليالي ونوع الغرفة وميعاد السفر — كلّمنا واتساب على 01281755591 وهنبعتلك سعر ميعادك.',
    en: 'Prices change with the hotel, nights, room type and travel date. Message us on WhatsApp at 01281755591 for the price of your dates.',
  },
  linkLabel: { ar: 'إيه اللي بيحدد سعر العمرة؟', en: 'What decides the Umrah price?' },
  linkHref: '/as3ar-el-omra-2026.html',
};
