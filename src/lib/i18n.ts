import type { Lang } from '@/lib/lang-context';

export type L10n = Record<Lang, string>;

export const nav: { id: string; label: L10n }[] = [
  { id: 'home', label: { ku: 'سەرەتا', en: 'Home', ar: 'الرئيسية', tr: 'Ana Sayfa' } },
  { id: 'about', label: { ku: 'دەربارەی ئێمە', en: 'About', ar: 'من نحن', tr: 'Hakkımızda' } },
  { id: 'services', label: { ku: 'خزمەتگوزاریەکان', en: 'Services', ar: 'خدماتنا', tr: 'Hizmetler' } },
  { id: 'proposals', label: { ku: 'پێشنیارەکان', en: 'Proposals', ar: 'العروض', tr: 'Teklifler' } },
  { id: 'clients', label: { ku: 'کڕیارەکان', en: 'Clients', ar: 'عملاؤنا', tr: 'Müşteriler' } },
  { id: 'contact', label: { ku: 'پەیوەندی', en: 'Contact', ar: 'اتصل بنا', tr: 'İletişim' } },
];

export const ui = {
  quote: { ku: 'داوای نرخ بکە', en: 'Request a quote', ar: 'اطلب عرض سعر', tr: 'Teklif isteyin' } as L10n,
  services: { ku: 'خزمەتگوزاریەکان', en: 'Our services', ar: 'خدماتنا', tr: 'Hizmetlerimiz' } as L10n,
  tagline: {
    ku: 'چارەسەری ئەندازیاری تەواو بۆ پرۆژەکانت',
    en: 'Turnkey engineering for buildings that have to work from day one',
    ar: 'حلول هندسية متكاملة لمشاريعك',
    tr: 'İlk günden çalışması gereken binalar için anahtar teslim mühendislik',
  } as L10n,
  heroNote: {
    ku: 'ساردکەرەوە، بیناسازی، کارەبا و سۆلار، هۆڵی نەشتەرگەری، ئامێری پزیشکی، ئایتی، سیستەمی بەڕێوەبردن و ستاف: هەشت بوار، یەک تیم.',
    en: 'HVAC, construction, electrical and solar, operating rooms, medical equipment, IT, management and staffing: eight fields, one team in Erbil.',
    ar: 'التكييف والبناء والكهرباء والطاقة الشمسية وغرف العمليات والأجهزة الطبية وتقنية المعلومات والأنظمة الإدارية والعمالة: ثمانية مجالات وفريق واحد.',
    tr: 'HVAC, inşaat, elektrik ve güneş enerjisi, ameliyathaneler, tıbbi cihazlar, BT, yönetim ve personel: sekiz alan, Erbil\'de tek ekip.',
  } as L10n,
  theme: { ku: 'گۆڕینی دیمەن', en: 'Switch theme', ar: 'تبديل المظهر', tr: 'Temayı değiştir' } as L10n,
  menu: { ku: 'مینیو', en: 'Menu', ar: 'القائمة', tr: 'Menü' } as L10n,
  stats: [
    { value: '8', label: { ku: 'بواری پسپۆڕ', en: 'Specialist fields', ar: 'مجالات متخصصة', tr: 'Uzmanlık alanı' } },
    { value: '100+', label: { ku: 'پرۆژەی تەواوکراو', en: 'Projects completed', ar: 'مشروع منجز', tr: 'Tamamlanan proje' } },
    { value: '15+', label: { ku: 'ساڵی ئەزموون', en: 'Years of experience', ar: 'سنة خبرة', tr: 'Yıllık deneyim' } },
  ] as { value: string; label: L10n }[],
};

