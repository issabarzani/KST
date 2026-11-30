import type { L10n } from '@/lib/i18n';

/*
  The eight KST fields: one source of truth.
  The home page cards, the eight service pages, the menu, the footer, the contact form,
  the search-engine data and the AI assistant all read from this file, so a change here
  shows up everywhere at once. Order matters: cooling first (owner's request).

  Each text has Kurdish Sorani (ku), English (en), Arabic (ar) and Turkish (tr).
  Clients are not listed here: every page filters src/content/data/portfolio.json by `sectors`,
  so adding or removing a client happens in one place only.
*/

const l = (ku: string, en: string, ar: string, tr: string): L10n => ({ ku, en, ar, tr });

export type ServiceSlug =
  | 'hvac'
  | 'construction'
  | 'electrical-solar'
  | 'operating-rooms'
  | 'medical-equipment'
  | 'it-systems'
  | 'management-setup'
  | 'cleaning-staffing';

export type AudienceIcon =
  | 'hospital' | 'clinic' | 'beauty' | 'hotel' | 'restaurant' | 'office' | 'factory' | 'home'
  | 'shop' | 'farm' | 'surgery' | 'ivf' | 'lab' | 'pharma' | 'dental' | 'mall' | 'government'
  | 'brand' | 'startup' | 'family';

export interface SubItem {
  /** drawing layer this item lights up (items in one group can share a layer) */
  layer: string;
  title?: L10n;
  text: L10n;
  /** optional link to another field page */
  link?: ServiceSlug;
}

export interface ServiceGroup {
  id: string;
  title: L10n;
  intro?: L10n;
  items: SubItem[];
}

export interface Step {
  title: L10n;
  text: L10n;
}

export interface Faq {
  q: L10n;
  a: L10n;
}

export interface Service {
  slug: ServiceSlug;
  accent: string;
  /** second colour (solar green on the electrical page) */
  accent2?: string;
  name: L10n;
  summary: L10n;
  bullets: L10n[];
  tagline: L10n;
  intro: L10n;
  groups: ServiceGroup[];
  steps: Step[];
  audience: { icon: AudienceIcon; label: L10n }[];
  faqs: Faq[];
  related: ServiceSlug[];
  /** portfolio sectors that belong to this field */
  sectors: string[];
  /** words visitors use for this field (any language), for the assistant */
  keywords: string[];
}

/* ------------------------------------------------------------------ audience labels */
const A = {
  hospital: l('نەخۆشخانە', 'Hospitals', 'المستشفيات', 'Hastaneler'),
  hospitalClinic: l('نەخۆشخانە و کلینیک', 'Hospitals and clinics', 'المستشفيات والعيادات', 'Hastaneler ve klinikler'),
  clinic: l('کلینیک', 'Clinics', 'العيادات', 'Klinikler'),
  beauty: l('سەنتەری جوانکاری', 'Beauty centres', 'مراكز التجميل', 'Güzellik merkezleri'),
  hotel: l('هۆتێل', 'Hotels', 'الفنادق', 'Oteller'),
  hotelRestaurant: l('هۆتێل و ڕێستورانت', 'Hotels and restaurants', 'الفنادق والمطاعم', 'Oteller ve restoranlar'),
  restaurantCafe: l('ڕێستورانت و کافێ', 'Restaurants and cafés', 'المطاعم والمقاهي', 'Restoranlar ve kafeler'),
  restaurant: l('ڕێستورانت', 'Restaurants', 'المطاعم', 'Restoranlar'),
  shopRestaurant: l('دوکان و ڕێستورانت', 'Shops and restaurants', 'المحلات والمطاعم', 'Mağazalar ve restoranlar'),
  commercial: l('بینای بازرگانی و ئۆفیس', 'Commercial and office buildings', 'المباني التجارية والمكاتب', 'Ticari binalar ve ofis binaları'),
  officeCompany: l('ئۆفیس و کۆمپانیا', 'Offices and companies', 'المكاتب والشركات', 'Ofisler ve şirketler'),
  factory: l('کارگە', 'Factories', 'المصانع', 'Fabrikalar'),
  factoryFarm: l('کارگە و کێڵگە', 'Factories and farms', 'المصانع والمزارع', 'Fabrikalar ve çiftlikler'),
  homeVilla: l('ماڵ و ڤێلا', 'Homes and villas', 'المنازل والفلل', 'Evler ve villalar'),
  homeOwners: l('خاوەن خانوو و ڤێلا', 'Home and villa owners', 'أصحاب المنازل والفلل', 'Ev ve villa sahipleri'),
  retail: l('فرۆشیار و دوکان', 'Retailers and shops', 'تجار التجزئة والمحلات', 'Perakendeciler ve mağazalar'),
  brands: l('خاوەن کۆمپانیا و براند', 'Company and brand owners', 'أصحاب الشركات والعلامات التجارية', 'Şirket ve marka sahipleri'),
  surgery: l('سەنتەری نەشتەرگەری', 'Surgical centres', 'مراكز الجراحة', 'Cerrahi merkezler'),
  ivf: l('سەنتەری IVF', 'IVF centres', 'مراكز أطفال الأنابيب (IVF)', 'Tüp bebek (IVF) merkezleri'),
  lab: l('تاقیگە', 'Laboratories', 'المختبرات', 'Laboratuvarlar'),
  pharma: l('کارگەی دەرمان', 'Pharmaceutical plants', 'مصانع الأدوية', 'İlaç fabrikaları'),
  dental: l('کلینیکی دەندان', 'Dental clinics', 'عيادات الأسنان', 'Diş klinikleri'),
  mallShop: l('مۆڵ و دوکان', 'Malls and shops', 'المولات والمحلات', 'AVM\'ler ve mağazalar'),
  mall: l('مۆڵ', 'Malls', 'المولات', 'AVM\'ler'),
  government: l('دامەزراوە حکومییەکان', 'Government offices', 'الدوائر الحكومية', 'Devlet daireleri'),
  startup: l('کۆمپانیای نوێ', 'New companies', 'الشركات الجديدة', 'Yeni şirketler'),
  family: l('کۆمپانیای خێزانی کە گەورە دەبێت', 'Growing family businesses', 'الشركات العائلية النامية', 'Büyüyen aile işletmeleri'),
};

/* ------------------------------------------------------------------ 1. HVAC */
const hvacPage: Service = {
  slug: 'hvac',
  accent: '#2BB3E6',
  name: l('سیستەمی ساردکەرەوە و هەوا', 'HVAC & Ventilation Systems', 'أنظمة التكييف والتهوية', 'HVAC ve Havalandırma Sistemleri'),
  summary: l(
    'سیستەمی ساردکردنەوە، گەرمکردنەوە و هەوای تازە دیزاین و دادەمەزرێنین کە کارەبای کەمتر بەکاربهێنێت و هەوایەکی پاکتر بدات؛ لە ماڵەوە تا نەخۆشخانە و هۆڵی نەشتەرگەری.',
    'We design and install cooling, heating and fresh-air systems that use less power and give cleaner air, from homes to hospitals and operating rooms.',
    'نصمم ونركّب أنظمة التبريد والتدفئة والهواء النقي التي تستهلك كهرباء أقل وتمنح هواءً أنقى، من المنازل إلى المستشفيات وغرف العمليات.',
    'Evlerden hastanelere ve ameliyathanelere kadar daha az enerji tüketen ve daha temiz hava sağlayan soğutma, ısıtma ve taze hava sistemleri tasarlayıp kuruyoruz.'
  ),
  bullets: [
    l('VRF / VRV، چیلەر و دەکت', 'VRF / VRV, chillers and ducted', 'VRF / VRV والتشيلر والدكت', 'VRF / VRV, chiller ve kanallı sistemler'),
    l('ئایر فرێش و ڤێنتیلەیشن', 'Fresh air and ventilation', 'الهواء النقي والتهوية', 'Taze hava ve havalandırma'),
    l('ساردکەرەوەی بازرگانی', 'Commercial refrigeration', 'التبريد التجاري', 'Ticari soğutma'),
    l('چاککردنەوە و گرێبەستی ساڵانە', 'Maintenance and annual contracts', 'الصيانة والعقود السنوية', 'Bakım ve yıllık sözleşmeler'),
  ],
  tagline: l(
    'تەنیا ئامێری سارد دانانێین، سەرمایەکەت دەپارێزین.',
    'We do not only install air conditioning. We protect your investment.',
    'لا نكتفي بتركيب أجهزة التكييف، بل نحمي استثمارك.',
    'Sadece klima kurmuyoruz. Yatırımınızı koruyoruz.'
  ),
  intro: l(
    'سیستەمێک دیزاین دەکەین کە کارەبای کەمتر بەکاربهێنێت، ساڵانێکی زیاتر کار بکات و هەوایەکی پاکتر بدات. ئەم بەشە دوو لقی هەیە: HVAC و ئایر فرێش.',
    'We design systems that use less electricity, last more years and deliver cleaner air. This field has two branches: HVAC, and fresh air and ventilation.',
    'نصمم أنظمة تستهلك كهرباء أقل وتعمل لسنوات أطول وتمنح هواءً أنقى. لهذا المجال فرعان: التكييف (HVAC) والهواء النقي والتهوية.',
    'Daha az elektrik tüketen, daha uzun ömürlü ve daha temiz hava sağlayan sistemler tasarlıyoruz. Bu alanın iki kolu vardır: HVAC ile taze hava ve havalandırma.'
  ),
  groups: [
    {
      id: 'hvac',
      title: l('بەشی یەکەم: HVAC — ساردکردنەوە و گەرمکردنەوە', 'Part one: HVAC — cooling and heating', 'القسم الأول: HVAC — التبريد والتدفئة', 'Birinci bölüm: HVAC — soğutma ve ısıtma'),
      items: [
        {
          layer: 'vrf',
          title: l('سیستەمی VRF / VRV', 'VRF / VRV systems', 'أنظمة VRF / VRV', 'VRF / VRV sistemleri'),
          text: l(
            'گونجاو بۆ هۆتێل، نەخۆشخانە و بینای ئۆفیس. هەر ژوورێک پلەی گەرمای خۆی هەیە و بەکارهێنانی کارەبا کەمتر دەبێت.',
            'Suited to hotels, hospitals and office buildings. Every room sets its own temperature and the building uses less power.',
            'مناسبة للفنادق والمستشفيات والمباني المكتبية. لكل غرفة درجة حرارتها الخاصة ويقل استهلاك الكهرباء.',
            'Oteller, hastaneler ve ofis binaları için uygundur. Her oda kendi sıcaklığını ayarlar ve bina daha az enerji harcar.'
          ),
        },
        {
          layer: 'chiller',
          title: l('چیلەر و سیستەمی ناوەندی', 'Chillers and central plant', 'المبرّدات (التشيلر) والأنظمة المركزية', 'Chiller ve merkezi tesis'),
          text: l('بۆ پرۆژە گەورەکانی وەک مۆڵ، نەخۆشخانە و کارگە.', 'For large projects such as malls, hospitals and factories.', 'للمشاريع الكبيرة مثل المولات والمستشفيات والمصانع.', 'AVM, hastane ve fabrika gibi büyük projeler için.'),
        },
        {
          layer: 'ducted',
          title: l('سیستەمی دەکت (Ducted)', 'Ducted systems', 'أنظمة الدكت (Ducted)', 'Kanallı sistemler'),
          text: l('ساردکردنەوەی شاراوە لەناو سەقفدا، بەبێ ئامێری دیار لە ژوورەکاندا.', 'Cooling hidden in the ceiling, with no visible units in the rooms.', 'تبريد مخفي داخل السقف دون أجهزة ظاهرة في الغرف.', 'Tavana gizlenmiş soğutma; odalarda görünür ünite yok.'),
        },
        {
          layer: 'split',
          title: l('سپلیت و پاکێج یونت', 'Split and package units', 'وحدات السبليت والباكج', 'Split ve paket üniteler'),
          text: l('چارەسەری خێرا و ئابووری بۆ ماڵ، دوکان و ئۆفیسی بچووک.', 'A quick, economical choice for homes, shops and small offices.', 'حل سريع واقتصادي للمنازل والمحلات والمكاتب الصغيرة.', 'Evler, mağazalar ve küçük ofisler için hızlı ve ekonomik bir seçenek.'),
        },
        {
          layer: 'heating',
          title: l('گەرمکردنەوەی ناوەندی', 'Central heating', 'التدفئة المركزية', 'Merkezi ısıtma'),
          text: l('بۆیلەر، ڕادیەیتەر و گەرمکردنەوەی ژێر زەوی.', 'Boilers, radiators and underfloor heating.', 'الغلايات والمشعات (الرادياتير) والتدفئة الأرضية.', 'Kazanlar, radyatörler ve yerden ısıtma.'),
        },
        {
          layer: 'cold',
          title: l('ساردکەرەوەی بازرگانی', 'Commercial refrigeration', 'التبريد التجاري', 'Ticari soğutma'),
          text: l('ساردکەرەوە و فریزەری چێشتخانە، ڕێستورانت و کۆگا.', 'Cold rooms, fridges and freezers for kitchens, restaurants and stores.', 'ثلاجات وغرف تبريد وفريزرات للمطابخ والمطاعم والمستودعات.', 'Mutfaklar, restoranlar ve depolar için soğuk odalar, buzdolapları ve dondurucular.'),
        },
        {
          layer: 'amc',
          title: l('چاککردنەوە و گرێبەستی ساڵانە (AMC)', 'Maintenance and annual contracts (AMC)', 'الصيانة والعقود السنوية (AMC)', 'Bakım ve yıllık sözleşmeler (AMC)'),
          text: l(
            'پشکنینی وەرزی، پاککردنەوەی فلتەر، پڕکردنەوەی گاز و چاککردنەوەی فریاکەوتن.',
            'Seasonal checks, filter cleaning, refrigerant top-ups and emergency repairs.',
            'فحص موسمي وتنظيف الفلاتر وتعبئة الغاز وإصلاح الأعطال الطارئة.',
            'Mevsimsel kontroller, filtre temizliği, soğutucu gaz takviyesi ve acil onarımlar.'
          ),
        },
      ],
    },
    {
      id: 'fresh-air',
      title: l('بەشی دووەم: ئایر فرێش و ڤێنتیلەیشن', 'Part two: fresh air and ventilation', 'القسم الثاني: الهواء النقي والتهوية', 'İkinci bölüm: taze hava ve havalandırma'),
      intro: l(
        'هەوای تازە و پاک بۆ ناوەوەی بینا، بەتایبەتی بۆ نەخۆشخانە، هۆڵی نەشتەرگەری، ڕێستورانت و ئۆفیسی قەرەباڵغ.',
        'Fresh, clean air inside the building, especially for hospitals, operating rooms, restaurants and busy offices.',
        'هواء نقي ومتجدد داخل المبنى، خاصة للمستشفيات وغرف العمليات والمطاعم والمكاتب المزدحمة.',
        'Binanın içinde taze ve temiz hava; özellikle hastaneler, ameliyathaneler, restoranlar ve yoğun ofisler için.'
      ),
      items: [
        {
          layer: 'ahu',
          title: l('یەکەکانی هەوای تازە (FAHU / AHU)', 'Fresh-air units (FAHU / AHU)', 'وحدات الهواء النقي (FAHU / AHU)', 'Taze hava üniteleri (FAHU / AHU)'),
          text: l(
            'هەوای دەرەوە دەهێنن، فلتەری دەکەن و پێش گەیشتن بە ژوورەکان سارد یان گەرمی دەکەن.',
            'They draw in outside air, filter it, and cool or heat it before it reaches the rooms.',
            'تسحب الهواء الخارجي وتفلتره وتبرده أو تدفئه قبل وصوله إلى الغرف.',
            'Dış havayı içeri alır, filtreler ve odalara ulaşmadan önce soğutur veya ısıtırlar.'
          ),
        },
        {
          layer: 'erv',
          title: l('بەدەستهێنانەوەی وزە (ERV / HRV)', 'Energy recovery (ERV / HRV)', 'استرداد الطاقة (ERV / HRV)', 'Enerji geri kazanımı (ERV / HRV)'),
          text: l(
            'گەرما و ساردیی هەوای دەرچوو دووبارە بەکاردەهێنرێتەوە، بۆ کەمکردنەوەی پسوولەی کارەبا.',
            'The heat or cool of outgoing air is reused to cut the electricity bill.',
            'يُعاد استخدام حرارة الهواء الخارج أو برودته لخفض فاتورة الكهرباء.',
            'Dışarı atılan havanın ısısı veya serinliği yeniden kullanılarak elektrik faturası düşürülür.'
          ),
        },
        {
          layer: 'exhaust',
          title: l('هەواکێشان (Exhaust)', 'Exhaust', 'الشفط (Exhaust)', 'Egzoz'),
          text: l('چێشتخانە، پارکینگی ژێرزەوی، تەوالێت و ژووری ئامێر.', 'Kitchens, underground car parks, toilets and plant rooms.', 'المطابخ ومواقف السيارات تحت الأرض ودورات المياه وغرف المعدات.', 'Mutfaklar, kapalı otoparklar, tuvaletler ve makine daireleri.'),
        },
        {
          layer: 'hepa',
          title: l('فلتەرکردنی پێشکەوتوو', 'Advanced filtration', 'ترشيح متقدم', 'Gelişmiş filtrasyon'),
          text: l('فلتەری HEPA و کۆنترۆڵی پلەی گەرما و شێ.', 'HEPA filters with temperature and humidity control.', 'فلاتر HEPA مع التحكم في الحرارة والرطوبة.', 'Sıcaklık ve nem kontrollü HEPA filtreler.'),
        },
      ],
    },
  ],
  // The 8-step HVAC process comes from the proposal (src/lib/process.ts); see hvacSteps below
  steps: [],
  audience: [
    { icon: 'hospital', label: A.hospitalClinic },
    { icon: 'beauty', label: A.beauty },
    { icon: 'hotel', label: A.hotel },
    { icon: 'restaurant', label: A.restaurantCafe },
    { icon: 'office', label: A.commercial },
    { icon: 'factory', label: A.factory },
    { icon: 'home', label: A.homeVilla },
  ],
  faqs: [
    {
      q: l('نرخ چۆن دیاری دەکرێت؟', 'How is the price set?', 'كيف يُحدَّد السعر؟', 'Fiyat nasıl belirleniyor?'),
      a: l(
        'دوای سەردانی شوێن و هەڵسەنگاندنی بارستایی کار، نرخ و ماوەی جێبەجێکردن دیاری دەکرێت.',
        'After a site visit and a load assessment, we confirm the price and the schedule.',
        'بعد زيارة الموقع وتقدير الأحمال، نحدد السعر ومدة التنفيذ.',
        'Saha ziyareti ve yük değerlendirmesinden sonra fiyatı ve takvimi kesinleştiriyoruz.'
      ),
    },
    {
      q: l('براندێکی دیاریکراو پێشنیار دەکەن؟', 'Do you push a particular brand?', 'هل توصون بعلامة تجارية معينة؟', 'Belirli bir markayı mı öneriyorsunuz?'),
      a: l(
        'نەخێر؛ ئەو ئامێرە پێشنیار دەکەین کە بۆ پرۆژە و بودجەکەت گونجاوترە.',
        'No. We recommend the equipment that best suits your project and budget.',
        'لا؛ نوصي بالمعدات الأنسب لمشروعك وميزانيتك.',
        'Hayır. Projenize ve bütçenize en uygun ekipmanı öneriyoruz.'
      ),
    },
    {
      q: l('دوای دامەزراندن پشتگیری هەیە؟', 'Is there support after installation?', 'هل يوجد دعم بعد التركيب؟', 'Kurulumdan sonra destek var mı?'),
      a: l(
        'بەڵێ؛ تا چوار ساڵ دوای تەواوبوونی گەرەنتیی سەرەکی، پشتگیریی تەکنیکی بەردەوام دەبێت.',
        'Yes. Technical support continues for up to four years after the original warranty ends.',
        'نعم؛ يستمر الدعم الفني حتى أربع سنوات بعد انتهاء الضمان الأصلي.',
        'Evet. Teknik destek, orijinal garanti sona erdikten sonra dört yıla kadar devam eder.'
      ),
    },
  ],
  related: ['operating-rooms', 'electrical-solar'],
  sectors: ['HVAC', 'Refrigeration', 'Ventilation'],
  keywords: [
    'سپلیت', 'مەکینەی سارد', 'ساردکەرەوە', 'فریزەر', 'هەوای تازە', 'هەواکێش', 'ئایر فرێش', 'ڤێنتیلەیشن', 'گەرمکردنەوە', 'بۆیلەر',
    'تکییف', 'مكيف', 'تكييف', 'سبلت', 'تبريد', 'تهوية', 'شفاط', 'تدفئة',
    'ac', 'hvac', 'vrf', 'vrv', 'chiller', 'ventilation', 'fresh air', 'air conditioning', 'cooling', 'heating', 'cold room', 'freezer',
    'klima', 'soğutma', 'havalandırma', 'taze hava', 'ısıtma', 'kombi', 'kazan', 'soğuk oda', 'dondurucu', 'iklimlendirme',
  ],
};

