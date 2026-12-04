/* ==========================================================
   MAE Store - المنتجات والأقسام
   عشان تضيف منتج: انسخ سطر منتج وغيّر بياناته.
   - id: رقم أو اسم فريد
   - cat: واحد من الأقسام تحت
   - price: السعر بالجنيه، old: السعر قبل الخصم (اختياري)
   - badge: "new" أو "sale" أو "best" (اختياري)
   - tone: رقم من 0 لـ 4 بيغيّر لون الرسمة
   ========================================================== */
window.MAE_CATEGORIES = [
  { id: "chargers", ar: "شواحن", en: "Chargers" },
  { id: "cables",   ar: "كابلات", en: "Cables" },
  { id: "power",    ar: "باور بانك", en: "Power banks" },
  { id: "audio",    ar: "سماعات", en: "Audio" },
  { id: "cases",    ar: "جرابات وحماية", en: "Cases & protection" },
  { id: "smart",    ar: "أجهزة ذكية", en: "Smart gear" },
  { id: "holders",  ar: "حوامل", en: "Holders & mounts" }
];

window.MAE_PRODUCTS = [
  {
    id: "ch-65", cat: "chargers", price: 749, old: 899, badge: "best", tone: 0, stock: 24,
    ar: { name: "شاحن حائط GaN سريع 65 وات", desc: "ثلاث مخارج (USB-C × 2 و USB-A) يشحن لابتوب وموبايل في نفس الوقت. حجمه صغير وبيفضل بارد أثناء الشحن." },
    en: { name: "65W GaN Wall Charger", desc: "Three ports (2× USB-C, 1× USB-A) charge a laptop and a phone together. Compact and stays cool while charging." }
  },
  {
    id: "ch-30", cat: "chargers", price: 349, tone: 1, stock: 40,
    ar: { name: "شاحن سريع 30 وات USB-C", desc: "شحن سريع للموبايلات والتابلت. حماية من الحرارة الزايدة والتيار العالي." },
    en: { name: "30W USB-C Fast Charger", desc: "Fast charging for phones and tablets, with protection against overheating and over-current." }
  },
  {
    id: "ch-wl", cat: "chargers", price: 429, old: 520, badge: "sale", tone: 2, stock: 18,
    ar: { name: "قاعدة شحن لاسلكي 15 وات", desc: "ضع الموبايل وهيشحن. يدعم الشحن مع الجراب الرفيع، وفيه مؤشر ضوئي هادي." },
    en: { name: "15W Wireless Charging Pad", desc: "Set your phone down and it charges, even through a slim case. Soft indicator light." }
  },
  {
    id: "cb-c2c", cat: "cables", price: 169, tone: 0, stock: 60,
    ar: { name: "كابل USB-C إلى USB-C مجدول 1 متر", desc: "تغليف نايلون مجدول بيستحمل الثني، ويدعم شحن لحد 60 وات." },
    en: { name: "Braided USB-C to USB-C Cable, 1 m", desc: "Braided nylon that survives constant bending. Supports charging up to 60W." }
  },
  {
    id: "cb-ltn", cat: "cables", price: 199, badge: "new", tone: 3, stock: 35,
    ar: { name: "كابل USB-C إلى Lightning 1 متر", desc: "شحن سريع ونقل بيانات للأجهزة اللي بتستخدم Lightning." },
    en: { name: "USB-C to Lightning Cable, 1 m", desc: "Fast charging and data transfer for Lightning devices." }
  },
  {
    id: "cb-3in1", cat: "cables", price: 229, tone: 4, stock: 28,
    ar: { name: "كابل 3 في 1 (USB-C / Lightning / Micro)", desc: "كابل واحد في الشنطة بدل تلاتة. طوله 1.2 متر." },
    en: { name: "3-in-1 Cable (USB-C / Lightning / Micro)", desc: "One cable in your bag instead of three. 1.2 m long." }
  },
  {
    id: "pw-10", cat: "power", price: 599, badge: "best", tone: 1, stock: 30,
    ar: { name: "باور بانك 10000 مللي أمبير شحن سريع", desc: "يشحن موبايلك من مرتين لتلات مرات. شاشة صغيرة بتعرض النسبة المتبقية." },
    en: { name: "10,000 mAh Fast-Charge Power Bank", desc: "Two to three full phone charges. A small display shows the remaining percentage." }
  },
  {
    id: "pw-20", cat: "power", price: 1099, old: 1290, badge: "sale", tone: 0, stock: 14,
    ar: { name: "باور بانك 20000 مللي أمبير بقدرة 45 وات", desc: "كفاية للموبايل والتابلت وكمان لابتوب خفيف. مناسب للسفر." },
    en: { name: "20,000 mAh 45W Power Bank", desc: "Enough for a phone, a tablet and even a light laptop. Made for travel." }
  },
  {
    id: "au-bud", cat: "audio", price: 899, badge: "new", tone: 2, stock: 22,
    ar: { name: "سماعة بلوتوث لاسلكية مع عزل ضوضاء", desc: "صوت واضح، وبطارية بتكمل 24 ساعة مع علبة الشحن، ومقاومة للعرق." },
    en: { name: "Wireless Earbuds with Noise Reduction", desc: "Clear sound, 24 hours of battery with the case, and sweat resistant." }
  },
  {
    id: "au-neck", cat: "audio", price: 379, tone: 4, stock: 26,
    ar: { name: "سماعة نيك باند بلوتوث للرياضة", desc: "خفيفة وثابتة على الرقبة، مناسبة للجيم والجري." },
    en: { name: "Bluetooth Neckband for Sport", desc: "Light and stable around the neck. Built for the gym and running." }
  },
  {
    id: "au-spk", cat: "audio", price: 649, old: 749, badge: "sale", tone: 1, stock: 12,
    ar: { name: "سماعة بلوتوث محمولة ضد الرذاذ", desc: "صوت عالي ومتوازن في حجم كف اليد، وتشتغل 12 ساعة." },
    en: { name: "Portable Splash-Proof Bluetooth Speaker", desc: "Loud, balanced sound in a palm-sized body. Runs for 12 hours." }
  },
  {
    id: "cs-clear", cat: "cases", price: 149, tone: 2, stock: 80,
    ar: { name: "جراب شفاف مقوّى الأركان", desc: "شفاف ومبيصفرش بسرعة، وأركانه مقوّاة لامتصاص الصدمات." },
    en: { name: "Clear Case with Reinforced Corners", desc: "Stays clear over time. Reinforced corners absorb drops." }
  },
  {
    id: "cs-glass", cat: "cases", price: 99, badge: "best", tone: 0, stock: 100,
    ar: { name: "حماية شاشة زجاج 9H", desc: "زجاج مقوّى ضد الخدوش، وسهل التركيب ومعاه أداة تثبيت." },
    en: { name: "9H Tempered Glass Screen Protector", desc: "Scratch-resistant tempered glass. Easy to apply, installation tray included." }
  },
  {
    id: "cs-lens", cat: "cases", price: 89, tone: 3, stock: 55,
    ar: { name: "حماية عدسة الكاميرا", desc: "طقم حماية لعدسات الكاميرا من الخدوش من غير ما يأثر على جودة الصورة." },
    en: { name: "Camera Lens Protector", desc: "Shields camera lenses from scratches without affecting photo quality." }
  },
  {
    id: "sm-watch", cat: "smart", price: 1499, old: 1799, badge: "sale", tone: 1, stock: 10,
    ar: { name: "ساعة ذكية بشاشة AMOLED", desc: "تتبع النشاط ونبضات القلب والنوم، وإشعارات المكالمات والرسائل، وبطارية تكمل أسبوع." },
    en: { name: "AMOLED Smart Watch", desc: "Tracks activity, heart rate and sleep. Call and message alerts, and a battery that lasts a week." }
  },
  {
    id: "sm-band", cat: "smart", price: 699, badge: "new", tone: 4, stock: 20,
    ar: { name: "سوار لياقة ذكي", desc: "خفيف ومقاوم للماء، بيسجل خطواتك والسعرات وبيهزّ للتنبيهات." },
    en: { name: "Smart Fitness Band", desc: "Light and water resistant. Logs steps and calories and vibrates for alerts." }
  },
  {
    id: "sm-track", cat: "smart", price: 459, tone: 0, stock: 25,
    ar: { name: "جهاز تتبع ذكي للمفاتيح والشنط", desc: "اربطه بالموبايل ولقّي حاجتك بجرس عالي، ويرن موبايلك لو سبت الجهاز." },
    en: { name: "Smart Tracker for Keys and Bags", desc: "Pair it with your phone and ring it to find your things. Alerts you if you walk away from it." }
  },
  {
    id: "hd-car", cat: "holders", price: 249, tone: 2, stock: 45,
    ar: { name: "حامل موبايل للعربية بمغناطيس", desc: "يتثبت على فتحة التكييف بثبات، ومغناطيس قوي بيمسك الموبايل على المطبات." },
    en: { name: "Magnetic Car Phone Mount", desc: "Clips onto the air vent and holds firm. A strong magnet keeps the phone in place over bumps." }
  },
  {
    id: "hd-desk", cat: "holders", price: 199, tone: 3, stock: 38,
    ar: { name: "ستاند مكتب قابل للطي", desc: "ستاند ألومنيوم بيتظبط على أكتر من زاوية، وبيتطوي ويدخل الجيب." },
    en: { name: "Foldable Desk Stand", desc: "Aluminium stand with adjustable angles. Folds flat to fit in a pocket." }
  }
];