export const about = {
  title: { ku: 'کێین و چی دەکەین؟', en: 'One team, from first drawing to handover', ar: 'فريق واحد من التصميم إلى التسليم', tr: 'İlk çizimden teslime kadar tek ekip' } as L10n,
  body: {
    ku: 'تیمی خزمەتگوزاری کوردستان (KST) کۆمپانیایەکی ئەندازیاری و بیناسازی پسپۆڕە کە لە هەولێر، هەرێمی کوردستان دامەزراوە. ئێمە چارەسەری تەواو بۆ پرۆژەی بیناسازی، ئەندازیاری و دامەزراندن دەدەین.',
    en: 'Kurdistan Service Team (KST) is a specialised engineering and construction company based in Erbil, Kurdistan Region. We deliver complete turnkey solutions across specialist sectors, from civil works to smart IT systems.',
    ar: 'تيم خدمة كردستان (KST) شركة هندسية وإنشائية متخصصة مقرها أربيل، إقليم كردستان. نقدم حلولاً متكاملة في قطاعات متخصصة، من الأعمال المدنية إلى أنظمة تكنولوجيا المعلومات الذكية.',
    tr: 'Kurdistan Service Team (KST), Kürdistan Bölgesi\'nin Erbil şehrinde bulunan uzman bir mühendislik ve inşaat şirketidir. İnşaat işlerinden akıllı BT sistemlerine kadar uzmanlık gerektiren sektörlerde eksiksiz anahtar teslim çözümler sunuyoruz.',
  } as L10n,
  pricing: {
    ku: 'نرخەکانمان لەسەر پێکهاتە و تایبەتمەندییەکانی پرۆژەکەت دادەنرێت.',
    en: 'Pricing is set by your project scope and specifications.',
    ar: 'يتم تحديد الأسعار بناءً على نطاق مشروعك ومواصفاته.',
    tr: 'Fiyatlar projenizin kapsamına ve teknik özelliklerine göre belirlenir.',
  } as L10n,
  pillars: [
    {
      title: { ku: 'ئامانجمان', en: 'Mission', ar: 'مهمتنا', tr: 'Misyonumuz' },
      text: { ku: 'دابینکردنی چارەسەری ئەندازیاری تەواو', en: 'Deliver complete engineering solutions', ar: 'تقديم حلول هندسية متكاملة', tr: 'Eksiksiz mühendislik çözümleri sunmak' },
    },
    {
      title: { ku: 'بینینمان', en: 'Vision', ar: 'رؤيتنا', tr: 'Vizyonumuz' },
      text: { ku: 'بوونە کۆمپانیای پێشەنگ لە هەرێم', en: 'The leading engineering company in the region', ar: 'أن نكون الشركة الهندسية الرائدة في المنطقة', tr: 'Bölgenin önde gelen mühendislik şirketi olmak' },
    },
    {
      title: { ku: 'تەواوکاری', en: 'Turnkey', ar: 'تسليم مفتاح', tr: 'Anahtar teslim' },
      text: { ku: 'لە ٠ تا ١٠٠٪ بەرپرسیارێتی تەواو', en: 'Full responsibility from 0 to 100%', ar: 'مسؤولية كاملة من 0 إلى 100%', tr: '%0\'dan %100\'e tam sorumluluk' },
    },
  ] as { title: L10n; text: L10n }[],
  heading: { ku: 'دەربارەی ئێمە', en: 'About us', ar: 'من نحن', tr: 'Hakkımızda' } as L10n,
  whyTitle: { ku: 'بۆچی کڕیاران KST هەڵدەبژێرن', en: 'Why clients choose KST', ar: 'لماذا يختار العملاء KST', tr: 'Müşteriler neden KST\'yi seçiyor' } as L10n,
};