/* ------------------------------------------------------------------ 2. Construction */
const constructionPage: Service = {
  slug: 'construction',
  accent: '#E8A33D',
  name: l('بیناسازی گشتی و نوژەنکردنەوە', 'General Construction & Renovation', 'البناء العام والترميم', 'Genel İnşaat ve Renovasyon'),
  summary: l(
    'لە بناغەوە تا ڕادەستکردنی کلیل، یان نوژەنکردنەوەی شوێنێکی کۆن تا وەک نوێ دەربکەوێت؛ بە یەک تیم و یەک خشتەی کات.',
    'From the foundations to handing over the keys, or renovating an old space until it looks new, with one team and one schedule.',
    'من الأساسات حتى تسليم المفتاح، أو ترميم مكان قديم حتى يبدو جديداً؛ بفريق واحد وجدول زمني واحد.',
    'Temelden anahtar teslimine kadar ya da eski bir mekânı yeni gibi görünene kadar yenileyerek; tek ekip ve tek takvimle.'
  ),
  bullets: [
    l('بیناسازی نوێ', 'New construction', 'البناء الجديد', 'Yeni inşaat'),
    l('نوژەنکردنەوە و فیت ئاوت', 'Renovation and fit-out', 'الترميم والتجهيز (Fit-out)', 'Renovasyon ve iç düzenleme'),
    l('تەواوکاری ناوەوە و دیکۆر', 'Interior finishing and decor', 'التشطيبات الداخلية والديكور', 'İç mekân bitişleri ve dekorasyon'),
    l('سەرپەرشتیاری پرۆژە', 'Project supervision', 'الإشراف على المشاريع', 'Proje denetimi'),
  ],
  tagline: l('لە بناغەوە تا ڕادەستکردنی کلیل.', 'From the foundations to handing over the keys.', 'من الأساسات حتى تسليم المفتاح.', 'Temelden anahtar teslimine kadar.'),
  intro: l(
    'بیناسازیی نوێ، یان نوژەنکردنەوەی شوێنێکی کۆن تا وەک نوێ دەربکەوێت. هەموو کارەکان بە یەک تیم و یەک خشتەی کات بەڕێوە دەچن.',
    'New buildings, or renovating an old space until it looks new. All the work runs with one team and one schedule.',
    'مبانٍ جديدة، أو ترميم مكان قديم حتى يبدو جديداً. تُدار جميع الأعمال بفريق واحد وجدول زمني واحد.',
    'Yeni binalar veya eski bir mekânın yeni gibi görünene kadar yenilenmesi. Tüm işler tek ekip ve tek takvimle yürür.'
  ),
  groups: [
    {
      id: 'new',
      title: l('بیناسازی نوێ', 'New construction', 'البناء الجديد', 'Yeni inşaat'),
      items: [
        { layer: 'f1', text: l('بیناکانی بازرگانی، ئۆفیس و مۆڵ', 'Commercial buildings, offices and malls', 'المباني التجارية والمكاتب والمولات', 'Ticari binalar, ofisler ve AVM\'ler') },
        { layer: 'f2', text: l('نەخۆشخانە، کلینیک و سەنتەری پزیشکی', 'Hospitals, clinics and medical centres', 'المستشفيات والعيادات والمراكز الطبية', 'Hastaneler, klinikler ve sağlık merkezleri') },
        { layer: 'f3', text: l('هۆتێل و ڕێستورانت', 'Hotels and restaurants', 'الفنادق والمطاعم', 'Oteller ve restoranlar') },
        { layer: 'f4', text: l('خانووی نیشتەجێبوون، ڤێلا و کۆمپلێکس', 'Houses, villas and residential complexes', 'المنازل والفلل والمجمعات السكنية', 'Evler, villalar ve konut siteleri') },
        {
          layer: 'frame',
          text: l(
            'کاری ستراکچەر: کۆنکرێت، ستیل ستراکچەر و هەیکەلی پێشوەختە دروستکراو',
            'Structural work: concrete, steel structures and prefabricated frames',
            'الأعمال الإنشائية: الخرسانة والهياكل الفولاذية والهياكل مسبقة الصنع',
            'Kaba yapı işleri: beton, çelik yapılar ve prefabrik karkaslar'
          ),
        },
      ],
    },
    {
      id: 'renovation',
      title: l('نوژەنکردنەوە و فیت ئاوت', 'Renovation and fit-out', 'الترميم والتجهيز (Fit-out)', 'Renovasyon ve iç düzenleme'),
      items: [
        { layer: 'renovation', text: l('نوژەنکردنەوەی ئۆفیس، دوکان، ڕێستورانت و کافێ', 'Renovating offices, shops, restaurants and cafés', 'ترميم المكاتب والمحلات والمطاعم والمقاهي', 'Ofis, mağaza, restoran ve kafelerin yenilenmesi') },
        {
          layer: 'renovation',
          text: l(
            'گۆڕینی بەکارهێنانی شوێن، بۆ نموونە خانوو بۆ کلینیک یان ئۆفیس',
            'Changing how a space is used, for example a house into a clinic or office',
            'تغيير استخدام المكان، مثل تحويل منزل إلى عيادة أو مكتب',
            'Bir mekânın kullanım amacını değiştirmek; örneğin bir evi kliniğe veya ofise dönüştürmek'
          ),
        },
        {
          layer: 'fitout',
          text: l(
            'ئامادەکردنی شوێن بۆ براندێکی نوێ (Fit-out) بەپێی ڕێنماییەکانی براند',
            'Fitting out a space for a new brand, to the brand guidelines',
            'تجهيز المكان لعلامة تجارية جديدة (Fit-out) وفق إرشادات العلامة',
            'Yeni bir marka için mekânın, marka kılavuzuna göre düzenlenmesi'
          ),
        },
      ],
    },
    {
      id: 'interior',
      title: l('تەواوکاری ناوەوە و دیکۆر', 'Interior finishing and decor', 'التشطيبات الداخلية والديكور', 'İç mekân bitişleri ve dekorasyon'),
      items: [
        { layer: 'finishes', text: l('گەچ، بۆیە، سیرامیک، مەڕمەڕ و پارکێت', 'Plaster, paint, ceramic tiles, marble and parquet', 'الجص والدهان والسيراميك والرخام والباركيه', 'Sıva, boya, seramik, mermer ve parke') },
        { layer: 'ceiling', text: l('سەقفی جیپسۆم بۆرد و دیواری جیاکەرەوە', 'Gypsum board ceilings and partition walls', 'أسقف الجبس بورد والجدران الفاصلة', 'Alçıpan asma tavanlar ve bölme duvarlar') },
        { layer: 'decor', text: l('دیکۆری ناوەوە، ڕووناکیی دیکۆری و فەرنیشینگ', 'Interior decor, decorative lighting and furnishing', 'الديكور الداخلي والإنارة الديكورية والتأثيث', 'İç dekorasyon, dekoratif aydınlatma ve mobilya') },
        { layer: 'openings', text: l('دەرگا، پەنجەرە و ئەلەمنیۆم', 'Doors, windows and aluminium', 'الأبواب والنوافذ والألمنيوم', 'Kapılar, pencereler ve alüminyum') },
      ],
    },
    {
      id: 'facade',
      title: l('ڕووکاری دەرەوە', 'Exterior facade', 'الواجهات الخارجية', 'Dış cephe'),
      items: [
        {
          layer: 'facade',
          text: l(
            'کلادینگ، شووشەی ڕووکار (Curtain Wall) و بەردی ڕووکار',
            'Cladding, curtain-wall glazing and stone facades',
            'الكلادينج وواجهات الزجاج (Curtain Wall) والحجر',
            'Kaplama, giydirme cephe camları ve taş cepheler'
          ),
        },
        { layer: 'insulation', text: l('عازلکردنی گەرما و ئاو بۆ سەربان و دیوار', 'Thermal and waterproof insulation for roofs and walls', 'العزل الحراري والمائي للأسطح والجدران', 'Çatı ve duvarlar için ısı ve su yalıtımı') },
      ],
    },
    {
      id: 'supervision',
      title: l('سەرپەرشتیاری پرۆژە', 'Project supervision', 'الإشراف على المشاريع', 'Proje denetimi'),
      items: [
        {
          layer: 'supervision',
          text: l(
            'ئەگەر پیمانکاری ترت هەیە، دەتوانین وەک سەرپەرشتیار بە ناوی تۆوە کوالیتی، کات و بودجە چاودێری بکەین.',
            'If you already have other contractors, we can act as your supervisor and watch quality, time and budget on your behalf.',
            'إذا كان لديك مقاولون آخرون، يمكننا الإشراف نيابةً عنك على الجودة والوقت والميزانية.',
            'Başka yüklenicileriniz zaten varsa, denetçiniz olarak çalışabilir ve sizin adınıza kaliteyi, süreyi ve bütçeyi takip edebiliriz.'
          ),
        },
      ],
    },
  ],
  steps: [
    {
      title: l('سەردانی شوێن و وەرگرتنی پێویستییەکان', 'Site visit and your requirements', 'زيارة الموقع وجمع المتطلبات', 'Saha ziyareti ve gereksinimleriniz'),
      text: l('شوێنەکە دەبینین، پێوانە دەکەین و گوێ لە پێویستییەکانت دەگرین.', 'We see the site, take measurements and listen to what you need.', 'نعاين الموقع ونأخذ القياسات ونستمع إلى احتياجاتك.', 'Sahayı görür, ölçüleri alır ve ihtiyaçlarınızı dinleriz.'),
    },
    {
      title: l('دیزاین و نەخشە', 'Design and drawings', 'التصميم والمخططات', 'Tasarım ve çizimler'),
      text: l(
        'نەخشە و دیزاینی ناوەوە و دەرەوە ئامادە دەکەین، تا پێش دەستپێکردن ببینیت چی دروست دەبێت.',
        'We prepare the plans and the interior and exterior design, so you see what will be built before work starts.',
        'نجهز المخططات والتصميم الداخلي والخارجي لترى ما سيُبنى قبل البدء.',
        'Planları ve iç-dış tasarımı hazırlarız; böylece iş başlamadan neyin inşa edileceğini görürsünüz.'
      ),
    },
    {
      title: l('بودجە و خشتەی کات', 'Budget and schedule', 'الميزانية والجدول الزمني', 'Bütçe ve takvim'),
      text: l('بودجەیەکی ڕوون و خشتەیەکی کات بۆ هەر قۆناغێک دادەنێین.', 'You get a clear budget and a schedule for each stage.', 'نضع ميزانية واضحة وجدولاً زمنياً لكل مرحلة.', 'Her aşama için net bir bütçe ve takvim alırsınız.'),
    },
    {
      title: l('جێبەجێکردن بە سەرپەرشتیی ئەندازیار', 'Construction under engineer supervision', 'التنفيذ بإشراف مهندس', 'Mühendis denetiminde inşaat'),
      text: l('تیمەکانمان کار دەکەن و ئەندازیار هەموو قۆناغێک دەپشکنێت.', 'Our crews build while an engineer checks every stage.', 'تعمل فرقنا ويفحص المهندس كل مرحلة.', 'Ekiplerimiz inşa ederken bir mühendis her aşamayı kontrol eder.'),
    },
    {
      title: l('پشکنینی کۆتایی و ڕادەستکردن', 'Final inspection and handover', 'الفحص النهائي والتسليم', 'Son kontrol ve teslim'),
      text: l('پێکەوە کارەکە دەپشکنین و کلیلەکەت ڕادەست دەکەین.', 'We inspect the finished work with you and hand over the keys.', 'نفحص العمل المنجز معك ونسلّمك المفتاح.', 'Biten işi sizinle birlikte kontrol eder ve anahtarları teslim ederiz.'),
    },
  ],
  audience: [
    { icon: 'brand', label: A.brands },
    { icon: 'hospital', label: A.hospitalClinic },
    { icon: 'hotel', label: A.hotelRestaurant },
    { icon: 'home', label: A.homeOwners },
    { icon: 'shop', label: A.retail },
  ],
  faqs: [
    {
      q: l('دەتوانن تەنیا بەشێک لە کارەکە بکەن؟', 'Can you take on only part of the work?', 'هل يمكنكم تنفيذ جزء من العمل فقط؟', 'İşin yalnızca bir kısmını üstlenebilir misiniz?'),
      a: l(
        'بەڵێ؛ دەتوانین تەنیا نوژەنکردنەوە، تەواوکاری یان سەرپەرشتی بگرینە ئەستۆ.',
        'Yes. We can take on just the renovation, the finishing or the supervision.',
        'نعم؛ يمكننا تولي الترميم أو التشطيب أو الإشراف فقط.',
        'Evet. Yalnızca renovasyonu, ince işleri veya denetimi üstlenebiliriz.'
      ),
    },
    {
      q: l('ساردکەرەوە، کارەبا و ئایتیش لەگەڵ بیناسازی دەکەن؟', 'Do you also do HVAC, electrical and IT with the construction?', 'هل تنفذون التكييف والكهرباء وتقنية المعلومات مع البناء؟', 'İnşaatla birlikte HVAC, elektrik ve BT işlerini de yapıyor musunuz?'),
      a: l(
        'بەڵێ؛ هەموو بوارەکان لەژێر یەک بەڕێوەبردندان، بۆیە پێویست بە چەند پیمانکاری جیاواز ناکات.',
        'Yes. Every trade is under one management, so you do not need several different contractors.',
        'نعم؛ جميع التخصصات تحت إدارة واحدة، فلا حاجة لعدة مقاولين.',
        'Evet. Tüm işler tek bir yönetim altındadır; birkaç farklı yükleniciye ihtiyacınız olmaz.'
      ),
    },
  ],
  related: ['hvac', 'electrical-solar', 'it-systems'],
  sectors: ['Construction', 'Decoration', 'Turnkey'],
  keywords: [
    'بیناسازی', 'بینا', 'نوژەنکردنەوە', 'نۆژەنکردنەوە', 'دیکۆر', 'تەواوکاری', 'کاشی', 'گەچ', 'جیپسۆم', 'سیرامیک', 'بۆیە',
    'بناء', 'ترميم', 'ديكور', 'تشطيب', 'مقاولات',
    'construction', 'renovation', 'fit-out', 'fit out', 'decor', 'building', 'finishing', 'gypsum',
    'inşaat', 'tadilat', 'renovasyon', 'dekorasyon', 'bina', 'alçıpan', 'boya', 'seramik', 'müteahhit',
  ],
};

