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
  team: "",
  posters: "", flyers: "", brochures: "", cards: "", boxes: "",
  slides: "", research: "", video: "", logos: ""
};

// 3) تفاصيل الطلب (اللي فاضي مش بيظهر في الموقع)
const ORDER = {
  time:    { ar: "", en: "" },   // مدة التسليم
  payment: { ar: "", en: "" }    // طريقة الدفع
};

// بتتغير لوحدها لما صورة تتبدل من لوحة التحكم، عشان المتصفح يجيب الصورة الجديدة
const VERSIONS = {
  "fashion": 1797627990151,
  "ion-chromatography": 1797627990151,
  "khodralab": 1797627990151,
  "ammonium": 1797627990151,
  "mulberry": 1797627990151,
  "green-damietta": 1797627990151,
  "eucalyptus": 1797627990151,
  "sahha": 1797627990151,
  "hypertension": 1797627990151,
  "pre-operative": 1797627990151,
  "dna-fingerprinting": 1797627990151,
  "inr": 1797627990151,
  "incubators": 1797627990151,
  "drop-of-blood": 1797627990151,
  "rbcs": 1797611942227,
  "buscopan": 1797627990151,
  "cefiderocol": 1797627990151,
  "cefixime": 1797627990151,
  "cefotaxime": 1797627990151,
  "ceftriaxone-sodium": 1797627990151,
  "ceftriaxone": 1797627990151,
  "constipation-drugs": 1797627990151,
  "fatty-liver": 1797627990151,
  "lidocaine-procaine": 1797627990151,
  "natural-anti-inflammatory": 1797627990151,
  "noscapine": 1797627990151,
  "penicillin-v": 1797627990151,
  "rushton-turbine": 1797627990151,
  "silent-witness": 1797627990151,
  "vaccines": 1797627990151,
  "zerbaxa": 1797627990151
};