export const servicesSection = {
  title: { ku: 'بواری خزمەتگوزاریەکانمان', en: 'Eight fields, one accountable team', ar: 'ثمانية مجالات وفريق واحد مسؤول', tr: 'Sekiz alan, tek sorumlu ekip' } as L10n,
  intro: {
    ku: 'هەموو بوارەکان لەژێر یەک بەڕێوەبردندان، بۆ ئەوەی پرۆژەکەت بێ دووبارەکاری و بێ جیاوازی لە نێوان پیمانکارەکان تەواو بێت.',
    en: 'Every trade sits under one management, so your project is not split between contractors who never talk to each other.',
    ar: 'جميع التخصصات تحت إدارة واحدة، فلا يتوزع مشروعك بين مقاولين لا يتواصلون.',
    tr: 'Tüm işler tek bir yönetim altında olduğu için projeniz, birbiriyle hiç konuşmayan yükleniciler arasında bölünmez.',
  } as L10n,
  more: { ku: 'زیاتر بزانە', en: 'Learn more', ar: 'اعرف المزيد', tr: 'Daha fazla bilgi' } as L10n,
  hint: {
    ku: 'بە سکڕۆڵکردن ببینە هەر بوارێک لە کوێی بیناکەدا کار دەکات. کلیک لە هەر کارتێک بکە بۆ پەڕەی تەواوی ئەو بوارە.',
    en: 'Scroll to see where each field sits in a building we deliver. Open any card for the full page on that field.',
    ar: 'مرّر لترى موقع كل مجال في المبنى الذي ننفذه، وافتح أي بطاقة لصفحة المجال كاملة.',
    tr: 'Her alanın teslim ettiğimiz bir binada nerede yer aldığını görmek için kaydırın. Bir alanın tam sayfası için herhangi bir kartı açın.',
  } as L10n,
  drawing: {
    ku: 'وێنەی بڕگەی بینایەک کە هەموو بوارەکانی KST نیشان دەدات. ئێستا دیارکراو:',
    en: 'Section drawing of a building showing every KST field. Highlighted:',
    ar: 'مقطع لمبنى يوضح جميع مجالات KST. المحدد الآن:',
    tr: 'Tüm KST alanlarını gösteren bina kesit çizimi. Vurgulanan:',
  } as L10n,
  prefill: { ku: 'داوای نرخم هەیە بۆ:', en: 'I would like a quote for:', ar: 'أرغب في عرض سعر لـ:', tr: 'Şunun için teklif almak istiyorum:' } as L10n,
  menuAll: { ku: 'هەموو بوارەکان لە پەڕەی سەرەکی', en: 'All fields on the home page', ar: 'جميع المجالات في الصفحة الرئيسية', tr: 'Ana sayfadaki tüm alanlar' } as L10n,
};

export const clientsSection = {
  title: { ku: 'پرۆژەکانمان لە سەرتاسەری هەرێمی کوردستان', en: 'Projects we have delivered across Kurdistan Region', ar: 'مشاريع أنجزناها في إقليم كردستان', tr: 'Kürdistan Bölgesi genelinde teslim ettiğimiz projeler' } as L10n,
  label: { ku: 'کڕیارەکانمان', en: 'Our clients', ar: 'عملاؤنا', tr: 'Müşterilerimiz' } as L10n,
  all: { ku: 'هەموو', en: 'All', ar: 'الكل', tr: 'Tümü' } as L10n,
  search: { ku: 'گەڕان بە ناوی کڕیار', en: 'Search by client name', ar: 'ابحث باسم العميل', tr: 'Müşteri adına göre ara' } as L10n,
  showMore: { ku: 'پیشاندانی زیاتر', en: 'Show more', ar: 'عرض المزيد', tr: 'Daha fazla göster' } as L10n,
  empty: { ku: 'هیچ کڕیارێک نەدۆزرایەوە.', en: 'No clients match. Clear the search or choose another filter.', ar: 'لا يوجد عملاء مطابقون. امسح البحث أو اختر تصنيفاً آخر.', tr: 'Eşleşen müşteri yok. Aramayı temizleyin veya başka bir filtre seçin.' } as L10n,
  count: { ku: 'کڕیار', en: 'clients', ar: 'عميل', tr: 'müşteri' } as L10n,
  intro: {
    ku: 'نەخۆشخانە، سەنتەری جوانکاری، هۆتێل، چێشتخانە و دامەزراوەی حکومی. بە بوار فلتەریان بکە یان بە ناو بگەڕێ؛ لە هەر کارتێکەوە دەچیتە پەڕەی ئەو بوارەی کارمان تێدا کردووە.',
    en: 'Hospitals, beauty centres, hotels, restaurants and government offices. Filter by field or search by name; each card links to the fields we worked in there.',
    ar: 'مستشفيات ومراكز تجميل وفنادق ومطاعم ودوائر حكومية. صنّفها حسب المجال أو ابحث بالاسم؛ وكل بطاقة تقودك إلى المجالات التي عملنا فيها.',
    tr: 'Hastaneler, güzellik merkezleri, oteller, restoranlar ve devlet daireleri. Alana göre filtreleyin veya ada göre arayın; her kart orada çalıştığımız alanlara bağlanır.',
  } as L10n,
  works: { ku: 'بوار', en: 'trades', ar: 'تخصصات', tr: 'alan' } as L10n,
};