/* ------------------------------------------------------------------ 3. Electrical & clean energy */
const electricalPage: Service = {
  slug: 'electrical-solar',
  accent: '#F5C518',
  accent2: '#3DBB6E',
  name: l('ئەندازیاری کارەبا و وزەی پاک', 'Electrical Engineering & Clean Energy', 'الهندسة الكهربائية والطاقة النظيفة', 'Elektrik Mühendisliği ve Temiz Enerji'),
  summary: l(
    'سیستەمی کارەبای سەلامەت بۆ هەموو جۆرە بینایەک، لەگەڵ سۆلار پانێڵ بۆ ئەوەی کەمتر پشت بە مۆلیدە ببەستیت و پسوولەکەت کەم بێتەوە.',
    'Safe electrical systems for every type of building, with solar panels so you rely less on the generator and pay a smaller bill.',
    'أنظمة كهربائية آمنة لجميع أنواع المباني، مع ألواح شمسية لتعتمد أقل على المولّدة وتنخفض فاتورتك.',
    'Her tür bina için güvenli elektrik sistemleri; güneş panelleriyle jeneratöre daha az bağımlı kalır, daha düşük fatura ödersiniz.'
  ),
  bullets: [
    l('تۆڕ و تابلۆی کارەبا', 'Wiring and distribution boards', 'التمديدات واللوحات الكهربائية', 'Kablolama ve dağıtım panoları'),
    l('ATS و UPS', 'ATS and UPS', 'ATS و UPS', 'ATS ve UPS'),
    l('سۆلار On-grid / Off-grid / Hybrid', 'On-grid / off-grid / hybrid solar', 'طاقة شمسية On-grid / Off-grid / Hybrid', 'Şebeke bağlantılı / şebekeden bağımsız / hibrit güneş'),
    l('ڕووناکی و سیستەمی زەوی', 'Lighting and earthing', 'الإنارة والتأريض', 'Aydınlatma ve topraklama'),
  ],
  tagline: l(
    'کەمتر پشت بە مۆلیدە ببەستە، پسوولەی کارەبات کەم بکەرەوە.',
    'Rely less on the generator and lower your electricity bill.',
    'اعتمد أقل على المولّدة وخفّض فاتورة الكهرباء.',
    'Jeneratöre daha az bağımlı kalın, elektrik faturanızı düşürün.'
  ),
  intro: l(
    'سیستەمێکی کارەبای سەلامەت و ڕێکخراو بۆ هەموو جۆرە بینایەک، لەگەڵ وزەی خۆر بۆ ئەوەی کەمتر پشت بە مۆلیدە و کارەبای نیشتمانی ببەستیت.',
    'A safe, well-organised electrical system for every type of building, with solar power so you depend less on the generator and the national grid.',
    'نظام كهربائي آمن ومنظّم لجميع أنواع المباني، مع الطاقة الشمسية لتعتمد أقل على المولّدة والكهرباء الوطنية.',
    'Her tür bina için güvenli ve düzenli bir elektrik sistemi; güneş enerjisiyle jeneratöre ve ulusal şebekeye daha az bağımlı kalırsınız.'
  ),
  groups: [
    {
      id: 'building',
      title: l('کارەبای بینا', 'Building electrical', 'كهرباء المبنى', 'Bina elektriği'),
      items: [
        { layer: 'design', text: l('دیزاین و حیسابکردنی بارستایی کارەبا (Load Calculation)', 'Design and electrical load calculation', 'التصميم وحساب الأحمال الكهربائية (Load Calculation)', 'Tasarım ve elektrik yük hesabı') },
        { layer: 'cabling', text: l('کێبڵکاری و دابەشکردنی کارەبا بۆ هەموو نهۆمەکان', 'Cabling and power distribution to every floor', 'تمديد الكابلات وتوزيع الكهرباء على جميع الطوابق', 'Her kata kablolama ve enerji dağıtımı') },
        { layer: 'panels', text: l('تابلۆی سەرەکی و لاوەکی (MDB / SMDB / DB)', 'Main and sub distribution boards (MDB / SMDB / DB)', 'اللوحات الرئيسية والفرعية (MDB / SMDB / DB)', 'Ana ve tali dağıtım panoları (MDB / SMDB / DB)') },
        {
          layer: 'ats',
          text: l(
            'ATS بۆ گۆڕینی خۆکار لە نێوان کارەبای نیشتمانی، مۆلیدە و سۆلار',
            'ATS for automatic changeover between the grid, the generator and solar',
            'ATS للتحويل التلقائي بين الكهرباء الوطنية والمولّدة والطاقة الشمسية',
            'Şebeke, jeneratör ve güneş arasında otomatik geçiş için ATS'
          ),
        },
        { layer: 'lighting', text: l('ڕووناکیی ناوەوە، دەرەوە و ڕووناکیی فریاکەوتن', 'Indoor, outdoor and emergency lighting', 'الإنارة الداخلية والخارجية وإنارة الطوارئ', 'İç, dış ve acil durum aydınlatması') },
        { layer: 'earthing', text: l('سیستەمی زەوی (Earthing) و پاراستن لە هەورەتریشقە', 'Earthing and lightning protection', 'نظام التأريض والحماية من الصواعق', 'Topraklama ve yıldırımdan korunma') },
        {
          layer: 'ups',
          text: l(
            'UPS و ستابیلایزەر بۆ نەخۆشخانە، ئامێری پزیشکی و ژووری سێرڤەر',
            'UPS and stabilisers for hospitals, medical equipment and server rooms',
            'UPS ومنظمات الجهد للمستشفيات والأجهزة الطبية وغرف الخوادم',
            'Hastaneler, tıbbi cihazlar ve sunucu odaları için UPS ve regülatörler'
          ),
        },
      ],
    },
    {
      id: 'solar',
      title: l('وزەی پاک (سۆلار پانێڵ)', 'Clean energy (solar panels)', 'الطاقة النظيفة (الألواح الشمسية)', 'Temiz enerji (güneş panelleri)'),
      items: [
        { layer: 'ongrid', title: l('On-grid', 'On-grid', 'On-grid', 'Şebeke bağlantılı'), text: l('بەستراو بە تۆڕی کارەباوە، بۆ کەمکردنەوەی پسوولە', 'Connected to the grid, to lower your bill', 'متصل بشبكة الكهرباء لخفض الفاتورة', 'Şebekeye bağlı, faturanızı düşürmek için') },
        { layer: 'offgrid', title: l('Off-grid', 'Off-grid', 'Off-grid', 'Şebekeden bağımsız'), text: l('سەربەخۆ بە باتری، بۆ شوێنی دوور یان بێ کارەبا', 'Independent, with batteries, for remote places or sites with no power', 'مستقل بالبطاريات، للأماكن البعيدة أو التي لا تصلها الكهرباء', 'Bataryalı ve bağımsız; uzak yerler veya elektriği olmayan sahalar için') },
        {
          layer: 'hybrid',
          title: l('Hybrid', 'Hybrid', 'Hybrid', 'Hibrit'),
          text: l('تێکەڵەیەک لە هەردووکیان، گونجاو بۆ ئەو شوێنانەی کارەبایان دەبڕێت', 'A mix of both, suited to places where the power keeps cutting out', 'مزيج من الاثنين، مناسب للأماكن التي تنقطع فيها الكهرباء', 'İkisinin karışımı; elektriğin sık kesildiği yerler için uygun'),
        },
        { layer: 'battery', text: l('باتری لیتیۆم و پاشەکەوتکردنی وزە', 'Lithium batteries and energy storage', 'بطاريات الليثيوم وتخزين الطاقة', 'Lityum bataryalar ve enerji depolama') },
        { layer: 'uses', text: l('سۆلار بۆ ماڵ، ئۆفیس، کارگە، کێڵگە و پەمپی ئاو', 'Solar for homes, offices, factories, farms and water pumps', 'الطاقة الشمسية للمنازل والمكاتب والمصانع والمزارع ومضخات المياه', 'Evler, ofisler, fabrikalar, çiftlikler ve su pompaları için güneş enerjisi') },
        { layer: 'monitor', text: l('چاودێریی بەرهەمهێنان لە مۆبایلەوە', 'Production monitoring from your phone', 'مراقبة الإنتاج من الهاتف', 'Telefonunuzdan üretim takibi') },
        { layer: 'care', text: l('شوشتن، پشکنین و چاککردنەوەی پانێڵ', 'Panel washing, inspection and repair', 'غسل الألواح وفحصها وإصلاحها', 'Panel yıkama, kontrol ve onarım') },
      ],
    },
  ],
  steps: [
    {
      title: l('سەردانی شوێن و حیسابکردنی بارستایی', 'Site visit and load calculation', 'زيارة الموقع وحساب الأحمال', 'Saha ziyareti ve yük hesabı'),
      text: l('بڕی بەکارهێنانی کارەبا و پێداویستییەکانی بیناکە دیاری دەکەین.', 'We measure how much power the building uses and what it needs.', 'نحدد استهلاك الكهرباء واحتياجات المبنى.', 'Binanın ne kadar enerji kullandığını ve neye ihtiyaç duyduğunu ölçeriz.'),
    },
    {
      title: l('دیزاین و نەخشەی Single-line', 'Design and single-line diagram', 'التصميم والمخطط أحادي الخط', 'Tasarım ve tek hat şeması'),
      text: l(
        'تابلۆ، کێبڵ، ATS و قەبارەی سیستەمی سۆلار لەسەر نەخشە دادەنێین.',
        'Boards, cables, the ATS and the solar system size are set out on the drawing.',
        'نضع اللوحات والكابلات وATS وحجم نظام الطاقة الشمسية على المخطط.',
        'Panolar, kablolar, ATS ve güneş sistemi boyutu çizimde belirlenir.'
      ),
    },
    {
      title: l('دابینکردنی کەرەستە', 'Supply of materials', 'توريد المواد', 'Malzeme tedariki'),
      text: l('کەرەستە بەپێی دیزاین و بودجەکەت دابین دەکەین.', 'Materials are supplied to the design and your budget.', 'نورّد المواد حسب التصميم وميزانيتك.', 'Malzemeler tasarıma ve bütçenize göre tedarik edilir.'),
    },
    {
      title: l('دامەزراندن', 'Installation', 'التركيب', 'Kurulum'),
      text: l('کێبڵکاری، تابلۆ، ڕووناکی و پانێڵەکان لەلایەن تیمەکەمانەوە دادەمەزرێن.', 'Our team installs the cabling, boards, lighting and panels.', 'يركّب فريقنا الكابلات واللوحات والإنارة والألواح.', 'Ekibimiz kablolamayı, panoları, aydınlatmayı ve panelleri kurar.'),
    },
    {
      title: l('تاقیکردنەوە و پشکنینی سەلامەتی', 'Testing and safety checks', 'الاختبار وفحص السلامة', 'Test ve güvenlik kontrolleri'),
      text: l('سیستەمی زەوی، ATS و هەموو بازنەکان پێش ڕادەستکردن تاقی دەکرێنەوە.', 'Earthing, the ATS and every circuit are tested before handover.', 'نختبر التأريض وATS وجميع الدوائر قبل التسليم.', 'Topraklama, ATS ve tüm devreler teslimattan önce test edilir.'),
    },
    {
      title: l('چاودێری و چاککردنەوە', 'Monitoring and maintenance', 'المراقبة والصيانة', 'İzleme ve bakım'),
      text: l(
        'بەرهەمی سۆلار لە مۆبایلەوە دەبینیت، و ئێمە پانێڵەکان دەشۆین و دەپشکنین.',
        'You follow solar output on your phone, and we wash and check the panels.',
        'تتابع إنتاج الطاقة الشمسية من هاتفك، ونغسل الألواح ونفحصها.',
        'Güneş üretimini telefonunuzdan takip edersiniz; panelleri biz yıkar ve kontrol ederiz.'
      ),
    },
  ],
  audience: [
    { icon: 'home', label: A.homeVilla },
    { icon: 'shop', label: A.shopRestaurant },
    { icon: 'hotel', label: A.hotel },
    { icon: 'hospital', label: A.hospital },
    { icon: 'farm', label: A.factoryFarm },
  ],
  faqs: [
    {
      q: l('کام سیستەمی سۆلار بۆ من گونجاوە؟', 'Which solar system suits me?', 'أي نظام شمسي يناسبني؟', 'Bana hangi güneş sistemi uygun?'),
      a: l(
        'دوای بینینی شوێنەکە و بڕی بەکارهێنانی کارەبات، On-grid، Off-grid یان Hybrid پێشنیار دەکەین.',
        'After seeing your site and how much power you use, we recommend on-grid, off-grid or hybrid.',
        'بعد معاينة الموقع ومعرفة استهلاكك للكهرباء، نوصي بنظام On-grid أو Off-grid أو Hybrid.',
        'Sahanızı ve ne kadar enerji kullandığınızı gördükten sonra şebeke bağlantılı, şebekeden bağımsız veya hibrit sistem öneririz.'
      ),
    },
    {
      q: l('سۆلار لەگەڵ مۆلیدە و کارەبای نیشتمانی کار دەکات؟', 'Does solar work with the generator and the national grid?', 'هل تعمل الطاقة الشمسية مع المولّدة والكهرباء الوطنية؟', 'Güneş sistemi jeneratör ve ulusal şebekeyle birlikte çalışır mı?'),
      a: l('بەڵێ؛ بە ATS گۆڕین لە نێوانیاندا خۆکار دەبێت.', 'Yes. With an ATS, switching between them is automatic.', 'نعم؛ مع ATS يصبح التحويل بينها تلقائياً.', 'Evet. ATS ile aralarındaki geçiş otomatik olur.'),
    },
  ],
  related: ['hvac', 'it-systems'],
  sectors: ['Electrical'],
  keywords: [
    'کارەبا', 'تابلۆ', 'مۆلیدە', 'سۆلار', 'پانێڵ', 'باتری', 'ڕووناکی', 'وزە', 'ئینڤێرتەر', 'کێبڵ',
    'كهرباء', 'طاقة شمسية', 'مولدة', 'ألواح', 'الواح', 'بطارية', 'انارة', 'إنارة',
    'electrical', 'electric', 'solar', 'generator', 'ups', 'ats', 'panel', 'battery', 'inverter', 'lighting', 'earthing',
    'elektrik', 'güneş', 'güneş paneli', 'güneş enerjisi', 'jeneratör', 'akü', 'batarya', 'aydınlatma', 'topraklama', 'pano',
  ],
};

