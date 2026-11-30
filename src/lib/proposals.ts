import type { L10n } from '@/lib/i18n';

/*
  KST proposals (HVAC, and Healthcare technical partnership).
  Short versions of the former Zone Service Company documents, rebranded as KST.
  Full original information is kept in docs/PROPOSAL_SOURCE.md.
  Edit wording here. Each text has Kurdish (ku), English (en) and Arabic (ar).
*/

const l = (ku: string, en: string, ar: string, tr: string): L10n => ({ ku, en, ar, tr });

export type ProposalId = 'hvac' | 'healthcare';

export const proposalsSection = {
  title: l('پێشنیارە تەکنیکییەکانمان', 'Two proposals, ready to adapt to your site', 'عرضان فنيان جاهزان لتكييفهما مع موقعك', 'Sahanıza uyarlanmaya hazır iki teklif'),
  intro: l(
    'هەر پێشنیارێک کورتکراوەتەوە تا بزانیت چی وەردەگریت. نرخ و کاتی جێبەجێکردن دوای بینینی شوێنەکە دیاری دەکرێت.',
    'Each proposal is a short outline of what you get. Price and schedule are set after we visit your site.',
    'كل عرض هو ملخص لما ستحصل عليه. يُحدد السعر والجدول الزمني بعد زيارة موقعك.',
    'Her teklif, neler alacağınızın kısa bir özetidir. Fiyat ve takvim sahanızı ziyaret ettikten sonra belirlenir.'
  ),
  tabs: {
    hvac: l('ساردکەرەوە و HVAC', 'HVAC', 'التكييف HVAC', 'HVAC'),
    healthcare: l('نەخۆشخانە و ناوەندە پزیشکییەکان', 'Healthcare facilities', 'المنشآت الصحية', 'Sağlık tesisleri'),
  } as Record<ProposalId, L10n>,
  request: l('داوای ئەم پێشنیارە بکە', 'Request this proposal', 'اطلب هذا العرض', 'Bu teklifi isteyin'),
  more: l('زیاتر دەربارەی:', 'More about', 'المزيد عن', 'Daha fazlası:'),
  requestMessage: {
    hvac: l(
      'داوای پێشنیاری ساردکەرەوە و HVAC دەکەم بۆ ئەم پرۆژەیە:',
      'I would like the HVAC proposal for this project:',
      'أرغب في الحصول على عرض التكييف لهذا المشروع:',
      'Bu proje için HVAC teklifini almak istiyorum:'
    ),
    healthcare: l(
      'داوای پێشنیاری تەکنیکی بۆ ناوەندی تەندروستی دەکەم:',
      'I would like the healthcare technical proposal for this facility:',
      'أرغب في الحصول على العرض الفني لهذه المنشأة الصحية:',
      'Bu tesis için sağlık teknik teklifini almak istiyorum:'
    ),
  } as Record<ProposalId, L10n>,
  scope: l('چی دەگرێتەوە', 'What is included', 'ما يشمله العرض', 'Neler dahil'),
  why: l('بۆچی KST', 'Why KST', 'لماذا KST', 'Neden KST'),
  process: l('ڕێگای کارکردن', 'How a project runs', 'كيف يسير المشروع', 'Bir proje nasıl yürür'),
  quality: l('دڵنیابوون لە کوالیتی و سەلامەتی', 'Quality and safety', 'الجودة والسلامة', 'Kalite ve güvenlik'),
  divisions: l('بەشەکانی خزمەتگوزاری', 'Service areas', 'مجالات الخدمة', 'Hizmet alanları'),
  warranty: l('گەرەنتی درێژکراوە +٤ ساڵ', 'Extended guarantee: +4 years', 'ضمان ممتد: +4 سنوات', 'Uzatılmış garanti: +4 yıl'),
  warrantyIntro: l(
    'چوار ساڵ دەخەینە سەر گەرەنتی کارگە. ئەمە کۆی ماوەی پارێزراوییە.',
    'We add four years of service cover on top of the manufacturer warranty. This is your total protected period.',
    'نضيف أربع سنوات من التغطية الخدمية فوق ضمان المصنع. هذه هي مدة الحماية الإجمالية.',
    'Üretici garantisinin üzerine dört yıl servis güvencesi ekliyoruz. Bu, toplam korunan sürenizdir.'
  ),
  factory: l('گەرەنتی کارگە', 'Factory warranty', 'ضمان المصنع', 'Fabrika garantisi'),
  extension: l('درێژکردنەوەی KST', 'KST extension', 'تمديد KST', 'KST uzatması'),
  total: l('کۆی پارێزراوی', 'Total cover', 'إجمالي التغطية', 'Toplam güvence'),
  years: l('ساڵ', 'years', 'سنوات', 'yıl'),
  year: l('ساڵ', 'year', 'سنة', 'yıl'),
  plans: l('چوار شێوازی هاوکاری', 'Four ways to work with us', 'أربعة أنماط للتعاون', 'Bizimle çalışmanın dört yolu'),
  recommended: l('پێشنیارکراو', 'Recommended', 'موصى به', 'Önerilen'),
  numbers: l('بۆچی متمانەمان پێ بکەیت', 'What this means for you', 'ما يعنيه ذلك لك', 'Bunun sizin için anlamı'),
  note: l(
    'نرخی کۆتایی و ماوەی وەڵامدانەوە دوای گەشتی شوێنەکە دیاری دەکرێن.',
    'Final prices and response times are confirmed after a site walkthrough.',
    'تُحدد الأسعار النهائية وأوقات الاستجابة بعد جولة ميدانية في الموقع.',
    'Nihai fiyatlar ve müdahale süreleri saha incelemesinden sonra kesinleştirilir.'
  ),
};