export const sectorLabels: Record<string, L10n> = {
  Construction: { ku: 'بیناسازی', en: 'Construction', ar: 'البناء', tr: 'İnşaat' },
  Medical: { ku: 'پزیشکی', en: 'Medical', ar: 'طبي', tr: 'Tıbbi' },
  Turnkey: { ku: 'تەواوکاری', en: 'Turnkey', ar: 'تسليم مفتاح', tr: 'Anahtar teslim' },
  Electrical: { ku: 'کارەبا', en: 'Electrical', ar: 'كهرباء', tr: 'Elektrik' },
  IT: { ku: 'ئایتی', en: 'IT', ar: 'تقنية المعلومات', tr: 'BT' },
  HVAC: { ku: 'ئێچ ڤاک (HVAC)', en: 'HVAC', ar: 'التكييف (HVAC)', tr: 'HVAC' },
  Refrigeration: { ku: 'ساردکەرەوە', en: 'Refrigeration', ar: 'التبريد', tr: 'Soğutma' },
  CCTV: { ku: 'کامێرای چاودێری', en: 'CCTV cameras', ar: 'كاميرات المراقبة', tr: 'Güvenlik kameraları' },
  Decoration: { ku: 'دیکۆریشن', en: 'Decoration', ar: 'الديكور', tr: 'Dekorasyon' },
  Ventilation: { ku: 'ئایر فرێش', en: 'Ventilation', ar: 'تهوية', tr: 'Havalandırma' },
  Cleanroom: { ku: 'هۆڵی نەشتەرگەری', en: 'Operating rooms', ar: 'غرف العمليات', tr: 'Ameliyathaneler' },
  Maintenance: { ku: 'چاککردنەوە', en: 'Medical maintenance', ar: 'صيانة طبية', tr: 'Tıbbi bakım' },
  Supervision: { ku: 'سەرپەرشتی', en: 'Supervision', ar: 'إشراف', tr: 'Denetim' },
};