/* ------------------------------------------------------------------ 4. Operating rooms & cleanrooms */
const orPage: Service = {
  slug: 'operating-rooms',
  accent: '#19A79A',
  name: l('هۆڵەکانی نەشتەرگەری و کلینرووم', 'Operating Rooms & Cleanrooms', 'غرف العمليات والغرف النظيفة', 'Ameliyathaneler ve Temiz Odalar'),
  summary: l(
    'هۆڵی نەشتەرگەری و ژووری پاک بەپێی ستانداردی نێودەوڵەتی؛ بیناسازی، هەوا، کارەبا و گازی پزیشکی لە یەک پرۆژەدا.',
    'Operating rooms and cleanrooms to international standards: construction, air, power and medical gas in one project.',
    'غرف عمليات وغرف نظيفة وفق المعايير الدولية؛ البناء والهواء والكهرباء والغازات الطبية في مشروع واحد.',
    'Uluslararası standartlarda ameliyathaneler ve temiz odalar: inşaat, hava, enerji ve medikal gaz tek projede.'
  ),
  bullets: [
    l('هۆڵی نەشتەرگەریی مۆدیولار', 'Modular operating rooms', 'غرف عمليات معيارية', 'Modüler ameliyathaneler'),
    l('سیستەمی گازی پزیشکی (MGPS)', 'Medical gas systems (MGPS)', 'أنظمة الغازات الطبية (MGPS)', 'Medikal gaz sistemleri (MGPS)'),
    l('ICU، IVF و تاقیگە', 'ICU, IVF and laboratories', 'العناية المركزة وIVF والمختبرات', 'Yoğun bakım, IVF ve laboratuvarlar'),
    l('پشکنین بەپێی ISO 14644', 'Testing to ISO 14644', 'الفحص وفق ISO 14644', 'ISO 14644\'e göre test'),
  ],
  tagline: l('ژینگەیەکی پاک بەپێی ستانداردی نێودەوڵەتی.', 'A clean environment built to international standards.', 'بيئة نظيفة وفق المعايير الدولية.', 'Uluslararası standartlarda inşa edilmiş temiz bir ortam.'),
  intro: l(
    'ژینگەیەکی پاک و کۆنترۆڵکراو، لە دیزاینەوە تا پشکنینی کۆتایی. ئەم بەشە بیناسازی، هەوا، کارەبا و گازی پزیشکی پێکەوە دەبەستێتەوە.',
    'A clean, controlled environment, from design to the final tests. This field brings construction, air, electrical and medical gas together.',
    'بيئة نظيفة ومضبوطة من التصميم حتى الفحص النهائي. يجمع هذا المجال البناء والهواء والكهرباء والغازات الطبية معاً.',
    'Tasarımdan son testlere kadar temiz ve kontrollü bir ortam. Bu alan inşaatı, havayı, elektriği ve medikal gazı bir araya getirir.'
  ),
  groups: [
    {
      id: 'or',
      title: l('هۆڵی نەشتەرگەری', 'Operating room', 'غرفة العمليات', 'Ameliyathane'),
      items: [
        { layer: 'walls', text: l('دیوار و سەقفی مۆدیولار بە گۆشەی خڕ بۆ پاککردنەوەی ئاسان', 'Modular walls and ceiling with rounded corners for easy cleaning', 'جدران وسقف معيارية بزوايا دائرية لسهولة التنظيف', 'Kolay temizlik için yuvarlatılmış köşeli modüler duvar ve tavan') },
        { layer: 'doors', text: l('دەرگای هەرمێتیک و خۆکار', 'Hermetic automatic doors', 'أبواب محكمة الإغلاق (هيرمتيك) وأوتوماتيكية', 'Hermetik otomatik kapılar') },
        { layer: 'floor', text: l('زەویی ڤینیلی پزیشکی و ئەنتی ستاتیک', 'Medical-grade, anti-static vinyl flooring', 'أرضيات فينيل طبية مضادة للكهرباء الساكنة', 'Tıbbi sınıf, antistatik vinil zemin') },
        { layer: 'lights', text: l('ڕووناکیی نەشتەرگەری و پێندانتی سەقف', 'Surgical lights and ceiling pendants', 'إنارة جراحية وأعمدة سقفية (Pendants)', 'Ameliyat lambaları ve tavan pendantları') },
        { layer: 'panel', text: l('تابلۆی کۆنترۆڵی هۆڵ: پلەی گەرما، شێ، فشار و کات', 'Room control panel: temperature, humidity, pressure and time', 'لوحة تحكم الغرفة: الحرارة والرطوبة والضغط والوقت', 'Oda kontrol paneli: sıcaklık, nem, basınç ve zaman') },
        {
          layer: 'air',
          text: l(
            'سیستەمی هەوای هۆڵ: فشاری پۆزەتیڤ و هەوای Laminar لەسەر مێزەکە، لەلایەن تیمی ساردکەرەوە و هەوای خۆمانەوە.',
            'The room air system: positive pressure and laminar airflow over the table, by our own HVAC team.',
            'نظام هواء الغرفة: ضغط إيجابي وتدفق هواء صفائحي فوق الطاولة، من فريق التكييف لدينا.',
            'Oda hava sistemi: kendi HVAC ekibimiz tarafından pozitif basınç ve masanın üzerinde laminer hava akışı.'
          ),
          link: 'hvac',
        },
      ],
    },
    {
      id: 'mgps',
      title: l('سیستەمی گازی پزیشکی (MGPS)', 'Medical gas pipeline system (MGPS)', 'نظام الغازات الطبية (MGPS)', 'Medikal gaz boru sistemi (MGPS)'),
      items: [
        { layer: 'gas', text: l('ئۆکسجین، ڤاکیوم و هەوای پزیشکی', 'Oxygen, vacuum and medical air', 'الأكسجين والشفط (Vacuum) والهواء الطبي', 'Oksijen, vakum ve medikal hava') },
        { layer: 'gaspipe', text: l('بۆڕی مسی پزیشکی، خاڵی دەرچوون و ئاگادارکەرەوە (Alarm)', 'Medical copper pipework, outlets and alarms', 'أنابيب النحاس الطبية ومخارج الغاز وأجهزة الإنذار', 'Medikal bakır borular, prizler ve alarmlar') },
      ],
    },
    {
      id: 'rooms',
      title: l('ژوورە تایبەتەکان', 'Specialist rooms', 'الغرف الخاصة', 'Uzman odalar'),
      items: [
        { layer: 'icu', text: l('ICU و CCU', 'ICU and CCU', 'العناية المركزة ICU و CCU', 'Yoğun bakım ve koroner yoğun bakım') },
        { layer: 'isolation', text: l('ژووری جیاکردنەوە (Isolation)', 'Isolation rooms', 'غرف العزل (Isolation)', 'İzolasyon odaları') },
        { layer: 'ivf', text: l('IVF و تاقیگە', 'IVF and laboratories', 'IVF والمختبرات', 'IVF ve laboratuvarlar') },
        { layer: 'pharma', text: l('کلینرووم بۆ دەرمانخانە و کارگەی دەرمان', 'Cleanrooms for pharmacies and pharmaceutical plants', 'غرف نظيفة للصيدليات ومصانع الأدوية', 'Eczaneler ve ilaç fabrikaları için temiz odalar') },
        { layer: 'cssd', text: l('ژووری پاککردنەوەی ئامێر (CSSD)', 'Sterile services department (CSSD)', 'قسم تعقيم الأدوات (CSSD)', 'Merkezi sterilizasyon ünitesi (CSSD)') },
      ],
    },
    {
      id: 'validation',
      title: l('پشکنین و پشتڕاستکردنەوە', 'Testing and validation', 'الفحص والتحقق', 'Test ve validasyon'),
      items: [
        {
          layer: 'particles',
          text: l(
            'ژماردنی تەنۆلکەکانی هەوا (Particle Count) و تاقیکردنەوەی فلتەری HEPA',
            'Airborne particle counts and HEPA filter tests',
            'عدّ الجسيمات في الهواء (Particle Count) واختبار فلاتر HEPA',
            'Havadaki partikül sayımı ve HEPA filtre testleri'
          ),
        },
        { layer: 'pressure', text: l('پشکنینی فشار، گۆڕینی هەوا و ئاڕاستەی هەوا', 'Pressure, air-change and airflow-direction checks', 'فحص الضغط وتغيير الهواء واتجاه تدفقه', 'Basınç, hava değişimi ve hava akış yönü kontrolleri') },
        { layer: 'report', text: l('ڕاپۆرتی پشتڕاستکردنەوە بەپێی ISO 14644', 'Validation report to ISO 14644', 'تقرير التحقق وفق ISO 14644', 'ISO 14644\'e göre validasyon raporu') },
      ],
    },
  ],
  steps: [
    {
      title: l('هەڵسەنگاندنی شوێن و پێویستی پزیشکی', 'Site and clinical needs assessment', 'تقييم الموقع والاحتياجات الطبية', 'Saha ve klinik ihtiyaç değerlendirmesi'),
      text: l('جۆری نەشتەرگەری، ڕووبەر و ستانداردی پێویست دیاری دەکەین.', 'We define the type of surgery, the space and the standard required.', 'نحدد نوع العمليات والمساحة والمعيار المطلوب.', 'Ameliyat türünü, alanı ve gerekli standardı belirleriz.'),
    },
    {
      title: l('دیزاین بەپێی ستاندارد', 'Design to standard', 'التصميم وفق المعايير', 'Standarda uygun tasarım'),
      text: l(
        'نەخشەی هۆڵ، ناوچەکانی فشار، هەوا، کارەبا و گازی پزیشکی پێکەوە دیزاین دەکرێن.',
        'Room layout, pressure zones, air, power and medical gas are designed together.',
        'نصمم مخطط الغرفة ومناطق الضغط والهواء والكهرباء والغازات الطبية معاً.',
        'Oda yerleşimi, basınç bölgeleri, hava, enerji ve medikal gaz birlikte tasarlanır.'
      ),
    },
    {
      title: l('بیناسازی مۆدیولار', 'Modular construction', 'البناء المعياري', 'Modüler yapım'),
      text: l('دیوار، سەقف، زەوی و دەرگای هەرمێتیک دادەمەزرێن.', 'Walls, ceiling, floor and hermetic doors are installed.', 'تركيب الجدران والسقف والأرضية والأبواب المحكمة.', 'Duvarlar, tavan, zemin ve hermetik kapılar kurulur.'),
    },
    {
      title: l('هەوا، کارەبا و گازی پزیشکی', 'Air, power and medical gas', 'الهواء والكهرباء والغازات الطبية', 'Hava, enerji ve medikal gaz'),
      text: l(
        'سیستەمی هەوای HEPA، تابلۆی کۆنترۆڵ و بۆڕی گازی پزیشکی دادەمەزرێن.',
        'The HEPA air system, control panel and medical gas pipework go in.',
        'تركيب نظام هواء HEPA ولوحة التحكم وأنابيب الغازات الطبية.',
        'HEPA hava sistemi, kontrol paneli ve medikal gaz boruları yerleştirilir.'
      ),
    },
    {
      title: l('پشکنین و پشتڕاستکردنەوە', 'Testing and validation', 'الفحص والتحقق', 'Test ve validasyon'),
      text: l('ژماردنی تەنۆلکە، پشکنینی فشار و گۆڕینی هەوا بەپێی ISO 14644.', 'Particle counts, pressure and air-change checks to ISO 14644.', 'عدّ الجسيمات وفحص الضغط وتغيير الهواء وفق ISO 14644.', 'ISO 14644\'e göre partikül sayımı, basınç ve hava değişimi kontrolleri.'),
    },
    {
      title: l('ڕادەستکردن و پشکنینی خولی', 'Handover and periodic checks', 'التسليم والفحص الدوري', 'Teslim ve periyodik kontroller'),
      text: l('ڕاپۆرتی پشتڕاستکردنەوە ڕادەست دەکەین و پشکنینی خولی بەردەوام دەبێت.', 'We hand over the validation report, and periodic checks continue.', 'نسلّم تقرير التحقق وتستمر الفحوصات الدورية.', 'Validasyon raporunu teslim ederiz; periyodik kontroller devam eder.'),
    },
  ],
  audience: [
    { icon: 'hospital', label: A.hospital },
    { icon: 'surgery', label: A.surgery },
    { icon: 'beauty', label: A.beauty },
    { icon: 'ivf', label: A.ivf },
    { icon: 'lab', label: A.lab },
    { icon: 'pharma', label: A.pharma },
  ],
  faqs: [
    {
      q: l('هەموو بەشەکانی هۆڵەکە دەکەن؟', 'Do you do every part of the room?', 'هل تنفذون جميع أجزاء الغرفة؟', 'Odanın her bölümünü siz mi yapıyorsunuz?'),
      a: l(
        'بەڵێ؛ بیناسازی، هەوا، کارەبا، گازی پزیشکی و پشکنین لە یەک پرۆژەدا.',
        'Yes. Construction, air, electrical, medical gas and testing in one project.',
        'نعم؛ البناء والهواء والكهرباء والغازات الطبية والفحص في مشروع واحد.',
        'Evet. İnşaat, hava, elektrik, medikal gaz ve testler tek projede.'
      ),
    },
    {
      q: l('هۆڵێکی کۆن نوێ دەکەنەوە؟', 'Can you upgrade an existing room?', 'هل تجددون غرفة عمليات قديمة؟', 'Mevcut bir odayı yükseltebilir misiniz?'),
      a: l(
        'بەڵێ؛ دوای پشکنینی هۆڵەکە، پلانی نوێکردنەوە بەپێی ستاندارد ئامادە دەکەین.',
        'Yes. After inspecting the room, we prepare an upgrade plan to the standard.',
        'نعم؛ بعد فحص الغرفة نعدّ خطة تحديث وفق المعايير.',
        'Evet. Odayı inceledikten sonra standarda uygun bir yükseltme planı hazırlarız.'
      ),
    },
  ],
  related: ['hvac', 'medical-equipment'],
  sectors: ['Cleanroom'],
  keywords: [
    'هۆڵی نەشتەرگەری', 'نەشتەرگەری', 'عەمەلیات', 'کلینرووم', 'ئۆکسجین', 'گازی پزیشکی', 'icu',
    'غرفة عمليات', 'غرف عمليات', 'غرف نظيفة', 'غازات طبية', 'عمليات',
    'operating room', 'operating theatre', 'cleanroom', 'clean room', 'mgps', 'medical gas', 'isolation', 'ivf', 'cssd',
    'ameliyathane', 'ameliyat', 'temiz oda', 'medikal gaz', 'tıbbi gaz', 'oksijen', 'yoğun bakım', 'izolasyon', 'tüp bebek',
  ],
};

