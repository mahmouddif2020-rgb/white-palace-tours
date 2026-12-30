import type { Language } from '../context/LanguageContext';

export interface L {
  ar: string;
  en: string;
}

export const SITE = {
  brandPrimary: { ar: 'وايت بالاس', en: 'White Palace' } as L,
  brandSecondary: { ar: 'للسياحة', en: 'Tours' } as L,
  phone: '01281755591',
  phoneTel: '+201281755591',
  phoneDisplay: { ar: '0128 175 5591', en: '0128 175 5591' } as L,
  phone2: '01281755518',
  phone2Tel: '+201281755518',
  phone2Display: { ar: '0128 175 5518', en: '0128 175 5518' } as L,
  email: 'info@whitepalacetours.com',
  address: {
    ar: '1363 شارع الخزان، المجاورة السادسة، الحي الرابع، مدينة 6 أكتوبر، الجيزة',
    en: '1363 Khazan Street, Neighbourhood 6, District 4, 6th of October, Giza',
  } as L,
  hours: { ar: 'السبت – الخميس، 10 صباحاً – 6 مساءً، والجمعة إجازة', en: 'Saturday – Thursday, 10 am – 6 pm, Friday closed' } as L,
  licence: { ar: 'ترخيص وزارة السياحة 476', en: 'Ministry of Tourism licence 476' } as L,
  category: { ar: 'شركة سياحة فئة (أ)', en: 'Category (A) tourism company' } as L,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%D9%88%D8%A7%D9%8A%D8%AA+%D8%A8%D8%A7%D9%84%D8%A7%D8%B3+%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9&query_place_id=ChIJD70UmdtXWBQR2tqOAeLodcM',
  mapsEmbedUrl: 'https://www.google.com/maps?q=29.9488769,30.9270456&z=16&output=embed',
  facebook: 'https://www.facebook.com/whitepalaceegy/',
  instagram: 'https://www.instagram.com/whitepalaceegy/',
  linkedin: 'https://www.linkedin.com/company/white-palace-tours-egypt',
};

