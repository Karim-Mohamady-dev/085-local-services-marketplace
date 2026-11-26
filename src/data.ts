export type Item = {
  id: string; cat: string; icon: string; price: number; priceNoteEn: string; priceNoteAr: string;
  rating: number; reviews: number; locationEn: string; locationAr: string;
  titleEn: string; titleAr: string; descEn: string; descAr: string; detailEn: string; detailAr: string;
  metaEn: string; metaAr: string; tagEn?: string; tagAr?: string; date?: string; providerEn?: string; providerAr?: string;
}

export const PROJECT = { slug: "085-local-services-marketplace", accent: "#0f766e", tint: "#e6f4f1", icon: "wrench", kind: "services" as 'assets' | 'services' | 'realestate' | 'events' | 'restaurants' }

export const CATEGORIES = [
  { id: "cleaning", icon: "sparkle", labelEn: "Cleaning", labelAr: "تنظيف" },
  { id: "repairs", icon: "wrench", labelEn: "Repairs", labelAr: "إصلاحات" },
  { id: "tutoring", icon: "grad", labelEn: "Tutoring", labelAr: "دروس" },
  { id: "design", icon: "paint", labelEn: "Design", labelAr: "تصميم" },
] as const

export const PRICE_BANDS = [
  { id: "under30", min: 0, max: 29.99, labelEn: "Under $30", labelAr: "أقل من 30 دولاراً" },
  { id: "30to60", min: 30, max: 60, labelEn: "$30 to $60", labelAr: "من 30 إلى 60 دولاراً" },
  { id: "over60", min: 60.01, max: 100000, labelEn: "Over $60", labelAr: "أكثر من 60 دولاراً" },
] as const