export const contactSection = {
  label: { ku: 'پەیوەندی', en: 'Contact', ar: 'اتصل بنا', tr: 'İletişim' } as L10n,
  title: { ku: 'پەیوەندیمان پێوە بکە', en: 'Tell us about your project', ar: 'حدّثنا عن مشروعك', tr: 'Bize projenizden bahsedin' } as L10n,
  lead: {
    ku: 'پرۆژەکەت وەسف بکە و تیمەکەمان بە نرخ و کاتی جێبەجێکردنەوە پەیوەندیت پێوە دەکات.',
    en: 'Describe what you need and our team will reply with a price and a schedule.',
    ar: 'صف ما تحتاجه وسيرد فريقنا بالسعر والجدول الزمني.',
    tr: 'İhtiyacınızı anlatın, ekibimiz size bir fiyat ve takvimle dönüş yapsın.',
  } as L10n,
  pricingBadge: {
    ku: 'نرخ لەسەر پێکهاتەی پرۆژەکەت دادەنرێت',
    en: 'Pricing is based on project scope and specifications',
    ar: 'الأسعار بناءً على نطاق المشروع',
    tr: 'Fiyatlandırma proje kapsamına ve teknik özelliklere göre yapılır',
  } as L10n,
  address: { ku: 'ناونیشان', en: 'Address', ar: 'العنوان', tr: 'Adres' } as L10n,
  phone: { ku: 'تەلەفۆن', en: 'Phone', ar: 'الهاتف', tr: 'Telefon' } as L10n,
  whatsapp: { ku: 'واتسئەپ', en: 'WhatsApp', ar: 'واتساب', tr: 'WhatsApp' } as L10n,
  whatsappLead: {
    ku: 'ڕاستەوخۆ لە واتسئەپ یان بە ئیمەیڵ نامەمان بۆ بنێرە، یان فۆرمەکە پڕ بکەرەوە.',
    en: 'Message us directly on WhatsApp or by email, or fill in the form.',
    ar: 'راسلنا مباشرة على واتساب أو بالبريد الإلكتروني، أو املأ النموذج.',
    tr: 'Bize doğrudan WhatsApp\'tan veya e-postayla yazın ya da formu doldurun.',
  } as L10n,
  whatsappChat: { ku: 'نامە بنێرە', en: 'Chat now', ar: 'راسلنا الآن', tr: 'Hemen yazın' } as L10n,
  whatsappHello: {
    ku: 'سڵاو KST، دەمەوێت دەربارەی پرۆژەیەک قسە بکەین.',
    en: 'Hello KST, I would like to talk about a project.',
    ar: 'مرحباً KST، أود التحدث عن مشروع.',
    tr: 'Merhaba KST, bir proje hakkında konuşmak istiyorum.',
  } as L10n,
  email: { ku: 'ئیمەیڵ', en: 'Email', ar: 'البريد الإلكتروني', tr: 'E-posta' } as L10n,
  name: { ku: 'ناو', en: 'Full name', ar: 'الاسم', tr: 'Ad soyad' } as L10n,
  company: { ku: 'کۆمپانیا', en: 'Company', ar: 'الشركة', tr: 'Şirket' } as L10n,
  service: { ku: 'خزمەتگوزاری پێویست', en: 'Service needed', ar: 'الخدمة المطلوبة', tr: 'İhtiyaç duyulan hizmet' } as L10n,
  servicePlaceholder: { ku: 'یەکێک هەڵبژێرە', en: 'Choose a service', ar: 'اختر خدمة', tr: 'Bir hizmet seçin' } as L10n,
  message: { ku: 'پەیام', en: 'Project details', ar: 'تفاصيل المشروع', tr: 'Proje ayrıntıları' } as L10n,
  messagePlaceholder: { ku: 'پرۆژەکەت وەسف بکە...', en: 'Location, size, timeline, anything we should know', ar: 'الموقع والحجم والمدة وأي تفاصيل مهمة', tr: 'Konum, büyüklük, zaman planı ve bilmemiz gereken her şey' } as L10n,
  required: { ku: 'پێویستە', en: 'required', ar: 'مطلوب', tr: 'zorunlu' } as L10n,
  send: { ku: 'داواکاری بنێرە', en: 'Send request', ar: 'إرسال الطلب', tr: 'Talebi gönder' } as L10n,
  sending: { ku: 'دەنێردرێت...', en: 'Sending…', ar: 'جارٍ الإرسال…', tr: 'Gönderiliyor…' } as L10n,
  successTitle: { ku: 'سوپاس! داواکارییەکەت وەرگیرا', en: 'Request received', ar: 'تم استلام طلبك', tr: 'Talebiniz alındı' } as L10n,
  successText: {
    ku: 'بەزوویی پەیوەندیت پێوە دەکەین.',
    en: 'Thank you. We will contact you shortly.',
    ar: 'شكراً لك. سنتواصل معك قريباً.',
    tr: 'Teşekkür ederiz. Kısa süre içinde sizinle iletişime geçeceğiz.',
  } as L10n,
  another: { ku: 'داواکاری نوێ', en: 'Send another request', ar: 'طلب جديد', tr: 'Yeni bir talep gönder' } as L10n,
  error: {
    ku: 'داواکارییەکە نەنێردرا. دووبارە هەوڵ بدەرەوە یان لە واتسئەپ نامەمان بۆ بنێرە.',
    en: 'Your request was not sent. Try again, or message us on WhatsApp.',
    ar: 'لم يتم إرسال طلبك. حاول مرة أخرى أو راسلنا على واتساب.',
    tr: 'Talebiniz gönderilemedi. Tekrar deneyin veya bize WhatsApp\'tan yazın.',
  } as L10n,
  mapTitle: { ku: 'شوێنی کۆمپانیا لەسەر نەخشە', en: 'Our location on the map', ar: 'موقعنا على الخريطة', tr: 'Haritadaki konumumuz' } as L10n,
  orReach: { ku: 'یان ڕاستەوخۆ لە واتسئەپ:', en: 'Or on WhatsApp:', ar: 'أو على واتساب:', tr: 'Veya WhatsApp\'tan:' } as L10n,
  invalid: {
    name: { ku: 'تکایە ناوت بنووسە.', en: 'Please enter your name.', ar: 'يرجى إدخال اسمك.', tr: 'Lütfen adınızı girin.' },
    phone: { ku: 'ژمارەیەکی دروست بنووسە (لانیکەم ٧ ژمارە).', en: 'Enter a valid phone number (at least 7 digits).', ar: 'أدخل رقم هاتف صحيحاً (7 أرقام على الأقل).', tr: 'Geçerli bir telefon numarası girin (en az 7 rakam).' },
    email: { ku: 'ئیمەیڵەکە دروست نییە.', en: 'This email address does not look right.', ar: 'عنوان البريد الإلكتروني غير صحيح.', tr: 'Bu e-posta adresi doğru görünmüyor.' },
    service: { ku: 'خزمەتگوزارییەک هەڵبژێرە.', en: 'Choose the service you need.', ar: 'اختر الخدمة المطلوبة.', tr: 'İhtiyacınız olan hizmeti seçin.' },
    message: { ku: 'کەمێک زیاتر دەربارەی پرۆژەکەت بنووسە (لانیکەم ١٠ پیت).', en: 'Tell us a little more (at least 10 characters).', ar: 'اكتب تفاصيل أكثر قليلاً (10 أحرف على الأقل).', tr: 'Biraz daha ayrıntı verin (en az 10 karakter).' },
  } as Record<'name' | 'phone' | 'email' | 'service' | 'message', L10n>,
  privacy: {
    ku: 'زانیارییەکانت تەنیا بۆ وەڵامدانەوەی داواکارییەکەت بەکاردێن.',
    en: 'Your details are used only to reply to your request.',
    ar: 'تُستخدم بياناتك فقط للرد على طلبك.',
    tr: 'Bilgileriniz yalnızca talebinize yanıt vermek için kullanılır.',
  } as L10n,
};