/* ------------------------------------------------------------------ 5. Medical equipment */
const medicalPage: Service = {
  slug: 'medical-equipment',
  accent: '#E5484D',
  name: l('دابینکردن و چاککردنەوەی ئامێری پزیشکی', 'Medical Equipment Supply & Maintenance', 'توريد وصيانة الأجهزة الطبية', 'Tıbbi Cihaz Tedariki ve Bakımı'),
  summary: l(
    'ئامێرەکەت دابین دەکەین، دایدەمەزرێنین، ستافەکەت ڕادەهێنین و دواتر بە کارکردوویی دەیهێڵینەوە.',
    'We supply your equipment, install it, train your staff and then keep it running.',
    'نورّد جهازك ونركّبه وندرّب طاقمك ثم نحافظ على عمله.',
    'Cihazlarınızı tedarik eder, kurar, personelinizi eğitir ve ardından çalışır durumda tutarız.'
  ),
  bullets: [
    l('ئامێری نەشتەرگەری و ICU', 'Surgical and ICU equipment', 'أجهزة الجراحة والعناية المركزة', 'Cerrahi ve yoğun bakım cihazları'),
    l('ئامێری تاقیگە و پاککردنەوە', 'Laboratory and sterilisation equipment', 'أجهزة المختبر والتعقيم', 'Laboratuvar ve sterilizasyon cihazları'),
    l('کالیبرەیشن و چاککردنەوە', 'Calibration and repair', 'المعايرة والإصلاح', 'Kalibrasyon ve onarım'),
    l('گرێبەستی چاککردنەوەی ساڵانە', 'Annual maintenance contracts', 'عقود الصيانة السنوية', 'Yıllık bakım sözleşmeleri'),
  ],
  tagline: l('ئامێرەکانت هەمیشە ئامادەی کار.', 'Your equipment, always ready to work.', 'أجهزتك جاهزة للعمل دائماً.', 'Cihazlarınız her zaman çalışmaya hazır.'),
  intro: l(
    'ئامێرەکەت دابین دەکەین، دایدەمەزرێنین، ستافەکەت ڕادەهێنین و دواتر بە کارکردوویی دەیهێڵینەوە.',
    'We supply your equipment, install it, train your staff and then keep it running.',
    'نورّد جهازك ونركّبه وندرّب طاقمك ثم نحافظ على عمله.',
    'Cihazlarınızı tedarik eder, kurar, personelinizi eğitir ve ardından çalışır durumda tutarız.'
  ),
  groups: [
    {
      id: 'supply',
      title: l('دابینکردن', 'Supply', 'التوريد', 'Tedarik'),
      items: [
        {
          layer: 'or',
          text: l(
            'ئامێری هۆڵی نەشتەرگەری: مێز، ڕووناکی، ئامێری بێهۆشکردن و ئیلێکترۆسێرجەری',
            'Operating room equipment: tables, lights, anaesthesia machines and electrosurgery',
            'أجهزة غرف العمليات: الطاولات والإنارة وأجهزة التخدير والكي الكهربائي',
            'Ameliyathane cihazları: masalar, lambalar, anestezi cihazları ve elektrocerrahi'
          ),
        },
        { layer: 'icu', text: l('ئامێری ICU: مۆنیتەر، ڤێنتیلەیتەر و پەمپی ئینفیوژن', 'ICU equipment: monitors, ventilators and infusion pumps', 'أجهزة العناية المركزة: أجهزة المراقبة وأجهزة التنفس ومضخات التسريب', 'Yoğun bakım cihazları: monitörler, ventilatörler ve infüzyon pompaları') },
        { layer: 'lab', text: l('ئامێری تاقیگە', 'Laboratory equipment', 'أجهزة المختبرات', 'Laboratuvar cihazları') },
        { layer: 'steril', text: l('ئامێری پاککردنەوە: ئۆتۆکلەیڤ و ستەرلایزەر', 'Sterilisation equipment: autoclaves and sterilisers', 'أجهزة التعقيم: الأوتوكلاف وأجهزة التعقيم', 'Sterilizasyon cihazları: otoklavlar ve sterilizatörler') },
        { layer: 'dental', text: l('ئامێری دەندان و سەنتەری جوانکاری', 'Dental and beauty-centre equipment', 'أجهزة طب الأسنان ومراكز التجميل', 'Diş kliniği ve güzellik merkezi cihazları') },
        {
          layer: 'select',
          text: l(
            'هەڵبژاردنی ئامێر بەپێی بودجە و بەردەستبوونی پارچەی یەدەگ لە ناوخۆ',
            'Equipment chosen for your budget and local spare-part availability',
            'اختيار الأجهزة حسب الميزانية وتوفر قطع الغيار محلياً',
            'Bütçenize ve yerel yedek parça bulunabilirliğine göre seçilen cihazlar'
          ),
        },
      ],
    },
    {
      id: 'install',
      title: l('دامەزراندن و ڕاهێنان', 'Installation and training', 'التركيب والتدريب', 'Kurulum ve eğitim'),
      items: [
        { layer: 'install', text: l('دامەزراندن و تاقیکردنەوەی سەرەتایی', 'Installation and initial testing', 'التركيب والاختبار الأولي', 'Kurulum ve ilk test') },
        { layer: 'train', text: l('ڕاهێنانی دکتۆر و ستافی پزیشکی لەسەر بەکارهێنان', 'Training doctors and medical staff to use it', 'تدريب الأطباء والطاقم الطبي على الاستخدام', 'Doktorların ve sağlık personelinin kullanım eğitimi') },
      ],
    },
    {
      id: 'maintenance',
      title: l('چاککردنەوە', 'Maintenance', 'الصيانة', 'Bakım'),
      items: [
        { layer: 'pm', text: l('چاککردنەوەی پێشوەختە (Preventive Maintenance) بەپێی خشتە', 'Scheduled preventive maintenance', 'صيانة وقائية (Preventive Maintenance) وفق جدول', 'Planlı önleyici bakım') },
        { layer: 'emergency', text: l('چاککردنەوەی فریاکەوتن', 'Emergency repairs', 'إصلاح الأعطال الطارئة', 'Acil onarımlar') },
        { layer: 'calib', text: l('کالیبرەیشن و پشکنینی کارایی و سەلامەتی', 'Calibration, performance and safety testing', 'المعايرة وفحص الأداء والسلامة', 'Kalibrasyon, performans ve güvenlik testleri') },
        { layer: 'parts', text: l('دابینکردنی پارچەی یەدەگ', 'Spare parts supply', 'توفير قطع الغيار', 'Yedek parça tedariki') },
        { layer: 'amc', text: l('گرێبەستی چاککردنەوەی ساڵانە بۆ نەخۆشخانە و کلینیک', 'Annual maintenance contracts for hospitals and clinics', 'عقود صيانة سنوية للمستشفيات والعيادات', 'Hastaneler ve klinikler için yıllık bakım sözleşmeleri') },
      ],
    },
  ],
  steps: [
    {
      title: l('ناسینی پێداویستی', 'Understanding your needs', 'تحديد الاحتياجات', 'İhtiyaçlarınızı anlamak'),
      text: l('جۆری بەش، ژمارەی نەخۆش و ئەو ئامێرانەی هەتە دەناسین.', 'We look at the department, the patient load and the equipment you already have.', 'نتعرف على القسم وعدد المرضى والأجهزة الموجودة لديك.', 'Bölüme, hasta yüküne ve mevcut cihazlarınıza bakarız.'),
    },
    {
      title: l('هەڵبژاردنی ئامێر', 'Choosing the equipment', 'اختيار الأجهزة', 'Cihaz seçimi'),
      text: l('ئامێر بەپێی بودجە و بەردەستبوونی پارچەی یەدەگ لە ناوخۆ پێشنیار دەکەین.', 'We recommend equipment by budget and local spare-part availability.', 'نوصي بالأجهزة حسب الميزانية وتوفر قطع الغيار محلياً.', 'Cihazları bütçeye ve yerel yedek parça bulunabilirliğine göre öneririz.'),
    },
    {
      title: l('دابینکردن', 'Supply', 'التوريد', 'Tedarik'),
      text: l('ئامێرەکە دەگەیەنینە شوێنەکەت.', 'We deliver the equipment to your site.', 'نوصل الأجهزة إلى موقعك.', 'Cihazları sahanıza teslim ederiz.'),
    },
    {
      title: l('دامەزراندن و تاقیکردنەوە', 'Installation and testing', 'التركيب والاختبار', 'Kurulum ve test'),
      text: l('دامەزراندن و تاقیکردنەوەی سەرەتایی پێش بەکارهێنان.', 'Installed and tested before first use.', 'التركيب والاختبار الأولي قبل الاستخدام.', 'İlk kullanımdan önce kurulur ve test edilir.'),
    },
    {
      title: l('ڕاهێنانی ستاف', 'Staff training', 'تدريب الطاقم', 'Personel eğitimi'),
      text: l('دکتۆر و ستافەکەت لەسەر بەکارهێنانی ئامێرەکە ڕادەهێنین.', 'Your doctors and staff learn to use the equipment.', 'ندرّب الأطباء والطاقم على استخدام الجهاز.', 'Doktorlarınız ve personeliniz cihazları kullanmayı öğrenir.'),
    },
    {
      title: l('چاککردنەوەی بەردەوام', 'Ongoing maintenance', 'الصيانة المستمرة', 'Sürekli bakım'),
      text: l('چاککردنەوەی پێشوەختە بەپێی خشتە، کالیبرەیشن و چاککردنەوەی فریاکەوتن.', 'Scheduled preventive maintenance, calibration and emergency repair.', 'صيانة وقائية مجدولة ومعايرة وإصلاح الأعطال الطارئة.', 'Planlı önleyici bakım, kalibrasyon ve acil onarım.'),
    },
  ],
  audience: [
    { icon: 'hospital', label: A.hospital },
    { icon: 'clinic', label: A.clinic },
    { icon: 'beauty', label: A.beauty },
    { icon: 'dental', label: A.dental },
    { icon: 'lab', label: A.lab },
  ],
  faqs: [
    {
      q: l('ئامێرێک کە لە شوێنی تر کڕاوە چاک دەکەنەوە؟', 'Do you repair equipment bought elsewhere?', 'هل تصلحون أجهزة اشتُريت من مكان آخر؟', 'Başka yerden alınan cihazları onarıyor musunuz?'),
      a: l('بەڵێ؛ پەیوەندیمان پێوە بکە و جۆر و مۆدێلی ئامێرەکە بنێرە.', 'Yes. Contact us and send the make and model of the device.', 'نعم؛ تواصل معنا وأرسل نوع الجهاز وطرازه.', 'Evet. Bizimle iletişime geçin ve cihazın markasını ve modelini gönderin.'),
    },
    {
      q: l('ڕاهێنان بۆ ستافەکەمان هەیە؟', 'Is training included for our staff?', 'هل يوجد تدريب لطاقمنا؟', 'Personelimiz için eğitim dahil mi?'),
      a: l(
        'بەڵێ؛ دوای دامەزراندن ستافەکەت لەسەر بەکارهێنانی ئامێرەکە ڕادەهێنین.',
        'Yes. After installation we train your staff to use the equipment.',
        'نعم؛ بعد التركيب ندرّب طاقمك على استخدام الجهاز.',
        'Evet. Kurulumdan sonra personelinize cihazların kullanımını öğretiriz.'
      ),
    },
  ],
  related: ['operating-rooms', 'cleaning-staffing'],
  sectors: ['Medical', 'Maintenance'],
  keywords: [
    'ئامێری پزیشکی', 'ئامێر', 'مۆنیتەر', 'ڤێنتیلەیتەر', 'ئۆتۆکلەیڤ', 'چاککردنەوەی ئامێر', 'کالیبرەیشن', 'ستەرلایزەر',
    'أجهزة طبية', 'اجهزة طبية', 'صيانة أجهزة', 'صيانة اجهزة', 'معدات طبية', 'معايرة', 'تعقيم',
    'medical equipment', 'medical device', 'calibration', 'monitor', 'ventilator', 'autoclave', 'steriliser', 'sterilizer',
    'tıbbi cihaz', 'medikal cihaz', 'tıbbi ekipman', 'cihaz onarımı', 'kalibrasyon', 'ventilatör', 'otoklav', 'sterilizasyon',
  ],
};

