/* ============================================================
   ده الملف الوحيد اللي بتعدل فيه
   ============================================================ */

// 1) بيانات التواصل (اللي فاضي مش بيظهر في الموقع)
const CONTACT = {
  whatsapp: "201021410677",   // الرقم بكود الدولة من غير +
  facebook: "https://www.facebook.com/share/1JbPGqQdTR/",
  instagram: "https://www.instagram.com/graphic_designer11200/"
};

// 2) الأعمال — كل شغل له فولدر جوه img/work باسمه، وفيه الصفحات 1.webp و2.webp وهكذا،
//    والصور المصغرة s1.webp وs2.webp. الترتيب هنا هو ترتيب الظهور.
//    cat: slides | posters | brochures | cards | research | video | brand
//    pages: عدد الصفحات     feature: true  يعني يظهر بعرض القسم كله
//    bg: لون ورا الصورة لو مقاسها مختلف     الفيديو ملفه في video باسم id.mp4
const WORKS = [
  { id: "khodralab",          cat: "slides", pages: 11, ar: "KhodraLab، عرض مشروع",        en: "KhodraLab investor pitch" },
  { id: "drop-of-blood",      cat: "slides", pages: 16, ar: "What Can a Drop of Blood Tell Us?", en: "What Can a Drop of Blood Tell Us?" },
  { id: "aye-aye",            cat: "slides", pages: 15, ar: "Can Night Devil Save Your Life?", en: "Can Night Devil Save Your Life?" },
  { id: "ammonium",           cat: "slides", pages: 15, ar: "Ammonium Chloride",            en: "Ammonium Chloride" },
  { id: "mulberry",           cat: "slides", pages: 17, ar: "Mulberry Leaf",                en: "Mulberry Leaf" },
  { id: "green-damietta",     cat: "slides", pages: 17, ar: "دمياط الخضراء",                en: "Green Damietta" },
  { id: "eucalyptus",         cat: "slides", pages: 16, ar: "Eucalyptus Leaf",              en: "Eucalyptus Leaf" },
  { id: "sahha",              cat: "slides", pages: 12, ar: "Sahha، عرض للمستثمرين",        en: "Sahha investor pitch" },
  { id: "ion-chromatography", cat: "slides", pages: 17, ar: "Ion Chromatography",           en: "Ion Chromatography" },
  { id: "hypertension",       cat: "slides", pages: 10, ar: "Hypertension",                 en: "Hypertension" },
  { id: "pre-operative",      cat: "slides", pages: 19, ar: "Pre-operative Health Assessment", en: "Pre-operative Health Assessment" },
  { id: "dna-fingerprinting", cat: "slides", pages: 13, ar: "DNA Fingerprinting",           en: "DNA Fingerprinting" },
  { id: "inr",                cat: "slides", pages: 11, ar: "INR and the Mouth",            en: "INR and the Mouth" },
  { id: "rbcs",               cat: "slides", pages: 15, ar: "RBCs and the Mouth",           en: "RBCs and the Mouth" },
  { id: "fashion",            cat: "slides", pages: 5,  ar: "Fashion & Style",              en: "Fashion & Style" },
  { id: "incubators",         cat: "slides", pages: 12, ar: "Business Incubators in Egypt", en: "Business Incubators in Egypt" },

  { id: "onswik",             cat: "posters", pages: 5, feature: true, ar: "Onswik: بوستر وفلاير وبروشور وكارت شكر", en: "Onswik: poster, flyer, brochure and thank-you card" },
  { id: "hbv",                cat: "posters", pages: 6, ar: "Hepatitis B: بوستر ورول أب وكروت", en: "Hepatitis B: poster, roll-up and cards" },
  { id: "dengue",             cat: "posters", pages: 3, ar: "Dengue Fever: بوستر وبروشور",  en: "Dengue Fever: poster and brochure" },
  { id: "beauty",             cat: "posters", pages: 1, ar: "Beauty Essentials",            en: "Beauty Essentials" },
  { id: "topical",            cat: "posters", pages: 1, ar: "Topical Dosage Forms",         en: "Topical Dosage Forms" },
  { id: "foundayo",           cat: "posters", pages: 3, ar: "Foundayo: رول أب وبوستر وبروشور", en: "Foundayo: roll-up, poster and brochure" },
  { id: "cmv",                cat: "posters", pages: 3, ar: "Cytomegalovirus: بوستر وبروشور", en: "Cytomegalovirus: poster and brochure" },
  { id: "animal-protein",     cat: "posters", pages: 3, ar: "Animal Protein، 3 أشكال",      en: "Animal Protein, 3 styles" },
  { id: "pertussis",          cat: "posters", pages: 2, ar: "Bordetella pertussis: رول أب وبوستر", en: "Bordetella pertussis: roll-up and poster" },
  { id: "mec233",             cat: "posters", pages: 1, ar: "Human and Equipment Safety",   en: "Human and Equipment Safety" },
  { id: "hip-tests",          cat: "posters", pages: 1, ar: "Hip Joint Special Tests",      en: "Hip Joint Special Tests" },
  { id: "dysmenorrhea",       cat: "posters", pages: 1, ar: "Dysmenorrhea",                 en: "Dysmenorrhea" },
  { id: "karyotyping",        cat: "posters", pages: 1, ar: "Karyotyping",                  en: "Karyotyping" },
  { id: "rtpcr",              cat: "posters", pages: 1, ar: "Reverse Transcriptase PCR",    en: "Reverse Transcriptase PCR" },
  { id: "learning-styles",    cat: "posters", pages: 1, ar: "Learning Styles",              en: "Learning Styles" },
  { id: "restriction-poster", cat: "posters", pages: 1, ar: "Restriction Endonucleases",    en: "Restriction Endonucleases" },

  { id: "silver-sulfadiazine", cat: "brochures", pages: 2, ar: "Silver Sulfadiazine",       en: "Silver Sulfadiazine" },
  { id: "fosfomycin",         cat: "brochures", pages: 2, ar: "Fosfomycin",                 en: "Fosfomycin" },
  { id: "tobramycin",         cat: "brochures", pages: 2, ar: "Tobramycin",                 en: "Tobramycin" },
  { id: "meropenem",          cat: "brochures", pages: 2, ar: "Meropenem",                  en: "Meropenem" },
  { id: "medication-error",   cat: "brochures", pages: 2, ar: "Medication Error Reporting", en: "Medication Error Reporting" },
  { id: "clotrimazole",       cat: "brochures", pages: 2, ar: "Clotrimazole",               en: "Clotrimazole" },
  { id: "fluconazole",        cat: "brochures", pages: 2, ar: "Fluconazole",                en: "Fluconazole" },
  { id: "caspofungin",        cat: "brochures", pages: 2, ar: "Caspofungin",                en: "Caspofungin" },
  { id: "colistimethate",     cat: "brochures", pages: 2, ar: "Colistimethate Sodium",      en: "Colistimethate Sodium" },

  { id: "januvia",            cat: "cards", pages: 2, ar: "كروت شكر Januvia",               en: "Januvia thank-you cards" },
  { id: "crafted-smiles",     cat: "cards", pages: 1, ar: "كارت Crafted Smiles",            en: "Crafted Smiles card" },
  { id: "macrolide",          cat: "cards", pages: 6, ar: "كروت لعبة Macrolides",           en: "Macrolides game cards" },
  { id: "green-tea",          cat: "cards", pages: 1, ar: "ليبل Green Tea Serum",           en: "Green Tea Serum label", bg: "#ffffff", fit: true },
  { id: "lab-safety",         cat: "cards", pages: 2, ar: "كروت Lab Safety",                en: "Lab safety cards" },
  { id: "ciprocin",           cat: "cards", pages: 1, ar: "كروت شوكولاتة Ciprocin",         en: "Ciprocin chocolate cards" },
  { id: "thank-you-nmu",      cat: "cards", pages: 1, ar: "كروت شكر PharmD",                en: "PharmD thank-you cards" },
  { id: "foundayo-stickers",  cat: "cards", pages: 1, ar: "ستيكرات Foundayo",               en: "Foundayo stickers" },

  { id: "cefa-storm",         cat: "research", pages: 11, feature: true, ar: "Cefa Storm: كتيب على شكل ملف قضية", en: "Cefa Storm: a booklet designed as a case file" },
  { id: "osha",               cat: "research", pages: 10, ar: "OSHA Inspections and Citations", en: "OSHA Inspections and Citations" },
  { id: "sahha-report",       cat: "research", pages: 11, ar: "تقرير مشروع Sahha",          en: "Sahha startup report" },
  { id: "trypanosoma",        cat: "research", pages: 5,  ar: "Trypanosoma",                en: "Trypanosoma" },
  { id: "grassland",          cat: "research", pages: 6,  ar: "Biomes: Grassland",          en: "Biomes: Grassland" },
  { id: "proteins",           cat: "research", pages: 10, ar: "Proteins",                   en: "Proteins" },
  { id: "scabies-paper",      cat: "research", pages: 6,  ar: "Sarcoptes scabiei",          en: "Sarcoptes scabiei" },
  { id: "nak-atpase",         cat: "research", pages: 7,  ar: "Na⁺/K⁺ ATPase",              en: "Na⁺/K⁺ ATPase" },
  { id: "incubators-report",  cat: "research", pages: 12, ar: "تقرير Business Incubators",  en: "Business Incubators report" },
  { id: "fasciola",           cat: "research", pages: 5,  ar: "Fasciola",                   en: "Fasciola" },
  { id: "ascaris",            cat: "research", pages: 5,  ar: "Ascaris lumbricoides",       en: "Ascaris lumbricoides" },
  { id: "scabies",            cat: "research", pages: 5,  ar: "اكتيفيتي Scabies",           en: "Scabies activity" },
  { id: "article-covers",     cat: "research", pages: 4,  ar: "أغلفة مقالات Parasitology",  en: "Parasitology article covers" },
  { id: "dosage-forms",       cat: "research", pages: 7,  ar: "اسايمنت Dosage Forms",       en: "Dosage Forms assignment" },
  { id: "decision-making",    cat: "research", pages: 1,  ar: "اسايمنت Decision Making",    en: "Decision Making assignment" },

  { id: "ozempic-video",      cat: "video", pages: 1, ar: "Ozempic في دقيقة",               en: "Ozempic in one minute" },
  { id: "muscle-histology",   cat: "video", pages: 1, ar: "شرح Skeletal Muscle Histology",  en: "Skeletal Muscle Histology explainer" },
  { id: "upper-limb-nerves",  cat: "video", pages: 1, ar: "شرح Nerves of the Upper Limb",   en: "Nerves of the Upper Limb explainer" },

  { id: "smart-design",       cat: "brand", pages: 3, ar: "لوجو Smart Design",              en: "Smart Design logo", bg: "#f7f1e4", fit: true },
  { id: "future",             cat: "brand", pages: 1, ar: "لوجو Future",                    en: "Future logo", bg: "#ffffff", fit: true },
  { id: "pr-research",        cat: "brand", pages: 1, ar: "صفحة ويب: بحوث العلاقات العامة",  en: "Web page: public relations research", bg: "#fdf6e6", fit: true }
];