export const ITEMS: Item[] = [
  {
    id: "s1", cat: "cleaning", icon: "sparkle", price: 28.5, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.8, reviews: 93, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Home deep cleaning", titleAr: "تنظيف منازل عميق", descEn: "A full deep clean for flats and houses, kitchen and bathrooms included.", descAr: "تنظيف عميق كامل للشقق والمنازل يشمل المطبخ والحمامات.",
    detailEn: "Two cleaners, own supplies, three to five hours depending on size. Sample reviews mention careful work in kitchens.", detailAr: "عاملا نظافة ومستلزمات خاصة وثلاث إلى خمس ساعات حسب الحجم. المراجعات التجريبية تذكر عملاً دقيقاً في المطابخ.", metaEn: "2 cleaners, own supplies", metaAr: "عاملا نظافة، مستلزمات خاصة",
    tagEn: "Top rated", tagAr: "الأعلى تقييماً",
    providerEn: "Layla Haddad", providerAr: "ليلى حداد",
  },
  {
    id: "s2", cat: "repairs", icon: "wrench", price: 45.0, priceNoteEn: "per visit", priceNoteAr: "per visit",
    rating: 4.7, reviews: 118, locationEn: "Riverside", locationAr: "حي النهر",
    titleEn: "Plumbing repairs", titleAr: "إصلاحات سباكة", descEn: "Leak fixes, tap replacement and blocked drain clearing for homes.", descAr: "إصلاح التسربات واستبدال الصنابير وتسليك المصارف للمنازل.",
    detailEn: "Call out within the listed area, parts quoted separately. Sample reviews mention tidy work.", detailAr: "زيارة داخل المنطقة المذكورة وقطع الغيار تُسعّر بشكل منفصل. المراجعات التجريبية تذكر عملاً مرتباً.", metaEn: "Same week visits", metaAr: "زيارات في نفس الأسبوع",
    date: "عمر ناصر",
  },
  {
    id: "s3", cat: "tutoring", icon: "grad", price: 32.75, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.9, reviews: 207, locationEn: "University district", locationAr: "حي الجامعة",
    titleEn: "Maths tutoring", titleAr: "دروس رياضيات", descEn: "One to one maths tutoring for school and university students.", descAr: "دروس رياضيات فردية لطلاب المدارس والجامعات.",
    detailEn: "Weekly sessions, homework help and exam preparation. Sample reviews mention clear explanations.", detailAr: "حصص أسبوعية ومساعدة في الواجبات والتحضير للامتحانات. المراجعات التجريبية تذكر شروحاً واضحة.", metaEn: "Online or in person", metaAr: "عبر الإنترنت أو حضورياً",
    tagEn: "Most booked", tagAr: "الأكثر حجزاً",
    providerEn: "Sara Mansour", providerAr: "سارة منصور",
  },
  {
    id: "s4", cat: "design", icon: "paint", price: 55.25, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.6, reviews: 64, locationEn: "Old town", locationAr: "المدينة القديمة",
    titleEn: "Logo and brand design", titleAr: "تصميم شعارات وهوية", descEn: "Logo design and small brand kits for new businesses.", descAr: "تصميم شعارات وهويات صغيرة للشركات الجديدة.",
    detailEn: "Three logo concepts, two revision rounds, files in vector and PNG. Sample reviews mention quick replies.", detailAr: "ثلاثة مفاهيم للشعار وجولتا تعديل وملفات بصيغتي المتجهات وPNG. المراجعات التجريبية تذكر ردوداً سريعة.", metaEn: "3 concepts, 2 revisions", metaAr: "3 مفاهيم، جولتا تعديل",
    date: "كريم عادل",
  },
  {
    id: "s5", cat: "cleaning", icon: "sparkle", price: 22.0, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.5, reviews: 47, locationEn: "Northside", locationAr: "الحي الشمالي",
    titleEn: "Weekly flat cleaning", titleAr: "تنظيف شقق أسبوعي", descEn: "A regular weekly clean for flats up to two bedrooms.", descAr: "تنظيف أسبوعي منتظم للشقق حتى غرفتي نوم.",
    detailEn: "Same day each week, two hours per visit, supplies included. Sample reviews mention reliable timing.", detailAr: "نفس اليوم كل أسبوع وساعتان لكل زيارة والمستلزمات مشمولة. المراجعات التجريبية تذكر التزاماً بالمواعيد.", metaEn: "2 hours per visit", metaAr: "ساعتان لكل زيارة",
    date: "منى فتحي",
  },
  {
    id: "s6", cat: "repairs", icon: "wrench", price: 38.99, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.7, reviews: 81, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Electrician, small jobs", titleAr: "كهربائي للأعمال الصغيرة", descEn: "Socket replacement, light fitting and small wiring jobs.", descAr: "استبدال المقابس وتركيب الإضاءة وأعمال الأسلاك الصغيرة.",
    detailEn: "Licensed sample profile, quote before work starts. Sample reviews mention clear pricing.", detailAr: "ملف تجريبي مرخص وعرض سعر قبل بدء العمل. المراجعات التجريبية تذكر أسعاراً واضحة.", metaEn: "Quote first", metaAr: "عرض سعر أولاً",
    date: "حسن علي",
  },
  {
    id: "s7", cat: "tutoring", icon: "grad", price: 26.5, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.8, reviews: 142, locationEn: "Riverside", locationAr: "حي النهر",
    titleEn: "English conversation", titleAr: "محادثة إنجليزية", descEn: "Relaxed English conversation practice for adults.", descAr: "تدريب محادثة إنجليزية مريح للبالغين.",
    detailEn: "One hour sessions, flexible times, online. Sample reviews mention friendly sessions.", detailAr: "حصص ساعة واحدة وأوقات مرنة وعبر الإنترنت. المراجعات التجريبية تذكر حصصاً ودودة.", metaEn: "Online, flexible", metaAr: "عبر الإنترنت، مرن",
    tagEn: "New", tagAr: "جديد",
    providerEn: "Dina Kamal", providerAr: "دينا كمال",
  },
  {
    id: "s8", cat: "design", icon: "paint", price: 68.0, priceNoteEn: "per hour", priceNoteAr: "per hour",
    rating: 4.9, reviews: 59, locationEn: "Downtown", locationAr: "وسط المدينة",
    titleEn: "Interior styling advice", titleAr: "استشارات ديكور داخلي", descEn: "Room styling and colour advice for flats and small offices.", descAr: "تنسيق غرف ونصائح ألوان للشقق والمكاتب الصغيرة.",
    detailEn: "One room per session, mood board and shopping list included. Sample reviews mention practical ideas.", detailAr: "غرفة واحدة لكل جلسة ولوحة مزاجية وقائمة تسوق. المراجعات التجريبية تذكر أفكاراً عملية.", metaEn: "Mood board included", metaAr: "لوحة مزاجية مشمولة",
    date: "نادية سالم",
  },
  {
    id: "s9", cat: "repairs", icon: "wrench", price: 52.25, priceNoteEn: "per visit", priceNoteAr: "per visit",
    rating: 4.6, reviews: 73, locationEn: "Northside", locationAr: "الحي الشمالي",
    titleEn: "Appliance repair", titleAr: "إصلاح أجهزة منزلية", descEn: "Washing machine, fridge and oven repairs at your home.", descAr: "إصلاح الغسالات والثلاجات والأفران في منزلك.",
    detailEn: "Diagnosis fee included in the visit price, parts quoted separately.", detailAr: "رسوم التشخيص مشمولة في سعر الزيارة وقطع الغيار تُسعّر بشكل منفصل.", metaEn: "Diagnosis included", metaAr: "التشخيص مشمول",
    date: "طارق إبراهيم",
  },
]