/* ------------------------------------------------------------------ 6. IT */
const itPage: Service = {
  slug: 'it-systems',
  accent: '#7C5CFF',
  name: l('چارەسەری تەکنەلۆژی و ئایتی', 'Technology & IT Solutions', 'حلول التكنولوجيا وتقنية المعلومات', 'Teknoloji ve BT Çözümleri'),
  summary: l(
    'کامێرا، ئینتەرنێت و سیستەمی بەڕێوەبردن و چاودێری، بۆ ئەوەی شوێنەکەت پارێزراو بێت و لە هەر شوێنێکەوە بەڕێوەی ببەیت.',
    'Cameras, internet, and management and monitoring systems, so your place is protected and you can run it from anywhere.',
    'كاميرات وإنترنت وأنظمة إدارة ومراقبة، ليبقى مكانك محمياً وتديره من أي مكان.',
    'Kameralar, internet, yönetim ve izleme sistemleri; böylece mekânınız korunur ve onu her yerden yönetebilirsiniz.'
  ),
  bullets: [
    l('کامێرای IP و زیرەک', 'IP and smart cameras', 'كاميرات IP وذكية', 'IP ve akıllı kameralar'),
    l('تۆڕ، فایبەر و WiFi', 'Networks, fibre and Wi-Fi', 'الشبكات والألياف وWiFi', 'Ağlar, fiber ve Wi-Fi'),
    l('ERP و POS', 'ERP and POS', 'ERP و POS', 'ERP ve POS'),
    l('کۆنترۆڵی هاتوچۆ و بینای زیرەک', 'Access control and smart buildings', 'التحكم بالدخول والمباني الذكية', 'Geçiş kontrolü ve akıllı binalar'),
  ],
  tagline: l('شوێنەکەت پارێزراو، لە هەر شوێنێکەوە بەڕێوەی ببە.', 'Your place protected, and run from anywhere.', 'مكانك محمي، وأدِره من أي مكان.', 'Mekânınız korunur ve her yerden yönetilir.'),
  intro: l(
    'کامێرا، ئینتەرنێت و سیستەمی بەڕێوەبردن و چاودێری بۆ هەموو جۆرە دامەزراوەیەک، لە دوکانێکی بچووکەوە تا نەخۆشخانە و هۆتێل.',
    'Cameras, internet, and management and monitoring systems for every kind of organisation, from a small shop to a hospital or hotel.',
    'كاميرات وإنترنت وأنظمة إدارة ومراقبة لجميع أنواع المؤسسات، من محل صغير إلى مستشفى أو فندق.',
    'Küçük bir mağazadan bir hastaneye veya otele kadar her tür kurum için kameralar, internet, yönetim ve izleme sistemleri.'
  ),
  groups: [
    {
      id: 'cctv',
      title: l('کامێرای چاودێری', 'Security cameras', 'كاميرات المراقبة', 'Güvenlik kameraları'),
      items: [
        { layer: 'ipcam', text: l('کامێرای IP بە کوالیتیی بەرز بۆ ناوەوە و دەرەوە', 'High-quality IP cameras for indoors and outdoors', 'كاميرات IP عالية الجودة للداخل والخارج', 'İç ve dış mekân için yüksek kaliteli IP kameralar') },
        {
          layer: 'aicam',
          text: l(
            'کامێرای زیرەک (AI): ناسینەوەی ڕوخسار، خوێندنەوەی ژمارەی ئۆتۆمبێل و ئاگادارکردنەوەی جووڵە',
            'Smart (AI) cameras: face recognition, number-plate reading and motion alerts',
            'كاميرات ذكية (AI): التعرف على الوجوه وقراءة لوحات السيارات وتنبيهات الحركة',
            'Akıllı (yapay zekâ) kameralar: yüz tanıma, plaka okuma ve hareket uyarıları'
          ),
        },
        { layer: 'mobile', text: l('بینینی ڕاستەوخۆ لە مۆبایلەوە', 'Live view on your phone', 'المشاهدة المباشرة من الهاتف', 'Telefonunuzdan canlı izleme') },
        { layer: 'nvr', text: l('تۆمارکردن و پاشەکەوتکردنی درێژخایەن (NVR)', 'Long-term recording and storage (NVR)', 'التسجيل والتخزين طويل الأمد (NVR)', 'Uzun süreli kayıt ve depolama (NVR)') },
      ],
    },
    {
      id: 'network',
      title: l('ئینتەرنێت و تۆڕ', 'Internet and networks', 'الإنترنت والشبكات', 'İnternet ve ağlar'),
      items: [
        { layer: 'cabling', text: l('کێبڵکاریی ڕێکخراو (Structured Cabling) و فایبەر', 'Structured cabling and fibre', 'التمديدات المنظمة (Structured Cabling) والألياف الضوئية', 'Yapısal kablolama ve fiber') },
        { layer: 'wifi', text: l('WiFi بۆ هۆتێل، نەخۆشخانە و ئۆفیس بە داپۆشینی تەواو', 'Full-coverage Wi-Fi for hotels, hospitals and offices', 'شبكة WiFi بتغطية كاملة للفنادق والمستشفيات والمكاتب', 'Oteller, hastaneler ve ofisler için tam kapsamlı Wi-Fi') },
        { layer: 'devices', text: l('ڕاوتەر، سویچ و فایەروۆڵ', 'Routers, switches and firewalls', 'الراوترات والسويتشات والجدران النارية', 'Router, switch ve güvenlik duvarları') },
        { layer: 'server', text: l('ژووری سێرڤەر و ڕەکی تۆڕ', 'Server rooms and network racks', 'غرف الخوادم وخزائن الشبكة', 'Sunucu odaları ve ağ kabinleri') },
      ],
    },
    {
      id: 'systems',
      title: l('سیستەمەکانی بەڕێوەبردن', 'Management systems', 'أنظمة الإدارة', 'Yönetim sistemleri'),
      items: [
        { layer: 'erp', text: l('ERP بۆ بەڕێوەبردنی کۆمپانیا (وەک Odoo)', 'ERP for running the company (such as Odoo)', 'ERP لإدارة الشركة (مثل Odoo)', 'Şirket yönetimi için ERP (Odoo gibi)') },
        { layer: 'pos', text: l('POS بۆ ڕێستورانت، کافێ و دوکان', 'POS for restaurants, cafés and shops', 'نقاط البيع POS للمطاعم والمقاهي والمحلات', 'Restoran, kafe ve mağazalar için POS') },
        { layer: 'his', text: l('سیستەمی بەڕێوەبردنی نەخۆشخانە و کلینیک', 'Hospital and clinic management systems', 'أنظمة إدارة المستشفيات والعيادات', 'Hastane ve klinik yönetim sistemleri') },
        { layer: 'pms', text: l('سیستەمی بەڕێوەبردنی هۆتێل', 'Hotel management systems', 'أنظمة إدارة الفنادق', 'Otel yönetim sistemleri') },
      ],
    },
    {
      id: 'control',
      title: l('چاودێری و کۆنترۆڵ', 'Monitoring and control', 'المراقبة والتحكم', 'İzleme ve kontrol'),
      items: [
        { layer: 'access', text: l('کۆنترۆڵی هاتوچۆ: پەنجەمۆر، کارت و ناسینەوەی ڕوخسار', 'Access control: fingerprint, card and face recognition', 'التحكم بالدخول: البصمة والبطاقة والتعرف على الوجه', 'Geçiş kontrolü: parmak izi, kart ve yüz tanıma') },
        { layer: 'attendance', text: l('تۆماری ئامادەبوونی کارمەندان', 'Staff attendance records', 'تسجيل حضور الموظفين', 'Personel devam kayıtları') },
        { layer: 'intercom', text: l('ئینتەرکۆم و سیستەمی دەنگ', 'Intercom and sound systems', 'الإنتركم وأنظمة الصوت', 'İnterkom ve ses sistemleri') },
        {
          layer: 'bms',
          text: l(
            'سیستەمی بینای زیرەک (BMS) بۆ کۆنترۆڵی ساردکەرەوە، ڕووناکی و کارەبا لە یەک شاشەدا',
            'Smart building systems (BMS) to control cooling, lighting and power from one screen',
            'أنظمة المباني الذكية (BMS) للتحكم في التكييف والإنارة والكهرباء من شاشة واحدة',
            'Soğutma, aydınlatma ve enerjiyi tek ekrandan kontrol etmek için akıllı bina sistemleri (BMS)'
          ),
        },
      ],
    },
  ],
  steps: [
    {
      title: l('سەردانی شوێن', 'Site survey', 'معاينة الموقع', 'Saha keşfi'),
      text: l('شوێنی کامێرا، خاڵی تۆڕ و پێداویستییەکانی کارەکەت دیاری دەکەین.', 'We map camera positions, network points and what your business needs.', 'نحدد مواقع الكاميرات ونقاط الشبكة واحتياجات عملك.', 'Kamera konumlarını, ağ noktalarını ve işletmenizin ihtiyaçlarını belirleriz.'),
    },
    {
      title: l('دیزاینی سیستەم', 'System design', 'تصميم النظام', 'Sistem tasarımı'),
      text: l('نەخشەی تۆڕ، داپۆشینی WiFi و مەیدانی بینینی کامێراکان ئامادە دەکەین.', 'The network map, Wi-Fi coverage and camera fields of view are planned.', 'نعدّ مخطط الشبكة وتغطية WiFi ومجال رؤية الكاميرات.', 'Ağ haritası, Wi-Fi kapsamı ve kamera görüş alanları planlanır.'),
    },
    {
      title: l('دابینکردن و دامەزراندن', 'Supply and installation', 'التوريد والتركيب', 'Tedarik ve kurulum'),
      text: l('کێبڵ، ئامێر و سیستەمەکان دادەمەزرێنین.', 'Cabling, devices and software are installed.', 'نركّب الكابلات والأجهزة والأنظمة.', 'Kablolama, cihazlar ve yazılımlar kurulur.'),
    },
    {
      title: l('ڕێکخستن و بەستنەوە', 'Setup and integration', 'الإعداد والربط', 'Kurulum ve entegrasyon'),
      text: l('سیستەمەکان پێکەوە دەبەسترێن و بینین لە مۆبایلەوە ڕێک دەخرێت.', 'Systems are linked together and mobile access is set up.', 'نربط الأنظمة معاً ونجهّز الوصول من الهاتف.', 'Sistemler birbirine bağlanır ve mobil erişim ayarlanır.'),
    },
    {
      title: l('ڕاهێنان و ڕادەستکردن', 'Training and handover', 'التدريب والتسليم', 'Eğitim ve teslim'),
      text: l('ستافەکەت فێری بەکارهێنانی سیستەمەکان دەکەین.', 'Your staff learn to use every system.', 'ندرّب طاقمك على استخدام الأنظمة.', 'Personeliniz her sistemi kullanmayı öğrenir.'),
    },
    {
      title: l('پشتگیری', 'Support', 'الدعم', 'Destek'),
      text: l('لە کاتی کێشە یان فراوانکردندا لەگەڵتانین.', 'We are there for faults and for expansion.', 'نحن معك عند الأعطال أو التوسعة.', 'Arızalarda ve genişlemede yanınızdayız.'),
    },
  ],
  audience: [
    { icon: 'hotel', label: A.hotel },
    { icon: 'hospital', label: A.hospital },
    { icon: 'restaurant', label: A.restaurantCafe },
    { icon: 'office', label: A.officeCompany },
    { icon: 'mall', label: A.mallShop },
    { icon: 'government', label: A.government },
  ],
  faqs: [
    {
      q: l('دەتوانم کامێراکان لە مۆبایلەوە ببینم؟', 'Can I watch the cameras on my phone?', 'هل يمكنني مشاهدة الكاميرات من هاتفي؟', 'Kameraları telefonumdan izleyebilir miyim?'),
      a: l('بەڵێ؛ بینینی ڕاستەوخۆ و تۆمارکراو لە مۆبایلەوە ڕێک دەخەین.', 'Yes. We set up live and recorded viewing on your phone.', 'نعم؛ نجهّز المشاهدة المباشرة والمسجلة من الهاتف.', 'Evet. Telefonunuzda canlı ve kayıtlı izlemeyi ayarlarız.'),
    },
    {
      q: l('سیستەمەکانی ئێستام دەتوانرێت پێکەوە ببەسترێن؟', 'Can my existing systems be connected together?', 'هل يمكن ربط أنظمتي الحالية معاً؟', 'Mevcut sistemlerim birbirine bağlanabilir mi?'),
      a: l(
        'لە زۆربەی حاڵەتەکاندا بەڵێ؛ دوای پشکنینی سیستەمەکانت پلانێکی بەستنەوە ئامادە دەکەین.',
        'In most cases, yes. After checking your systems we prepare a plan to connect them.',
        'في معظم الحالات نعم؛ بعد فحص أنظمتك نعدّ خطة للربط.',
        'Çoğu durumda evet. Sistemlerinizi inceledikten sonra bunları bağlamak için bir plan hazırlarız.'
      ),
    },
  ],
  related: ['electrical-solar', 'management-setup'],
  sectors: ['IT', 'CCTV'],
  keywords: [
    'کامێرا', 'ئینتەرنێت', 'wifi', 'وایفای', 'تۆڕ', 'پەنجەمۆر', 'سیستەم', 'ئایتی', 'سێرڤەر', 'فایبەر',
    'كاميرات', 'كاميرا', 'شبكات', 'شبكة', 'انترنت', 'إنترنت', 'بصمة', 'سيرفر',
    'cctv', 'camera', 'network', 'erp', 'pos', 'it systems', 'it solutions', 'it services', 'internet', 'wifi', 'fingerprint', 'access control', 'bms', 'server',
    'kamera', 'güvenlik kamerası', 'ağ', 'internet', 'fiber', 'parmak izi', 'geçiş kontrolü', 'sunucu', 'bilgi teknolojileri', 'yazılım',
  ],
};