/* ---------------------------------------------------------------- HVAC */
export const hvac = {
  pitch: l(
    'تەنیا ئامێری سارد دانانێین، سەرمایەکەت دەپارێزین.',
    "We do not only install air conditioning. We protect your investment.",
    'لا نكتفي بتركيب أنظمة التكييف، بل نحمي استثمارك.',
    'Sadece klima kurmuyoruz. Yatırımınızı koruyoruz.'
  ),
  summary: l(
    'بەشی HVAC ی KST خزمەت بە پرۆژەی نیشتەجێبوون، بازرگانی، پیشەسازی و دامەزراوەیی دەکات لە سەرتاسەری هەرێمی کوردستان. یارمەتیی خاوەن پرۆژە دەدەین بۆ ئەوەی پێش بیناسازی و لە درێژایی پرۆژەکەدا بڕیاری دروست بدات.',
    'The KST HVAC team serves residential, commercial, industrial and institutional projects across Kurdistan Region. We help owners make the right HVAC decisions before construction and through the whole project.',
    'يخدم قسم التكييف في KST المشاريع السكنية والتجارية والصناعية والمؤسسية في إقليم كردستان. نساعد المالكين على اتخاذ القرارات الصحيحة قبل البناء وطوال مدة المشروع.',
    'KST HVAC ekibi, Kürdistan Bölgesi genelinde konut, ticari, endüstriyel ve kurumsal projelere hizmet verir. Mülk sahiplerinin inşaattan önce ve proje boyunca doğru HVAC kararlarını vermesine yardımcı oluruz.'
  ),
  scope: [
    {
      title: l('ڕاوێژکاری HVAC', 'HVAC consultancy', 'استشارات التكييف', 'HVAC danışmanlığı'),
      items: [
        l('هەڵبژاردنی ئامێر', 'Equipment selection', 'اختيار المعدات', 'Ekipman seçimi'),
        l('پلاندانانی بودجە', 'Budget planning', 'تخطيط الميزانية', 'Bütçe planlaması'),
        l('بەراوردکردنی براندەکان', 'Brand comparison', 'مقارنة العلامات التجارية', 'Marka karşılaştırması'),
        l('هەڵسەنگاندنی بارستایی کار', 'Load assessment', 'تقدير الأحمال', 'Yük değerlendirmesi'),
        l('ڕاسپاردە بۆ کەمکردنەوەی بەکارهێنانی وزە', 'Energy-efficiency advice', 'توصيات كفاءة الطاقة', 'Enerji verimliliği danışmanlığı'),
        l('ڕاوێژی تەکنیکی', 'Technical consultation', 'استشارة فنية', 'Teknik danışmanlık'),
      ],
    },
    {
      title: l('دابینکردنی ئامێر', 'Equipment supply', 'توريد المعدات', 'Ekipman tedariki'),
      items: [
        l('پێداویستییەکانی پرۆژە', 'Project requirements', 'متطلبات المشروع', 'Proje gereksinimleri'),
        l('بودجە', 'Budget', 'الميزانية', 'Bütçe'),
        l('متمانەپێکراوی ئامێر', 'Reliability', 'الموثوقية', 'Güvenilirlik'),
        l('بەردەستبوونی پارچەی یەدەگ', 'Spare parts availability', 'توفر قطع الغيار', 'Yedek parça bulunabilirliği'),
        l('تۆڕی پشتگیری ناوخۆیی', 'Local support network', 'شبكة دعم محلية', 'Yerel destek ağı'),
      ],
    },
    {
      title: l('دامەزراندن', 'Installation', 'التركيب', 'Kurulum'),
      items: [
        l('سیستەمی VRF / VRV', 'VRF / VRV systems', 'أنظمة VRF / VRV', 'VRF / VRV sistemleri'),
        l('سیستەمی دەکت', 'Ducted systems', 'الأنظمة المجرّاة', 'Kanallı sistemler'),
        l('سپلیت و پاکێج یونت', 'Split and package units', 'وحدات سبليت وباكج', 'Split ve paket üniteler'),
        l('ڤێنتیلەیشن و ئایر فرێش', 'Ventilation and fresh air', 'التهوية والهواء النقي', 'Havalandırma ve taze hava'),
        l('سیستەمی هەواکێشان', 'Exhaust systems', 'أنظمة الشفط', 'Egzoz sistemleri'),
        l('بۆڕی گاز و ئاوەڕۆ', 'Refrigerant piping and drainage', 'أنابيب الغاز والصرف', 'Soğutucu akışkan boruları ve drenaj'),
      ],
    },
    {
      title: l('تاقیکردنەوە و دەستپێکردن', 'Testing and commissioning', 'الاختبار والتشغيل', 'Test ve devreye alma'),
      items: [
        l('تاقیکردنەوەی کارایی', 'Performance testing', 'اختبار الأداء', 'Performans testi'),
        l('تاقیکردنەوەی گوشار', 'Pressure testing', 'اختبار الضغط', 'Basınç testi'),
        l('هاوسەنگکردنی هەوا', 'Air balancing', 'موازنة الهواء', 'Hava dengeleme'),
        l('پشتڕاستکردنەوەی سیستەم', 'System verification', 'التحقق من النظام', 'Sistem doğrulaması'),
        l('ڕادەستکردن بە کڕیار', 'Client handover', 'التسليم للعميل', 'Müşteriye teslim'),
      ],
    },
  ] as { title: L10n; items: L10n[] }[],
  why: [
    {
      title: l('ڕاسپاردە لەسەر ئەزموونی کاری', 'Advice from field experience', 'توصيات من الخبرة الميدانية', 'Saha deneyimine dayalı tavsiye'),
      text: l('بەپێی ئەزموونی ڕاستەقینە ڕێنمایی دەکەین، نەک ڕیکلامی کۆمپانیا.', 'We recommend what works on site, not what the brochure claims.', 'نوصي بما ينجح في الموقع، لا بما تدّعيه الكتيبات.', 'Broşürün iddia ettiğini değil, sahada işe yarayanı öneririz.'),
    },
    {
      title: l('هەڵبژاردنی سەربەخۆی ئامێر', 'Independent equipment choice', 'اختيار مستقل للمعدات', 'Bağımsız ekipman seçimi'),
      text: l('ئەوەی بۆ تۆ باشترە پێشنیار دەکەین، نەک براندێکی دیاریکراو.', 'We pick what is best for you, not one manufacturer.', 'نختار الأفضل لك، لا علامة تجارية بعينها.', 'Tek bir üreticiyi değil, sizin için en iyisini seçeriz.'),
    },
    {
      title: l('بەرپرسیارێتی درێژخایەن', 'Long-term accountability', 'مسؤولية طويلة الأمد', 'Uzun vadeli sorumluluk'),
      text: l('لەپشت ڕاسپاردە و کاری دامەزراندنەکانمانەوە وەستاوین.', 'We stand behind our recommendations and our installation work.', 'نقف خلف توصياتنا وأعمال التركيب.', 'Önerilerimizin ve kurulum işimizin arkasında dururuz.'),
    },
    {
      title: l('پشتگیری درێژکراو', 'Extended support', 'دعم ممتد', 'Uzatılmış destek'),
      text: l('تا چوار ساڵ دوای تەواوبوونی گەرەنتی سەرەکی، پشتگیری تەکنیکی بەردەوام دەبێت.', 'Technical support continues for up to four years after the original warranty ends.', 'يستمر الدعم الفني حتى أربع سنوات بعد انتهاء الضمان الأصلي.', 'Teknik destek, orijinal garanti sona erdikten sonra dört yıla kadar devam eder.'),
    },
    {
      title: l('کەمکردنەوەی مەترسی', 'Less risk', 'مخاطر أقل', 'Daha az risk'),
      text: l('دەتپارێزین لە ئامێری زۆر گەورە، بەکارهێنانی زۆری کارەبا، خراپبوونی بەردەوام و تێچووی زۆری چاککردنەوە.', 'You avoid oversized systems, high power bills, repeated breakdowns and heavy maintenance costs.', 'تتجنب الأنظمة المبالغ في حجمها وفواتير الكهرباء المرتفعة والأعطال المتكررة وتكاليف الصيانة الثقيلة.', 'Gereğinden büyük sistemlerden, yüksek elektrik faturalarından, tekrarlayan arızalardan ve ağır bakım maliyetlerinden kaçınırsınız.'),
    },
  ] as { title: L10n; text: L10n }[],
  steps: [
    l('ڕاوێژ لەگەڵ کڕیار', 'Client consultation', 'استشارة العميل', 'Müşteri görüşmesi'),
    l('هەڵسەنگاندنی تەکنیکی', 'Technical evaluation', 'التقييم الفني', 'Teknik değerlendirme'),
    l('پێشنیاری ئامێر', 'Equipment recommendation', 'توصية المعدات', 'Ekipman önerisi'),
    l('کڕین و دابینکردن', 'Procurement', 'الشراء', 'Satın alma'),
    l('دامەزراندن', 'Installation', 'التركيب', 'Kurulum'),
    l('تاقیکردنەوە و دەستپێکردن', 'Testing and commissioning', 'الاختبار والتشغيل', 'Test ve devreye alma'),
    l('ڕادەستکردن', 'Handover', 'التسليم', 'Teslim'),
    l('پشتگیری بەردەوام', 'Ongoing support', 'الدعم المستمر', 'Sürekli destek'),
  ] as L10n[],
  quality: [
    l('پشکنینی کەرەستە', 'Material inspection', 'فحص المواد', 'Malzeme kontrolü'),
    l('سەرپەرشتی دامەزراندن', 'Installation supervision', 'الإشراف على التركيب', 'Kurulum denetimi'),
    l('پشتڕاستکردنەوەی کارایی', 'Performance verification', 'التحقق من الأداء', 'Performans doğrulaması'),
    l('تاقیکردنەوە و دەستپێکردن', 'Testing and commissioning', 'الاختبار والتشغيل', 'Test ve devreye alma'),
    l('پەسەندکردنی کۆتایی کوالیتی', 'Final quality approval', 'الاعتماد النهائي للجودة', 'Nihai kalite onayı'),
  ] as L10n[],
  safety: l(
    'پێوەرەکانی سەلامەتی کار و پابەندبوون بە مەرجەکانی پرۆژە.',
    'Safe working practices and compliance with project requirements.',
    'ممارسات عمل آمنة والالتزام بمتطلبات المشروع.',
    'Güvenli çalışma uygulamaları ve proje gereksinimlerine uygunluk.'
  ),
  commitment: l(
    'ئەگەر لە ئامێرێک کە ئێمە پێشنیارمان کردووە و دابینمان کردووە کێشەی کارایی دروست بوو، تیمەکەمان بە ناوی تۆوە پشکنین، ڕێکارەکانی گەرەنتی، پێداچوونەوەی تەکنیکی و چاککردنەوە ڕێکدەخات.',
    'If a problem comes up with equipment we recommended and supplied, our team coordinates the inspections, warranty process, technical review and fix on your behalf.',
    'إذا ظهرت مشكلة في معدات أوصينا بها وقمنا بتوريدها، ينسّق فريقنا الفحوصات وإجراءات الضمان والمراجعة الفنية والإصلاح نيابةً عنك.',
    'Önerdiğimiz ve tedarik ettiğimiz bir ekipmanda sorun çıkarsa, ekibimiz sizin adınıza incelemeleri, garanti sürecini, teknik değerlendirmeyi ve onarımı koordine eder.'
  ),
};

