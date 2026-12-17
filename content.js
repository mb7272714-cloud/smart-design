/* ============================================================
   ده الملف الوحيد اللي بتعدل فيه
   ============================================================ */

// 1) بيانات التواصل (اللي فاضي مش بيظهر في الموقع)
const CONTACT = {
  whatsapp: "201021410677",   // الرقم بكود الدولة من غير +
  facebook: "https://www.facebook.com/share/1JbPGqQdTR/",
  instagram: "https://www.instagram.com/graphic_designer11200/"
};

// 2) الأسعار: اكتب الرقم بس بالجنيه بين العلامتين، مثال: posters: "150"
//    اللي فاضي بيظهر مكانه "اعرف السعر" وبيفتح واتساب
const PRICES = {
  posters: "", flyers: "", brochures: "", cards: "", boxes: "",
  slides: "", research: "", video: "", logos: ""
};

// 3) تفاصيل الطلب (اللي فاضي مش بيظهر في الموقع)
const ORDER = {
  time:    { ar: "", en: "" },   // مدة التسليم
  payment: { ar: "", en: "" }    // طريقة الدفع
};

// 4) الأعمال — الترتيب هنا هو ترتيب الظهور في الموقع
//    كل شغل له فولدر جوه img/work باسم الـ id، وفيه:
//      cover.webp         الصورة اللي بتظهر في الكارت (cover.avif نفس الصورة أخف، اختياري)
//      1.webp, 2.webp ... الصفحات اللي بتظهر لما تدوس عليه
//    cat: posters | flyers | brochures | cards | boxes | slides | research | video | logos
//    pages: عدد الصفحات     ar / en: الاسم     arNote / enNote: سطر الوصف (اختياري)
//    feature: true  يعني الكارت ياخد مكان كارتين
//    صور الأقسام في الصفحة الرئيسية جوه img/home باسم القسم
//    الفيديو بيتكتب له video: true وملفه في فولدر video باسم id.mp4
const WORKS = [
  { id: "onswik",             cat: "posters", pages: 5, feature: true, ar: "Onswik", en: "Onswik", arNote: "بوستر وفلاير وبروشور وكارت شكر", enNote: "Poster, flyer, brochure and thank-you card" },
  { id: "hbv", cat: "posters", pages: 6, ar: "Hepatitis B", en: "Hepatitis B", arNote: "بوستر وكروت ورول أب", enNote: "Poster, cards and roll-up" },
  { id: "dengue", cat: "posters", pages: 4, ar: "Dengue Fever", en: "Dengue Fever", arNote: "بوستر وفلاير وبروشور", enNote: "Poster, flyer and brochure" },
  { id: "foundayo", cat: "posters", pages: 4, ar: "Foundayo", en: "Foundayo", arNote: "بوستر وفلاير وبروشور ورول أب", enNote: "Poster, flyer, brochure and roll-up" },
  { id: "cmv", cat: "posters", pages: 4, ar: "Cytomegalovirus", en: "Cytomegalovirus", arNote: "بوستر وفلاير وبروشور", enNote: "Poster, flyer and brochure" },
  { id: "animal-protein",     cat: "posters", pages: 3, ar: "Animal Protein", en: "Animal Protein", arNote: "3 أشكال للبوستر", enNote: "Poster in 3 styles" },
  { id: "pertussis", cat: "posters", pages: 3, ar: "Bordetella pertussis", en: "Bordetella pertussis", arNote: "بوستر وفلاير ورول أب", enNote: "Poster, flyer and roll-up" },
  { id: "mec233",             cat: "posters", pages: 1, ar: "Human and Equipment Safety",   en: "Human and Equipment Safety" },
  { id: "hip-tests",          cat: "posters", pages: 1, ar: "Hip Joint Special Tests",      en: "Hip Joint Special Tests" },
  { id: "dysmenorrhea",       cat: "posters", pages: 1, ar: "Dysmenorrhea",                 en: "Dysmenorrhea" },
  { id: "rtpcr",              cat: "posters", pages: 1, ar: "Reverse Transcriptase PCR",    en: "Reverse Transcriptase PCR" },

  { id: "flyer-onswik", cat: "flyers", pages: 1, ar: "Onswik", en: "Onswik" },
  { id: "flyer-dengue", cat: "flyers", pages: 1, ar: "Dengue Fever", en: "Dengue Fever" },
  { id: "flyer-foundayo", cat: "flyers", pages: 1, ar: "Foundayo", en: "Foundayo" },
  { id: "flyer-pertussis", cat: "flyers", pages: 1, ar: "Bordetella pertussis", en: "Bordetella pertussis" },
  { id: "flyer-cmv", cat: "flyers", pages: 1, ar: "Cytomegalovirus", en: "Cytomegalovirus" },

  { id: "fosfomycin",         cat: "brochures", pages: 2, ar: "Fosfomycin",                 en: "Fosfomycin" },
  { id: "tobramycin",         cat: "brochures", pages: 2, ar: "Tobramycin",                 en: "Tobramycin" },
  { id: "medication-error",   cat: "brochures", pages: 2, ar: "Medication Error Reporting", en: "Medication Error Reporting" },
  { id: "silver-sulfadiazine", cat: "brochures", pages: 2, ar: "Silver Sulfadiazine",       en: "Silver Sulfadiazine" },
  { id: "meropenem",          cat: "brochures", pages: 2, ar: "Meropenem",                  en: "Meropenem" },
  { id: "clotrimazole",       cat: "brochures", pages: 2, ar: "Clotrimazole",               en: "Clotrimazole" },
  { id: "fluconazole",        cat: "brochures", pages: 2, ar: "Fluconazole",                en: "Fluconazole" },
  { id: "colistimethate",     cat: "brochures", pages: 2, ar: "Colistimethate Sodium",      en: "Colistimethate Sodium" },

  { id: "januvia",            cat: "cards", pages: 2, ar: "كروت شكر Januvia",               en: "Januvia thank-you cards" },
  { id: "crafted-smiles",     cat: "cards", pages: 1, ar: "كارت Crafted Smiles",            en: "Crafted Smiles card" },
  { id: "macrolide",          cat: "cards", pages: 6, ar: "كروت لعبة Macrolides",           en: "Macrolides game cards" },
  { id: "green-tea",          cat: "cards", pages: 1, ar: "ليبل Green Tea Serum",           en: "Green Tea Serum label", bg: "#ffffff", fit: true },
  { id: "lab-safety",         cat: "cards", pages: 2, ar: "كروت Lab Safety",                en: "Lab safety cards" },
  { id: "ciprocin",           cat: "cards", pages: 1, ar: "كروت شوكولاتة Ciprocin",         en: "Ciprocin chocolate cards" },
  { id: "thank-you-nmu",      cat: "cards", pages: 1, ar: "كروت شكر PharmD",                en: "PharmD thank-you cards" },
  { id: "foundayo-stickers",  cat: "cards", pages: 1, ar: "ستيكرات Foundayo",               en: "Foundayo stickers" },

  { id: "onswik-box",         cat: "boxes", pages: 2, ar: "علبة Onswik",                    en: "Onswik box" },
  { id: "januvia-box",        cat: "boxes", pages: 2, ar: "علبة Januvia",                   en: "Januvia box" },
  { id: "foundayo-box",       cat: "boxes", pages: 2, ar: "علبة Foundayo",                  en: "Foundayo box" },
  { id: "xigduo-box",         cat: "boxes", pages: 3, ar: "علبتين Xigduo XR",               en: "Xigduo XR boxes" },

  { id: "fashion",            cat: "slides", pages: 5,  ar: "Fashion & Style",              en: "Fashion & Style" },
  { id: "ion-chromatography", cat: "slides", pages: 17, ar: "Ion Chromatography",           en: "Ion Chromatography" },
  { id: "khodralab",          cat: "slides", pages: 11, ar: "KhodraLab", en: "KhodraLab", arNote: "عرض مشروع، 11 شريحة", enNote: "Investor pitch, 11 slides" },
  { id: "ammonium",           cat: "slides", pages: 15, ar: "Ammonium Chloride",            en: "Ammonium Chloride" },
  { id: "mulberry",           cat: "slides", pages: 17, ar: "Mulberry Leaf",                en: "Mulberry Leaf" },
  { id: "green-damietta",     cat: "slides", pages: 17, ar: "دمياط الخضراء",                en: "Green Damietta" },
  { id: "eucalyptus",         cat: "slides", pages: 16, ar: "Eucalyptus Leaf",              en: "Eucalyptus Leaf" },
  { id: "sahha",              cat: "slides", pages: 12, ar: "Sahha", en: "Sahha", arNote: "عرض للمستثمرين، 12 شريحة", enNote: "Investor pitch, 12 slides" },
  { id: "hypertension",       cat: "slides", pages: 10, ar: "Hypertension",                 en: "Hypertension" },
  { id: "pre-operative",      cat: "slides", pages: 19, ar: "Pre-operative Health Assessment", en: "Pre-operative Health Assessment" },
  { id: "dna-fingerprinting", cat: "slides", pages: 13, ar: "DNA Fingerprinting",           en: "DNA Fingerprinting" },
  { id: "inr",                cat: "slides", pages: 11, ar: "INR and the Mouth",            en: "INR and the Mouth" },
  { id: "rbcs",               cat: "slides", pages: 15, ar: "RBCs and the Mouth",           en: "RBCs and the Mouth" },
  { id: "incubators",         cat: "slides", pages: 12, ar: "Business Incubators in Egypt", en: "Business Incubators in Egypt" },
  { id: "drop-of-blood",      cat: "slides", pages: 16, ar: "What Can a Drop of Blood Tell Us?", en: "What Can a Drop of Blood Tell Us?" },

  { id: "proteins",           cat: "research", pages: 10, ar: "Proteins",                   en: "Proteins" },
  { id: "grassland",          cat: "research", pages: 6,  ar: "Biomes: Grassland",          en: "Biomes: Grassland" },
  { id: "cefa-storm",         cat: "research", pages: 11, feature: true, ar: "Cefa Storm", en: "Cefa Storm", arNote: "كتيب على شكل ملف قضية، 11 صفحة", enNote: "A booklet designed as a case file, 11 pages" },
  { id: "trypanosoma",        cat: "research", pages: 5,  ar: "Trypanosoma",                en: "Trypanosoma" },
  { id: "nak-atpase",         cat: "research", pages: 7,  ar: "Na⁺/K⁺ ATPase",              en: "Na⁺/K⁺ ATPase" },
  { id: "fasciola",           cat: "research", pages: 5,  ar: "Fasciola",                   en: "Fasciola" },
  { id: "ascaris",            cat: "research", pages: 5,  ar: "Ascaris lumbricoides",       en: "Ascaris lumbricoides" },
  { id: "scabies",            cat: "research", pages: 5,  ar: "اكتيفيتي Scabies",           en: "Scabies activity" },
  { id: "article-covers",     cat: "research", pages: 4,  ar: "أغلفة مقالات Parasitology",  en: "Parasitology article covers" },
  { id: "osha",               cat: "research", pages: 10, ar: "OSHA Inspections and Citations", en: "OSHA Inspections and Citations" },
  { id: "sahha-report",       cat: "research", pages: 11, ar: "Sahha", en: "Sahha", arNote: "تقرير مشروع، 11 صفحة", enNote: "Startup report, 11 pages" },

  { id: "ozempic-video",      cat: "video", video: true, pages: 1, ar: "Ozempic في دقيقة", en: "Ozempic in one minute" },

  { id: "logo-main",          cat: "logos", pages: 1, ar: "اللوجو الأساسي",       en: "Main logo", arNote: "Smart Design", enNote: "Smart Design" },
  { id: "logo-dark",          cat: "logos", pages: 1, ar: "النسخة الغامقة",       en: "Dark version", arNote: "Smart Design", enNote: "Smart Design" },
  { id: "logo-icon",          cat: "logos", pages: 1, ar: "أيقونة البروفايل",     en: "Profile icon", arNote: "Smart Design", enNote: "Smart Design" }
];