/* ------------------------------------------------------------------ 7. Management setup */
const managementPage: Service = {
  slug: 'management-setup',
  accent: '#C9A227',
  name: l('دامەزراندنی سیستەمی بەڕێوەبردن و هەیکەلی ئیداری', 'Management Setup & Administrative Structure', 'تأسيس الأنظمة الإدارية والهيكل التنظيمي', 'Yönetim Kurulumu ve İdari Yapı'),
  summary: l(
    'هەیکەلی ئیداری، ڕێکار و سیستەمی کار بۆ کۆمپانیاکەت دادەمەزرێنین، تا کارەکان ڕێکخراو و پێوانەکراو بن.',
    "We set up your company's administrative structure, procedures and working systems, so the work is organised and measurable.",
    'نؤسس الهيكل الإداري والإجراءات وأنظمة العمل لشركتك، لتكون الأعمال منظمة وقابلة للقياس.',
    'Şirketinizin idari yapısını, prosedürlerini ve çalışma sistemlerini kurarız; böylece iş düzenli ve ölçülebilir olur.'
  ),
  bullets: [
    l('هەیکەلی ڕێکخستن و ئەرکەکان', 'Org structure and roles', 'الهيكل التنظيمي والمهام', 'Organizasyon yapısı ve roller'),
    l('SOP و ڕێکاری کار', 'SOPs and procedures', 'الإجراءات وتعليمات العمل (SOP)', 'SOP\'ler ve prosedürler'),
    l('سیستەمی دارایی و HR', 'Finance and HR systems', 'الأنظمة المالية والموارد البشرية', 'Finans ve İK sistemleri'),
    l('KPI و ERP', 'KPIs and ERP', 'مؤشرات الأداء KPI و ERP', 'KPI\'lar ve ERP'),
  ],
  tagline: l('کۆمپانیاکەت لەسەر بنەمایەکی ڕێکخراو بنیات دەنێین.', 'We build your company on an organised foundation.', 'نبني شركتك على أساس منظّم.', 'Şirketinizi düzenli bir temel üzerine inşa ediyoruz.'),
  intro: l(
    'هەیکەلی ئیداری، ڕێکار و سیستەمی کار دادەمەزرێنین، تا کارەکان بەبێ پشت بەستن بە یەک کەس بەڕێوە بچن. گونجاوە بۆ کۆمپانیای نوێ و ئەوانەی گەشە دەکەن، نەخۆشخانە، هۆتێل و ڕێستورانت.',
    'We set up the administrative structure, procedures and working systems, so the work runs without depending on one person. Suited to new and growing companies, hospitals, hotels and restaurants.',
    'نؤسس الهيكل الإداري والإجراءات وأنظمة العمل، لتسير الأعمال دون الاعتماد على شخص واحد. مناسب للشركات الجديدة والنامية والمستشفيات والفنادق والمطاعم.',
    'İdari yapıyı, prosedürleri ve çalışma sistemlerini kurarız; böylece iş tek bir kişiye bağlı kalmadan yürür. Yeni ve büyüyen şirketler, hastaneler, oteller ve restoranlar için uygundur.'
  ),
  groups: [
    {
      id: 'structure',
      title: l('هەیکەلی ڕێکخستن', 'Organisational structure', 'الهيكل التنظيمي', 'Organizasyon yapısı'),
      items: [
        { layer: 'org', text: l('دیزاینی هەیکەلی ڕێکخستن (Org Chart) و بەشەکان', 'Designing the org chart and departments', 'تصميم الهيكل التنظيمي (Org Chart) والأقسام', 'Organizasyon şemasının ve departmanların tasarlanması') },
        {
          layer: 'jd',
          text: l(
            'نووسینی ئەرک و بەرپرسیارێتیی هەر پۆستێک (Job Description)',
            'Writing the duties and responsibilities of each role (job descriptions)',
            'كتابة مهام ومسؤوليات كل وظيفة (الوصف الوظيفي)',
            'Her rolün görev ve sorumluluklarının yazılması (görev tanımları)'
          ),
        },
        { layer: 'authority', text: l('دیاریکردنی دەسەڵات و ڕێگای بڕیاردان', 'Defining authority and how decisions are made', 'تحديد الصلاحيات وطريقة اتخاذ القرار', 'Yetkilerin ve kararların nasıl alınacağının belirlenmesi') },
      ],
    },
    {
      id: 'procedures',
      title: l('ڕێکار و سیستەم', 'Procedures and systems', 'الإجراءات والأنظمة', 'Prosedürler ve sistemler'),
      items: [
        { layer: 'sop', text: l('ڕێنمایی و ڕێکاری کار (SOP) بۆ هەر بەشێک', 'Working procedures (SOPs) for each department', 'تعليمات وإجراءات العمل (SOP) لكل قسم', 'Her departman için çalışma prosedürleri (SOP)') },
        { layer: 'finance', text: l('سیستەمی دارایی و ژمێریاری', 'Finance and accounting systems', 'الأنظمة المالية والمحاسبية', 'Finans ve muhasebe sistemleri') },
        { layer: 'purchasing', text: l('سیستەمی کڕین و کۆگا', 'Purchasing and inventory systems', 'أنظمة المشتريات والمخازن', 'Satın alma ve stok sistemleri') },
        { layer: 'hr', text: l('سیستەمی HR: دامەزراندن، مووچە، ئامادەبوون و مۆڵەت', 'HR systems: hiring, payroll, attendance and leave', 'أنظمة الموارد البشرية: التوظيف والرواتب والحضور والإجازات', 'İK sistemleri: işe alım, bordro, devam ve izinler') },
      ],
    },
    {
      id: 'measure',
      title: l('پێوانە و چاودێری', 'Measurement and monitoring', 'القياس والمتابعة', 'Ölçüm ve izleme'),
      items: [
        { layer: 'kpi', text: l('پێوەری کارایی (KPI) بۆ بەشەکان و کارمەندان', 'Performance indicators (KPIs) for departments and staff', 'مؤشرات الأداء (KPI) للأقسام والموظفين', 'Departmanlar ve personel için performans göstergeleri (KPI)') },
        { layer: 'reports', text: l('ڕاپۆرتی مانگانە بۆ بەڕێوەبەرایەتی', 'Monthly reports for management', 'تقارير شهرية للإدارة', 'Yönetim için aylık raporlar') },
        { layer: 'appraisal', text: l('هەڵسەنگاندنی کارمەندان', 'Staff appraisals', 'تقييم الموظفين', 'Personel değerlendirmeleri') },
      ],
    },
    {
      id: 'digital',
      title: l('دیجیتاڵکردن و ڕاهێنان', 'Digitalisation and training', 'الرقمنة والتدريب', 'Dijitalleşme ve eğitim'),
      items: [
        {
          layer: 'erp',
          text: l(
            'دامەزراندنی سیستەمی ERP (وەک Odoo) و ڕێکخستنی بەپێی کارەکەت',
            'Setting up an ERP system (such as Odoo) configured to your business',
            'تأسيس نظام ERP (مثل Odoo) وإعداده حسب عملك',
            'İşletmenize göre yapılandırılmış bir ERP sisteminin (Odoo gibi) kurulması'
          ),
        },
        { layer: 'training', text: l('ڕاهێنانی بەڕێوەبەر و کارمەندان', 'Training managers and staff', 'تدريب المدراء والموظفين', 'Yöneticilerin ve personelin eğitimi') },
        { layer: 'support', text: l('پشتگیری دوای دامەزراندن', 'Support after setup', 'الدعم بعد التأسيس', 'Kurulum sonrası destek') },
      ],
    },
  ],
  steps: [
    {
      title: l('هەڵسەنگاندنی بارودۆخی ئێستا', 'Assessing where you are now', 'تقييم الوضع الحالي', 'Mevcut durumunuzun değerlendirilmesi'),
      text: l('چۆنیەتی کارکردنی ئێستای کۆمپانیاکەت و خاڵە لاوازەکان دەناسین.', 'We learn how your company works today and where it struggles.', 'نتعرف على طريقة عمل شركتك الحالية ونقاط الضعف.', 'Şirketinizin bugün nasıl çalıştığını ve nerede zorlandığını öğreniriz.'),
    },
    {
      title: l('دیزاینی هەیکەل و ئەرکەکان', 'Designing the structure and roles', 'تصميم الهيكل والمهام', 'Yapının ve rollerin tasarlanması'),
      text: l('Org Chart، ئەرکی هەر پۆستێک و دەسەڵاتەکان دیاری دەکەین.', 'The org chart, role duties and authority are defined.', 'نحدد الهيكل التنظيمي ومهام كل وظيفة والصلاحيات.', 'Organizasyon şeması, rol görevleri ve yetkiler belirlenir.'),
    },
    {
      title: l('نووسینی ڕێکار و سیستەم', 'Writing procedures and systems', 'كتابة الإجراءات والأنظمة', 'Prosedürlerin ve sistemlerin yazılması'),
      text: l('SOP، سیستەمی دارایی، کڕین و HR دادەنرێن.', 'SOPs and the finance, purchasing and HR systems are written.', 'نضع الإجراءات والأنظمة المالية والمشتريات والموارد البشرية.', 'SOP\'ler ile finans, satın alma ve İK sistemleri yazılır.'),
    },
    {
      title: l('دیجیتاڵکردن', 'Digitalisation', 'الرقمنة', 'Dijitalleşme'),
      text: l('ERP (وەک Odoo) دادەمەزرێنین و بەپێی کارەکەت ڕێکی دەخەین.', 'We set up an ERP such as Odoo and configure it to your work.', 'نؤسس نظام ERP مثل Odoo ونعدّه حسب عملك.', 'Odoo gibi bir ERP kurar ve işinize göre yapılandırırız.'),
    },
    {
      title: l('ڕاهێنان', 'Training', 'التدريب', 'Eğitim'),
      text: l('بەڕێوەبەر و کارمەندان لەسەر سیستەمە نوێیەکە ڕادەهێنین.', 'Managers and staff are trained on the new system.', 'ندرّب المدراء والموظفين على النظام الجديد.', 'Yöneticiler ve personel yeni sistem konusunda eğitilir.'),
    },
    {
      title: l('پێوانە و پشتگیری', 'Measuring and support', 'القياس والدعم', 'Ölçüm ve destek'),
      text: l(
        'بە KPI و ڕاپۆرتی مانگانە ئەنجامەکان دەپێوین و پشتگیری بەردەوام دەبێت.',
        'Results are tracked with KPIs and monthly reports, and support continues.',
        'نقيس النتائج بمؤشرات الأداء والتقارير الشهرية ويستمر الدعم.',
        'Sonuçlar KPI\'lar ve aylık raporlarla takip edilir, destek devam eder.'
      ),
    },
  ],
  audience: [
    { icon: 'startup', label: A.startup },
    { icon: 'family', label: A.family },
    { icon: 'hospital', label: A.hospitalClinic },
    { icon: 'hotel', label: A.hotelRestaurant },
  ],
  faqs: [
    {
      q: l('بۆ کۆمپانیای بچووکیش گونجاوە؟', 'Does it suit a small company too?', 'هل يناسب الشركات الصغيرة أيضاً؟', 'Küçük bir şirkete de uygun mu?'),
      a: l('بەڵێ؛ قەبارەی سیستەمەکە بەپێی قەبارەی کۆمپانیاکەت دیاری دەکرێت.', 'Yes. The system is sized to your company.', 'نعم؛ يُحدَّد حجم النظام حسب حجم شركتك.', 'Evet. Sistem şirketinizin büyüklüğüne göre kurulur.'),
    },
    {
      q: l('سیستەمی Odoo دادەمەزرێنن؟', 'Do you set up Odoo?', 'هل تؤسسون نظام Odoo؟', 'Odoo kurulumu yapıyor musunuz?'),
      a: l(
        'بەڵێ؛ دایدەمەزرێنین، بەپێی کارەکەت ڕێکی دەخەین و ستافەکەت ڕادەهێنین.',
        'Yes. We install it, configure it to your work and train your staff.',
        'نعم؛ نؤسسه ونعدّه حسب عملك وندرّب طاقمك.',
        'Evet. Kurar, işinize göre yapılandırır ve personelinizi eğitiriz.'
      ),
    },
  ],
  related: ['it-systems', 'cleaning-staffing'],
  sectors: [],
  keywords: [
    'هەیکەلی ئیداری', 'ڕێکخستنی کۆمپانیا', 'بەڕێوەبردن', 'ژمێریاری', 'دارایی', 'مووچە', 'odoo', 'kpi', 'hr', 'sop',
    'هيكل إداري', 'هيكل اداري', 'تنظيم الشركة', 'إدارة', 'ادارة', 'محاسبة', 'موارد بشرية',
    'management', 'org chart', 'organisation', 'organization', 'accounting', 'payroll', 'procedures',
    'yönetim', 'idari yapı', 'organizasyon', 'muhasebe', 'bordro', 'insan kaynakları', 'prosedür', 'şirket kurulumu',
  ],
};

/* ------------------------------------------------------------------ 8. Cleaning & staffing */
const cleaningPage: Service = {
  slug: 'cleaning-staffing',
  accent: '#34C3B5',
  name: l('خزمەتگوزاری پاککردنەوە و دابینکردنی ستافی بیانی', 'Cleaning Services & Foreign Staffing', 'خدمات التنظيف وتوفير العمالة الأجنبية', 'Temizlik Hizmetleri ve Yabancı Personel'),
  summary: l(
    'تیمی پاککردنەوەی ڕاهێنراو بۆ هەموو جۆرە شوێنێک، و دابینکردنی ستافی بیانی لەگەڵ ڕێکخستنی کارە ئیدارییەکانیان.',
    'Trained cleaning teams for every kind of place, and foreign staff with their paperwork handled for you.',
    'فرق تنظيف مدرّبة لجميع أنواع الأماكن، وتوفير عمالة أجنبية مع تنظيم إجراءاتها الإدارية.',
    'Her tür mekân için eğitimli temizlik ekipleri ve evrak işleri sizin yerinize halledilen yabancı personel.'
  ),
  bullets: [
    l('پاککردنەوەی ڕۆژانە و قووڵ', 'Daily and deep cleaning', 'التنظيف اليومي والعميق', 'Günlük ve detaylı temizlik'),
    l('پاککردنەوەی نەخۆشخانە', 'Hospital cleaning', 'تنظيف المستشفيات', 'Hastane temizliği'),
    l('ستافی بیانی بۆ چەند بوارێک', 'Foreign staff for several roles', 'عمالة أجنبية لعدة مجالات', 'Çeşitli görevler için yabancı personel'),
    l('ڕێکخستنی ڤیزا و ئیقامە', 'Visa and residency arrangements', 'تنظيم التأشيرة والإقامة', 'Vize ve oturum işlemleri'),
  ],
  tagline: l('شوێنێکی پاک و ستافێکی ئامادە، بەبێ سەرئێشە.', 'A clean place and ready staff, without the headache.', 'مكان نظيف وطاقم جاهز، دون عناء.', 'Temiz bir mekân ve hazır personel, baş ağrısı olmadan.'),
  intro: l(
    'تیمێکی ڕاهێنراو بۆ پاکیی شوێنەکەت، و ستافی بیانی کە کارە ئیدارییەکانیان لەسەر ئێمەیە.',
    'A trained team to keep your place clean, and foreign staff whose paperwork we handle.',
    'فريق مدرّب لنظافة مكانك، وعمالة أجنبية نتولى إجراءاتها الإدارية.',
    'Mekânınızı temiz tutacak eğitimli bir ekip ve evrak işlerini bizim hallettiğimiz yabancı personel.'
  ),
  groups: [
    {
      id: 'cleaning',
      title: l('پاککردنەوە', 'Cleaning', 'التنظيف', 'Temizlik'),
      items: [
        { layer: 'daily', text: l('پاککردنەوەی ڕۆژانە و هەفتانە بۆ ئۆفیس، هۆتێل، مۆڵ و بانک', 'Daily and weekly cleaning for offices, hotels, malls and banks', 'تنظيف يومي وأسبوعي للمكاتب والفنادق والمولات والبنوك', 'Ofisler, oteller, AVM\'ler ve bankalar için günlük ve haftalık temizlik') },
        {
          layer: 'hospital',
          text: l(
            'پاککردنەوەی نەخۆشخانە و کلینیک بەپێی پرۆتۆکۆلی پاککردنەوەی میکرۆب',
            'Hospital and clinic cleaning to infection-control protocols',
            'تنظيف المستشفيات والعيادات وفق بروتوكولات مكافحة العدوى',
            'Enfeksiyon kontrol protokollerine göre hastane ve klinik temizliği'
          ),
        },
        { layer: 'deep', text: l('پاککردنەوەی قووڵ دوای بیناسازی و نوژەنکردنەوە', 'Deep cleaning after construction and renovation', 'تنظيف عميق بعد البناء والترميم', 'İnşaat ve renovasyon sonrası detaylı temizlik') },
        { layer: 'glass', text: l('پاککردنەوەی شووشەی بینای بەرز', 'High-rise window cleaning', 'تنظيف زجاج المباني المرتفعة', 'Yüksek binalarda cam temizliği') },
        { layer: 'carpet', text: l('شوشتنی فەرش، قەنەفە و پەردە', 'Carpet, sofa and curtain washing', 'غسيل السجاد والكنب والستائر', 'Halı, koltuk ve perde yıkama') },
        { layer: 'kitchen', text: l('پاککردنەوەی چێشتخانەی ڕێستورانت و هەواکێشەکان', 'Restaurant kitchen and extractor cleaning', 'تنظيف مطابخ المطاعم والشفاطات', 'Restoran mutfağı ve davlumbaz temizliği') },
      ],
    },
    {
      id: 'staffing',
      title: l('دابینکردنی ستافی بیانی', 'Foreign staffing', 'توفير العمالة الأجنبية', 'Yabancı personel'),
      items: [
        { layer: 'cleaners', text: l('کرێکاری پاککردنەوە و خزمەتکار', 'Cleaners and service workers', 'عمال النظافة وعمال الخدمة', 'Temizlik ve hizmet personeli') },
        { layer: 'security', text: l('ئاسایش و پاسەوان', 'Security and guards', 'الأمن والحراسة', 'Güvenlik ve bekçiler') },
        { layer: 'chefs', text: l('چێشتلێنەر و ستافی ڕێستورانت', 'Cooks and restaurant staff', 'الطهاة وطاقم المطاعم', 'Aşçılar ve restoran personeli') },
        { layer: 'tech', text: l('کرێکاری تەکنیکی و یارمەتیدەر', 'Technical workers and assistants', 'العمال الفنيون والمساعدون', 'Teknik işçiler ve yardımcılar') },
        { layer: 'housekeeping', text: l('ستافی هۆتێل (هاوسکیپینگ)', 'Hotel staff (housekeeping)', 'طاقم الفنادق (التدبير الفندقي)', 'Otel personeli (kat hizmetleri)') },
      ],
    },
    {
      id: 'admin',
      title: l('ئەوەی ئێمە بەڕێوەی دەبەین', 'What we take care of', 'ما نتولاه نحن', 'Bizim üstlendiklerimiz'),
      items: [
        { layer: 'hiring', text: l('هەڵبژاردن و چاوپێکەوتنی کارمەند', 'Selecting and interviewing staff', 'اختيار الموظفين ومقابلتهم', 'Personel seçimi ve mülakatlar') },
        { layer: 'visa', text: l('ڕێکخستنی ڤیزا، ئیقامە و مۆڵەتی کار', 'Visas, residency and work permits', 'تنظيم التأشيرات والإقامات وتصاريح العمل', 'Vize, oturum ve çalışma izinleri') },
        { layer: 'housing', text: l('نیشتەجێبوون و گواستنەوە', 'Housing and transport', 'السكن والنقل', 'Konaklama ve ulaşım') },
        { layer: 'payroll', text: l('مووچە و بیمە', 'Salaries and insurance', 'الرواتب والتأمين', 'Maaşlar ve sigorta') },
        {
          layer: 'replace',
          text: l(
            'گۆڕینی کارمەند ئەگەر لە ماوەی تاقیکردنەوەدا گونجاو نەبوو',
            'Replacing a worker who is not a good fit during the trial period',
            'استبدال العامل إذا لم يكن مناسباً خلال فترة التجربة',
            'Deneme süresinde uygun olmayan bir çalışanın değiştirilmesi'
          ),
        },
      ],
    },
  ],
  steps: [
    {
      title: l('ناسینی پێویستی', 'Understanding your needs', 'تحديد الاحتياجات', 'İhtiyaçlarınızı anlamak'),
      text: l('جۆری شوێن، قەبارە و ژمارەی ستافی پێویست دیاری دەکەین.', 'We look at the type of place, its size and how many staff you need.', 'نحدد نوع المكان وحجمه وعدد العمال المطلوب.', 'Mekânın türüne, büyüklüğüne ve kaç personele ihtiyacınız olduğuna bakarız.'),
    },
    {
      title: l('پلانی پاککردنەوە یان پرۆفایلی ستاف', 'Cleaning plan or staff profile', 'خطة التنظيف أو مواصفات العمالة', 'Temizlik planı veya personel profili'),
      text: l('خشتەی پاککردنەوە، یان پرۆفایلی ئەو ستافەی پێویستتە، ئامادە دەکەین.', 'We prepare a cleaning schedule, or the profile of the staff you need.', 'نعدّ جدول التنظيف أو مواصفات العمالة المطلوبة.', 'Bir temizlik programı veya ihtiyaç duyduğunuz personelin profilini hazırlarız.'),
    },
    {
      title: l('هەڵبژاردن و چاوپێکەوتن', 'Selection and interviews', 'الاختيار والمقابلات', 'Seçim ve mülakatlar'),
      text: l('کارمەندەکان هەڵدەبژێرین و چاوپێکەوتنیان لەگەڵ دەکەین.', 'We select and interview the workers.', 'نختار العمال ونقابلهم.', 'Çalışanları seçer ve mülakat yaparız.'),
    },
    {
      title: l('ڤیزا، ئیقامە و نیشتەجێبوون', 'Visa, residency and housing', 'التأشيرة والإقامة والسكن', 'Vize, oturum ve konaklama'),
      text: l('هەموو کارە ئیدارییەکان لەسەر ئێمەیە.', 'All the paperwork is on us.', 'جميع الإجراءات الإدارية علينا.', 'Tüm evrak işleri bize ait.'),
    },
    {
      title: l('دەستپێکردن و سەرپەرشتی', 'Start and supervision', 'البدء والإشراف', 'Başlangıç ve denetim'),
      text: l('تیمەکە دەست بە کار دەکات و ئێمە کوالیتی چاودێری دەکەین.', 'The team starts work and we follow the quality.', 'يبدأ الفريق العمل ونتابع الجودة.', 'Ekip işe başlar, biz de kaliteyi takip ederiz.'),
    },
    {
      title: l('گۆڕین لە کاتی پێویستدا', 'Replacement if needed', 'الاستبدال عند الحاجة', 'Gerekirse değişim'),
      text: l('ئەگەر کارمەندێک لە ماوەی تاقیکردنەوەدا گونجاو نەبوو، دەیگۆڕین.', 'If a worker is not a good fit during the trial period, we replace them.', 'إذا لم يكن العامل مناسباً خلال فترة التجربة، نستبدله.', 'Bir çalışan deneme süresinde uygun olmazsa, onu değiştiririz.'),
    },
  ],
  audience: [
    { icon: 'hotel', label: A.hotel },
    { icon: 'hospital', label: A.hospital },
    { icon: 'restaurant', label: A.restaurant },
    { icon: 'mall', label: A.mall },
    { icon: 'office', label: A.officeCompany },
  ],
  faqs: [
    {
      q: l('پاککردنەوەی بەردەوام بە گرێبەست دەکەن؟', 'Do you offer ongoing cleaning on contract?', 'هل تقدمون تنظيفاً مستمراً بعقد؟', 'Sözleşmeli sürekli temizlik hizmeti sunuyor musunuz?'),
      a: l(
        'بەڵێ؛ پاککردنەوەی ڕۆژانە یان هەفتانە بەپێی پێویستیی شوێنەکەت ڕێک دەخەین.',
        'Yes. We arrange daily or weekly cleaning to suit your place.',
        'نعم؛ ننظم تنظيفاً يومياً أو أسبوعياً حسب حاجة مكانك.',
        'Evet. Mekânınıza uygun günlük veya haftalık temizlik düzenleriz.'
      ),
    },
    {
      q: l('کارە ئیدارییەکانی ستافی بیانی کێ دەیکات؟', 'Who handles the paperwork for foreign staff?', 'من يتولى الإجراءات الإدارية للعمالة الأجنبية؟', 'Yabancı personelin evrak işleriyle kim ilgileniyor?'),
      a: l('ئێمە؛ لە هەڵبژاردنەوە تا ڤیزا، ئیقامە و نیشتەجێبوون.', 'We do, from selection to visas, residency and housing.', 'نحن؛ من الاختيار حتى التأشيرة والإقامة والسكن.', 'Biz ilgileniyoruz; seçimden vizeye, oturuma ve konaklamaya kadar.'),
    },
  ],
  related: ['management-setup', 'construction'],
  sectors: [],
  keywords: [
    'پاککردنەوە', 'خاوێنکردنەوە', 'کرێکار', 'خزمەتکار', 'ستافی بیانی', 'ئاسایش', 'پاسەوان', 'ڤیزا', 'ئیقامە',
    'تنظيف', 'عمالة أجنبية', 'عمالة اجنبية', 'عمال', 'خادمة', 'حراسة', 'إقامة', 'اقامة',
    'cleaning', 'staffing', 'manpower', 'cleaners', 'housekeeping', 'security guards', 'workers', 'visa',
    'temizlik', 'yabancı personel', 'personel', 'işçi', 'temizlikçi', 'güvenlik görevlisi', 'vize', 'oturum izni',
  ],
};