/* ---------------------------------------------------------- Healthcare */
export const healthcare = {
  pitch: l(
    'هیچ هەڵەیەک قبوڵ ناکرێت: هەوای پاک و وەڵامدانەوەی خێرا لە کاتی نائاسایی.',
    'No tolerance for failure: clean air and fast response in an emergency.',
    'لا مجال للخطأ: هواء نقي واستجابة سريعة في حالات الطوارئ.',
    'Arızaya tahammül yok: temiz hava ve acil durumda hızlı müdahale.'
  ),
  summary: l(
    'لە نەخۆشخانە و ناوەندی پزیشکی، وەستانی ئامێر ڕاستەوخۆ کاریگەری لەسەر نەخۆش هەیە. ئێمە هاوبەشی تەکنیکی بەردەوام دەبین: ساردکەرەوە، کارەبا، ئامێری پزیشکی و کڕینی ئامێر لەژێر بەرپرسیارێتی یەک تیمدا.',
    'In a hospital or clinic, a stopped machine affects patients directly. We work as a continuing technical partner: HVAC, electrical, medical device repair and equipment purchasing under one accountable team.',
    'في المستشفى أو العيادة، يؤثر توقف الجهاز مباشرة على المرضى. نعمل كشريك فني مستمر: التكييف والكهرباء وإصلاح الأجهزة الطبية وشراء المعدات تحت مسؤولية فريق واحد.',
    'Bir hastanede veya klinikte duran bir makine hastaları doğrudan etkiler. Sürekli bir teknik ortak olarak çalışırız: HVAC, elektrik, tıbbi cihaz onarımı ve ekipman satın alma tek bir sorumlu ekip altında.'
  ),
  approach: l(
    'پێش ئەوەی کێشە ببێتە زیان، دەیدۆزینەوە: تۆمارکردنی کارکردنی ئامێر و تاقیکردنەوەی تەکنیکی بۆ دیاریکردنی داڕزان، تکان و گۆڕانی هاوسەنگی هەوا.',
    'We find faults before they turn into damage, using performance records and technical tests to spot wear, small leaks and air-balance shifts early.',
    'نكتشف الأعطال قبل أن تتحول إلى ضرر، عبر سجلات الأداء والاختبارات الفنية لرصد التآكل والتسربات الصغيرة واختلال توازن الهواء مبكراً.',
    'Performans kayıtları ve teknik testlerle aşınmayı, küçük sızıntıları ve hava dengesindeki kaymaları erkenden tespit ederek arızaları hasara dönüşmeden buluruz.'
  ),
  divisions: [
    {
      title: l('ساردکەرەوەی پزیشکی و هەوای پاک', 'Medical HVAC and clean air', 'تكييف طبي وهواء نقي', 'Tıbbi HVAC ve temiz hava'),
      text: l(
        'چیلەر، VRF و AHU لەگەڵ هاوسەنگی گوشار، پشکنینی فلتەری HEPA و سیستەمی پاککردنەوەی هەوا بۆ هۆڵی نەشتەرگەری، ICU و بەشەکان.',
        'Chillers, VRF and AHUs with pressure balancing, HEPA filter checks and air-cleaning loops for operating theatres, ICUs and wards.',
        'مبردات ونظام VRF ووحدات معالجة الهواء مع موازنة الضغط وفحص فلاتر HEPA وأنظمة تنقية الهواء لغرف العمليات والعناية المركزة والأجنحة.',
        'Ameliyathaneler, yoğun bakımlar ve servisler için basınç dengelemeli chiller, VRF ve AHU\'lar, HEPA filtre kontrolleri ve hava temizleme döngüleri.'
      ),
    },
    {
      title: l('کارەبای پێویست و وزەی ژیان', 'Critical electrical and life-safety power', 'كهرباء حرجة وطاقة السلامة', 'Kritik elektrik ve hayati güvenlik enerjisi'),
      text: l(
        'پشکنینی بەردەوامی تابلۆی سەرەکی و لاوەکی، وێنەی گەرمی، پاراستن لە تێپەڕینی کارەبا و پشکنینی گۆڕینی خۆکاری بۆ جەنەرەیتەر.',
        'Regular checks of main and sub panels with thermal imaging, surge protection and automatic generator changeover tests.',
        'فحص دوري للوحات الرئيسية والفرعية بالتصوير الحراري، وحماية من الصدمات الكهربائية، واختبارات التحويل الآلي للمولد.',
        'Termal görüntüleme ile ana ve tali panoların düzenli kontrolü, aşırı gerilim koruması ve otomatik jeneratör geçiş testleri.'
      ),
    },
    {
      title: l('چاککردنەوەی بۆردی ئامێری پزیشکی', 'Medical device board repair', 'إصلاح لوحات الأجهزة الطبية', 'Tıbbi cihaz kartı onarımı'),
      text: l(
        'چاککردنەوەی پارچە و بۆرد بە جیاتی گۆڕینی تەواوی مۆدیوڵ. تێچوو تا ٧٠٪ کەمتر دەبێت بەراورد بە نرخی گۆڕینی مۆدیوڵی کارگە.',
        'We repair boards and components instead of swapping whole modules, at up to 70% less than the manufacturer module price.',
        'نصلح اللوحات والمكونات بدلاً من استبدال الوحدة كاملة، بتكلفة أقل حتى 70% من سعر وحدة المصنع.',
        'Modüllerin tamamını değiştirmek yerine kartları ve bileşenleri onarırız; üreticinin modül fiyatından %70\'e varan oranda daha ucuza.'
      ),
    },
    {
      title: l('کڕینی ئامێر بە شێوازێکی بێلایەن', 'Independent equipment purchasing', 'شراء معدات بشكل مستقل', 'Bağımsız ekipman satın alma'),
      text: l(
        'هەڵسەنگاندنی گونجاوی توانا، هەڵبژاردنی ئامێر لەسەر بنەمای بەرگەگرتن، و دابینکردن لە تۆڕی کارگە بۆ نرخی باشتر.',
        'We size equipment to your building, choose by proven durability and source through factory supply networks for better prices.',
        'نحدد حجم المعدات بما يناسب مبناك، ونختار حسب المتانة المثبتة، ونورّد عبر شبكات المصانع لأسعار أفضل.',
        'Ekipmanı binanıza göre boyutlandırır, kanıtlanmış dayanıklılığa göre seçer ve daha iyi fiyatlar için fabrika tedarik ağları üzerinden temin ederiz.'
      ),
    },
    {
      title: l('گەرەنتی درێژکراو +٤ ساڵ', 'Extended guarantee, +4 years', 'ضمان ممتد +4 سنوات', 'Uzatılmış garanti, +4 yıl'),
      text: l(
        'چوار ساڵ دەخەینە سەر گەرەنتی کارگە، بۆ پشکنین، هاتنی خێرا بۆ شوێن و چاککردنەوە.',
        'Four extra years on top of the factory warranty, covering diagnostics, emergency site visits and repair.',
        'أربع سنوات إضافية فوق ضمان المصنع، تشمل التشخيص والزيارات الطارئة والإصلاح.',
        'Fabrika garantisinin üzerine dört ek yıl; arıza tespiti, acil saha ziyaretleri ve onarımı kapsar.'
      ),
    },
    {
      title: l('پاڵپشتی لە بەرامبەر دابینکەر', 'Supplier advocacy', 'الدفاع عن حقوقك أمام المورد', 'Tedarikçi karşısında savunuculuk'),
      text: l(
        'پێش واژووکردن گرێبەستی دابینکەر دەخوێنینەوە، و ئەگەر داواکارییەکی گەرەنتی ڕەت بکرێتەوە، ئێمە لەگەڵ دابینکەر ڕێکدەکەوین.',
        'We read supplier contracts before you sign, and if a valid warranty claim is refused, we handle it with the supplier.',
        'نراجع عقود الموردين قبل التوقيع، وإذا رُفضت مطالبة ضمان صحيحة، نتولى معالجتها مع المورد.',
        'Tedarikçi sözleşmelerini siz imzalamadan önce okuruz; geçerli bir garanti talebi reddedilirse, tedarikçiyle biz ilgileniriz.'
      ),
    },
  ] as { title: L10n; text: L10n }[],
  warrantyRows: [1, 2, 3, 5, 7],
  warrantyExtra: 4,
  plans: [
    {
      id: 'A',
      title: l('پاراستنی پێشوەختە', 'Predictive Preservation', 'الصيانة الاستباقية', 'Öngörücü Koruma'),
      sub: l('چاودێری خشتەکراو بۆ ئەو ئامێرانەی ئێستا هەن', 'Scheduled maintenance for existing equipment', 'صيانة مجدولة للمعدات القائمة', 'Mevcut ekipman için planlı bakım'),
      items: [
        l('پشکنینی مانگانە بۆ ساردکەرەوە، فلتەر و کارەبای سەرەکی', 'Monthly checks of HVAC, filtration pressure and core power', 'فحص شهري للتكييف وضغط الفلاتر والكهرباء الأساسية', 'HVAC, filtrasyon basıncı ve ana enerji sisteminin aylık kontrolü'),
        l('ڕاپۆرتی دیجیتاڵی دوای هەر سەردانێک', 'A digital report after every visit', 'تقرير رقمي بعد كل زيارة', 'Her ziyaretten sonra dijital rapor'),
        l('کرێی کاری ئاسایی داپۆشراوە، پارچە بە نرخی ڕاستەقینە بێ قازانج', 'Regular labour covered, parts at exact cost with 0% markup', 'أجور العمل العادية مشمولة، والقطع بسعر التكلفة دون أي هامش ربح', 'Olağan işçilik dahil, parçalar %0 kâr ile tam maliyetine'),
      ],
    },
    {
      id: 'B',
      title: l('هاوبەشی ئەولەویەتدار', 'Priority Partnership', 'شراكة الأولوية', 'Öncelikli Ortaklık'),
      sub: l('هەموو شتەکانی A لەگەڵ وەڵامدانەوەی خێراتر', 'Everything in A with faster response', 'كل ما في A مع استجابة أسرع', 'A paketindeki her şey, daha hızlı müdahale ile'),
      recommended: true,
      items: [
        l('وەڵامدانەوەی دەستبەجێ بۆ کێشە هەستیارەکان لە ماوەی ٣ کاتژمێر، بە گرێبەست', 'Urgent faults answered within 3 hours, written into the contract', 'الاستجابة للأعطال الحرجة خلال 3 ساعات، بموجب العقد', 'Acil arızalara 3 saat içinde yanıt, sözleşmeye yazılı'),
        l('کارە قورسەکان تەنیا لە شەودا، بۆ ئەوەی نەخۆش و بەشەکان تێک نەچن', 'Heavy work only at night so patients and wards are not disturbed', 'الأعمال الثقيلة ليلاً فقط حتى لا يتأثر المرضى والأقسام', 'Ağır işler yalnızca gece yapılır; hastalar ve servisler rahatsız edilmez'),
        l('شیکاری گەرمی، پشکنینی ئەلترا سۆنیک و پێشبینی چارەکانە بۆ بارودۆخی ئامێرەکان', 'Thermal analysis, ultrasonic checks and quarterly equipment trend reports', 'تحليل حراري وفحص بالموجات فوق الصوتية وتقارير ربع سنوية لحالة المعدات', 'Termal analiz, ultrasonik kontroller ve üç aylık ekipman eğilim raporları'),
      ],
    },
    {
      id: 'C',
      title: l('بەڕێوەبردنی تەواوی تەکنیکی', 'Full technical outsourcing', 'إدارة فنية كاملة', 'Tam teknik dış kaynak'),
      sub: l('KST بەشی تەکنیکیی ناوەندەکەت وەردەگرێت', 'KST runs your technical department', 'تتولى KST القسم الفني في منشأتك', 'Teknik departmanınızı KST yönetir'),
      items: [
        l('بەرپرسیارێتی تەواو بۆ ساردکەرەوە، کارەبای قورس و ئامێری تایبەت', 'Full ownership of HVAC, heavy electrical and specialist equipment', 'مسؤولية كاملة عن التكييف والكهرباء الثقيلة والمعدات المتخصصة', 'HVAC, ağır elektrik ve uzman ekipmanların tam sorumluluğu'),
        l('نرخی مانگانە یان ساڵانەی جێگیر، بێ فاتورەی نائاسایی', 'A fixed monthly or yearly fee with no surprise emergency invoices', 'رسوم شهرية أو سنوية ثابتة دون فواتير طارئة مفاجئة', 'Sürpriz acil durum faturası olmadan sabit aylık veya yıllık ücret'),
        l('پێویستت بە دامەزراندنی تەکنیکار و ڕاهێنانیان نامێنێت', 'No need to hire or train your own technicians', 'لا حاجة لتعيين فنيين أو تدريبهم', 'Kendi teknisyenlerinizi işe alma veya eğitme ihtiyacı yok'),
      ],
    },
    {
      id: 'D',
      title: l('کڕین، دامەزراندن و پاراستن', 'Buy, install and protect', 'الشراء والتركيب والحماية', 'Satın al, kur ve koru'),
      sub: l('لە ڕاوێژەوە تا گەرەنتی درێژکراو', 'From consulting to the extended guarantee', 'من الاستشارة إلى الضمان الممتد', 'Danışmanlıktan uzatılmış garantiye'),
      items: [
        l('پێداچوونەوەی ئەندازیاری و هەڵسەنگاندنی سەربەخۆی براندەکان', 'Engineering review and independent brand comparison', 'مراجعة هندسية ومقارنة مستقلة للعلامات التجارية', 'Mühendislik incelemesi ve bağımsız marka karşılaştırması'),
        l('دابینکردن لە تۆڕی کارگە بۆ کەمکردنەوەی تێچووی کڕین', 'Supply through factory networks to lower purchase cost', 'التوريد عبر شبكات المصانع لخفض تكلفة الشراء', 'Satın alma maliyetini düşürmek için fabrika ağları üzerinden tedarik'),
        l('دامەزراندن بە تیمی خۆمان، چالاککردنی گەرەنتی +٤ ساڵ و پێداچوونەوەی گرێبەست', 'Installation by our own crews, +4 year guarantee activation and contract review', 'تركيب بفرقنا، وتفعيل ضمان +4 سنوات ومراجعة العقود', 'Kendi ekiplerimizle kurulum, +4 yıl garanti aktivasyonu ve sözleşme incelemesi'),
      ],
    },
  ] as { id: string; title: L10n; sub: L10n; items: L10n[]; recommended?: boolean }[],
  numbers: [
    {
      value: '9+',
      title: l('ساڵ داتای کاری', 'Years of field data', 'سنوات من البيانات الميدانية', 'Yılların saha verisi'),
      text: l('دەزانین کام بەستەر و ڕێلە و سیلەکان دوای ساڵانی بەکارهێنان تێک دەچن، و چێکلیستەکانمان لەسەر ئەوە دروست کراون.', 'We know which connections, relays and seals fail after years of heavy use, and build our checklists around them.', 'نعرف أي الوصلات والمرحّلات والأختام تتعطل بعد سنوات من الاستخدام الكثيف، ونبني قوائم الفحص حولها.', 'Yıllarca yoğun kullanımdan sonra hangi bağlantıların, rölelerin ve contaların arızalandığını biliyor, kontrol listelerimizi bunlara göre hazırlıyoruz.'),
    },
    {
      value: '+4',
      title: l('ساڵ خزمەتگوزاری زیادە', 'Extra service years', 'سنوات خدمة إضافية', 'Ek servis yılı'),
      text: l('لەسەر گەرەنتی کارگە زیاد دەکرێت.', 'Added on top of the manufacturer warranty.', 'تُضاف فوق ضمان المصنع.', 'Üretici garantisinin üzerine eklenir.'),
    },
    {
      value: '2x',
      title: l('کەمکردنەوەی تێچوو دوو جار', 'Savings twice', 'توفير مضاعف', 'İki kez tasarruf'),
      text: l('جارێک لە کڕینی ئامێر، جارێک لە تێچووی خراپبوون.', 'Once on equipment purchase, again on breakdown costs.', 'مرة عند شراء المعدات ومرة في تكاليف الأعطال.', 'Bir kez ekipman alımında, bir kez de arıza maliyetlerinde.'),
    },
    {
      value: '0',
      title: l('پیمانکاری لاوەکی', 'Subcontractors', 'مقاولو الباطن', 'Taşeron'),
      text: l('هەمان تیمی ڕاهێنراو هەمیشە کار لەسەر ئامێرەکانت دەکات.', 'The same trained team works on your equipment every time.', 'الفريق المدرَّب نفسه يعمل على معداتك في كل مرة.', 'Ekipmanınız üzerinde her seferinde aynı eğitimli ekip çalışır.'),
    },
  ] as { value: string; title: L10n; text: L10n }[],
};
