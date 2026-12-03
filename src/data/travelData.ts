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
    'https://www.google.com/maps/search/?api=1&query=district+4+neighborhood+6+block+1363+6th+of+October+Giza+12573',
  workingHours: {
    days: {
      ar: 'الاثنين – الأحد',
      en: 'Monday – Sunday',
    },
    time: '09:00 – 17:00',
    timezone: {
      ar: 'بتوقيت القاهرة',
      en: 'Cairo Time',
    },
    openHour: 9,
    closeHour: 17,
  },
  tagline: {
    ar: 'استكشف رحلات لا تُنسى حول العالم',
    en: 'Explore Unforgettable Journeys Across the World',
  },
  subtagline: {
    ar: 'اكتشف تجارب سفر مصممة خصيصاً للأزواج والعائلات',
    en: 'Discover tailored travel experiences for couples and families',
  },
  aboutMission: {
    ar: 'في وايت بالاس، نتخصص في تصميم عطلات استثنائية للأزواج والعائلات الباحثة عن المغامرة والراحة. يتولى فريق خبرائنا كافة عناء التخطيط، لنضمن توافق كل تفصيلة مع أحلام سفركم. ثقوا بنا لتقديم تجارب لا تُنسى حول العالم.',
    en: 'At whitepalace, we specialise in crafting bespoke vacations for adventurous couples and families. Our expert team takes the hassle out of planning, ensuring every detail aligns with your travel dreams. Trust us to deliver unforgettable experiences across the world.',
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
        'منسّق سفر شخصي على مدار 24/7',
      ],
      en: [
        'Luxury beachfront accommodation',
        'Private airport chauffeur',
        'Daily breakfast & 2 private dinners',
        'Dedicated 24/7 personal travel host',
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
        'تذاكر دخول VIP بدون انتظار',
        'ألبوم صور عائلي تذكاري',
      ],
      en: [
        '5-Star Palace Hotel Family Suite',
        'Private family luxury minivan',
        'VIP skip-the-line entrance passes',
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
        'يخت فاخر بطول 75 قدماً مع قبطان ومضيف وطاهٍ خاص على متنه',
        'معدات رياضات مائية وألواح تجديف متوفرة بالكامل',
        'إبحار ساحر وقت الغروب أمام أشهر المعالم الساحلية',
        'حفل شواء مفتوح طازج يُعد حسب ذوقكم على سطح اليخت',
      ],
      en: [
        '75ft tri-deck yacht with private captain, steward, and onboard chef',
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

export const FAQS = [
  {
    q: {
      ar: 'ما هي الوجهات التي تتخصص فيها وايت بالاس للرحلات والسياحة؟',
      en: 'Which destinations does White Palace Tours specialize in?',
    },
    a: {
      ar: 'نصمم عطلات فاخرة حسب الطلب حول العالم للأزواج والعائلات — بما في ذلك الشواطئ الاستوائية الهادئة ورحلات جزر المتوسط والعواصم الثقافية — مع تخصص مميز في المغامرات الفاخرة في الإمارات والمنطقة العربية.',
      en: 'We curate bespoke vacations worldwide for couples and families—including serene tropical beaches, Mediterranean island voyages, and cultural capitals—with a dedicated specialty in unique luxury adventures across the UAE and Arabian peninsula.',
    },
  },
  {
    q: {
      ar: 'هل يمكن تخصيص برامج الرحلات بالكامل لعائلتنا أو لشهر العسل؟',
      en: 'Can itineraries be completely customized for our family or honeymoon?',
    },
    a: {
      ar: 'بالتأكيد. كل رحلة نصممها فريدة من نوعها. نقوم بتعديل وتيرة الرحلة، وأماكن الإقامة، والمواصلات الخاصة، واللمسات المميزة (مثل العشاء الخاص أو مفاجآت الذكرى السنوية) لتناسب تفضيلاتكم تماماً.',
      en: 'Absolutely. Every journey we design is bespoke. We adjust pacing, accommodations, private transport, and special touches (like private dining or surprise anniversary arrangements) to your exact preferences.',
    },
  },
  {
    q: {
      ar: 'كيف تتعامل وايت بالاس مع الدعم والمتابعة أثناء عطلتنا؟',
      en: 'How does White Palace handle on-the-ground support during our vacation?',
    },
    a: {
      ar: 'يتم تخصيص منسّق سفر شخصي لكم متاح على مدار 24/7 عبر واتساب والهاتف. بدءاً من استقبال VIP في المطار وحتى حجوزات المطاعم في اللحظات الأخيرة، فريقنا دائماً بجانبكم.',
      en: 'You are assigned a dedicated 24/7 personal travel host accessible via WhatsApp and phone. From airport VIP reception to last-minute restaurant bookings, our team is always on call.',
    },
  },
  {
    q: {
      ar: 'هل يمكننا زيارة مكتبكم في مدينة 6 أكتوبر بالجيزة؟',
      en: 'Can we visit your office in 6th of October, Giza?',
    },
    a: {
      ar: 'نعم بالتأكيد! يسعدنا استقبالكم في مكتبنا بالحي الرابع، المجاورة السادسة، عمارة 1363، مدينة 6 أكتوبر، الجيزة. نعمل يومياً من الساعة 09:00 صباحاً حتى 17:00 مساءً. يمكنكم الاتصال بنا على +20 128 175 5591 لحجز استشارة سفر خاصة.',
      en: 'Yes! You are welcome to visit our office at District 4, Neighborhood 6, Block 1363, 6th of October, Giza. We are open Monday to Sunday from 09:00 to 17:00. Feel free to call us at +20 128 175 5591 to schedule a private travel consultation.',
    },
  },
  {
    q: {
      ar: 'ما هي سياسة الحجز والدفعة المقدمة لديكم؟',
      en: 'What is your booking and deposit policy?',
    },
    a: {
      ar: 'بعد اعتماد برنامج رحلتكم المخصص، تؤكّد دفعة مقدمة بنسبة 30% جميع الفلل الخاصة والمرشدين واليخوت. ويتم سداد المبلغ المتبقي بمرونة قبل موعد الوصول وبشفافية كاملة.',
      en: 'After finalizing your bespoke itinerary proposal, a 30% deposit secures all private villas, guides, and charters. The remaining balance is handled flexibly prior to arrival with full transparency.',
    },
  },
];

export const getLocalized = (text: LocalizedText, lang: Language): string => text[lang];