export const services: Service[] = [
  hvacPage,
  constructionPage,
  electricalPage,
  orPage,
  medicalPage,
  itPage,
  managementPage,
  cleaningPage,
];

export const serviceSlugs = services.map((s) => s.slug);
export const getService = (slug: string): Service | undefined => services.find((s) => s.slug === slug);
export const isServiceSlug = (v: unknown): v is ServiceSlug => typeof v === 'string' && serviceSlugs.includes(v as ServiceSlug);

/** Number of every sub-service on a page (shown in the page's title block). */
export const itemCount = (s: Service) => s.groups.reduce((n, g) => n + g.items.length, 0);

/** Drawing layers in the order they first appear on the page. */
export const layerOrder = (s: Service) => Array.from(new Set(s.groups.flatMap((g) => g.items.map((i) => i.layer))));

/* ------------------------------------------------------------------ shared page labels */
export const servicePageText = {
  home: l('سەرەتا', 'Home', 'الرئيسية', 'Ana Sayfa'),
  services: l('خزمەتگوزاریەکان', 'Services', 'الخدمات', 'Hizmetler'),
  field: l('بوار', 'Field', 'المجال', 'Alan'),
  quote: l('داوای نرخ بۆ ئەم بوارە', 'Request a quote for this field', 'اطلب عرض سعر لهذا المجال', 'Bu alan için teklif isteyin'),
  learnMore: l('زیاتر بزانە', 'Learn more', 'اعرف المزيد', 'Daha fazla bilgi'),
  whatWeDo: l('خزمەتگوزارییەکانی ئەم بوارە', 'What this field covers', 'ما يشمله هذا المجال', 'Bu alanın kapsamı'),
  whatWeDoHint: l(
    'بە سکڕۆڵکردن، هێڵکارییەکە بەش بە بەش دروست دەبێت.',
    'Scroll and the drawing builds up, one part at a time.',
    'مرّر لترى المخطط يكتمل جزءاً بعد جزء.',
    'Kaydırdıkça çizim parça parça oluşur.'
  ),
  drawingLabel: l('هێڵکاریی ئەندازیاری بۆ', 'Engineering drawing for', 'مخطط هندسي لـ', 'Mühendislik çizimi:'),
  showing: l('ئێستا دیارکراو:', 'Highlighted:', 'المحدد الآن:', 'Vurgulanan:'),
  process: l('ڕێگای کارکردن', 'How we work', 'كيف نعمل', 'Nasıl çalışıyoruz'),
  processIntro: l(
    'هەر پرۆژەیەک بەم هەنگاوانەدا دەڕوات، تا بزانیت لە هەر قۆناغێکدا چی ڕوودەدات.',
    'Every project follows these steps, so you know what happens at each stage.',
    'يمر كل مشروع بهذه الخطوات، لتعرف ما يحدث في كل مرحلة.',
    'Her proje bu adımları izler; böylece her aşamada ne olacağını bilirsiniz.'
  ),
  step: l('هەنگاوی', 'Step', 'الخطوة', 'Adım'),
  audience: l('کێ سوودی لێ وەردەگرێت', 'Who it is for', 'لمن هذه الخدمة', 'Kimler için'),
  clients: l('کڕیارەکانمان لەم بوارەدا', 'Our clients in this field', 'عملاؤنا في هذا المجال', 'Bu alandaki müşterilerimiz'),
  clientsIntro: l(
    'ئەو شوێنانەی کارمان لەم بوارەدا بۆیان کردووە.',
    'Places where we have delivered work in this field.',
    'أماكن أنجزنا فيها أعمالاً في هذا المجال.',
    'Bu alanda iş teslim ettiğimiz yerler.'
  ),
  allProjects: l('هەموو پرۆژەکان', 'All projects', 'جميع المشاريع', 'Tüm projeler'),
  faq: l('پرسیارە باوەکان', 'Frequently asked questions', 'الأسئلة الشائعة', 'Sıkça sorulan sorular'),
  related: l('بوارە پەیوەندیدارەکان', 'Related fields', 'مجالات ذات صلة', 'İlgili alanlar'),
  ctaTitle: l('پرۆژەکەت باس بکە', 'Tell us about your project', 'حدّثنا عن مشروعك', 'Bize projenizden bahsedin'),
  ctaText: l(
    'فۆرمەکە پڕ بکەرەوە، خزمەتگوزارییەکە پێشوەختە هەڵبژێردراوە. تیمەکەمان بۆ سەردانی شوێن و نرخ پەیوەندیت پێوە دەکات.',
    'Fill in the form; this field is already selected. Our team will contact you about a site visit and a price.',
    'املأ النموذج، وهذه الخدمة محددة مسبقاً. سيتواصل فريقنا معك لزيارة الموقع وتحديد السعر.',
    'Formu doldurun; bu alan zaten seçili. Ekibimiz saha ziyareti ve fiyat için sizinle iletişime geçecek.'
  ),
  ctaButton: l('پرۆژەکەت باس بکە', 'Tell us about your project', 'حدّثنا عن مشروعك', 'Bize projenizden bahsedin'),
  titleBlock: {
    field: l('بوار', 'Field', 'المجال', 'Alan'),
    items: l('خزمەتگوزاری', 'Services', 'خدمة', 'Hizmetler'),
    clients: l('کڕیار', 'Clients', 'عميل', 'Müşteriler'),
    area: l('ناوچە', 'Area', 'المنطقة', 'Bölge'),
    areaValue: l('هەرێمی کوردستان', 'Kurdistan Region', 'إقليم كردستان', 'Kürdistan Bölgesi'),
  },
  orBlock: {
    title: l('پەیوەندی بە هۆڵی نەشتەرگەرییەوە', 'Air for operating rooms', 'الارتباط بغرف العمليات', 'Ameliyathaneler için hava'),
    text: l(
      'لە هۆڵی نەشتەرگەری و کلینروومدا، سیستەمی هەوا بنەمای پاکییە. ئێمە ئەمانە دابین دەکەین:',
      'In operating rooms and cleanrooms, the air system is the basis of cleanliness. We provide:',
      'في غرف العمليات والغرف النظيفة، نظام الهواء هو أساس النظافة. نوفّر:',
      'Ameliyathanelerde ve temiz odalarda hava sistemi temizliğin temelidir. Sunduklarımız:'
    ),
    items: [
      l(
        'فشاری پۆزەتیڤ بۆ هۆڵی نەشتەرگەری، فشاری نێگەتیڤ بۆ ژووری جیاکردنەوەی نەخۆشیی گوازراوە',
        'Positive pressure for operating rooms, negative pressure for infectious isolation rooms',
        'ضغط إيجابي لغرف العمليات وضغط سلبي لغرف عزل الأمراض المعدية',
        'Ameliyathaneler için pozitif basınç, bulaşıcı hastalık izolasyon odaları için negatif basınç'
      ),
      l('ژمارەی گۆڕینی هەوا لە کاتژمێرێکدا (ACH) بەپێی ستاندارد', 'Air changes per hour (ACH) to standard', 'عدد مرات تغيير الهواء في الساعة (ACH) وفق المعايير', 'Standarda uygun saatlik hava değişimi (ACH)'),
      l('سەقفی هەوای یەکڕێڕەو (Laminar Airflow) لەسەر مێزی نەشتەرگەری', 'A laminar airflow ceiling over the operating table', 'سقف تدفق هواء صفائحي (Laminar Airflow) فوق طاولة العمليات', 'Ameliyat masasının üzerinde laminer hava akışlı tavan'),
      l('کۆنترۆڵی پلەی گەرما و شێ بەپێی پێویستیی پزیشکی', 'Temperature and humidity control to medical requirements', 'التحكم في الحرارة والرطوبة وفق المتطلبات الطبية', 'Tıbbi gereksinimlere göre sıcaklık ve nem kontrolü'),
    ],
  },
  proposal: {
    title: l('پێشنیاری HVAC ی KST', 'The KST HVAC proposal', 'عرض التكييف من KST', 'KST HVAC teklifi'),
  },
  solar: {
    title: l('کام سیستەمی سۆلار؟', 'Which solar system?', 'أي نظام شمسي؟', 'Hangi güneş sistemi?'),
    intro: l(
      'سێ جۆری سیستەم هەیە. دوای بینینی شوێنەکەت و بڕی بەکارهێنانی کارەبات، گونجاوترینیان پێشنیار دەکەین.',
      'There are three types. After seeing your site and how much power you use, we recommend the one that fits.',
      'هناك ثلاثة أنواع. بعد معاينة موقعك ومعرفة استهلاكك للكهرباء، نوصي بالأنسب.',
      'Üç türü vardır. Sahanızı ve ne kadar enerji kullandığınızı gördükten sonra size uygun olanı öneririz.'
    ),
    rows: {
      grid: l('بەستراو بە تۆڕی کارەبا', 'Connected to the grid', 'متصل بالشبكة', 'Şebekeye bağlı'),
      battery: l('باتری', 'Batteries', 'بطاريات', 'Batarya'),
      outage: l('لە کاتی بڕانی کارەبادا', 'During a power cut', 'أثناء انقطاع الكهرباء', 'Elektrik kesintisinde'),
      best: l('گونجاو بۆ', 'Best for', 'الأنسب لـ', 'En uygun olduğu yer'),
    },
    yes: l('بەڵێ', 'Yes', 'نعم', 'Evet'),
    no: l('نەخێر', 'No', 'لا', 'Hayır'),
    types: [
      {
        id: 'On-grid',
        grid: true,
        battery: false,
        outage: l('دەوەستێت', 'Switches off', 'يتوقف', 'Kapanır'),
        best: l('کەمکردنەوەی پسوولەی کارەبا', 'Lowering the electricity bill', 'خفض فاتورة الكهرباء', 'Elektrik faturasını düşürmek'),
      },
      {
        id: 'Off-grid',
        grid: false,
        battery: true,
        outage: l('بەردەوام دەبێت', 'Keeps running', 'يستمر بالعمل', 'Çalışmaya devam eder'),
        best: l('شوێنی دوور یان بێ کارەبا', 'Remote sites or places with no power', 'الأماكن البعيدة أو التي بلا كهرباء', 'Uzak sahalar veya elektriği olmayan yerler'),
      },
      {
        id: 'Hybrid',
        grid: true,
        battery: true,
        outage: l('بەردەوام دەبێت', 'Keeps running', 'يستمر بالعمل', 'Çalışmaya devam eder'),
        best: l('ئەو شوێنانەی کارەبایان دەبڕێت', 'Places where the power keeps cutting out', 'الأماكن التي تنقطع فيها الكهرباء', 'Elektriğin sık kesildiği yerler'),
      },
    ],
  },
};