export const wa = (text?: string) =>
  `https://wa.me/201281755591${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export interface NavItem {
  href: string;
  label: L;
  key: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/flights', key: 'flights', label: { ar: 'طيران', en: 'Flights' } },
  { href: '/umrah.html', key: 'hajj', label: { ar: 'حج', en: 'Hajj' } },
  { href: '/#programmes', key: 'umrah', label: { ar: 'عمرة', en: 'Umrah' } },
  { href: '/visas.html', key: 'visas', label: { ar: 'تأشيرات', en: 'Visas' } },
  { href: '/articles.html', key: 'articles', label: { ar: 'المقالات', en: 'Articles' } },
  { href: '/#about', key: 'about', label: { ar: 'من نحن', en: 'About' } },
  { href: '/#contact', key: 'contact', label: { ar: 'اتصل بنا', en: 'Contact' } },
];

export const TRUST_HOME: { icon: string; text: L }[] = [
  { icon: 'globe', text: { ar: 'مسجلة على البوابة المصرية للعمرة', en: 'Registered on the Egyptian Umrah portal' } },
  { icon: 'shield', text: { ar: 'متابعة من الحجز لحد العودة', en: 'Follow-up from booking to return' } },
  { icon: 'users', text: { ar: 'مشرف مع كل مجموعة', en: 'A guide with every group' } },
];

export const TRUST_FLIGHTS: { icon: string; text: L }[] = [
  { icon: 'shield', text: { ar: 'متابعة من الحجز لحد السفر', en: 'Follow-up from booking to departure' } },
  { icon: 'users', text: { ar: 'حجز للعائلات والمجموعات', en: 'Bookings for families and groups' } },
];

export const AIRLINES: L[] = [
  { ar: 'فلاي دبي', en: 'flydubai' },
  { ar: 'فلاي ناس', en: 'flynas' },
  { ar: 'نسما للطيران', en: 'Nesma Airlines' },
  { ar: 'العربية للطيران', en: 'Air Arabia' },
  { ar: 'فلاي أديل', en: 'Flyadeal' },
  { ar: 'مصر للطيران', en: 'EgyptAir' },
  { ar: 'إير كايرو', en: 'Air Cairo' },
  { ar: 'السعودية', en: 'Saudia' },
  { ar: 'الجزيرة', en: 'Jazeera Airways' },
  { ar: 'القطرية', en: 'Qatar Airways' },
  { ar: 'الأردنية', en: 'Royal Jordanian' },
];

export const ROUTES: { to: L; airline: L }[] = [
  { to: { ar: 'جدة', en: 'Jeddah' }, airline: { ar: 'فلاي ناس · نسما', en: 'flynas · Nesma' } },
  { to: { ar: 'المدينة المنورة', en: 'Madinah' }, airline: { ar: 'السعودية', en: 'Saudia' } },
  { to: { ar: 'دبي', en: 'Dubai' }, airline: { ar: 'فلاي دبي', en: 'flydubai' } },
  { to: { ar: 'الشارقة', en: 'Sharjah' }, airline: { ar: 'العربية للطيران · إير كايرو', en: 'Air Arabia · Air Cairo' } },
  { to: { ar: 'الكويت', en: 'Kuwait' }, airline: { ar: 'الجزيرة', en: 'Jazeera Airways' } },
  { to: { ar: 'الدوحة', en: 'Doha' }, airline: { ar: 'القطرية', en: 'Qatar Airways' } },
];

export const VISAS_SHORT: L[] = [
  { ar: 'تأشيرة عمرة أو زيارة', en: 'Umrah or visit visa' },
  { ar: 'الباركود والتأمين الطبي', en: 'Barcode and medical insurance' },
  { ar: 'تصريح سفر للذكور في سن التجديد', en: 'Travel permit for men of conscription age' },
  { ar: 'مراجعة المستندات قبل السفر', en: 'Document check before travel' },
];

export const VISA_CARDS: { icon: string; title: L; body: L }[] = [
  {
    icon: 'file',
    title: { ar: 'تأشيرة عمرة أو زيارة', en: 'Umrah or visit visa' },
    body: {
      ar: 'بنرتب التأشيرة مع برنامج العمرة، ونتابع الطلب من أول التقديم.',
      en: 'We arrange the visa alongside the Umrah programme and follow the application from the start.',
    },
  },
  {
    icon: 'qr',
    title: { ar: 'الباركود والتأمين الطبي', en: 'Barcode and medical insurance' },
    body: {
      ar: 'بنطلع الباركود والتأمين الطبي المطلوبين للسفر.',
      en: 'We issue the travel barcode and the medical insurance the trip requires.',
    },
  },
  {
    icon: 'docs',
    title: { ar: 'المستندات', en: 'Documents' },
    body: {
      ar: 'جواز صالح لمدة 6 شهور، صورة بخلفية بيضاء، شهادة صحية، وتصريح سفر للذكور في سن التجديد.',
      en: 'A passport valid for 6 months, a photo on a white background, a health certificate, and a travel permit for men of conscription age.',
    },
  },
  {
    icon: 'check',
    title: { ar: 'مراجعة قبل السفر', en: 'Check before travel' },
    body: {
      ar: 'بنطابق الأسماء والتواريخ بين التذكرة والتأشيرة قبل ما تسافر.',
      en: 'We match names and dates across the ticket and the visa before you fly.',
    },
  },
];

export const STEPS: { n: string; title: L; body: L }[] = [
  {
    n: '1',
    title: { ar: 'كلّمنا على واتساب', en: 'Message us on WhatsApp' },
    body: { ar: 'ابعتلنا الوجهة والتواريخ وعدد الأفراد.', en: 'Send us the destination, the dates and how many people.' },
  },
  {
    n: '2',
    title: { ar: 'بنبعتلك الخيارات', en: 'We send you the options' },
    body: { ar: 'أوقات وخطوط وسعر واضح، وتختار اللي يناسبك.', en: 'Times, airlines and a clear price, and you pick what suits you.' },
  },
  {
    n: '3',
    title: { ar: 'نأكد ونبيع التذكرة', en: 'We confirm and issue the ticket' },
    body: {
      ar: 'نستخرج التذكرة والتأشيرة والمستندات، ونتابع معاك لحد السفر.',
      en: 'We issue the ticket, visa and documents, and follow up with you until departure.',
    },
  },
];

export const FAQ_VISIBLE: { q: L; a: L }[] = [
  {
    q: { ar: 'ما هي الأوراق المطلوبة للعمرة؟', en: 'What documents do I need for Umrah?' },
    a: {
      ar: '3 مستندات فقط: جواز سفر ساري، صورة شخصية، وشهادة تطعيم. وايت بالاس تتولى باقي الإجراءات.',
      en: 'Three documents: a valid passport, a personal photo and a vaccination certificate. White Palace handles the rest.',
    },
  },
  {
    q: { ar: 'كم سعر برنامج العمرة؟', en: 'How much does an Umrah programme cost?' },
    a: {
      ar: 'السعر يتغير حسب الطيران وسعر الريال والفنادق المتاحة. لمعرفة السعر الحالي لأي برنامج تواصل معنا على واتساب 01281755591.',
      en: 'The price changes with the flights, the riyal rate and the hotels available. For the current price of any programme, message us on WhatsApp at 01281755591.',
    },
  },
  {
    q: { ar: 'ما هي خدمات وايت بالاس للسياحة؟', en: 'What services does White Palace offer?' },
    a: {
      ar: 'عمرة وحج، حجز تذاكر طيران، تأشيرات سياحية، وحجز فنادق في مكة والمدينة. الشركة مرخصة برقم 476 فئة أ ولديها خبرة أكثر من 40 سنة.',
      en: 'Umrah and Hajj, flight tickets, tourist visas and hotel bookings in Makkah and Madinah. The company holds licence 476, category A, with more than 40 years of experience.',
    },
  },
  {
    q: { ar: 'هل يمكن تخصيص البرنامج لعيلتي أو لشهر العسل؟', en: 'Can the programme be tailored to my family or honeymoon?' },
    a: {
      ar: 'أيوه. بنظّم البرنامج على حسب عدد الأفراد وميزانيتك ومواعيدك: مستوى الفندق، وعدد الليالي، والطيران، والانتقالات.',
      en: 'Yes. We build the programme around your group size, budget and dates: hotel level, nights, flights and transfers.',
    },
  },
  {
    q: { ar: 'إيه سياسة الحجز والدفعة المقدمة؟', en: 'What is the booking and deposit policy?' },
    a: {
      ar: 'بنحدد معاك تفاصيل الدفع قبل الحجز — الدفعة المقدمة وميعاد سداد الباقي — وبتتكتب في عرض السعر بتاعك. ومفيش أي دفع من خلال الموقع.',
      en: 'We agree the payment details with you before booking, the deposit and when the balance is due, and they are written in your quote. No payment is taken on the website.',
    },
  },
  {
    q: { ar: 'هل يمكننا زيارة مكتبكم؟', en: 'Can we visit your office?' },
    a: {
      ar: 'أيوه، يسعدنا استقبالك في مكتبنا: 1363 شارع الخزان، المجاورة السادسة، الحي الرابع، مدينة 6 أكتوبر، الجيزة. مواعيد العمل من 10 الصبح لـ 6 بالليل، السبت للخميس، والجمعة إجازة. كلّمنا على 01281755591 قبل ما تيجي.',
      en: 'Yes, you are welcome at our office: 1363 Khazan Street, Neighbourhood 6, District 4, 6th of October, Giza. Open 10 am to 7 pm, Saturday to Thursday, closed Friday. Call 01281755591 before you come.',
    },
  },
];

export interface PageLink {
  href: string;
  label: L;
}

export const SERVICE_LINKS: PageLink[] = [
  { href: '/umrah.html', label: { ar: 'العمرة والحج', en: 'Umrah and Hajj' } },
  { href: '/flights.html', label: { ar: 'حجز تذاكر طيران', en: 'Flight tickets' } },
  { href: '/visas.html', label: { ar: 'التأشيرات', en: 'Visas' } },
  { href: '/corporate.html', label: { ar: 'رحلات الشركات والمجموعات', en: 'Corporate and group travel' } },
];

export const ARTICLE_LINKS: PageLink[] = [
  { href: '/as3ar-el-omra-2026.html', label: { ar: 'أسعار العمرة 2026', en: 'Umrah prices 2026' } },
  { href: '/awraq-el-omra-2026.html', label: { ar: 'الأوراق المطلوبة للعمرة', en: 'Umrah documents' } },
  { href: '/tashirat-el-baqat-2026.html', label: { ar: 'تأشيرة باقات العمرة', en: 'Umrah package visa' } },
  { href: '/farq-4-5-nogoum-2026.html', label: { ar: 'الفرق بين 4 و5 نجوم', en: '4-star vs 5-star' } },
  { href: '/se3r-cairo-jeddah-2026.html', label: { ar: 'سعر القاهرة جدة', en: 'Cairo to Jeddah fares' } },
  { href: '/omra-ragab-2026.html', label: { ar: 'عمرة رجب', en: 'Rajab Umrah' } },
  { href: '/hagz-tazkara-rakhisa-2026.html', label: { ar: 'حجز تذكرة رخيصة', en: 'Booking a cheap ticket' } },
  { href: '/omra-ramadan-2026.html', label: { ar: 'عمرة رمضان', en: 'Ramadan Umrah' } },
  { href: '/fanadeq-makkah-al-harram-2026.html', label: { ar: 'فنادق مكة قرب الحرم', en: 'Makkah hotels near the Haram' } },
  { href: '/sharm-el-sheikh-2026.html', label: { ar: 'رحلات شرم الشيخ', en: 'Sharm El Sheikh trips' } },
  { href: '/shahr-el-asal-maldives-2026.html', label: { ar: 'شهر العسل في المالديف', en: 'Maldives honeymoon' } },
  { href: '/rahalat-el-sharikat-2026.html', label: { ar: 'رحلات الشركات', en: 'Corporate trips' } },
  { href: '/sharika-omra-morakhasa-2026.html', label: { ar: 'شركة عمرة مرخصة', en: 'A licensed Umrah company' } },
];

export const t = (value: L, lang: Language) => value[lang];
