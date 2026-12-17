/* ============================================================
   ده الملف الوحيد اللي بتعدل فيه
   ============================================================ */

// 1) بيانات التواصل (اللي فاضي مش بيظهر في الموقع)
const CONTACT = {
  whatsapp: "201021410677",   // الرقم بكود الدولة من غير +
  facebook: "https://www.facebook.com/share/1JbPGqQdTR/",
  instagram: "https://www.instagram.com/graphic_designer11200/"               // لينك الانستا كامل
};

// 2) الأعمال — كل شغل له فولدر جوه img/work باسمه، وفيه الصفحات 1.webp و2.webp وهكذا
//    cat: slides | print | research | brand     pages: عدد الصفحات
//    feature: true  يعني يظهر بعرض القسم كله     bg: لون ورا الصورة لو مقاسها مختلف
const WORKS = [
  { id: "khodralab",       cat: "slides",   pages: 11, ar: "KhodraLab، عرض مشروع للمستثمرين",   en: "KhodraLab investor pitch" },
  { id: "ammonium",        cat: "slides",   pages: 15, ar: "بريزنتيشن Ammonium Chloride",       en: "Ammonium Chloride presentation" },
  { id: "fashion",         cat: "slides",   pages: 5,  ar: "بريزنتيشن Fashion & Style",         en: "Fashion & Style presentation" },

  { id: "onswik",          cat: "print",    pages: 5,  feature: true, ar: "Onswik: بوستر وفلاير وبروشور وكارت شكر", en: "Onswik: poster, flyer, brochure and thank-you card" },
  { id: "protein-green",   cat: "print",    pages: 1,  ar: "بوستر Animal Protein الأخضر",       en: "Animal Protein poster, green" },
  { id: "protein-dark",    cat: "print",    pages: 1,  ar: "بوستر Animal Protein الكحلي",       en: "Animal Protein poster, navy" },
  { id: "protein-blue",    cat: "print",    pages: 1,  ar: "بوستر Animal Protein الأزرق",       en: "Animal Protein poster, blue" },

  { id: "cefa-storm",      cat: "research", pages: 11, feature: true, ar: "Cefa Storm: كتيب على شكل ملف قضية", en: "Cefa Storm: a booklet designed as a case file" },
  { id: "trypanosoma",     cat: "research", pages: 5,  ar: "بحث Trypanosoma",                   en: "Trypanosoma paper" },
  { id: "scabies-paper",   cat: "research", pages: 6,  ar: "بحث Sarcoptes scabiei",             en: "Sarcoptes scabiei paper" },
  { id: "fasciola",        cat: "research", pages: 5,  ar: "ريفيو Fasciola",                    en: "Fasciola review" },
  { id: "ascaris",         cat: "research", pages: 5,  ar: "بحث Ascaris",                       en: "Ascaris paper" },
  { id: "scabies",         cat: "research", pages: 5,  ar: "اكتيفيتي Scabies",                  en: "Scabies activity" },
  { id: "article-covers",  cat: "research", pages: 4,  ar: "أغلفة مقالات Parasitology",         en: "Parasitology article covers" },
  { id: "dosage-forms",    cat: "research", pages: 7,  ar: "اسايمنت Dosage Forms",              en: "Dosage Forms assignment" },
  { id: "decision-making", cat: "research", pages: 1,  ar: "اسايمنت Decision Making",           en: "Decision Making assignment" },

  { id: "smart-design",    cat: "brand",    pages: 3,  ar: "لوجو Smart Design",                 en: "Smart Design logo", bg: "#f7f1e4" },
  { id: "future",          cat: "brand",    pages: 1,  ar: "لوجو Future",                       en: "Future logo", bg: "#ffffff" },
  { id: "pr-research",     cat: "brand",    pages: 1,  ar: "صفحة ويب: بحوث العلاقات العامة",     en: "Web page: public relations research", bg: "#fdf6e6" }
];