export const fieldsStrip = {
  label: { ku: 'هەشت بوار، یەک تیم', en: 'Eight fields, one team', ar: 'ثمانية مجالات وفريق واحد', tr: 'Sekiz alan, tek ekip' } as L10n,
};

export const footer = {
  blurb: {
    ku: 'پارتنەری متمانەپێکراوی تۆ بۆ چارەسەرە ئەندازیارییە تەواوەکان لە هەرێمی کوردستان.',
    en: 'Your trusted partner for turnkey engineering solutions in Kurdistan Region.',
    ar: 'شريكك الموثوق لحلول الهندسة المتكاملة في إقليم كردستان.',
    tr: 'Kürdistan Bölgesi\'nde anahtar teslim mühendislik çözümleri için güvenilir ortağınız.',
  } as L10n,
  links: { ku: 'بەستەرەکان', en: 'Navigate', ar: 'روابط', tr: 'Gezinme' } as L10n,
  talk: { ku: 'پرۆژەیەکت هەیە؟', en: 'Have a project?', ar: 'لديك مشروع؟', tr: 'Bir projeniz mi var?' } as L10n,
  talkLink: { ku: 'لە واتسئەپ یان فۆرمەکەوە پەیوەندیمان پێوە بکە', en: 'Reach us on WhatsApp or through the form', ar: 'تواصل معنا عبر واتساب أو النموذج', tr: 'Bize WhatsApp\'tan veya form aracılığıyla ulaşın' } as L10n,
  rights: {
    ku: 'هەموو مافەکان پارێزراون.',
    en: 'All rights reserved.',
    ar: 'جميع الحقوق محفوظة.',
    tr: 'Tüm hakları saklıdır.',
  } as L10n,
};
