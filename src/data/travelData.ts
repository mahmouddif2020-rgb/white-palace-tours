import heroImg from '../assets/images/hero_uae_luxury_oasis_1792086229711.jpg';
import beachImg from '../assets/images/calm_beach_mountains_1792086228825.jpg';
import safariCoupleImg from '../assets/images/couples_desert_safari_1792086230521.jpg';
import grandPalaceImg from '../assets/images/grand_palace_architecture_1792086231271.jpg';
import yachtImg from '../assets/images/luxury_yacht_coastline_1792086230898.jpg';
import type { Language } from '../context/LanguageContext';

// Feature flag to control price visibility until live database pricing is enabled
export const SHOW_PRICES = false;

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface TravelExperience {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: 'couples' | 'family' | 'safari' | 'coastal';
  suitableFor: ('couple' | 'family' | 'group')[];
  duration: LocalizedText;
  location: LocalizedText;
  idealFor: LocalizedText;
  image: string;
  alt: LocalizedText;
  priceEstimate: LocalizedText;
  highlights: { ar: string[]; en: string[] };
  overview: LocalizedText;
  itinerary: { day: LocalizedText; title: LocalizedText; desc: LocalizedText }[];
  included: { ar: string[]; en: string[] };
}

export interface GalleryPhoto {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  category: LocalizedText;
  image: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export const AGENCY_INFO = {
  name: {
    ar: 'وايت بالاس للرحلات والسياحة',
    en: 'White Palace Tours Agency',
  },
  brandPrimary: {
    ar: 'وايت بالاس',
    en: 'White Palace',
  },
  brandSecondary: {
    ar: 'للسياحة',
    en: 'Tours',
  },
  shortName: 'whitepalace',
  phone: '+20.1281755591',
  phoneFormatted: '+20 128 175 5591',
  whatsappUrl: 'https://wa.me/201281755591',
  email: 'info@whitepalacetours.com',
  address: {
    ar: 'الحي الرابع، المجاورة السادسة، عمارة 1363، مدينة 6 أكتوبر، الجيزة 12573',
    en: 'District 4, Neighborhood 6, Block 1363, 6th of October, Giza 12573',
  },
  shortAddress: {
    ar: 'الحي الرابع، المجاورة السادسة، الجيزة',
    en: 'District 4, Neighborhood 6, Giza',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%D9%88%D8%A7%D9%8A%D8%AA%20%D8%A8%D8%A7%D9%84%D8%A7%D8%B3%20%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%AD%D8%A9%206%20%D8%A3%D9%83%D8%AA%D9%88%D8%A8%D8%B1',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=29.9488769%2C30.9270456&travelmode=driving',
  workingHours: {
    days: {
      ar: 'السبت – الخميس',
      en: 'Saturday – Thursday',
    },
    time: '10:00 – 19:00',
    closed: {
      ar: 'الجمعة إجازة',
      en: 'Closed on Friday',
    },
    timezone: {
      ar: 'بتوقيت القاهرة',
      en: 'Cairo Time',
    },
    openHour: 10,
    closeHour: 19,
    closedWeekday: 5,
  },
  tagline: {
    ar: 'حج وعمرة وتذاكر طيران وتأشيرات',
    en: 'Hajj, Umrah, flight tickets and visas',
  },
  subtagline: {
    ar: 'شركة سياحة في الجيزة من أكتر من 40 سنة',
    en: 'A Giza travel company for more than 40 years',
  },
  aboutMission: {
    ar: 'وايت بالاس شركة سياحة مقرها مدينة 6 أكتوبر في الجيزة، وشغلها الأساسي الحج والعمرة وتذاكر الطيران والتأشيرات. بنرتب البرنامج كامل من أول الحجز لحد العودة: التذاكر، والتأشيرة، والإقامة في مكة والمدينة، والانتقالات، ومتابعة من فريق الشركة. وبنظّم كمان رحلات للعائلات والمجموعات على حسب طلبها.',
    en: 'White Palace is a travel company based in 6th of October, Giza, focused on Hajj, Umrah, flight tickets and visas. We arrange the whole trip from booking to return: tickets, visa, accommodation in Makkah and Madinah, transfers, and follow-up from our team. We also plan trips for families and groups on request.',
  },
  copyrightYear: 2026,
};

export const EXPERIENCES: TravelExperience[] = [
  {
    id: 'coastal-sanctuary',
    title: {
      ar: 'ملاذ الشاطئ الهادئ وساحل الجبال',
      en: 'Calm Beach & Coastal Mountain Retreat',
    },
    subtitle: {
      ar: 'مياه زمردية صافية تحيط بها أشجار النخيل الهادئة وقمم الجبال الساحرة',
      en: 'Pristine emerald waters bordered by tranquil palms and majestic mountain ridges',
    },
    category: 'coastal',
    suitableFor: ['couple', 'family', 'group'],
    duration: {
      ar: '5 أيام · 4 ليالٍ',
      en: '5 Days · 4 Nights',
    },
    location: {
      ar: 'الساحل الاستوائي وبحيرات الجبال (المحيط الهندي / البحر الأحمر)',
      en: 'Tropical Coast & Mountain Lagoon (Indian Ocean / Red Sea)',
    },
    idealFor: {
      ar: 'للأزواج والعائلات الباحثة عن الهدوء',
      en: 'Couples & Families seeking peace',
    },
    image: beachImg,
    alt: {
      ar: 'شاطئ هادئ مع أشجار النخيل وجبال بعيدة تحت ضوء الشمس الدافئ',
      en: 'Calm beach with trees and distant mountains under warm sunlight',
    },
    priceEstimate: {
      ar: 'تبدأ من 1,850$ / للفرد',
      en: 'From $1,850 / person',
    },
    highlights: {
      ar: [
        'فيلا شاطئية خاصة بإطلالات بانورامية على الجبال والبحر',
        'رحلة بحرية عند الغروب بالكاتاماران إلى خلجان منعزلة',
        'عشاء ساحلي خاص مع مأكولات بحرية طازجة على الشاطئ',
        'جولة غطس سطحية مع مرشد في محميات بحرية صافية',
      ],
      en: [
        'Private beach villa with panoramic mountain vistas',
        'Sunset catamaran cruise to secluded limestone coves',
        'Handcrafted coastal dining with private seafood barbecue',
        'Guided reef snorkeling in crystalline marine sanctuaries',
      ],
    },
    overview: {
      ar: 'ابتعد عن صخب المدينة إلى ملاذ طبيعي هادئ. مع المياه الفيروزية الضحلة وأشجار النخيل المتمايلة وخلفية الجبال الشامخة، تجسّد هذه الرحلة الرفاهية الهادئة وتجديد النشاط.',
      en: 'Step away from the city pulse into a peaceful natural haven. With turquoise shallows, swaying coconut palms, and the rugged backdrop of ancient mountains, this journey embodies slow luxury and restoration.',
    },
    itinerary: [
      {
        day: { ar: 'اليوم 01', en: 'Day 01' },
        title: { ar: 'الوصول وتسجيل الدخول الساحلي', en: 'Arrival & Coastal Check-in' },
        desc: {
          ar: 'توصيل بسيارة خاصة مع سائق إلى فيلتك الشاطئية، مشروبات ترحيبية ونزهة هادئة وقت الغروب.',
          en: 'Private chauffeur transfer to your beachfront villa, welcome drinks, and sunset beach walk.',
        },
      },
      {
        day: { ar: 'اليوم 02', en: 'Day 02' },
        title: { ar: 'إبحار الكاتاماران في خليج الجبال', en: 'Mountain Bay Catamaran' },
        desc: {
          ar: 'رحلة إبحار خاصة لاستكشاف الخلجان السرية والبحيرات الكريستالية الهادئة للسباحة.',
          en: 'Private sailing charter exploring secret swimming bays and calm crystal lagoons.',
        },
      },
      {
        day: { ar: 'اليوم 03', en: 'Day 03' },
        title: { ar: 'المحمية البحرية والسبا', en: 'Marine Sanctuary & Spa' },
        desc: {
          ar: 'جولة غطس لمشاهدة السلاحف البحرية تليها جلسة استرخاء مميزة على شاطئ البحر.',
          en: 'Guided snorkeling with sea turtles followed by signature seaside wellness treatment.',
        },
      },
      {
        day: { ar: 'اليوم 04', en: 'Day 04' },
        title: { ar: 'رحلة الوديان والقرى التاريخية', en: 'Canyon & Village Excursion' },
        desc: {
          ar: 'زيارة ثقافية هادئة للقرى الجبلية التاريخية مع نزهة غداء فاخرة بين البساتين.',
          en: 'Gentle cultural visit to historic mountain settlements with gourmet orchard picnic.',
        },
      },
      {
        day: { ar: 'اليوم 05', en: 'Day 05' },
        title: { ar: 'صباح هادئ والمغادرة', en: 'Leisure Morning & Departure' },
        desc: {
          ar: 'إفطار على الشاطئ مع شروق الشمس، تسجيل مغادرة مريح وتوصيل خاص للمطار.',
          en: 'Sunrise beachfront breakfast, gentle checkout, and private airport transfer.',
        },
      },
    ],
    included: {
      ar: [
        'إقامة فاخرة مطلة على الشاطئ',
        'توصيل خاص من وإلى المطار',
        'إفطار يومي وعشاءان خاصان',
        'متابعة من فريق الشركة',
      ],
      en: [
        'Luxury beachfront accommodation',
        'Private airport chauffeur',
        'Daily breakfast & 2 private dinners',
        'Follow-up from our team',
      ],
    },
  },
  {
    id: 'twilight-safari-couples',
    title: {
      ar: 'الكثبان العربية وسفاري الشفق',
      en: 'Arabian Dunes & Twilight Safari',
    },
    subtitle: {
      ar: 'استكشاف رومانسي للكثبان الرملية عند الغروب بسيارات سفاري كلاسيكية خاصة',
      en: 'Romantic sunset dune exploration in private vintage safari cruisers',
    },
    category: 'couples',
    suitableFor: ['couple'],
    duration: {
      ar: '3 أيام · ليلتان',
      en: '3 Days · 2 Nights',
    },
    location: {
      ar: 'تجربة الإمارات المميزة · محمية دبي الصحراوية',
      en: 'UAE Specialty · Dubai Desert Reserve',
    },
    idealFor: {
      ar: 'للأزواج المغامرين وشهر العسل',
      en: 'Adventurous couples & Honeymoons',
    },
    image: safariCoupleImg,
    alt: {
      ar: 'زوجان يشاهدان غروب الشمس فوق الكثبان الرملية الحمراء في رحلة سفاري فاخرة',
      en: 'Adventurous stylish couple watching a breathtaking sunset over red desert sand dunes in UAE',
    },
    priceEstimate: {
      ar: 'تبدأ من 1,420$ / للزوجين',
      en: 'From $1,420 / couple',
    },
    highlights: {
      ar: [
        'رحلة خاصة بسيارة دفع رباعي كلاسيكية داخل محميات طبيعية محمية',
        'جلسة غروب منعزلة فوق قمم الكثبان الرملية بالمشروبات الفاخرة',
        'رصد النجوم مع خبير فلكي خلال عشاء رومانسي على ضوء الشموع',
        'رحلة منطاد هوائي عند الشروق فوق قطعان المها العربي',
      ],
      en: [
        'Private vintage 4x4 expedition through protected wildlife reserves',
        'Secluded dune-top champagne reception at golden hour',
        'Astronomer-guided stargazing over a six-course candlelit dinner',
        'Morning hot air balloon flight over wandering oryx herds',
      ],
    },
    overview: {
      ar: 'صُممت خصيصاً للأزواج الباحثين عن المغامرة والرومانسية. اختبر سحر الكثبان القرمزية الممتدة وهدوء الصحراء والفخامة الراقية تحت سماء مرصعة بالنجوم.',
      en: 'Crafted specifically for adventurous couples. Experience the romantic majesty of rolling crimson dunes, quiet desert serenity, and discreet luxury under a blanket of desert stars.',
    },
    itinerary: [
      {
        day: { ar: 'اليوم 01', en: 'Day 01' },
        title: { ar: 'إلى قلب الكثبان الحمراء', en: 'Into the Red Dunes' },
        desc: {
          ar: 'الوصول إلى جناح صحراوي منعزل، وجولة خاصة عند الساعة الذهبية مع خبير صحراوي.',
          en: 'Arrive at a secluded desert pavilion. Golden hour private dune drive with your expert tracker.',
        },
      },
      {
        day: { ar: 'اليوم 02', en: 'Day 02' },
        title: { ar: 'تحليق الشروق ووليمة البادية', en: 'Sunrise Flight & Nomadic Feast' },
        desc: {
          ar: 'رحلة منطاد فجراً تليها عروض الصقارة وعشاء خاص فاخر حول نار المخيم.',
          en: 'Dawn hot air balloon ascension followed by falconry demonstration and a private evening bonfire banquet.',
        },
      },
      {
        day: { ar: 'اليوم 03', en: 'Day 03' },
        title: { ar: 'جولة الصباح والعودة', en: 'Bedouin Herbalism & Return' },
        desc: {
          ar: 'جولة صباحية هادئة مع مرشد محلي ثم التوصيل الفاخر إلى وجهتكم التالية.',
          en: 'Morning camel trek with local botanist and transfer to your onward destination.',
        },
      },
    ],
    included: {
      ar: [
        'جناح صحراوي فاخر بخصوصية تامة',
        'جميع الجولات الخاصة داخل المحمية',
        'وليمة عشاء صحراوية فاخرة ومشروبات مميزة',
        'جلسة تصوير فوتوغرافي خاصة',
      ],
      en: [
        'Private luxury desert pavilion suite',
        'All private conservation tours',
        'Gourmet desert banquet & vintage drinks',
        'Private photographer session',
      ],
    },
  },
  {
    id: 'grand-palace-heritage',
    title: {
      ar: 'القصر الأبيض وعواصم التراث',
      en: 'White Palace & Cultural Capitals',
    },
    subtitle: {
      ar: 'روائع معمارية مبهرة وساحات رخامية بيضاء وتراث عربي أصيل',
      en: 'Immersive architectural wonders, marble courtyards and authentic Arabian heritage',
    },
    category: 'family',
    suitableFor: ['family', 'group'],
    duration: {
      ar: '4 أيام · 3 ليالٍ',
      en: '4 Days · 3 Nights',
    },
    location: {
      ar: 'الإمارات وعواصم الثقافة · أبوظبي والعين',
      en: 'UAE & Cultural Capitals · Abu Dhabi & Al Ain',
    },
    idealFor: {
      ar: 'للعائلات والرحلات متعددة الأجيال',
      en: 'Families & Multi-generational travelers',
    },
    image: grandPalaceImg,
    alt: {
      ar: 'عائلة تتجول في ساحة قصر من الرخام الأبيض مع برك عاكسة صافية',
      en: 'Family walking through a grand white marble palace courtyard with reflecting pools in UAE',
    },
    priceEstimate: {
      ar: 'تبدأ من 1,650$ / للفرد',
      en: 'From $1,650 / person',
    },
    highlights: {
      ar: [
        'جولات خاصة وحصرية في القصور البيضاء الكبرى والحصون التاريخية',
        'أنشطة ثقافية تفاعلية مصممة للعائلات مع مرشدين محليين',
        'التنزه بين واحات النخيل المدرجة في اليونسكو وقنوات الأفلاج التقليدية',
        'ورشة خط عربي وصناعة عطور خاصة للأطفال والكبار',
      ],
      en: [
        'Exclusive private access to grand white palaces and historic forts',
        'Curated family cultural scavenger quest with local heritage guides',
        'Strolling through UNESCO date palm oases and traditional falaj channels',
        'Private calligrapher and perfumery workshop for children and adults',
      ],
    },
    overview: {
      ar: 'رحلة ثقافية ثرية مصممة للعائلات الباحثة عن التميز. اكتشفوا الإرث الملكي والساحات الرخامية البيضاء الخالدة وكرم الضيافة الأصيل بعيداً عن ازدحام المجموعات السياحية.',
      en: 'An enriching expedition tailored for discerning families. Uncover the regal heritage, timeless white marble courtyards, and deep cultural warmth of the Emirates without any tourist rush.',
    },
    itinerary: [
      {
        day: { ar: 'اليوم 01', en: 'Day 01' },
        title: { ar: 'روائع الرخام الأبيض في العاصمة', en: "The Capital's White Marble Marvels" },
        desc: {
          ar: 'جولة VIP خاصة لأيقونات العمارة وأجنحة القصور الملكية والبرك العاكسة.',
          en: 'VIP private tour of architectural icons, royal palace pavilions, and reflecting pools.',
        },
      },
      {
        day: { ar: 'اليوم 02', en: 'Day 02' },
        title: { ar: 'واحة العين وتراث الصقارة', en: 'Al Ain Oasis & Falconry Heritage' },
        desc: {
          ar: 'استكشاف غابة النخيل العريقة الممتدة لـ 3,000 عام وحصون التراث العالمي.',
          en: 'Explore the lush 3,000-year-old date palm forest and UNESCO world heritage forts.',
        },
      },
      {
        day: { ar: 'اليوم 03', en: 'Day 03' },
        title: { ar: 'المتاحف تحت قبة النور', en: 'Museums Under the Rain of Light' },
        desc: {
          ar: 'جولة عائلية مع مرشد خاص داخل أبرز المتاحف العالمية والمعارض الفنية المعاصرة.',
          en: 'Private family guide through world-class maritime and contemporary art galleries.',
        },
      },
      {
        day: { ar: 'اليوم 04', en: 'Day 04' },
        title: { ar: 'الأسواق التراثية والمغادرة', en: 'Souk Exploration & Farewell' },
        desc: {
          ar: 'تسوق منتقى في أسواق التوابل والمنسوجات التاريخية قبل التوصيل الفاخر للمغادرة.',
          en: 'Curated shopping in historical spice and textile markets before luxury departure.',
        },
      },
    ],
    included: {
      ar: [
        'جناح عائلي في فندق قصر 5 نجوم',
        'سيارة عائلية فاخرة خاصة مع سائق',
        'تذاكر دخول مسبقة',
        'ألبوم صور عائلي تذكاري',
      ],
      en: [
        '5-Star Palace Hotel Family Suite',
        'Private family luxury minivan',
        'Pre-booked entrance tickets',
        'Family photography keepsake album',
      ],
    },
  },
  {
    id: 'luxury-yacht-charter',
    title: {
      ar: 'رحلة اليخت الخاص في السواحل اللازوردية',
      en: 'Azure Coastline Private Yacht Voyage',
    },
    subtitle: {
      ar: 'إبحار ساحلي مصمم حسب الطلب وجزر منعزلة وتجربة طعام فاخرة على متن اليخت',
      en: 'Tailored coastal sailing, secluded islands and onboard gourmet dining',
    },
    category: 'coastal',
    suitableFor: ['couple', 'family', 'group'],
    duration: {
      ar: 'يوم كامل / استئجار 24 ساعة',
      en: 'Full Day / 24-Hour Charter',
    },
    location: {
      ar: 'رحلات جزر البحر المتوسط والخليج العربي',
      en: 'Mediterranean & Arabian Gulf Island Charters',
    },
    idealFor: {
      ar: 'للأزواج والعائلات والمناسبات الخاصة',
      en: 'Couples, Families & Private Celebrations',
    },
    image: yachtImg,
    alt: {
      ar: 'يخت فاخر خاص يبحر على ساحل بمياه زرقاء متلألئة وأفق حديث',
      en: 'Private luxury yacht sailing along a scenic coastline with crystal azure waters and skyline',
    },
    priceEstimate: {
      ar: 'تبدأ من 2,200$ / للرحلة',
      en: 'From $2,200 / charter',
    },
    highlights: {
      ar: [
        'يخت خاص مع قبطان وطاقم',
        'معدات رياضات مائية وألواح تجديف متوفرة بالكامل',
        'إبحار ساحر وقت الغروب أمام أشهر المعالم الساحلية',
        'حفل شواء مفتوح طازج يُعد حسب ذوقكم على سطح اليخت',
      ],
      en: [
        'Private yacht with captain and crew',
        'Sea bob & paddleboard water sports equipment included',
        'Sunset champagne cruise passing world-famous architectural skylines',
        'Customizable open-air barbecue prepared fresh on the sun deck',
      ],
    },
    overview: {
      ar: 'استمتعوا بمشاهدة السواحل المتلألئة من خصوصية يختكم الخاص. مثالية لاحتفالات الذكرى السنوية عند الغروب، أو التجمعات العائلية، أو قضاء يوم مريح في المياه الفيروزية المفتوحة.',
      en: 'Glance upon glittering coastlines from the privacy of your own yacht. Ideal for sunset anniversary celebrations, family gatherings, or relaxing days on open turquoise waters.',
    },
    itinerary: [
      {
        day: { ar: 'الصباح', en: 'Morning' },
        title: { ar: 'الترحيب على المتن وإبحار المرسى', en: 'Welcome Aboard & Marina Cruise' },
        desc: {
          ar: 'استقبال بمشروبات منعشة فاخرة أثناء الإبحار عبر الممرات المائية الخلابة.',
          en: 'Champagne or mocktail greeting as you cruise through iconic waterways.',
        },
      },
      {
        day: { ar: 'بعد الظهر', en: 'Afternoon' },
        title: { ar: 'الرسو الخاص والرياضات المائية', en: 'Private Anchorage & Ocean Sports' },
        desc: {
          ar: 'التوقف في بحيرات هادئة للسباحة والألعاب المائية وتناول غداء مشوي طازج.',
          en: 'Anchor in calm lagoons for swimming, water toys, and freshly grilled lunch.',
        },
      },
      {
        day: { ar: 'الغروب', en: 'Sunset' },
        title: { ar: 'عبور الأفق في الساعة الذهبية', en: 'Golden Hour Skyline Passage' },
        desc: {
          ar: 'تذوق الحلويات مع الموسيقى الهادئة بينما تتلألأ أضواء الساحل تحت سماء المساء.',
          en: 'Savor dessert and music while the city lights illuminate against the desert twilight.',
        },
      },
    ],
    included: {
      ar: [
        'اليخت الخاص مع الطاقم الكامل',
        'الوقود وتصاريح المرسى',
        'قائمة طعام فاخرة من الطاهي ومشروبات',
        'خدمة المناشف ومعدات الرياضات المائية',
      ],
      en: [
        'Private yacht & full crew',
        'Fuel & marina clearances',
        'Gourmet chef menu & refreshments',
        'Towel service and water sport gear',
      ],
    },
  },
  {
    id: 'desert-oasis-sanctuary',
    title: {
      ar: 'ملاذ الواحة الملكية وفلل الصحراء',
      en: 'Royal Desert Oasis & Villa Sanctuary',
    },
    subtitle: {
      ar: 'مسابح خاصة دافئة وأجنحة مضاءة بالفوانيس وإطلالات صحراوية هادئة',
      en: 'Private heated plunge pools, lantern-lit pavilions and tranquil desert horizons',
    },
    category: 'safari',
    suitableFor: ['couple', 'family'],
    duration: {
      ar: '4 أيام · 3 ليالٍ',
      en: '4 Days · 3 Nights',
    },
    location: {
      ar: 'واحة ليوا والربع الخالي · الإمارات',
      en: "Liwa Desert & Rub' al Khali, UAE",
    },
    idealFor: {
      ar: 'للأزواج الباحثين عن أقصى درجات الخصوصية',
      en: 'Couples seeking ultra-seclusion',
    },
    image: heroImg,
    alt: {
      ar: 'مسبح واحة صحراوية فاخرة يطل على الكثبان الذهبية مع فوانيس دافئة عند الغسق',
      en: 'Luxury desert oasis plunge pool overlooking golden sand dunes with warm lanterns at twilight',
    },
    priceEstimate: {
      ar: 'تبدأ من 2,100$ / للفرد',
      en: 'From $2,100 / person',
    },
    highlights: {
      ar: [
        'فيلا صحراوية مستقلة بمسبح لا متناهٍ يطل مباشرة على الكثبان الرملية',
        'عشاء خاص تحت النجوم مُعد خصيصاً فوق تلة رملية منعزلة',
        'جلسات يوجا وتأمل خاصة وسط سكون الصحراء الساحر',
        'توصيل من الباب إلى الباب بسيارة دفع رباعي فاخرة أو طائرة مروحية',
      ],
      en: [
        'Standalone desert villa featuring infinity plunge pool directly facing dunes',
        'Bespoke stargazing dinner set up on a private sand ridge',
        'Private yoga and meditation sessions amidst the stillness of the dunes',
        'Helicopter or luxury 4x4 door-to-door transfer',
      ],
    },
    overview: {
      ar: 'مستوحاة من سكون القصور العربية الكلاسيكية. استرخِ في مسبحك الخاص بينما ينعكس ضوء الفوانيس عند الغسق على الكثبان الذهبية العريقة، برفقة ضيافة عالمية المستوى.',
      en: 'Inspired by classical Arabian palace tranquility. Soak in your infinity pool as twilight lantern light bounces across ancient orange dunes, accompanied by world-class hospitality.',
    },
    itinerary: [
      {
        day: { ar: 'اليوم 01', en: 'Day 01' },
        title: { ar: 'الوصول إلى الكثبان اللامتناهية', en: 'Arrival into the Endless Dunes' },
        desc: {
          ar: 'تسجيل وصول خاص في فيلا الواحة، استرخاء تام وتناول شاي الغروب.',
          en: 'Bespoke check-in to your private oasis villa. Unpack, unwind, and enjoy sunset tea.',
        },
      },
      {
        day: { ar: 'اليوم 02', en: 'Day 02' },
        title: { ar: 'العافية وسكون الصحراء', en: 'Wellness & Desert Stillness' },
        desc: {
          ar: 'يوجا صباحية على الكثبان وعلاجات سبا عضوية وعشاء خاص على ضوء الفوانيس.',
          en: 'Morning dune yoga, organic desert spa therapies, and private lantern dinner.',
        },
      },
      {
        day: { ar: 'اليوم 03', en: 'Day 03' },
        title: { ar: 'رحلة الكثبان الشاهقة', en: 'High Dune Expedition' },
        desc: {
          ar: 'جولة مع مرشد إلى تل مرعب تليها جلسة شاي أصيلة مع أهل الصحراء.',
          en: 'Guided excursion to Moreeb Dune followed by tea with local desert elders.',
        },
      },
      {
        day: { ar: 'اليوم 04', en: 'Day 04' },
        title: { ar: 'هدوء الفجر والمغادرة', en: 'Dawn Serenity & Departure' },
        desc: {
          ar: 'إفطار هادئ بجانب المسبح وتوصيل بانورامي مريح إلى صالة المغادرة.',
          en: 'Slow breakfast by the pool and panoramic transfer back to your departure terminal.',
        },
      },
    ],
    included: {
      ar: [
        'فيلا واحة خاصة مع مسبح',
        'جميع الوجبات العضوية من إعداد الطاهي',
        'رصيد سبا ومدرب يوجا خاص',
        'مواصلات فاخرة من الباب إلى الباب',
      ],
      en: [
        'Private oasis pool villa',
        'All organic chef-prepared meals',
        'Spa credits and private yoga master',
        'Door-to-door luxury transport',
      ],
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g1',
    title: { ar: 'مسبح الواحة في الساعة الذهبية', en: 'Golden Hour Oasis Pool' },
    location: { ar: 'الربع الخالي، الإمارات', en: "Rub' al Khali, UAE" },
    category: { ar: 'رفاهية الصحراء', en: 'Desert Luxury' },
    image: heroImg,
    alt: {
      ar: 'مسبح واحة صحراوية عند الغسق مع فوانيس مضيئة تطل على الكثبان',
      en: 'Twilight desert oasis pool with glowing lanterns overlooking dunes',
    },
    caption: {
      ar: 'سكون هادئ في أجنحة صحراوية خاصة، حيث تتوهج الفوانيس التقليدية مع حلول الغسق فوق الكثبان المنحوتة.',
      en: 'Tranquil stillness in private desert pavilions, where traditional lanterns glow as dusk falls over sculpted dunes.',
    },
  },
  {
    id: 'g2',
    title: { ar: 'خليج الجبل الساحر', en: 'Pristine Mountain Cove' },
    location: { ar: 'سواحل الجزر الاستوائية', en: 'Tropical Mountain Coast' },
    category: { ar: 'شواطئ وطبيعة', en: 'Beach & Nature' },
    image: beachImg,
    alt: {
      ar: 'شاطئ هادئ مع أشجار نخيل استوائية وسلسلة جبال بعيدة',
      en: 'Calm beach with tropical palm trees and distant mountain ridge',
    },
    caption: {
      ar: 'مياه كريستالية هادئة ومقاعد شاطئية منعزلة حيث تلتقي الجبال الشاهقة بالبحر الصافي.',
      en: 'Gentle crystal waters and secluded loungers where mountain ridges kiss the open sea.',
    },
  },
  {
    id: 'g3',
    title: { ar: 'الأفق الذهبي للأزواج', en: "Couple's Golden Horizon" },
    location: { ar: 'محمية دبي الصحراوية، الإمارات', en: 'Dubai Desert Reserve, UAE' },
    category: { ar: 'رحلات رومانسية', en: 'Romantic Journeys' },
    image: safariCoupleImg,
    alt: {
      ar: 'زوجان يقفان فوق كثبان رملية حمراء عند الغروب مع سيارة سفاري',
      en: 'Couple standing atop dramatic red desert sand dunes at sunset with 4x4',
    },
    caption: {
      ar: 'رومانسية الغروب المصممة لشخصين، برفقة سيارات سفاري كلاسيكية ومرشدين خاصين.',
      en: 'Sunset romance crafted for two, accompanied by bespoke vintage 4x4 safaris and private guides.',
    },
  },
  {
    id: 'g4',
    title: { ar: 'ساحة القصر الكبير', en: 'Grand Palace Courtyard' },
    location: { ar: 'أبوظبي، الإمارات', en: 'Abu Dhabi, UAE' },
    category: { ar: 'روائع ثقافية', en: 'Cultural Marvels' },
    image: grandPalaceImg,
    alt: {
      ar: 'عائلة تسير بجانب برك عاكسة في قصر من الرخام الأبيض',
      en: 'Family walking beside white marble palace reflecting pools',
    },
    caption: {
      ar: 'أقواس من الرخام الأبيض الناصع وبرك عاكسة هادئة تصنع ذكريات عائلية خالدة.',
      en: 'Pristine white marble arches and tranquil reflecting pools offering timeless family memories.',
    },
  },
  {
    id: 'g5',
    title: { ar: 'إبحار اليخوت في السواحل الزرقاء', en: 'Azure Coastline Yachting' },
    location: { ar: 'البحر المتوسط والخليج العربي', en: 'Mediterranean & Arabian Gulf' },
    category: { ar: 'رحلات بحرية وساحلية', en: 'Maritime & Coastal' },
    image: yachtImg,
    alt: {
      ar: 'يخت فاخر يبحر في مياه فيروزية مفتوحة مع العائلة وإطلالة على الأفق',
      en: 'Luxury yacht cruising turquoise open waters with family and skyline',
    },
    caption: {
      ar: 'نسيم البحر الخاص وأسطح تشمس مجهزة وأشهى المأكولات البحرية الطازجة على صفحة الماء.',
      en: 'Private sea breezes, curated sun decks, and gourmet Mediterranean seafood served on the water.',
    },
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote: {
      ar: 'خططت وايت بالاس لرحلة الذكرى العاشرة لزواجنا بدقة مذهلة. كل فندق وسائق خاص وعشاء على ضوء الشموع جرى تنسيقه بسلاسة تامة دون أي عناء.',
      en: 'White Palace planned our 10th anniversary trip with such precision. Every hotel, private safari driver, and candlelit dinner was orchestrated without a single hitch.',
    },
    author: { ar: 'كريم وليلى منصور', en: 'Karim & Layla Mansoor' },
    type: {
      ar: 'زوجان · برنامج خاص لمدة 7 أيام',
      en: 'Romantic Couple · 7-Day Bespoke Itinerary',
    },
    location: { ar: 'القاهرة، مصر', en: 'Cairo, Egypt' },
  },
  {
    id: 't2',
    quote: {
      ar: 'السفر مع مراهقين وأجداد قد يبدو صعباً، لكن فريق وايت بالاس صمّم كل يوم بعناية بحيث يستمتع الجميع وينالوا قسطاً وافراً من الراحة. خدمة من الدرجة الأولى حقاً.',
      en: 'Traveling with two teenagers and grandparents can be daunting, but the White Palace team tailored every day so everyone had fun and ample rest. Truly first-class service.',
    },
    author: { ar: 'عائلة الصباح', en: 'The Al-Sabah Family' },
    type: {
      ar: 'رحلة عائلية · جولة ثقافية لمدة 6 أيام',
      en: 'Family Expedition · 6-Day Cultural Tour',
    },
    location: { ar: 'مدينة الكويت', en: 'Kuwait City' },
  },
  {
    id: 't3',
    quote: {
      ar: 'من أول مكالمة مع مكتبهم في الجيزة وحتى رحلة اليخت الخاصة، كان الاهتمام بالتفاصيل استثنائياً. إنهم يعاملونك كملوك بحق.',
      en: 'From our first call with their Giza office to our private yacht charter, the attention to detail was exceptional. They treat you like royalty.',
    },
    author: { ar: 'إيلينا وماركوس فانس', en: 'Elena & Marcus Vance' },
    type: {
      ar: 'رحلة ساحلية وصحراوية مصممة خصيصاً',
      en: 'Bespoke Coastal & Desert Journey',
    },
    location: { ar: 'لندن، المملكة المتحدة', en: 'London, UK' },
  },
];

export const BLOG_PREVIEWS = [
  {
    id: 'b1',
    title: {
      ar: 'واحات سرية وملاذات ساحلية: أهدأ الوجهات الرومانسية للأزواج',
      en: 'Secret Oases & Coastal Sanctuaries: The Most Serene Escapes for Couples',
    },
    readTime: { ar: '5 دقائق للقراءة', en: '5 min read' },
    date: { ar: 'أكتوبر 2026', en: 'October 2026' },
    excerpt: {
      ar: 'لماذا تعيد الجزر الهادئة والرمال الساكنة في الواحات العريقة تعريف مفهوم السفر الرومانسي الفاخر للأزواج المغامرين.',
      en: 'Why secluded island waters and the quiet sands of ancient dunes are redefining romantic luxury travel for adventurous couples.',
    },
  },
  {
    id: 'b2',
    title: {
      ar: 'السفر مع العائلة: كيف نصمم برامج عالمية خالية من التوتر',
      en: 'Traveling with Family: Crafting Stress-Free Global Itineraries',
    },
    readTime: { ar: '4 دقائق للقراءة', en: '4 min read' },
    date: { ar: 'نوفمبر 2026', en: 'November 2026' },
    excerpt: {
      ar: 'كيف يوازن مستشارو السفر لدينا بين استكشاف القصور التاريخية والمحميات الطبيعية والإقامات الشاطئية المريحة لجميع الأعمار.',
      en: 'How our private concierges balance historic palace discoveries, private wildlife reserves, and restorative beach stays for all generations.',
    },
  },
  {
    id: 'b3',
    title: {
      ar: 'فن الرحلات الخاصة: من الكثبان العربية إلى شواطئ المتوسط',
      en: 'The Art of the Private Expedition: From Arabian Dunes to Mediterranean Shores',
    },
    readTime: { ar: '6 دقائق للقراءة', en: '6 min read' },
    date: { ar: 'ديسمبر 2026', en: 'December 2026' },
    excerpt: {
      ar: 'المرشدون الخاصون واليخوت المستأجرة ولماذا تحوّل البرامج المصممة خصيصاً الإجازات العادية إلى ذكريات تدوم مدى الحياة.',
      en: 'Private guides, chartered yacht escapes, and why customized itineraries transform ordinary vacations into lifelong memories.',
    },
  },
];

export const CUSTOMER_REVIEWS: {
  name: { ar: string; en: string };
  text: { ar: string; en: string };
}[] = [
  {
    name: { ar: 'أنوار شفيق', en: 'Anwar Shafiq' },
    text: {
      ar: 'انتم شركة محترمة طول عمركم عنكم أمانة في كل حاجة.',
      en: 'You are a respected company, honest in everything, always.',
    },
  },
];

export const FAQS = [
  {
    q: {
      ar: 'إيه الخدمات اللي وايت بالاس بتقدمها؟',
      en: 'What services does White Palace offer?',
    },
    a: {
      ar: 'بنرتب الحج والعمرة (تذاكر، تأشيرة، إقامة في مكة والمدينة، وانتقالات)، وبنحجز تذاكر الطيران، ونساعد في تجهيز التأشيرات، وبنظّم رحلات على حسب الطلب للعائلات والمجموعات. الشركة في مدينة 6 أكتوبر، الجيزة، ومرخصة من وزارة السياحة رقم 476 فئة (أ).',
      en: 'We arrange Hajj and Umrah (tickets, visa, accommodation in Makkah and Madinah, transfers), book flight tickets, help with visa paperwork, and plan custom trips for families and groups. We are based in 6th of October, Giza, licensed by the Ministry of Tourism, no. 476, category A.',
    },
  },
  {
    q: {
      ar: 'ليه مفيش سعر ثابت للعمرة على الموقع؟',
      en: 'Why is there no fixed Umrah price on the website?',
    },
    a: {
      ar: 'سعر العمرة والحج بيتغير حسب مستوى الفندق وقربه من الحرم، وعدد الليالي، ونوع الغرفة، وشركة الطيران، وميعاد السفر. عشان كده بنكتب سعر لكل ميعاد. كلّمنا على واتساب 01281755591 وهنبعتلك سعر ميعادك والبرامج المتاحة.',
      en: 'Hajj and Umrah prices change with the hotel level and distance from the Haram, the number of nights, room type, airline and travel date. So we quote per date. Message us on WhatsApp at 01281755591 for your dates and the available programs.',
    },
  },
  {
    q: {
      ar: 'هل يمكن تخصيص البرنامج لعيلتي أو لشهر العسل؟',
      en: 'Can the program be customised for my family or honeymoon?',
    },
    a: {
      ar: 'أيوه. بنظّم البرنامج على حسب عدد الأفراد وميزانيتك ومواعيدك: مستوى الفندق، وعدد الليالي، والطيران، والانتقالات.',
      en: 'Yes. We build the program around your group size, budget and dates: hotel level, number of nights, flights and transfers.',
    },
  },
  {
    q: {
      ar: 'بتتابعوا معايا أثناء الرحلة؟',
      en: 'Do you follow up with me during the trip?',
    },
    a: {
      ar: 'أيوه، فريق الشركة بيتابع معاك على واتساب والتليفون من أول الحجز لحد العودة، خلال مواعيد العمل: من 10 الصبح لـ 7 بالليل، السبت للخميس.',
      en: 'Yes. Our team follows up with you on WhatsApp and phone from booking to return, during working hours: 10 am to 7 pm, Saturday to Thursday.',
    },
  },
  {
    q: {
      ar: 'إيه سياسة الحجز والدفعة المقدمة؟',
      en: 'What is the booking and deposit policy?',
    },
    a: {
      ar: 'بنحدد معاك تفاصيل الدفع قبل الحجز — الدفعة المقدمة وميعاد سداد الباقي — وبتتكتب في عرض السعر بتاعك. ومفيش أي دفع من خلال الموقع.',
      en: 'We agree the payment details with you before booking — the deposit and when the balance is due — and they are written in your quote. No payment is taken on the website.',
    },
  },
  {
    q: {
      ar: 'هل يمكننا زيارة مكتبكم في 6 أكتوبر؟',
      en: 'Can we visit your office in 6th of October?',
    },
    a: {
      ar: 'أيوه، يسعدنا استقبالك في مكتبنا: الحي الرابع، المجاورة السادسة، عمارة 1363، مدينة 6 أكتوبر، الجيزة. مواعيد العمل من 10 الصبح لـ 7 بالليل، السبت للخميس، والجمعة إجازة. كلّمنا على 01281755591 قبل ما تيجي.',
      en: 'Yes, you are welcome at our office: District 4, Neighbourhood 6, Building 1363, 6th of October, Giza. Open 10 am to 7 pm, Saturday to Thursday; closed Friday. Call 01281755591 before you come.',
    },
  },
];

export const getLocalized = (text: LocalizedText, lang: Language): string => text[lang];
