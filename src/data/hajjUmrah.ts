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
    { ar: 'فرع مدينة 6 أكتوبر — الجيزة', en: '6th of October branch, Giza' },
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
