/* ============================================================
   ده الملف الوحيد اللي بتعدل فيه
   ============================================================ */

// 1) بيانات التواصل
const CONTACT = {
  whatsapp: "201021410677",   // الرقم بكود الدولة من غير + ولا أصفار، مثال: "201012345678"
  facebook: "https://www.facebook.com/share/1JbPGqQdTR/",   // لينك صفحة أو جروب الفيس كامل
  instagram: ""   // لينك الانستا كامل
};

// 2) الأعمال — عشان تزود شغل: حط الصورة في img وانسخ سطر وغير اسم الملف والعنوان
//    type: poster | brochure | slides | logo
const WORKS = [
  { img: "onswik-poster.jpg",       type: "poster",   ar: "بوستر Onswik، مقاس 80×200 سم",        en: "Onswik roll-up poster, 80×200 cm" },
  { img: "tetra-cover.jpg",         type: "brochure", ar: "غلاف كتيب Tetracyclines",             en: "Tetracyclines booklet cover" },
  { img: "smart-design-logo.jpg",   type: "logo",     ar: "لوجو Smart Design",                   en: "Smart Design logo" },
  { img: "onswik-flyer.jpg",        type: "brochure", ar: "فلاير Onswik، مقاس A4",               en: "Onswik A4 flyer" },
  { img: "law1.jpg",                type: "slides",   ar: "بريزنتيشن الكيمياء والقانون",          en: "Chemistry and the Law slides" },
  { img: "tetra-sar.jpg",           type: "brochure", ar: "كتيب Tetracyclines، صفحة التركيب",    en: "Tetracyclines booklet, structure page" },
  { img: "future-logo.jpg",         type: "logo",     ar: "لوجو Future",                         en: "Future logo" },
  { img: "onswik-brochure-2.jpg",   type: "brochure", ar: "بروشور Onswik المطوي",                en: "Onswik tri-fold brochure" },
  { img: "role1.jpg",               type: "slides",   ar: "بريزنتيشن ريادة الأعمال",              en: "Entrepreneurship slides" },
  { img: "onswik-card.jpg",         type: "brochure", ar: "كارت شكر Onswik",                     en: "Onswik thank-you card" },
  { img: "tetra-lineage.jpg",       type: "brochure", ar: "كتيب Tetracyclines، صفحة الأدوية",    en: "Tetracyclines booklet, drug pages" },
  { img: "law2.jpg",                type: "slides",   ar: "شريحة تعريف القانون",                  en: "What is the law slide" },
  { img: "onswik-brochure-1.jpg",   type: "brochure", ar: "بروشور Onswik، الوش الأول",           en: "Onswik brochure, front side" },
  { img: "pr-research.jpg",         type: "poster",   ar: "لوحة مجالات بحوث العلاقات العامة",     en: "Public relations research board" },
  { img: "law3.jpg",                type: "slides",   ar: "شريحة علاقة الكيمياء بالقانون",        en: "Where chemistry meets the law slide" }
];
