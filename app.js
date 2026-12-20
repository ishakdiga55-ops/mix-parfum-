// ==========================================
// 1) القاعدة المحلية (عطور عربية وعالمية مع نسب تركيب)
// ==========================================
const perfumesDB = [
    {
        name: "Sauvage (سوفاج)",
        brand: "Dior",
        family: "منعش خشبي",
        gender: "رجالي",
        keywords: ["sauvage", "dior", "سوفاج", "ديور"],
        top: ["برغموت (Bergamot)", "فلفل أسود (Pepper)"],
        heart: ["خزامى (Lavender)", "بهار (Sichuan Pepper)", "حب الهال"],
        base: ["عنبر (Ambroxan)", "مسك", "خشب الأرز", "فانيليا"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "Khamrah (خمرة)",
        brand: "Lattafa",
        family: "شرقي حلو",
        gender: "للجنسين",
        keywords: ["khamrah", "خمرة", "لطافة", "lattafa", "التوابل", "تمر"],
        top: ["قرفة", "جوزة الطيب", "برغموت"],
        heart: ["تمر", "زبيب / عنب", "فاوانيا"],
        base: ["فانيليا", "بنزوين", "عود", "تونكا"],
        recipe: { top: 20, heart: 40, base: 40 }
    },
    {
        name: "Aventus (أفنتوس)",
        brand: "Creed",
        family: "فاكهي خشبي",
        gender: "رجالي",
        keywords: ["aventus", "creed", "أفنتوس", "كريد"],
        top: ["أناناس", "برغموت", "تفاح أسود"],
        heart: ["خشب البتولا", "ياسمين", "بخور"],
        base: ["مسك", "عنبر", "فانيليا", "طحلب البلوط"],
        recipe: { top: 30, heart: 35, base: 35 }
    },
    {
        name: "Baccarat Rouge 540",
        brand: "MFK",
        family: "زهري عنبري",
        gender: "للجنسين",
        keywords: ["baccarat", "540", "باكارات", "بكارات", "mfk"],
        top: ["زعفران", "ياسمين"],
        heart: ["خشب الأرز", "عنبر"],
        base: ["مسك", "راتنج التنوب", "سكر كريمي/غورماند"],
        recipe: { top: 20, heart: 40, base: 40 }
    },
    {
        name: "Hawas (هواس)",
        brand: "Rasasi",
        family: "منعش مائي",
        gender: "رجالي",
        keywords: ["hawas", "rasasi", "هواس", "رصاصي"],
        top: ["برغموت", "تفاح", "قرفة"],
        heart: ["ماء البحر / زنبق الماء", "ياسمين", "أمبروكسان"],
        base: ["مسك", "عنبر", "خشب الأرز"],
        recipe: { top: 30, heart: 35, base: 35 }
    },
    {
        name: "Bleu de Chanel",
        brand: "Chanel",
        family: "منعش خشبي",
        gender: "رجالي",
        keywords: ["bleu", "chanel", "بلو", "شانيل"],
        top: ["ليمون", "نعناع", "جريب فروت"],
        heart: ["زنجبيل", "جوزة الطيب", "ياسمين"],
        base: ["بخور", "أرز", "صندل", "مسك"],
        recipe: { top: 30, heart: 30, base: 40 }
    },
    {
        name: "Oud Wood (عود وود)",
        brand: "Tom Ford",
        family: "خشبي شرقي",
        gender: "للجنسين",
        keywords: ["oud wood", "tom ford", "عود", "توم فورد"],
        top: ["عود كمبودي", "بهارات"],
        heart: ["خشب الصندل", "حبوب التونكا"],
        base: ["فانيليا", "عنبر", "أرز"],
        recipe: { top: 15, heart: 40, base: 45 }
    },
    {
        name: "9 PM",
        brand: "Afnan",
        family: "حلو شرقي",
        gender: "رجالي",
        keywords: ["9pm", "9 pm", "افنان", "تسعة"],
        top: ["تفاح", "قرفة", "برغموت"],
        heart: ["خزامى", "زهر البرتقال"],
        base: ["فانيليا", "حبوب التونكا", "عنبر"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "Asad (أسد)",
        brand: "Lattafa",
        family: "شرقي حار",
        gender: "رجالي",
        keywords: ["asad", "اسد", "أسد", "لطافة", "lattafa"],
        top: ["أناناس", "فلفل أسود"],
        heart: ["تبغ", "قرفة", "قهوة"],
        base: ["فانيليا", "عنبر", "خشب الأرز"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "أميرة العرب (Amirat Al Arab)",
        brand: "Al Haramain",
        family: "شرقي زهري",
        gender: "نسائي",
        keywords: ["اميره العرب", "أميرة العرب", "amirat al arab", "amira", "الحرامين"],
        top: ["برغموت", "زعفران", "ورد"],
        heart: ["عود", "ورد طائفي", "ياسمين"],
        base: ["عنبر", "مسك", "فانيليا", "خشب الصندل"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "رغبة (Raghba)",
        brand: "Lattafa",
        family: "شرقي حلو",
        gender: "للجنسين",
        keywords: ["raghba", "رغبة", "لطافة", "lattafa"],
        top: ["لبان", "قرفة", "زعفران"],
        heart: ["عود", "ورد"],
        base: ["فانيليا", "سكر", "عنبر", "مسك"],
        recipe: { top: 20, heart: 35, base: 45 }
    },
    {
        name: "كلوب دي نوي (Club de Nuit Intense Man)",
        brand: "Armaf",
        family: "فاكهي خشبي",
        gender: "رجالي",
        keywords: ["club de nuit", "كلوب دي نوي", "ارماف", "armaf", "club"],
        top: ["ليمون", "أناناس", "برغموت", "كشمش أسود", "تفاح"],
        heart: ["خشب البتولا", "ياسمين", "ورد"],
        base: ["مسك", "عنبر", "باتشولي", "فانيليا"],
        recipe: { top: 30, heart: 35, base: 35 }
    },
    {
        name: "مسك الطهارة (Musk Al Tahara)",
        brand: "مسك خليجي",
        family: "مسكي ناعم",
        gender: "للجنسين",
        keywords: ["مسك الطهاره", "مسك الطهارة", "musk al tahara", "white musk", "مسك ابيض"],
        top: ["مسك أبيض", "بودري"],
        heart: ["زهور بيضاء", "زنبق"],
        base: ["مسك", "فانيليا", "خشب أبيض"],
        recipe: { top: 30, heart: 30, base: 40 }
    },
    {
        name: "عود مود (Oud Mood)",
        brand: "Lattafa",
        family: "شرقي خشبي",
        gender: "للجنسين",
        keywords: ["oud mood", "عود مود", "لطافة", "lattafa"],
        top: ["زعفران", "فلفل"],
        heart: ["عود", "ورد"],
        base: ["عنبر", "مسك", "فانيليا"],
        recipe: { top: 20, heart: 35, base: 45 }
    },
    {
        name: "فخر الرجال (Fakhar Men)",
        brand: "Lattafa",
        family: "شرقي خشبي",
        gender: "رجالي",
        keywords: ["fakhar", "فخر الرجال", "فخر", "لطافة", "lattafa"],
        top: ["ورد", "فلفل أسود", "برغموت"],
        heart: ["عود", "بخور", "ورد"],
        base: ["عنبر", "مسك", "جلد", "فانيليا"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "دلع (Dalaa)",
        brand: "عطور عربية",
        family: "فاكهي زهري",
        gender: "نسائي",
        keywords: ["دلع", "dalaa"],
        top: ["فواكه", "برغموت"],
        heart: ["ورد", "زهور"],
        base: ["مسك", "فانيليا", "عنبر"],
        recipe: { top: 30, heart: 35, base: 35 }
    },
    {
        name: "مسك الغزال (Musk Al Ghazal)",
        brand: "مسك خليجي",
        family: "مسكي",
        gender: "للجنسين",
        keywords: ["مسك الغزال", "musk al ghazal", "musk"],
        top: ["مسك", "بودري"],
        heart: ["زهور"],
        base: ["مسك أبيض", "عنبر", "فانيليا"],
        recipe: { top: 30, heart: 25, base: 45 }
    },
    {
        name: "Tobacco Vanille (توباكو فانيليا)",
        brand: "Tom Ford",
        family: "شرقي حلو",
        gender: "للجنسين",
        keywords: ["tobacco vanille", "تبغ", "توباكو", "فانيليا", "tom ford"],
        top: ["تبغ", "بهارات"],
        heart: ["فانيليا", "كاكاو", "تونكا"],
        base: ["فواكه مجففة", "خشب", "عنبر"],
        recipe: { top: 20, heart: 40, base: 40 }
    }
];

// ==========================================
// 2) قاموس ترجمة المكونات إلى العربية
// ==========================================
const NOTE_TRANSLATIONS = {
    "Apple": "تفاح", "Apricot": "مشمش", "Banana": "موز", "Bergamot": "برغموت",
    "Black Currant": "كشمش أسود", "Blackcurrant": "كشمش أسود", "Blackberry": "توت أسود",
    "Blueberry": "توت أزرق", "Cherry": "كرز", "Coconut": "جوز الهند", "Fig": "تين",
    "Grape": "عنب", "Grapefruit": "جريب فروت", "Guava": "جوافة", "Kiwi": "كيوي",
    "Lemon": "ليمون", "Lime": "ليمون أخضر", "Mango": "مانجا", "Melon": "شمام",
    "Orange": "برتقال", "Papaya": "بابايا", "Passionfruit": "باشن فروت", "Peach": "خوخ",
    "Pear": "كمثرى", "Pineapple": "أناناس", "Plum": "برقوق", "Raspberry": "توت العليق",
    "Strawberry": "فراولة", "Watermelon": "بطيخ", "Dates": "تمر", "Date": "تمر",
    "Raisin": "زبيب", "Aldehydes": "ألدهيدات", "Amber": "عنبر", "Ambergris": "عنبر",
    "Amberwood": "خشب العنبر", "Ambroxan": "أمبروكسان", "Ambrette": "أمبريت",
    "Angelica": "حشيشة الملاك", "Anise": "يانسون", "Artemisia": "أرتيميسيا",
    "Basil": "ريحان", "Bay Leaf": "ورقة الغار", "Benzoin": "بنزوين",
    "Birch": "خشب البتولا", "Birch Wood": "خشب البتولا", "Bitter Orange": "برتقال مر",
    "Black Pepper": "فلفل أسود", "Cardamom": "هال", "Caraway": "كراويا", "Caramel": "كراميل",
    "Cashmeran": "كشميران", "Cashmere Wood": "خشب الكشمير", "Cedar": "خشب الأرز",
    "Cedarwood": "خشب الأرز", "Chamomile": "بابونج", "Chocolate": "شوكولاتة",
    "Cinnamon": "قرفة", "Citrus": "حمضيات", "Citruses": "حمضيات", "Clary Sage": "مريمية",
    "Clove": "قرنفل", "Coffee": "قهوة", "Coriander": "كزبرة", "Cumin": "كمون",
    "Cypress": "سرو", "Elemi": "إيلمي", "Fennel": "شمر", "Fir": "تنوب",
    "Frankincense": "لبان", "Galbanum": "جالبانوم", "Gardenia": "غاردينيا",
    "Geranium": "إبرة الراعي", "Ginger": "زنجبيل", "Green Notes": "أوراق خضراء",
    "Green Tea": "شاي أخضر", "Guaiac Wood": "خشب الغاياك", "Hedione": "هيديون",
    "Honey": "عسل", "Immortelle": "الخالدة", "Incense": "بخور", "Iris": "سوسن",
    "Iso E Super": "إيزو إي سوبر", "Jasmine": "ياسمين", "Juniper": "عرعر",
    "Labdanum": "لبدانوم", "Lavender": "خزامى", "Leather": "جلد", "Lemon Verbena": "لويزة",
    "Licorice": "عرق السوس", "Lily of the Valley": "زنبق الوادي", "Lotus": "لوتس",
    "Magnolia": "ماغنوليا", "Mandarin": "يوسفي", "Marine Notes": "ملاحظات بحرية",
    "Sea Notes": "ملاحظات بحرية", "Aquatic Notes": "ملاحظات مائية", "Milk": "حليب",
    "Mint": "نعناع", "Musk": "مسك", "White Musk": "مسك أبيض", "Black Musk": "مسك أسود",
    "Myrrh": "مر", "Neroli": "نيرولي", "Nutmeg": "جوزة الطيب", "Oak": "بلوط",
    "Oakmoss": "طحلب البلوط", "Olibanum": "لبان", "Orange Blossom": "زهر البرتقال",
    "Orris": "أوريس", "Osmanthus": "أوسمانثوس", "Oud": "عود", "Patchouli": "باتشولي",
    "Peony": "فاوانيا", "Pepper": "فلفل", "Pine": "صنوبر", "Pink Pepper": "فلفل وردي",
    "Powdery Notes": "ملاحظات بودرية", "Rose": "ورد", "Rosewood": "خشب الورد",
    "Saffron": "زعفران", "Sage": "مريمية", "Sandalwood": "خشب الصندل",
    "Sea Salt": "ملح البحر", "Salt": "ملح", "Smoke": "دخان", "Spices": "توابل",
    "Spicy Notes": "ملاحظات حارة", "Styrax": "ستيراكس", "Suede": "شمواه",
    "Sweet Notes": "ملاحظات حلوة", "Tangerine": "يوسفي", "Tar": "قطران", "Tea": "شاي",
    "Thyme": "زعتر", "Tobacco": "تبغ", "Tonka Bean": "حبوب التونكا", "Tonka": "تونكا",
    "Tuberose": "مسك الروم", "Vanilla": "فانيليا", "Vetiver": "فيتيفر", "Violet": "بنفسج",
    "Water Lily": "زنبق الماء", "White Flowers": "زهور بيضاء", "Woody Notes": "ملاحظات خشبية",
    "Ylang-Ylang": "إيلنغ", "Ylang Ylang": "إيلنغ", "Woods": "أخشاب", "Flowers": "زهور",
    "Fruits": "فواكه", "Animalic Notes": "ملاحظات حيوانية", "Earthy Notes": "ملاحظات ترابية",
    "Green": "أخضر", "Fresh": "منعش", "Sweet": "حلو", "Spicy": "حار", "Woody": "خشبي",
    "Floral": "زهري", "Oriental": "شرقي", "Aromatic": "عشبي", "Gourmand": "غورماند",
    "Musky": "مسكي", "Resins": "راتنجات", "Balsamic": "بلسمي", "Balsam": "بلسم",
    "Tolu Balsam": "بلسم طولو", "Peru Balsam": "بلسم بيرو", "Opoponax": "أوبوبوناكس",
    "Castoreum": "قسطريوم", "Civet": "مسك الزباد", "Tree Moss": "طحلب الشجر",
    "Wormwood": "شيبة", "Carrot Seed": "بذور الجزر", "Celery Seed": "بذور الكرفس",
    "Cucumber": "خيار", "Rhubarb": "راوند", "Tomato": "طماطم", "Cocoa": "كاكاو",
    "Toffee": "توفي", "Candy": "حلوى", "Sugar": "سكر", "Maple Syrup": "شراب القيقب",
    "Marshmallow": "مارشميلو", "Cream": "كريمة", "Butter": "زبدة", "Popcorn": "فشار",
    "Bread": "خبز", "Rice": "أرز", "Oat": "شوفان", "Condensed Milk": "حليب مكثف",
    "Almond": "لوز", "Hazelnut": "بندق", "Pistachio": "فستق", "Walnut": "جوز",
    "Chestnut": "كستناء", "Nutty Notes": "ملاحظات مكسرات", "Mineral Notes": "ملاحظات معدنية",
    "Metallic": "معدني", "Petrichor": "رائحة المطر", "Rain Notes": "ملاحظات المطر",
    "Ocean": "محيط", "Seaweed": "طحالب البحر", "Algae": "طحالب", "Driftwood": "خشب البحر",
    "Sand": "رمل", "Stone": "حجر", "Fur": "فرو", "Wool": "صوف", "Cotton": "قطن",
    "Linen": "كتان", "Silk": "حرير", "Paper": "ورق", "Ink": "حبر",
    "Tobacco Leaf": "ورق التبغ", "Hay": "تبن", "Straw": "قش", "Grass": "عشب",
    "Moss": "طحلب", "Fern": "سرخس", "Ivy": "لبلاب", "Vine": "كرمة", "Leaves": "أوراق",
    "Bark": "لحاء", "Roots": "جذور", "Seeds": "بذور", "Flower": "زهرة",
    "Petals": "بتلات", "Bud": "برعم", "Blossom": "زهر", "Rum": "روم",
    "Whiskey": "ويسكي", "Wine": "نبيذ", "Champagne": "شمبانيا", "Vodka": "فودكا"
};

const NOTE_KEYS = Object.keys(NOTE_TRANSLATIONS).sort((a, b) => b.length - a.length);
const NOTE_MAP_LOWER = {};
Object.keys(NOTE_TRANSLATIONS).forEach(k => {
    NOTE_MAP_LOWER[k.toLowerCase()] = NOTE_TRANSLATIONS[k];
});

function escapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function translateNote(raw) {
    if (!raw) return "";
    const key = String(raw).trim();
    const exact = NOTE_MAP_LOWER[key.toLowerCase()];
    if (exact) return exact;

    let out = key;
    for (const en of NOTE_KEYS) {
        const re = new RegExp(`\\b${escapeRegExp(en)}\\b`, "gi");
        out = out.replace(re, NOTE_TRANSLATIONS[en]);
    }
    return out;
}

function displayNote(raw) {
    const t = translateNote(raw);
    return t || raw || "";
}

// ==========================================
// 3) تحميل قاعدة Scento (1,500+ عطر) من perfumes.jsonl
// ==========================================
const SCENTO_URLS = [
    "./perfumes.jsonl",
    "https://raw.githubusercontent.com/Scento-com/perfume-dataset/main/perfumes.jsonl"
];

let externalPerfumes = [];
let externalLoaded = false;
let pendingQuery = null;
let currentExternalList = [];
let allPerfumes = [...perfumesDB];

let selectedBlendA = null;
let selectedBlendB = null;
let lastBlend = null;

let currentPerfume = null;
let currentCalc = { size: 50, conc: 0.15 };

const perfumeInputEl = document.getElementById('perfumeInput');
const resultDiv = document.getElementById('result');
const notFoundDiv = document.getElementById('notFound');

if (perfumeInputEl) {
    perfumeInputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchPerfume(perfumeInputEl.value);
    });
}

const searchBtn = document.getElementById('searchBtn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => searchPerfume(perfumeInputEl.value));
}

// ==========================================
// تبديل التبويبات
// ==========================================
function switchTab(tab) {
    const searchPanel = document.getElementById('tabSearch');
    const blendPanel = document.getElementById('tabBlend');
    const searchBtnTab = document.getElementById('tabSearchBtn');
    const blendBtnTab = document.getElementById('tabBlendBtn');

    if (!searchPanel || !blendPanel) return;

    if (tab === 'blend') {
        searchPanel.classList.add('hidden');
        blendPanel.classList.remove('hidden');
        if (searchBtnTab) {
            searchBtnTab.classList.remove('active');
            searchBtnTab.setAttribute('aria-selected', 'false');
        }
        if (blendBtnTab) {
            blendBtnTab.classList.add('active');
            blendBtnTab.setAttribute('aria-selected', 'true');
        }
    } else {
        blendPanel.classList.add('hidden');
        searchPanel.classList.remove('hidden');
        if (blendBtnTab) {
            blendBtnTab.classList.remove('active');
            blendBtnTab.setAttribute('aria-selected', 'false');
        }
        if (searchBtnTab) {
            searchBtnTab.classList.add('active');
            searchBtnTab.setAttribute('aria-selected', 'true');
        }
    }
}

async function loadExternalPerfumes() {
    const statusEl = document.getElementById('dbStatus');
    if (statusEl) statusEl.textContent = "⏳ جاري تحميل قاعدة العطور...";

    for (const url of SCENTO_URLS) {
        try {
            const res = await fetch(url);
            if (!res.ok) continue;
            const text = await res.text();
            const cleanText = text.replace(/^\uFEFF/, '').trim();
            if (!cleanText) continue;

            const lines = cleanText.split(/\r?\n/);
            const parsed = [];
            for (const line of lines) {
                if (!line.trim()) continue;
                try {
                    const item = JSON.parse(line);
                    parsed.push(normalizeExternalItem(item));
                } catch (e) {
                    // تجاهل السطر التالف
                }
            }

            if (parsed.length > 0) {
                externalPerfumes = parsed;
                externalLoaded = true;
                rebuildAllPerfumes();
                if (statusEl) {
                    statusEl.textContent = `✅ قاعدة العطور جاهزة (${externalPerfumes.length} عطر خارجي + ${perfumesDB.length} محلي)`;
                    statusEl.classList.add('ready');
                }
                if (pendingQuery) {
                    const q = pendingQuery;
                    pendingQuery = null;
                    searchPerfume(q);
                }
                return;
            }
        } catch (e) {
            console.warn("محاولة تحميل فشلت من:", url, e);
        }
    }

    externalLoaded = true;
    externalPerfumes = [];
    rebuildAllPerfumes();
    if (statusEl) {
        statusEl.textContent = "⚠️ تعذر تحميل القاعدة الخارجية — يتم استخدام العطور المحلية فقط";
    }
    if (pendingQuery) {
        const q = pendingQuery;
        pendingQuery = null;
        searchPerfume(q);
    }
}

function normalizeExternalItem(p) {
    const name = p.name || p.perfume || p.title || "";
    const brand = p.house || p.brand || p.house_name || p.brand_name || "";
    const top = parseNotes(p.top_notes ?? p.top ?? p.notes_top ?? p.topNotes);
    const heart = parseNotes(p.heart_notes ?? p.heart ?? p.middle_notes ?? p.notes_heart ?? p.heartNotes);
    const base = parseNotes(p.base_notes ?? p.base ?? p.notes_base ?? p.baseNotes);

    return {
        name: String(name),
        brand: String(brand),
        top,
        heart,
        base,
        description: p.description || p.desc || "",
        gender: p.gender || p.sex || "",
        year: p.year || p.launch_year || "",
        family: p.family || p.olfactory_family || p.group || "",
        url: p.url || p.source_url || p.link || ""
    };
}

function parseNotes(value) {
    if (!value) return [];
    if (Array.isArray(value)) {
        return value.map(item => {
            if (typeof item === "string") return item.trim();
            if (item && typeof item === "object") {
                return String(item.name || item.note || item.title || "").trim();
            }
            return "";
        }).filter(Boolean);
    }
    return String(value)
        .split(/[;|,]/)
        .map(s => s.trim())
        .filter(Boolean);
}

function rebuildAllPerfumes() {
    const localKeys = new Set(perfumesDB.map(p => normalize((p.name || "") + "|" + (p.brand || ""))));
    const filtered = externalPerfumes.filter(p => !localKeys.has(normalize((p.name || "") + "|" + (p.brand || ""))));
    allPerfumes = [...perfumesDB, ...filtered];
}

// ==========================================
// 4) أدوات مساعدة
// ==========================================
function normalize(str) {
    return String(str || "").toLowerCase().trim()
        .replace(/[\u064B-\u0652\u0640]/g, "")
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي');
}

function esc(str) {
    return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function translateGender(g) {
    const s = String(g || "").toLowerCase();
    if (!s) return "";
    if (s.includes("women") || s.includes("female") || s.includes("نسائ")) return "نسائي";
    if (s.includes("men") || s.includes("male") || s.includes("رجال")) return "رجالي";
    return "للجنسين";
}

function calcRecipe(top, heart, base) {
    const hasTop = (top || []).length > 0;
    const hasHeart = (heart || []).length > 0;
    const hasBase = (base || []).length > 0;

    if (!hasTop && !hasHeart && !hasBase) return { top: 30, heart: 35, base: 35 };
    if (!hasHeart && !hasBase) return { top: 100, heart: 0, base: 0 };
    if (!hasTop && !hasBase) return { top: 0, heart: 100, base: 0 };
    if (!hasTop && !hasHeart) return { top: 0, heart: 0, base: 100 };
    if (!hasTop) return { top: 0, heart: 45, base: 55 };
    if (!hasHeart) return { top: 40, heart: 0, base: 60 };
    if (!hasBase) return { top: 40, heart: 60, base: 0 };
    return { top: 25, heart: 35, base: 40 };
}

function cleanPerfumeName(name) {
    return String(name || "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim() || "عطر";
}

function firstWords(str, max) {
    const STOP = new Set(["de", "la", "le", "el", "du", "des", "di", "da", "the", "of", "for", "and", "with"]);
    const words = String(str || "").split(/\s+/).filter(w => w && !STOP.has(w.toLowerCase()));
    return words.slice(0, max).join(" ") || String(str || "");
}

function familySuffix(fam) {
    const map = {
        "شرقي": "الشرقي",
        "منعش": "المنعش",
        "مائي": "البحري",
        "خشبي": "الخشبي",
        "زهري": "الزهري",
        "غورماند": "الحلو",
        "فاكهي": "الفاكهي",
        "مسكي": "المسكي",
        "متعدد": "الملكي",
        "مخصص": "المخصص"
    };
    return map[fam] || "المميز";
}

function getFamily(p) {
    if (p.family && /[\u0600-\u06FF]/.test(p.family)) return p.family;

    const top = (p.top || []).map(normalize).join(" ");
    const base = (p.base || []).map(normalize).join(" ");
    const all = [...(p.top || []), ...(p.heart || []), ...(p.base || [])].map(normalize).join(" ") + " " + normalize(p.family || "");

    const hasStrongBase = /oud|عود|leather|جلد|tobacco|تبغ|amber|عنبر|saffron|زعفران|incense|بخور/.test(base + " " + all);
    const topFresh = /citrus|حمض|lemon|ليمون|bergamot|برغموت|orange|برتقال|grapefruit|جريب|mint|نعناع|aquatic|مائي|marine|بحري|apple|تفاح|pineapple|أناناس|peach|خوخ|berry|توت|fruit|فاكه/.test(top);

    if (topFresh && !hasStrongBase) {
        if (/aquatic|مائي|marine|بحري/.test(all)) return "مائي";
        if (/apple|تفاح|pineapple|أناناس|peach|خوخ|berry|توت|fruit|فاكه/.test(top)) return "فاكهي";
        return "منعش";
    }

    if (/oud|عود|amber|عنبر|spicy|حار|tobacco|تبغ|leather|جلد|saffron|زعفران|incense|بخور|cinnamon|قرفة|clove|قرنفل|cardamom|هال|pepper|فلفل/.test(all)) return "شرقي";
    if (/woody|خشب|cedar|أرز|sandal|صندل|vetiver|فيتيفر|patchouli|باتشولي/.test(all)) return "خشبي";
    if (/floral|زهري|rose|ورد|jasmine|ياسمين|flower|زهر/.test(all)) return "زهري";
    if (/sweet|حلو|vanilla|فانيليا|caramel|كراميل|honey|عسل|gourmand|chocolate|شوكولاتة|tonka|تونكا/.test(all)) return "غورماند";
    if (/musk|مسك|powdery|بودري/.test(all)) return "مسكي";
    return "متعدد";
}

function concLabel(conc) {
    if (conc === 0.10) return "EDT 10%";
    if (conc === 0.20) return "Extrait 20%";
    return "EDP 15%";
}

// ==========================================
// 5) البحث والعرض
// ==========================================
function searchPerfume(query) {
    const rawQuery = String(query || "").trim();
    const q = normalize(rawQuery);
    if (!q) return;

    switchTab('search');

    resultDiv.classList.add('hidden');
    notFoundDiv.classList.add('hidden');

    // 1) القاعدة المحلية أولاً
    const foundLocal = perfumesDB.find(p =>
        (p.keywords || []).some(k => {
            const nk = normalize(k);
            return nk.includes(q) || q.includes(nk);
        }) ||
        normalize(p.name).includes(q) ||
        normalize(p.brand).includes(q)
    );

    if (foundLocal) {
        renderPerfume(foundLocal);
        return;
    }

    // 2) إن لم تُحمّل القاعدة الخارجية بعد
    if (!externalLoaded) {
        pendingQuery = rawQuery;
        resultDiv.innerHTML = `
            <div class="perfume-title" style="font-size:1.05rem">⏳ جاري تحميل قاعدة العطور...</div>
            <div class="perfume-brand">سيتم البحث تلقائياً بمجرد انتهاء التحميل</div>
        `;
        resultDiv.classList.remove('hidden');
        return;
    }

    // 3) البحث في قاعدة Scento
    if (externalPerfumes.length > 0) {
        const words = q.split(/\s+/).filter(Boolean);

        const exactNameMatch = externalPerfumes.find(p => normalize(p.name) === q);
        if (exactNameMatch) {
            renderPerfume(exactNameMatch);
            return;
        }

        const matches = externalPerfumes.filter(p => {
            const full = normalize((p.name || "") + " " + (p.brand || ""));
            return words.every(w => full.includes(w));
        });

        if (matches.length === 1) {
            renderPerfume(matches[0]);
            return;
        }

        if (matches.length > 1) {
            renderExternalList(matches, rawQuery);
            return;
        }
    }

    notFoundDiv.classList.remove('hidden');
}

function renderExternalList(matches, query) {
    switchTab('search');
    currentExternalList = matches;
    const shown = matches.slice(0, 30);

    resultDiv.innerHTML = `
        <div class="perfume-title">نتائج البحث عن: "${esc(query)}"</div>
        <div class="perfume-brand">عدد النتائج: ${matches.length} — اضغط على العطر لعرض مكوناته</div>
        <div class="notes-list">
            ${shown.map((p, idx) => `
                <span class="note-tag" style="cursor:pointer" onclick="openExternalIndex(${idx})">
                    ${esc(p.name)}${p.brand ? " — " + esc(p.brand) : ""}${p.year ? " (" + esc(p.year) + ")" : ""}
                </span>
            `).join('')}
        </div>
        ${matches.length > 30 ? `<p class="hint">تظهر أول 30 نتيجة فقط. اكتب اسماً أدق لتقليل النتائج.</p>` : ""}
    `;
    resultDiv.classList.remove('hidden');
}

function openExternalIndex(idx) {
    const p = currentExternalList[idx];
    if (p) renderPerfume(p);
}

function notesSection(title, arr) {
    const list = Array.isArray(arr) ? arr : [];
    return `<div class="section-title">${title}</div>
    <div class="notes-list">${list.length
        ? list.map(n => `<span class="note-tag" title="${esc(n)}">${esc(displayNote(n))}</span>`).join('')
        : `<span class="note-tag">غير متوفر</span>`}</div>`;
}

function renderPerfume(p) {
    switchTab('search');
    currentPerfume = p;
    currentCalc = { size: 50, conc: 0.15 };

    const gender = translateGender(p.gender);
    const metaParts = [];
    if (p.brand) metaParts.push("الماركة: " + esc(p.brand));
    if (gender) metaParts.push(gender);
    if (p.year) metaParts.push(esc(p.year));
    if (p.family) metaParts.push(esc(p.family));

    resultDiv.innerHTML = `
        <div class="perfume-title">${esc(p.name)}</div>
        <div class="perfume-brand">${metaParts.join(" • ")}</div>

        ${p.description ? `<p class="desc">${esc(p.description)}</p>` : ""}

        ${notesSection("مكونات المقدمة (Top Notes)", p.top || [])}
        ${notesSection("مكونات القلب (Heart Notes)", p.heart || [])}
        ${notesSection("مكونات القاعدة (Base Notes)", p.base || [])}

        <div class="recipe-box">
            <h4>🧪 حاسبة التركيب ونسب الخلط</h4>
            <div class="calc-controls">
                <label>حجم القارورة:
                    <select id="calcSize" onchange="onCalcChange('size', this.value)">
                        <option value="30">30 مل</option>
                        <option value="50" selected>50 مل</option>
                        <option value="100">100 مل</option>
                    </select>
                </label>
                <label>التركيز:
                    <select id="calcConc" onchange="onCalcChange('conc', this.value)">
                        <option value="0.10">EDT (10%)</option>
                        <option value="0.15" selected>EDP (15%)</option>
                        <option value="0.20">Extrait (20%)</option>
                    </select>
                </label>
            </div>
            <div id="recipeContent"></div>
        </div>

        <div class="perfume-actions">
            <button class="btn-secondary" onclick="useCurrentInBlend()">🧪 استخدم هذا العطر في خلط</button>
            ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="source-link">المصدر ↗</a>` : ""}
        </div>
    `;
    resultDiv.classList.remove('hidden');
    updateRecipeContent();
    resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function onCalcChange(type, val) {
    if (type === 'size') currentCalc.size = Number(val);
    else currentCalc.conc = Number(val);
    updateRecipeContent();
}

function updateRecipeContent() {
    const el = document.getElementById('recipeContent');
    if (!el || !currentPerfume) return;
    el.innerHTML = buildRecipeHTML(currentPerfume, currentCalc.size, currentCalc.conc);
}

function buildRecipeHTML(p, size, conc) {
    const pct = p.recipe || calcRecipe(p.top, p.heart, p.base);
    const totalOil = +(size * conc).toFixed(2);
    const fix = +(size * 0.02).toFixed(2);
    const water = +(size * 0.10).toFixed(2);
    let alcohol = +(size - totalOil - fix - water).toFixed(2);
    if (alcohol < 0) alcohol = 0;

    const topOil = +(totalOil * pct.top / 100).toFixed(2);
    const heartOil = +(totalOil * pct.heart / 100).toFixed(2);
    const baseOil = +(totalOil * pct.base / 100).toFixed(2);

    function layer(name, notes, oil, layerPct) {
        if (!notes || !notes.length || oil <= 0) return "";
        const each = oil / notes.length;
        const rows = notes.map(n => {
            const ml = +each.toFixed(2);
            const drops = Math.max(1, Math.round(each * 20));
            return `<div class="recipe-note-row"><span>${esc(displayNote(n))}</span><span dir="ltr">${ml} مل ≈ ${drops} قطرة</span></div>`;
        }).join("");

        return `<div class="recipe-layer">
            <div class="recipe-layer-head"><strong>${name}</strong><span dir="ltr">${oil} مل (${layerPct}%)</span></div>
            ${rows}
        </div>`;
    }

    return `
        ${layer("المقدمة (Top)", p.top || [], topOil, pct.top)}
        ${layer("القلب (Heart)", p.heart || [], heartOil, pct.heart)}
        ${layer("القاعدة (Base)", p.base || [], baseOil, pct.base)}
        <div class="recipe-layer">
            <div class="recipe-layer-head"><strong>ملخص التركيب</strong><span dir="ltr">${size} مل</span></div>
            <div class="recipe-note-row"><span>إجمالي الزيوت العطرية (${Math.round(conc * 100)}%)</span><span dir="ltr">${totalOil} مل</span></div>
            <div class="recipe-note-row"><span>الكحول الإيثيلي 96%</span><span dir="ltr">${alcohol} مل</span></div>
            <div class="recipe-note-row"><span>ماء مقطر</span><span dir="ltr">${water} مل</span></div>
            <div class="recipe-note-row"><span>مثبت</span><span dir="ltr">${fix} مل</span></div>
            <div class="recipe-note-row total"><span>الإجمالي</span><span dir="ltr">${size} مل</span></div>
        </div>
        <p class="hint">1 مل ≈ 20 قطرة — الأرقام تقريبية ويمكن تعديلها حسب ذوقك.</p>
    `;
}

// ==========================================
// 6) خلط زيتين لتوليد عطر ثالث
// ==========================================
function setupBlendAutocomplete(inputId, listId, side) {
    const inputEl = document.getElementById(inputId);
    const listEl = document.getElementById(listId);
    if (!inputEl || !listEl) return;

    inputEl.addEventListener('input', () => {
        if (side === 'A') selectedBlendA = null; else selectedBlendB = null;

        const q = normalize(inputEl.value);
        if (!q) {
            listEl.classList.add('hidden');
            listEl.innerHTML = '';
            return;
        }

        const matches = allPerfumes
            .filter(p => normalize((p.name || "") + " " + (p.brand || "")).includes(q))
            .slice(0, 10);

        if (!matches.length) {
            listEl.classList.add('hidden');
            listEl.innerHTML = '';
            return;
        }

        listEl.innerHTML = matches.map((p, i) =>
            `<div class="autocomplete-item" data-i="${i}">${esc(p.name)} <small>— ${esc(p.brand || "")}</small></div>`
        ).join('');
        listEl.classList.remove('hidden');

        const items = listEl.querySelectorAll('.autocomplete-item');
        items.forEach((item, i) => {
            const choose = () => {
                const chosen = matches[i];
                if (!chosen) return;
                inputEl.value = chosen.name;
                if (side === 'A') selectedBlendA = chosen; else selectedBlendB = chosen;
                listEl.classList.add('hidden');
                listEl.innerHTML = '';
            };
            item.addEventListener('pointerdown', (e) => { e.preventDefault(); choose(); });
            item.addEventListener('click', (e) => { e.preventDefault(); choose(); });
        });
    });

    inputEl.addEventListener('blur', () => {
        setTimeout(() => listEl.classList.add('hidden'), 250);
    });
}

function initBlendControls() {
    const ratioEl = document.getElementById('blendRatio');
    const ratioLabel = document.getElementById('ratioLabel');
    const ratioBLabel = document.getElementById('ratioBLabel');

    if (ratioEl) {
        const update = () => {
            const v = Number(ratioEl.value);
            if (ratioLabel) ratioLabel.textContent = `${v}%`;
            if (ratioBLabel) ratioBLabel.textContent = `${100 - v}%`;
        };
        ratioEl.addEventListener('input', update);
        update();
    }

    const btn = document.getElementById('blendBtn');
    if (btn) btn.addEventListener('click', onBlendClick);
}

function findPerfumeForBlend(inputVal, selected) {
    const q = normalize(inputVal);
    if (!q) return null;

    if (selected && normalize(selected.name) === q) return selected;

    const exact = allPerfumes.find(p => normalize(p.name) === q);
    if (exact) return exact;

    const partial = allPerfumes.find(p => normalize((p.name || "") + " " + (p.brand || "")).includes(q));
    return partial || null;
}

function onBlendClick() {
    const inputA = document.getElementById('blendAInput');
    const inputB = document.getElementById('blendBInput');

    const a = findPerfumeForBlend(inputA ? inputA.value : '', selectedBlendA);
    const b = findPerfumeForBlend(inputB ? inputB.value : '', selectedBlendB);

    if (!a) {
        showToast("⚠️ لم نجد الزيت الأول، اختر اسماً من القائمة المقترحة");
        return;
    }
    if (!b) {
        showToast("⚠️ لم نجد الزيت الثاني، اختر اسماً من القائمة المقترحة");
        return;
    }

    if (normalize(a.name) === normalize(b.name) && normalize(a.brand || "") === normalize(b.brand || "")) {
        showToast("⚠️ اختر عطرين مختلفين للخلط");
        return;
    }

    const ratioEl = document.getElementById('blendRatio');
    const sizeEl = document.getElementById('blendSize');
    const concEl = document.getElementById('blendConc');

    const ratioA = ratioEl ? Number(ratioEl.value) : 50;
    const size = sizeEl ? Number(sizeEl.value) : 50;
    const conc = concEl ? Number(concEl.value) : 0.15;

    const res = buildHybrid(a, b, ratioA, size, conc);
    lastBlend = res;
    renderBlendResult(res);
}

function mergeLayerNotes(aArr, bArr, aFirst, sharedSet) {
    const seen = new Set();
    const out = [];
    const source = aFirst ? [aArr || [], bArr || []] : [bArr || [], aArr || []];

    for (const arr of source) {
        for (const raw of arr) {
            const key = normalize(raw);
            if (!key || seen.has(key)) continue;
            seen.add(key);
            out.push({ raw, shared: sharedSet.has(key) });
        }
    }
    return out;
}

function estimatePerformance(mergedAllRawStr) {
    const text = normalize(mergedAllRawStr || "");

    let longevity = "متوسط (6–8 ساعات)";
    if (/oud|عود|amber|عنبر|vanilla|فانيليا|musk|مسك|tonka|تونكا|benzoin|بنزوين|patchouli|باتشولي|leather|جلد|tobacco|تبغ|sandal|صندل/.test(text)) {
        longevity = "طويل (8–12 ساعة)";
    }
    if (/citrus|حمض|lemon|ليمون|bergamot|برغموت|aquatic|مائي|marine|بحري|mint|نعناع/.test(text) &&
        !/oud|عود|amber|عنبر|vanilla|فانيليا/.test(text)) {
        longevity = "خفيف إلى متوسط (4–6 ساعات)";
    }

    let sillage = "متوسط";
    if (/oud|عود|amber|عنبر|spicy|حار|tobacco|تبغ|leather|جلد|patchouli|باتشولي/.test(text)) sillage = "قوي";
    if (/aquatic|مائي|citrus|حمض|mint|نعناع/.test(text) && !/oud|عود|amber|عنبر/.test(text)) sillage = "هادئ إلى متوسط";

    const isFresh = /fresh|منعش|citrus|حمض|aquatic|مائي|marine|بحري/.test(text);
    const isWarm = /oud|عود|amber|عنبر|vanilla|فانيليا|spicy|حار|tobacco|تبغ/.test(text);

    let season = "مناسب لجميع الفصول";
    if (isFresh && !isWarm) season = "الربيع والصيف";
    if (isWarm && !isFresh) season = "الشتاء والخريف";
    if (isFresh && isWarm) season = "متوازن (صيفي مسائي / شتوي نهاري)";

    const time = isWarm ? "المساء والمناسبات" : "النهار والاستخدام اليومي";

    return { longevity, sillage, season, time };
}

function buildHybrid(a, b, ratioA, size, conc) {
    const ratioB = 100 - ratioA;
    const famA = getFamily(a);
    const famB = getFamily(b);

    const rawA = [...(a.top || []), ...(a.heart || []), ...(a.base || [])];
    const rawB = [...(b.top || []), ...(b.heart || []), ...(b.base || [])];

    const setB = new Set(rawB.map(normalize));
    const sharedSet = new Set();
    const sharedRaws = [];

    rawA.forEach(r => {
        const k = normalize(r);
        if (k && setB.has(k) && !sharedSet.has(k)) {
            sharedSet.add(k);
            sharedRaws.push(r);
        }
    });

    const aFirst = ratioA >= ratioB;
    const mergedTop = mergeLayerNotes(a.top, b.top, aFirst, sharedSet);
    const mergedHeart = mergeLayerNotes(a.heart, b.heart, aFirst, sharedSet);
    const mergedBase = mergeLayerNotes(a.base, b.base, aFirst, sharedSet);

    const mergedAllRaws = [
        ...mergedTop.map(x => x.raw),
        ...mergedHeart.map(x => x.raw),
        ...mergedBase.map(x => x.raw)
    ];

    const totalOil = +(size * conc).toFixed(2);
    const oilA = +(totalOil * ratioA / 100).toFixed(2);
    const oilB = +(totalOil - oilA).toFixed(2);

    const fix = +(size * 0.02).toFixed(2);
    const water = +(size * 0.10).toFixed(2);
    let alcohol = +(size - totalOil - fix - water).toFixed(2);
    if (alcohol < 0) alcohol = 0;

    const cleanA = cleanPerfumeName(a.name);
    const cleanB = cleanPerfumeName(b.name);
    const hybridName = `${cleanA} × ${cleanB}`;
    const suggestedName = `${firstWords(cleanA, 2)} ${familySuffix(famB)}`;

    const performance = estimatePerformance(mergedAllRaws.join(" "));
    const combinedFamily = famA === famB ? `${famA} مزدوج` : `${famA} + ${famB}`;

    return {
        a, b, ratioA, ratioB, size, conc,
        famA, famB, combinedFamily,
        mergedTop, mergedHeart, mergedBase,
        sharedRaws,
        totalOil, oilA, oilB, fix, water, alcohol,
        hybridName, suggestedName,
        performance
    };
}

function mergedLayerHTML(title, arr) {
    return `<div class="section-title">${title}</div>
    <div class="notes-list">${arr.length
        ? arr.map(x => `<span class="note-tag ${x.shared ? 'shared' : ''}">${esc(displayNote(x.raw))}${x.shared ? ' ★' : ''}</span>`).join('')
        : `<span class="note-tag">غير متوفر</span>`}</div>`;
}

function renderBlendResult(res) {
    const blendResult = document.getElementById('blendResult');
    if (!blendResult) return;

    const concText = concLabel(res.conc);
    const dropsA = Math.max(1, Math.round(res.oilA * 20));
    const dropsB = Math.max(1, Math.round(res.oilB * 20));
    const sharedText = res.sharedRaws.length
        ? res.sharedRaws.map(n => esc(displayNote(n))).join("، ")
        : "لا يوجد";

    blendResult.innerHTML = `
        <div class="perfume-title">✨ ${esc(res.hybridName)}</div>
        <div class="perfume-brand">
            الاسم المقترح: <strong>${esc(res.suggestedName)}</strong><br>
            العائلة الناتجة: ${esc(res.combinedFamily)}<br>
            نسبة الخلط: ${esc(cleanPerfumeName(res.a.name))} ${res.ratioA}% + ${esc(cleanPerfumeName(res.b.name))} ${res.ratioB}%
        </div>

        ${mergedLayerHTML("مكونات المقدمة الناتجة (Top)", res.mergedTop)}
        ${mergedLayerHTML("مكونات القلب الناتجة (Heart)", res.mergedHeart)}
        ${mergedLayerHTML("مكونات القاعدة الناتجة (Base)", res.mergedBase)}

        <p class="hint">★ = مكون مشترك بين العطرين — المكونات المشتركة: ${sharedText}</p>

        <div class="section-title">الأداء المتوقع</div>
        <div class="notes-list">
            <span class="note-tag">⏳ الثبات: ${esc(res.performance.longevity)}</span>
            <span class="note-tag">💨 الفوحان: ${esc(res.performance.sillage)}</span>
            <span class="note-tag">🌤️ الموسم: ${esc(res.performance.season)}</span>
            <span class="note-tag">🕒 الوقت: ${esc(res.performance.time)}</span>
        </div>

        <div class="recipe-box">
            <h4>🧪 وصفة الخلط النهائية (<span dir="ltr">${res.size} مل — ${concText}</span>)</h4>
            <div class="recipe-layer">
                <div class="recipe-layer-head"><strong>الزيوت العطرية</strong><span dir="ltr">${res.totalOil} مل</span></div>
                <div class="recipe-note-row">
                    <span>زيت ${esc(cleanPerfumeName(res.a.name))} (${res.ratioA}%)</span>
                    <span dir="ltr">${res.oilA} مل ≈ ${dropsA} قطرة</span>
                </div>
                <div class="recipe-note-row">
                    <span>زيت ${esc(cleanPerfumeName(res.b.name))} (${res.ratioB}%)</span>
                    <span dir="ltr">${res.oilB} مل ≈ ${dropsB} قطرة</span>
                </div>
                <div class="recipe-note-row"><span>الكحول الإيثيلي 96%</span><span dir="ltr">${res.alcohol} مل</span></div>
                <div class="recipe-note-row"><span>ماء مقطر</span><span dir="ltr">${res.water} مل</span></div>
                <div class="recipe-note-row"><span>مثبت</span><span dir="ltr">${res.fix} مل</span></div>
                <div class="recipe-note-row total"><span>الإجمالي</span><span dir="ltr">${res.size} مل</span></div>
            </div>
        </div>

        <div class="steps-box">
            <strong>طريقة الخلط:</strong>
            <ol>
                <li>اخلط زيت العطر الأول مع زيت العطر الثاني في زجاجة نظيفة.</li>
                <li>أضف المثبت وحرّك برفق.</li>
                <li>أضف الكحول تدريجياً ثم الماء المقطر.</li>
                <li>رج الزجاجة جيداً واتركها في مكان بارد ومظلم أسبوعين على الأقل لتنضج.</li>
            </ol>
        </div>

        <button class="copy-btn" onclick="copyBlendRecipe()">📋 نسخ وصفة الخلط</button>
    `;

    blendResult.classList.remove('hidden');
    setTimeout(() => {
        blendResult.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
}

function copyBlendRecipe() {
    const b = lastBlend;
    if (!b) return;

    const concText = concLabel(b.conc);
    const topText = b.mergedTop.map(x => displayNote(x.raw)).join("، ");
    const heartText = b.mergedHeart.map(x => displayNote(x.raw)).join("، ");
    const baseText = b.mergedBase.map(x => displayNote(x.raw)).join("، ");
    const sharedText = b.sharedRaws.length ? b.sharedRaws.map(displayNote).join("، ") : "لا يوجد";

    const lines = [
        `✨ ${b.hybridName}`,
        `الاسم المقترح: ${b.suggestedName}`,
        `العائلة: ${b.combinedFamily}`,
        `الخلط: ${cleanPerfumeName(b.a.name)} ${b.ratioA}% + ${cleanPerfumeName(b.b.name)} ${b.ratioB}%`,
        `الحجم: ${b.size} مل — التركيز: ${concText}`,
        `زيت العطر الأول: ${b.oilA} مل ≈ ${Math.round(b.oilA * 20)} قطرة`,
        `زيت العطر الثاني: ${b.oilB} مل ≈ ${Math.round(b.oilB * 20)} قطرة`,
        `إجمالي الزيوت: ${b.totalOil} مل`,
        `الكحول 96%: ${b.alcohol} مل`,
        `ماء مقطر: ${b.water} مل`,
        `مثبت: ${b.fix} مل`,
        `المقدمة: ${topText || "غير متوفر"}`,
        `القلب: ${heartText || "غير متوفر"}`,
        `القاعدة: ${baseText || "غير متوفر"}`,
        `المكونات المشتركة: ${sharedText}`,
        `الثبات المتوقع: ${b.performance.longevity}`,
        `الفوحان المتوقع: ${b.performance.sillage}`,
        `الموسم: ${b.performance.season} | الوقت: ${b.performance.time}`,
        ``,
        `طريقة الخلط: اخلط الزيتين، أضف المثبت، ثم الكحول تدريجياً والماء المقطر، ورج جيداً واتركه أسبوعين.`
    ];

    copyText(lines.join("\n"));
}

async function copyText(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            showToast("✅ تم نسخ وصفة الخلط");
            return;
        }
    } catch (e) {
        // fallback
    }

    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();

    try {
        document.execCommand('copy');
        showToast("✅ تم نسخ وصفة الخلط");
    } catch (e) {
        showToast("⚠️ تعذر النسخ، انسخ النص يدوياً");
    }
    document.body.removeChild(ta);
}

let toastTimer = null;
function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function useCurrentInBlend() {
    if (!currentPerfume) return;
    selectedBlendA = currentPerfume;
    const inputA = document.getElementById('blendAInput');
    if (inputA) inputA.value = currentPerfume.name;

    switchTab('blend');

    const section = document.querySelector('.blend-section');
    if (section) {
        setTimeout(() => section.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    }
    showToast("تم اختيار العطر الأول — اختر الزيت الثاني");
}

// ==========================================
// 7) التركيب المخصص عند عدم وجود العطر
// ==========================================
function generateCustom() {
    const famSelect = document.getElementById('familySelect');
    const fam = famSelect ? famSelect.value : 'oriental';
    const customs = {
        oriental: {
            name: "مزيج شرقي ملكي",
            top: ["برغموت", "زعفران"],
            heart: ["عود", "ورد طائفي"],
            base: ["عنبر", "مسك", "فانيليا"]
        },
        fresh: {
            name: "مزيج منعش صيفي",
            top: ["ليمون", "جريب فروت", "نعناع"],
            heart: ["ملاحظات بحرية", "لافندر"],
            base: ["مسك أبيض", "خشب الأرز"]
        },
        woody: {
            name: "مزيج خشبي دافئ",
            top: ["فلفل أسود", "هيل"],
            heart: ["خشب الصندل", "أرز"],
            base: ["فيتيفر", "عنبر", "تونكا"]
        },
        floral: {
            name: "مزيج زهري ناعم",
            top: ["برغموت", "ليتشي"],
            heart: ["ورد", "ياسمين", "فاوانيا"],
            base: ["مسك أبيض", "فانيليا"]
        }
    };
    const c = customs[fam] || customs.oriental;

    renderPerfume({
        name: c.name,
        brand: "تركيب مخصص",
        family: "مخصص",
        gender: "للجنسين",
        top: c.top,
        heart: c.heart,
        base: c.base,
        recipe: { top: 30, heart: 35, base: 35 }
    });
}

// ==========================================
// 8) التشغيل الأولي
// ==========================================
rebuildAllPerfumes();
setupBlendAutocomplete('blendAInput', 'blendAList', 'A');
setupBlendAutocomplete('blendBInput', 'blendBList', 'B');
initBlendControls();
loadExternalPerfumes();