// 4) الأعمال — الترتيب هنا هو ترتيب الظهور في الموقع
//    كل شغل له فولدر جوه img/work باسم الـ id، وفيه:
//      cover.webp         الصورة اللي بتظهر في الكارت (cover.avif نفس الصورة أخف، اختياري)
//      1.webp, 2.webp ... الصفحات اللي بتظهر لما تدوس عليه
//    cat: team | posters | research | flyers | brochures | cards | labels | boxes | slides | video | logos
//    pages: عدد الصفحات     ar / en: الاسم     arNote / enNote: سطر الوصف (اختياري)
//    src + use: ياخد صفحات معينة من فولدر شغل تاني، عشان القطعة تظهر في مكانين من غير ما تترفع مرتين
//    parts: قطع شغل التيم وأرقام صفحات كل قطعة (البوستر هو الطويل 80×200، والفلاير مقاس A4)
//    كل بريزنتيشن ليه فيديو عرض في video/<id>.mp4 بيظهر فوق الشرايح
//    feature: true  يعني الكارت ياخد مكان كارتين
//    صور الأقسام في الصفحة الرئيسية جوه img/home باسم القسم
//    الفيديو بيتكتب له video: true وملفه في فولدر video باسم id.mp4
const WORKS = [
  { id: "team-onswik", cat: "team", src: "onswik", ar: "Onswik", en: "Onswik", arNote: "بوستر، فلاير، بروشور، كارت شكر", enNote: "Poster, flyer, brochure, thank-you card",
    parts: { poster: [1], flyer: [2], brochure: [3, 4], cards: [5] } },
  { id: "team-foundayo", cat: "team", src: "foundayo", ar: "Foundayo", en: "Foundayo", arNote: "بوستر، فلاير، بروشور، فوتو بوينت، ستيكرات", enNote: "Poster, flyer, brochure, photo point, stickers",
    parts: { poster: [4], flyer: [2], brochure: [3], photopoint: [1], stickers: ["foundayo-stickers/1"] } },
  { id: "team-hbv", cat: "team", src: "hbv", ar: "Hepatitis B", en: "Hepatitis B", arNote: "بوستر، فلاير، كروت عربي وإنجليزي", enNote: "Poster, flyer, cards in Arabic and English",
    parts: { poster: [6], flyer: [1], cards: [2, 3, 4, 5] } },
  { id: "team-cmv", cat: "team", src: "cmv", ar: "Cytomegalovirus", en: "Cytomegalovirus", arNote: "بوستر، فلاير، بروشور", enNote: "Poster, flyer, brochure",
    parts: { poster: [1], flyer: [2], brochure: [3, 4] } },
  { id: "team-dengue", cat: "team", src: "dengue", ar: "Dengue Fever", en: "Dengue Fever", arNote: "فلايرين A4، بروشور", enNote: "Two A4 flyers, brochure",
    parts: { flyer: [1, 2], brochure: [3, 4] } },
  { id: "team-pertussis", cat: "team", src: "pertussis", ar: "Bordetella pertussis", en: "Bordetella pertussis", arNote: "بوستر، فلايرين A4، كارت شكر", enNote: "Poster, two A4 flyers, thank-you card",
    parts: { poster: [3], flyer: [2, 1], cards: [4] } },
  { id: "team-zika", cat: "team", src: "zika", ar: "Zika Virus", en: "Zika Virus", arNote: "بوستر، بروشور، كارت شكر", enNote: "Poster, brochure, thank-you card", parts: { poster: [1], brochure: [2, 3], cards: [4] } },

  { id: "onswik",             cat: "posters", use: [1],       ar: "Onswik",               en: "Onswik" },
  { id: "hbv",                cat: "posters", use: [6],       ar: "Hepatitis B",          en: "Hepatitis B" },
  { id: "foundayo",           cat: "posters", use: [4],       ar: "Foundayo",             en: "Foundayo" },
  { id: "cmv",                cat: "posters", use: [1],       ar: "Cytomegalovirus",      en: "Cytomegalovirus" },
  { id: "pertussis",          cat: "posters", use: [3],       ar: "Bordetella pertussis", en: "Bordetella pertussis" },
  { id: "zika", cat: "posters", use: [1], ar: "Zika Virus", en: "Zika Virus" },
  { id: "mec233",             cat: "posters", pages: 1, ar: "Human and Equipment Safety",   en: "Human and Equipment Safety" },
  { id: "electrodiagnosis",   cat: "posters", pages: 1, ar: "Electrodiagnosis",             en: "Electrodiagnosis" },

  { id: "flyer-onswik",       cat: "flyers", src: "onswik",    use: [2],    ar: "Onswik",               en: "Onswik" },
  { id: "flyer-hbv",          cat: "flyers", src: "hbv",       use: [1],    ar: "Hepatitis B",          en: "Hepatitis B" },
  { id: "dengue",             cat: "flyers", use: [1, 2],      ar: "Dengue Fever",         en: "Dengue Fever", arNote: "تصميمين", enNote: "Two designs" },
  { id: "flyer-foundayo",     cat: "flyers", src: "foundayo",  use: [2],    ar: "Foundayo",             en: "Foundayo" },
  { id: "flyer-pertussis",    cat: "flyers", src: "pertussis", use: [2, 1], ar: "Bordetella pertussis", en: "Bordetella pertussis", arNote: "تصميمين", enNote: "Two designs" },
  { id: "flyer-cmv",          cat: "flyers", src: "cmv",       use: [2],    ar: "Cytomegalovirus",      en: "Cytomegalovirus" },
  { id: "animal-protein",     cat: "flyers", pages: 3,         ar: "Animal Protein",       en: "Animal Protein", arNote: "3 أشكال", enNote: "3 styles" },
  { id: "hip-tests",          cat: "flyers", pages: 1,         ar: "Hip Joint Special Tests", en: "Hip Joint Special Tests" },
  { id: "dysmenorrhea",       cat: "flyers", pages: 1,         ar: "Dysmenorrhea",         en: "Dysmenorrhea" },
  { id: "rtpcr",              cat: "flyers", pages: 1,         ar: "Reverse Transcriptase PCR", en: "Reverse Transcriptase PCR" },
  { id: "flyer-voltaren",     cat: "flyers", pages: 1,         ar: "Voltaren",             en: "Voltaren" },

  { id: "fosfomycin",         cat: "brochures", pages: 2, ar: "Fosfomycin",                 en: "Fosfomycin" },
  { id: "tobramycin",         cat: "brochures", pages: 2, ar: "Tobramycin",                 en: "Tobramycin" },
  { id: "medication-error",   cat: "brochures", pages: 2, ar: "Medication Error Reporting", en: "Medication Error Reporting" },
  { id: "silver-sulfadiazine", cat: "brochures", pages: 2, ar: "Silver Sulfadiazine",       en: "Silver Sulfadiazine" },
  { id: "meropenem",          cat: "brochures", pages: 2, ar: "Meropenem",                  en: "Meropenem" },
  { id: "clotrimazole",       cat: "brochures", pages: 2, ar: "Clotrimazole",               en: "Clotrimazole" },
  { id: "fluconazole",        cat: "brochures", pages: 2, ar: "Fluconazole",                en: "Fluconazole" },
  { id: "colistimethate",     cat: "brochures", pages: 2, ar: "Colistimethate Sodium",      en: "Colistimethate Sodium" },
  { id: "brochure-gout",      cat: "brochures", pages: 2, ar: "Gout",                       en: "Gout" },
  { id: "brochure-ppe",       cat: "brochures", pages: 2, ar: "PPE for COVID-19",           en: "PPE for COVID-19" },
  { id: "brochure-antiseptics", cat: "brochures", pages: 2, ar: "Antiseptics",              en: "Antiseptics" },
  { id: "brochure-onswik",    cat: "brochures", src: "onswik",   use: [3, 4], ar: "Onswik",          en: "Onswik" },
  { id: "brochure-foundayo",  cat: "brochures", src: "foundayo", use: [3],    ar: "Foundayo",        en: "Foundayo" },
  { id: "brochure-cmv",       cat: "brochures", src: "cmv",      use: [3, 4], ar: "Cytomegalovirus", en: "Cytomegalovirus" },
  { id: "brochure-dengue",    cat: "brochures", src: "dengue",   use: [3, 4], ar: "Dengue Fever",    en: "Dengue Fever" },
  { id: "brochure-zika", cat: "brochures", src: "zika", use: [2, 3], ar: "Zika Virus", en: "Zika Virus" },

  { id: "januvia",            cat: "cards", pages: 2, ar: "كروت شكر Januvia",               en: "Januvia thank-you cards" },
  { id: "crafted-smiles",     cat: "cards", pages: 1, ar: "كارت Crafted Smiles",            en: "Crafted Smiles card" },
  { id: "macrolide",          cat: "cards", pages: 6, ar: "كروت لعبة Macrolides",           en: "Macrolides game cards" },
  { id: "lab-safety",         cat: "cards", pages: 2, ar: "كروت Lab Safety",                en: "Lab safety cards" },
  { id: "ciprocin",           cat: "cards", pages: 1, ar: "كروت شوكولاتة Ciprocin",         en: "Ciprocin chocolate cards" },
  { id: "thank-you-nmu",      cat: "cards", pages: 1, ar: "كروت شكر PharmD",                en: "PharmD thank-you cards" },
  { id: "card-onswik",        cat: "cards", src: "onswik", use: [5],          ar: "كارت شكر Onswik",      en: "Onswik thank-you card" },
  { id: "card-hbv",           cat: "cards", src: "hbv",    use: [2, 3, 4, 5], ar: "كروت توعية Hepatitis B", en: "Hepatitis B awareness cards" },
  { id: "card-pertussis",     cat: "cards", src: "pertussis", use: [4], ar: "كارت شكر Bordetella pertussis", en: "Bordetella pertussis thank-you card", arNote: "مقاس A6", enNote: "A6 size" },
  { id: "card-zika", cat: "cards", src: "zika", use: [4], ar: "كارت شكر Zika Virus", en: "Zika Virus thank-you card" },

  { id: "green-tea",          cat: "labels", pages: 1, ar: "ليبل Green Tea Serum",           en: "Green Tea Serum label", bg: "#ffffff", fit: true },
  { id: "foundayo-stickers",  cat: "labels", pages: 1, ar: "ستيكرات Foundayo",               en: "Foundayo stickers" },
  { id: "onswik-box",         cat: "boxes", pages: 2, ar: "علبة Onswik",                    en: "Onswik box" },
  { id: "januvia-box",        cat: "boxes", pages: 2, ar: "علبة Januvia",                   en: "Januvia box" },
  { id: "foundayo-box",       cat: "boxes", pages: 2, ar: "علبة Foundayo",                  en: "Foundayo box" },
  { id: "xigduo-box",         cat: "boxes", pages: 3, ar: "علبتين Xigduo XR",               en: "Xigduo XR boxes" },

  { id: "organic-farming",    cat: "slides", pages: 8,  ar: "الزراعة العضوية",              en: "Organic Farming" },
  { id: "dental",             cat: "slides", pages: 9,  ar: "Mummifying and Bleaching Agents", en: "Mummifying and Bleaching Agents" },
  { id: "fashion",            cat: "slides", pages: 5,  ar: "Fashion & Style",              en: "Fashion & Style" },
  { id: "ion-chromatography", cat: "slides", pages: 18, ar: "Ion Chromatography",           en: "Ion Chromatography" },
  { id: "khodralab",          cat: "slides", pages: 12, ar: "KhodraLab", en: "KhodraLab", arNote: "عرض مشروع، 12 شريحة", enNote: "Investor pitch, 12 slides" },
  { id: "ammonium",           cat: "slides", pages: 15, ar: "Ammonium Chloride",            en: "Ammonium Chloride" },
  { id: "mulberry",           cat: "slides", pages: 18, ar: "Mulberry Leaf",                en: "Mulberry Leaf" },
  { id: "green-damietta",     cat: "slides", pages: 17, ar: "دمياط الخضراء",                en: "Green Damietta" },
  { id: "eucalyptus",         cat: "slides", pages: 17, ar: "Eucalyptus Leaf",              en: "Eucalyptus Leaf" },
  { id: "sahha",              cat: "slides", pages: 13, ar: "Sahha", en: "Sahha", arNote: "عرض للمستثمرين، 13 شريحة", enNote: "Investor pitch, 13 slides" },
  { id: "hypertension",       cat: "slides", pages: 10, ar: "Hypertension",                 en: "Hypertension" },
  { id: "pre-operative",      cat: "slides", pages: 19, ar: "Pre-operative Health Assessment", en: "Pre-operative Health Assessment" },
  { id: "dna-fingerprinting", cat: "slides", pages: 15, ar: "DNA Fingerprinting",           en: "DNA Fingerprinting" },
  { id: "inr",                cat: "slides", pages: 12, ar: "INR and the Mouth",            en: "INR and the Mouth" },
  { id: "rbcs",               cat: "slides", pages: 16, ar: "RBCs and the Mouth",           en: "RBCs and the Mouth" },
  { id: "incubators",         cat: "slides", pages: 12, ar: "Business Incubators in Egypt", en: "Business Incubators in Egypt" },
  { id: "drop-of-blood",      cat: "slides", pages: 16, ar: "What Can a Drop of Blood Tell Us?", en: "What Can a Drop of Blood Tell Us?" },
  { id: "silent-witness",     cat: "slides", pages: 9,  ar: "Silent Witness",               en: "Silent Witness" },
  { id: "cefotaxime",         cat: "slides", pages: 14, ar: "Cefotaxime",                   en: "Cefotaxime" },
  { id: "constipation-drugs", cat: "slides", pages: 23, ar: "Constipation Drugs",           en: "Constipation Drugs" },
  { id: "natural-anti-inflammatory", cat: "slides", pages: 16, ar: "Natural Anti-inflammatory Agents", en: "Natural Anti-inflammatory Agents" },
  { id: "noscapine",          cat: "slides", pages: 12, ar: "Noscapine",                    en: "Noscapine" },
  { id: "lidocaine-procaine", cat: "slides", pages: 15, ar: "Lidocaine and Procaine",       en: "Lidocaine and Procaine" },
  { id: "buscopan",           cat: "slides", pages: 13, ar: "Buscopan",                     en: "Buscopan" },
  { id: "fatty-liver",        cat: "slides", pages: 15, ar: "Fatty Liver",                  en: "Fatty Liver" },
  { id: "rushton-turbine",    cat: "slides", pages: 20, ar: "Rushton Turbine",              en: "Rushton Turbine" },
  { id: "vaccines",           cat: "slides", pages: 9,  ar: "Vaccines and Immunization",    en: "Vaccines and Immunization" },
  { id: "ceftriaxone",        cat: "slides", pages: 8,  ar: "Ceftriaxone",                  en: "Ceftriaxone" },
  { id: "cefiderocol",        cat: "slides", pages: 8,  ar: "Cefiderocol",                  en: "Cefiderocol" },
  { id: "cefixime",           cat: "slides", pages: 8,  ar: "Cefixime",                     en: "Cefixime" },
  { id: "zerbaxa",            cat: "slides", pages: 8,  ar: "Zerbaxa",                      en: "Zerbaxa" },
  { id: "penicillin-v",       cat: "slides", pages: 8,  ar: "Penicillin V",                 en: "Penicillin V" },
  { id: "ceftriaxone-sodium", cat: "slides", pages: 8,  ar: "Ceftriaxone Sodium",           en: "Ceftriaxone Sodium" },

  { id: "proteins",           cat: "research", pages: 10, ar: "Proteins",                   en: "Proteins" },
  { id: "grassland",          cat: "research", pages: 6,  ar: "Biomes: Grassland",          en: "Biomes: Grassland" },
  { id: "cefa-storm",         cat: "research", pages: 12, feature: true, ar: "Cefa Storm", en: "Cefa Storm", arNote: "كتيب على شكل ملف قضية، 12 صفحة", enNote: "A booklet designed as a case file, 12 pages" },
  { id: "trypanosoma",        cat: "research", pages: 5,  ar: "Trypanosoma",                en: "Trypanosoma" },
  { id: "nak-atpase",         cat: "research", pages: 7,  ar: "Na⁺/K⁺ ATPase",              en: "Na⁺/K⁺ ATPase" },
  { id: "fasciola",           cat: "research", pages: 5,  ar: "Fasciola",                   en: "Fasciola" },
  { id: "ascaris",            cat: "research", pages: 5,  ar: "Ascaris lumbricoides",       en: "Ascaris lumbricoides" },
  { id: "scabies",            cat: "research", pages: 5,  ar: "اكتيفيتي Scabies",           en: "Scabies activity" },
  { id: "article-covers",     cat: "research", pages: 4,  ar: "أغلفة مقالات Parasitology",  en: "Parasitology article covers" },
  { id: "osha",               cat: "research", pages: 10, ar: "OSHA Inspections and Citations", en: "OSHA Inspections and Citations" },
  { id: "sahha-report",       cat: "research", pages: 12, ar: "Sahha", en: "Sahha", arNote: "تقرير مشروع، 12 صفحة", enNote: "Startup report, 12 pages" },
  { id: "thermometers-navy",  cat: "research", pages: 6,  ar: "Thermometers",               en: "Thermometers" },
  { id: "lenses",             cat: "research", pages: 6,  ar: "Convex and Concave Lenses",  en: "Convex and Concave Lenses" },
  { id: "pilocarpine",        cat: "research", pages: 7,  ar: "Pilocarpine",                en: "Pilocarpine" },
  { id: "thermometers-red",   cat: "research", pages: 6,  ar: "Thermometers",               en: "Thermometers" },
  { id: "chirality",          cat: "research", pages: 4,  ar: "Chirality & Racemic Mixtures", en: "Chirality & Racemic Mixtures" },
  { id: "denture-occlusion",  cat: "research", pages: 4,  ar: "Concepts of Complete Denture Occlusion", en: "Concepts of Complete Denture Occlusion" },
  { id: "thermometers-orange", cat: "research", pages: 6, ar: "Thermometers",               en: "Thermometers" },
  { id: "clinical-pharmacy-conference", cat: "research", pages: 4, ar: "Clinical Pharmacy Conference Report", en: "Clinical Pharmacy Conference Report" },
  { id: "lenses-violet",      cat: "research", pages: 6,  ar: "Convex & Concave Lenses",    en: "Convex & Concave Lenses" },
  { id: "dentifrices-mouthwashes", cat: "research", pages: 4, ar: "Dentifrices & Mouthwashes", en: "Dentifrices & Mouthwashes" },
  { id: "thermometers-modern", cat: "research", pages: 6, ar: "Thermometers",               en: "Thermometers" },
  { id: "nanotech-report",    cat: "research", pages: 4,  ar: "Nanotechnology Drug Delivery Report", en: "Nanotechnology Drug Delivery Report" },
  { id: "nursing-english",    cat: "research", pages: 7,  ar: "Nursing English Topics",     en: "Nursing English Topics" },
  { id: "dental-amalgam",     cat: "research", pages: 7,  ar: "Dental Amalgam",             en: "Dental Amalgam" },
  { id: "thermometers-teal",  cat: "research", pages: 6,  ar: "Thermometers",               en: "Thermometers" },

  { id: "ozempic-video",      cat: "video", video: true, pages: 1, ar: "Ozempic في دقيقة", en: "Ozempic in one minute" },

  { id: "logo-main",          cat: "logos", pages: 1, ar: "اللوجو الأساسي",       en: "Main logo", arNote: "Smart Design", enNote: "Smart Design" },
  { id: "logo-dark",          cat: "logos", pages: 1, ar: "النسخة الغامقة",       en: "Dark version", arNote: "Smart Design", enNote: "Smart Design" },
  { id: "logo-icon",          cat: "logos", pages: 1, ar: "أيقونة البروفايل",     en: "Profile icon", arNote: "Smart Design", enNote: "Smart Design" }
];

// 5) آراء الناس فينا: صور المحادثات في فولدر img/reviews بالترتيب (1.webp و 2.webp …)
//    الاسم متغطي في كل صورة، وبيظهر بس الطلب وسؤال «رايك؟» والرد
const REVIEWS = [2, 3, 4, 13, 5, 6, 16, 7, 8, 14, 9, 10, 17, 11, 15, 12, 18, 1];
