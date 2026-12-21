// ==========================================
// 1) القاعدة المحلية الأساسية
// ==========================================
const perfumesDB = [
    { name: "Sauvage (سوفاج)", brand: "Dior", family: "منعش خشبي", gender: "رجالي", keywords: ["sauvage","dior","سوفاج","ديور"], top: ["برغموت (Bergamot)","فلفل أسود (Pepper)"], heart: ["خزامى (Lavender)","بهار (Sichuan Pepper)","حب الهال"], base: ["عنبر (Ambroxan)","مسك","خشب الأرز","فانيليا"], recipe: { top: 25, heart: 35, base: 40 } },
    { name: "Khamrah (خمرة)", brand: "Lattafa", family: "شرقي حلو", gender: "للجنسين", keywords: ["khamrah","خمرة","لطافة","lattafa","التوابل","تمر"], top: ["قرفة","جوزة الطيب","برغموت"], heart: ["تمر","زبيب / عنب","فاوانيا"], base: ["فانيليا","بنزوين","عود","تونكا"], recipe: { top: 20, heart: 40, base: 40 } },
    { name: "Aventus (أفنتوس)", brand: "Creed", family: "فاكهي خشبي", gender: "رجالي", keywords: ["aventus","creed","أفنتوس","كريد"], top: ["أناناس","برغموت","تفاح أسود"], heart: ["خشب البتولا","ياسمين","بخور"], base: ["مسك","عنبر","فانيليا","طحلب البلوط"], recipe: { top: 30, heart: 35, base: 35 } },
    { name: "Baccarat Rouge 540", brand: "MFK", family: "زهري عنبري", gender: "للجنسين", keywords: ["baccarat","540","باكارات","بكارات","mfk"], top: ["زعفران","ياسمين"], heart: ["خشب الأرز","عنبر"], base: ["مسك","راتنج التنوب","سكر كريمي/غورماند"], recipe: { top: 20, heart: 40, base: 40 } },
    { name: "Hawas (هواس)", brand: "Rasasi", family: "منعش مائي", gender: "رجالي", keywords: ["hawas","rasasi","هواس","رصاصي"], top: ["برغموت","تفاح","قرفة"], heart: ["ماء البحر / زنبق الماء","ياسمين","أمبروكسان"], base: ["مسك","عنبر","خشب الأرز"], recipe: { top: 30, heart: 35, base: 35 } },
    { name: "Bleu de Chanel", brand: "Chanel", family: "منعش خشبي", gender: "رجالي", keywords: ["bleu","chanel","بلو","شانيل"], top: ["ليمون","نعناع","جريب فروت"], heart: ["زنجبيل","جوزة الطيب","ياسمين"], base: ["بخور","أرز","صندل","مسك"], recipe: { top: 30, heart: 30, base: 40 } },
    { name: "Oud Wood (عود وود)", brand: "Tom Ford", family: "خشبي شرقي", gender: "للجنسين", keywords: ["oud wood","tom ford","عود","توم فورد"], top: ["عود كمبودي","بهارات"], heart: ["خشب الصندل","حبوب التونكا"], base: ["فانيليا","عنبر","أرز"], recipe: { top: 15, heart: 40, base: 45 } },
    { name: "9 PM", brand: "Afnan", family: "حلو شرقي", gender: "رجالي", keywords: ["9pm","9 pm","افنان","تسعة"], top: ["تفاح","قرفة","برغموت"], heart: ["خزامى","زهر البرتقال"], base: ["فانيليا","حبوب التونكا","عنبر"], recipe: { top: 25, heart: 35, base: 40 } },
    { name: "Asad (أسد)", brand: "Lattafa", family: "شرقي حار", gender: "رجالي", keywords: ["asad","اسد","أسد","لطافة","lattafa"], top: ["أناناس","فلفل أسود"], heart: ["تبغ","قرفة","قهوة"], base: ["فانيليا","عنبر","خشب الأرز"], recipe: { top: 25, heart: 35, base: 40 } },
    { name: "أميرة العرب (Amirat Al Arab)", brand: "Al Haramain", family: "شرقي زهري", gender: "نسائي", keywords: ["اميره العرب","أميرة العرب","amirat al arab","amira","الحرامين"], top: ["برغموت","زعفران","ورد"], heart: ["عود","ورد طائفي","ياسمين"], base: ["عنبر","مسك","فانيليا","خشب الصندل"], recipe: { top: 25, heart: 35, base: 40 } },
    { name: "رغبة (Raghba)", brand: "Lattafa", family: "شرقي حلو", gender: "للجنسين", keywords: ["raghba","رغبة","لطافة","lattafa"], top: ["لبان","قرفة","زعفران"], heart: ["عود","ورد"], base: ["فانيليا","سكر","عنبر","مسك"], recipe: { top: 20, heart: 35, base: 45 } },
    { name: "كلوب دي نوي (Club de Nuit Intense Man)", brand: "Armaf", family: "فاكهي خشبي", gender: "رجالي", keywords: ["club de nuit","كلوب دي نوي","ارماف","armaf","club"], top: ["ليمون","أناناس","برغموت","كشمش أسود","تفاح"], heart: ["خشب البتولا","ياسمين","ورد"], base: ["مسك","عنبر","باتشولي","فانيليا"], recipe: { top: 30, heart: 35, base: 35 } },
    { name: "مسك الطهارة (Musk Al Tahara)", brand: "مسك خليجي", family: "مسكي ناعم", gender: "للجنسين", keywords: ["مسك الطهاره","مسك الطهارة","musk al tahara","white musk","مسك ابيض"], top: ["مسك أبيض","بودري"], heart: ["زهور بيضاء","زنبق"], base: ["مسك","فانيليا","خشب أبيض"], recipe: { top: 30, heart: 30, base: 40 } },
    { name: "عود مود (Oud Mood)", brand: "Lattafa", family: "شرقي خشبي", gender: "للجنسين", keywords: ["oud mood","عود مود","لطافة","lattafa"], top: ["زعفران","فلفل"], heart: ["عود","ورد"], base: ["عنبر","مسك","فانيليا"], recipe: { top: 20, heart: 35, base: 45 } },
    { name: "فخر الرجال (Fakhar Men)", brand: "Lattafa", family: "شرقي خشبي", gender: "رجالي", keywords: ["fakhar","فخر الرجال","فخر","لطافة","lattafa"], top: ["ورد","فلفل أسود","برغموت"], heart: ["عود","بخور","ورد"], base: ["عنبر","مسك","جلد","فانيليا"], recipe: { top: 25, heart: 35, base: 40 } },
    { name: "دلع (Dalaa)", brand: "عطور عربية", family: "فاكهي زهري", gender: "نسائي", keywords: ["دلع","dalaa"], top: ["فواكه","برغموت"], heart: ["ورد","زهور"], base: ["مسك","فانيليا","عنبر"], recipe: { top: 30, heart: 35, base: 35 } },
    { name: "مسك الغزال (Musk Al Ghazal)", brand: "مسك خليجي", family: "مسكي", gender: "للجنسين", keywords: ["مسك الغزال","musk al ghazal","musk"], top: ["مسك","بودري"], heart: ["زهور"], base: ["مسك أبيض","عنبر","فانيليا"], recipe: { top: 30, heart: 25, base: 45 } },
    { name: "Tobacco Vanille (توباكو فانيليا)", brand: "Tom Ford", family: "شرقي حلو", gender: "للجنسين", keywords: ["tobacco vanille","تبغ","توباكو","فانيليا","tom ford"], top: ["تبغ","بهارات"], heart: ["فانيليا","كاكاو","تونكا"], base: ["فواكه مجففة","خشب","عنبر"], recipe: { top: 20, heart: 40, base: 40 } }
];

// ==========================================
// 2) قاموس ترجمة المكونات
// ==========================================
const NOTE_TRANSLATIONS = {
    "Apple":"تفاح","Apricot":"مشمش","Banana":"موز","Bergamot":"برغموت","Black Currant":"كشمش أسود","Blackcurrant":"كشمش أسود","Blackberry":"توت أسود","Blueberry":"توت أزرق","Cherry":"كرز","Coconut":"جوز الهند","Fig":"تين","Grape":"عنب","Grapefruit":"جريب فروت","Guava":"جوافة","Kiwi":"كيوي","Lemon":"ليمون","Lime":"ليمون أخضر","Mango":"مانجا","Melon":"شمام","Orange":"برتقال","Papaya":"بابايا","Passionfruit":"باشن فروت","Peach":"خوخ","Pear":"كمثرى","Pineapple":"أناناس","Plum":"برقوق","Raspberry":"توت العليق","Strawberry":"فراولة","Watermelon":"بطيخ","Dates":"تمر","Date":"تمر","Raisin":"زبيب",
    "Aldehydes":"ألدهيدات","Amber":"عنبر","Ambergris":"عنبر","Amberwood":"خشب العنبر","Ambroxan":"أمبروكسان","Ambrette":"أمبريت","Angelica":"حشيشة الملاك","Anise":"يانسون","Artemisia":"أرتيميسيا","Basil":"ريحان","Bay Leaf":"ورقة الغار","Benzoin":"بنزوين","Birch":"خشب البتولا","Birch Wood":"خشب البتولا","Bitter Orange":"برتقال مر","Black Pepper":"فلفل أسود","Cardamom":"هال","Caraway":"كراويا","Caramel":"كراميل","Cashmeran":"كشميران","Cashmere Wood":"خشب الكشمير","Cedar":"خشب الأرز","Cedarwood":"خشب الأرز","Chamomile":"بابونج","Chocolate":"شوكولاتة","Cinnamon":"قرفة","Citrus":"حمضيات","Citruses":"حمضيات","Clary Sage":"مريمية","Clove":"قرنفل","Coffee":"قهوة","Coriander":"كزبرة","Cumin":"كمون","Cypress":"سرو",
    "Elemi":"إيلمي","Fennel":"شمر","Fir":"تنوب","Frankincense":"لبان","Galbanum":"جالبانوم","Gardenia":"غاردينيا","Geranium":"إبرة الراعي","Ginger":"زنجبيل","Green Notes":"أوراق خضراء","Green Tea":"شاي أخضر","Guaiac Wood":"خشب الغاياك","Hedione":"هيديون","Honey":"عسل","Immortelle":"الخالدة","Incense":"بخور","Iris":"سوسن","Iso E Super":"إيزو إي سوبر","Jasmine":"ياسمين","Juniper":"عرعر","Labdanum":"لبدانوم","Lavender":"خزامى","Leather":"جلد","Lemon Verbena":"لويزة","Licorice":"عرق السوس","Lily of the Valley":"زنبق الوادي","Lotus":"لوتس","Magnolia":"ماغنوليا","Mandarin":"يوسفي","Marine Notes":"ملاحظات بحرية","Sea Notes":"ملاحظات بحرية","Aquatic Notes":"ملاحظات مائية","Milk":"حليب","Mint":"نعناع","Musk":"مسك","White Musk":"مسك أبيض","Black Musk":"مسك أسود","Myrrh":"مر","Neroli":"نيرولي","Nutmeg":"جوزة الطيب",
    "Oak":"بلوط","Oakmoss":"طحلب البلوط","Olibanum":"لبان","Orange Blossom":"زهر البرتقال","Orris":"أوريس","Osmanthus":"أوسمانثوس","Oud":"عود","Patchouli":"باتشولي","Peony":"فاوانيا","Pepper":"فلفل","Pine":"صنوبر","Pink Pepper":"فلفل وردي","Powdery Notes":"ملاحظات بودرية","Rose":"ورد","Rosewood":"خشب الورد","Saffron":"زعفران","Sage":"مريمية","Sandalwood":"خشب الصندل","Sea Salt":"ملح البحر","Salt":"ملح","Smoke":"دخان","Spices":"توابل","Spicy Notes":"ملاحظات حارة","Styrax":"ستيراكس","Suede":"شمواه","Sweet Notes":"ملاحظات حلوة","Tangerine":"يوسفي","Tar":"قطران","Tea":"شاي","Thyme":"زعتر","Tobacco":"تبغ","Tonka Bean":"حبوب التونكا","Tonka":"تونكا","Tuberose":"مسك الروم","Vanilla":"فانيليا","Vetiver":"فيتيفر","Violet":"بنفسج","Water Lily":"زنبق الماء","White Flowers":"زهور بيضاء","Woody Notes":"ملاحظات خشبية","Ylang-Ylang":"إيلنغ","Ylang Ylang":"إيلنغ",
    "Woods":"أخشاب","Flowers":"زهور","Fruits":"فواكه","Animalic Notes":"ملاحظات حيوانية","Earthy Notes":"ملاحظات ترابية","Green":"أخضر","Fresh":"منعش","Sweet":"حلو","Spicy":"حار","Woody":"خشبي","Floral":"زهري","Oriental":"شرقي","Aromatic":"عشبي","Gourmand":"غورماند","Musky":"مسكي","Resins":"راتنجات","Balsamic":"بلسمي","Balsam":"بلسم","Tolu Balsam":"بلسم طولو","Peru Balsam":"بلسم بيرو","Opoponax":"أوبوبوناكس","Castoreum":"قسطريوم","Civet":"مسك الزباد","Tree Moss":"طحلب الشجر","Wormwood":"شيبة","Cocoa":"كاكاو","Toffee":"توفي","Candy":"حلوى","Sugar":"سكر","Cream":"كريمة","Butter":"زبدة","Rice":"أرز","Almond":"لوز","Hazelnut":"بندق","Pistachio":"فستق","Walnut":"جوز","Moss":"طحلب","Grass":"عشب","Leaves":"أوراق","Bark":"لحاء","Roots":"جذور","Seeds":"بذور","Flower":"زهرة","Petals":"بتلات","Rum":"روم","Whiskey":"ويسكي","Wine":"نبيذ","Champagne":"شمبانيا","Vodka":"فودكا"
};

const NOTE_KEYS = Object.keys(NOTE_TRANSLATIONS).sort((a, b) => b.length - a.length);
const NOTE_MAP_LOWER = {};
Object.keys(NOTE_TRANSLATIONS).forEach(k => { NOTE_MAP_LOWER[k.toLowerCase()] = NOTE_TRANSLATIONS[k]; });

function escapeRegExp(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function normalize(str) {
    return String(str || "").toLowerCase().trim()
        .replace(/[\u064B-\u0652\u0640]/g, "")
        .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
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
    if (!raw) return "";
    const s = String(raw).trim();
    const m = s.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
    if (m) {
        const outer = m[1].trim();
        const inner = m[2].trim();
        const innerTr = translateNote(inner);
        if (outer && innerTr) {
            if (normalize(outer) === normalize(innerTr) || normalize(outer).includes(normalize(innerTr)) || normalize(innerTr).includes(normalize(outer))) {
                return outer;
            }
            if (/[\u0600-\u06FF]/.test(outer)) return outer;
            return innerTr;
        }
    }
    return translateNote(s) || s;
}

// ==========================================
// 2.5) نظام المكونات القياسي لمكتشف البدائل (Canonical Notes)
// ==========================================
const CANONICAL_GROUPS = [
    { key: "bergamot", label: "برغموت", terms: ["bergamot", "برغموت"] },
    { key: "citrus", label: "حمضيات", terms: ["lemon", "ليمون", "lime", "ليمون أخضر", "orange", "برتقال", "mandarin", "يوسفي", "tangerine", "grapefruit", "جريب فروت", "citrus", "citruses", "حمضيات", "neroli", "نيرولي", "bitter orange", "برتقال مر"] },
    { key: "apple", label: "تفاح", terms: ["apple", "تفاح", "green apple", "تفاح أخضر"] },
    { key: "pineapple", label: "أناناس", terms: ["pineapple", "أناناس"] },
    { key: "fruits", label: "فواكه", terms: ["peach", "خوخ", "apricot", "مشمش", "plum", "برقوق", "pear", "كمثرى", "berry", "توت", "currant", "كشمش", "raspberry", "توت العليق", "strawberry", "فراولة", "grape", "عنب", "melon", "بطيخ", "شمام", "mango", "مانجا", "coconut", "جوز الهند", "fig", "تين", "dates", "تمر", "raisin", "زبيب", "fruit", "fruits", "فواكه", "فاكهي"] },
    { key: "pepper", label: "فلفل/توابل", terms: ["pepper", "فلفل", "black pepper", "فلفل أسود", "pink pepper", "فلفل وردي", "sichuan", "بهار", "spicy", "حار", "spices", "توابل", "spicy notes", "ملاحظات حارة"] },
    { key: "cardamom", label: "هال", terms: ["cardamom", "هال", "حب الهال"] },
    { key: "cinnamon", label: "قرفة", terms: ["cinnamon", "قرفة"] },
    { key: "spices_warm", label: "توابل دافئة", terms: ["nutmeg", "جوزة الطيب", "clove", "قرنفل", "ginger", "زنجبيل", "cumin", "كمون", "anise", "يانسون", "caraway", "كراويا", "coriander", "كزبرة"] },
    { key: "lavender", label: "خزامى/أعشاب", terms: ["lavender", "خزامى", "لافندر", "rosemary", "إكليل الجبل", "sage", "مريمية", "clary sage", "basil", "ريحان", "thyme", "زعتر", "aromatic", "عشبي", "herbal", "artemisia", "أرتيميسيا", "bay leaf", "ورقة الغار"] },
    { key: "fresh_aquatic", label: "منعش/مائي", terms: ["mint", "نعناع", "aquatic", "مائي", "aquatic notes", "ملاحظات مائية", "marine", "marine notes", "بحري", "ملاحظات بحرية", "sea", "sea notes", "sea salt", "ملح البحر", "water", "water lily", "زنبق الماء", "ocean", "محيط"] },
    { key: "rose", label: "ورد", terms: ["rose", "ورد", "rosewood", "خشب الورد", "geranium", "إبرة الراعي", "peony", "فاوانيا", "damask rose", "ورد طائفي", "turkish rose"] },
    { key: "floral", label: "زهور", terms: ["jasmine", "ياسمين", "floral", "زهري", "flower", "flowers", "زهور", "زهرة", "زهر", "white flowers", "زهور بيضاء", "lily", "زنبق", "lily of the valley", "زنبق الوادي", "tuberose", "مسك الروم", "ylang", "ylang-ylang", "إيلنغ", "gardenia", "غاردينيا", "magnolia", "ماغنوليا", "osmanthus", "أوسمانثوس", "lotus", "لوتس", "violet", "بنفسج", "orange blossom", "زهر البرتقال"] },
    { key: "iris_powdery", label: "إيريس/بودري", terms: ["iris", "إيريس", "سوسن", "orris", "أوريس", "powdery", "powdery notes", "بودري", "ملاحظات بودرية", "aldehydes", "ألدهيدات"] },
    { key: "ambroxan", label: "عنبر/أمبروكسان", terms: ["ambroxan", "أمبروكسان", "ambrox", "amber", "عنبر", "ambergris", "amberwood", "خشب العنبر", "labdanum", "لبدانوم", "benzoin", "بنزوين", "styrax", "ستيراكس", "resins", "راتنجات"] },
    { key: "musk", label: "مسك", terms: ["musk", "مسك", "white musk", "مسك أبيض", "black musk", "مسك أسود", "musky", "مسكي", "ambrette", "أمبريت", "cashmeran", "كشميران"] },
    { key: "cedar", label: "خشب الأرز", terms: ["cedar", "cedarwood", "خشب الأرز", "أرز"] },
    { key: "woods", label: "أخشاب", terms: ["wood", "woods", "woody", "woody notes", "خشب", "خشبي", "ملاحظات خشبية", "أخشاب", "sandalwood", "sandal", "صندل", "خشب الصندل", "vetiver", "فيتيفر", "patchouli", "باتشولي", "guaiac", "guaiac wood", "خشب الغاياك", "cypress", "سرو", "juniper", "عرعر", "pine", "صنوبر", "fir", "تنوب", "oak", "بلوط", "oakmoss", "طحلب البلوط", "moss", "طحلب"] },
    { key: "birch", label: "خشب البتولا", terms: ["birch", "birch wood", "خشب البتولا", "بتولا"] },
    { key: "oud", label: "عود", terms: ["oud", "عود", "agarwood", "كمبودي", "عود كمبودي"] },
    { key: "vanilla", label: "فانيليا/تونكا", terms: ["vanilla", "فانيليا", "فانيلا", "tonka", "tonka bean", "تونكا", "حبوب التونكا"] },
    { key: "sweet", label: "حلو/غورماند", terms: ["caramel", "كراميل", "honey", "عسل", "sugar", "سكر", "chocolate", "شوكولاتة", "cacao", "كاكاو", "coffee", "قهوة", "sweet", "sweet notes", "حلو", "ملاحظات حلوة", "gourmand", "غورماند", "toffee", "توفي", "cream", "كريمة", "milk", "حليب", "condensed milk", "candy", "حلوى", "marshmallow", "مارشميلو"] },
    { key: "tobacco", label: "تبغ", terms: ["tobacco", "tobacco leaf", "تبغ", "ورق التبغ", "tobak", "توباكو"] },
    { key: "leather", label: "جلد", terms: ["leather", "جلد", "suede", "شمواه"] },
    { key: "incense", label: "بخور/دخان", terms: ["incense", "بخور", "frankincense", "لبان", "olibanum", "myrrh", "مر", "smoke", "دخان", "smoky", "دخاني"] },
    { key: "saffron", label: "زعفران", terms: ["saffron", "زعفران"] },
    { key: "fresh_green", label: "أخضر/منعش", terms: ["fresh", "منعش", "green", "green notes", "أخضر", "أوراق خضراء", "leaves", "أوراق", "grass", "عشب", "tea", "شاي", "green tea", "شاي أخضر"] }
];

const CANONICAL_LABELS = {};
CANONICAL_GROUPS.forEach(g => { CANONICAL_LABELS[g.key] = g.label; });

const NORMALIZED_CANONICAL_GROUPS = CANONICAL_GROUPS.map(g => ({
    key: g.key,
    label: g.label,
    terms: g.terms.map(t => normalize(t))
}));

function getCanonicalNoteSet(p) {
    const set = new Set();
    const allNotes = [...(p.top || []), ...(p.heart || []), ...(p.base || [])];
    if (!allNotes.length) return set;

    allNotes.forEach(raw => {
        if (!raw) return;
        const textFull = String(raw);
        const candidates = [textFull];
        const m = textFull.match(/\(([^)]+)\)/);
        if (m) candidates.push(m[1]);
        const stripped = textFull.replace(/\s*\([^)]*\)\s*/g, " ").trim();
        if (stripped) candidates.push(stripped);

        let matchedAnyGroup = false;
        candidates.forEach(cand => {
            const normCand = normalize(cand);
            if (!normCand) return;
            for (const g of NORMALIZED_CANONICAL_GROUPS) {
                for (const term of g.terms) {
                    if (!term) continue;
                    if (normCand === term || normCand.includes(term)) {
                        set.add(g.key);
                        matchedAnyGroup = true;
                    }
                }
            }
        });

        if (!matchedAnyGroup && stripped) {
            const normStripped = normalize(stripped);
            if (normStripped.length >= 2) set.add("raw:" + normStripped);
        }
    });
    return set;
}

// ==========================================
// 3) تحميل قاعدة Scento (perfumes.jsonl)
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

let selectedTastePerfume = null;
let tasteList = [];
const TASTE_STORAGE_KEY = "alchemist_taste_list_v1";

const perfumeInputEl = document.getElementById('perfumeInput');
const resultDiv = document.getElementById('result');
const notFoundDiv = document.getElementById('notFound');

if (perfumeInputEl) {
    perfumeInputEl.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchPerfume(perfumeInputEl.value); });
}
const searchBtn = document.getElementById('searchBtn');
if (searchBtn) searchBtn.addEventListener('click', () => searchPerfume(perfumeInputEl.value));

function switchTab(tab) {
    const tabs = [
        { key: 'search', panel: 'tabSearch', btn: 'tabSearchBtn' },
        { key: 'blend', panel: 'tabBlend', btn: 'tabBlendBtn' },
        { key: 'taste', panel: 'tabTaste', btn: 'tabTasteBtn' }
    ];
    tabs.forEach(t => {
        const panelEl = document.getElementById(t.panel);
        const btnEl = document.getElementById(t.btn);
        if (!panelEl || !btnEl) return;
        if (t.key === tab) {
            panelEl.classList.remove('hidden');
            btnEl.classList.add('active');
            btnEl.setAttribute('aria-selected', 'true');
        } else {
            panelEl.classList.add('hidden');
            btnEl.classList.remove('active');
            btnEl.setAttribute('aria-selected', 'false');
        }
    });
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
                } catch (e) {}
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
    if (statusEl) statusEl.textContent = "⚠️ تعذر تحميل القاعدة الخارجية — يتم استخدام العطور المحلية فقط";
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
        name: String(name), brand: String(brand), top, heart, base,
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
            if (item && typeof item === "object") return String(item.name || item.note || item.title || "").trim();
            return "";
        }).filter(Boolean);
    }
    return String(value).split(/[;|,]/).map(s => s.trim()).filter(Boolean);
}

function rebuildAllPerfumes() {
    const localKeys = new Set(perfumesDB.map(p => normalize((p.name || "") + "|" + (p.brand || ""))));
    const filtered = externalPerfumes.filter(p => !localKeys.has(normalize((p.name || "") + "|" + (p.brand || ""))));
    allPerfumes = [...perfumesDB, ...filtered];
}

// ==========================================
// 4) أدوات مساعدة
// ==========================================
function esc(str) {
    return String(str || "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function translateGender(g) {
    const s = String(g || "").toLowerCase();
    if (!s) return "";
    if (s.includes("women") || s.includes("female") || s.includes("نسائ")) return "نسائي";
    if (s.includes("men") || s.includes("male") || s.includes("رجال")) return "رجالي";
    return "للجنسين";
}

function calcRecipe(top, heart, base) {
    const hasTop = (top || []).length > 0, hasHeart = (heart || []).length > 0, hasBase = (base || []).length > 0;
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
    const map = { "شرقي":"الشرقي","منعش":"المنعش","مائي":"البحري","خشبي":"الخشبي","زهري":"الزهري","غورماند":"الحلو","فاكهي":"الفاكهي","مسكي":"المسكي","متعدد":"الملكي","مخصص":"المخصص" };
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
// 5) البحث والعرض + مكتشف البدائل
// ==========================================
function searchPerfume(query) {
    const rawQuery = String(query || "").trim();
    const q = normalize(rawQuery);
    if (!q) return;

    switchTab('search');
    resultDiv.classList.add('hidden');
    notFoundDiv.classList.add('hidden');

    const foundLocal = perfumesDB.find(p =>
        (p.keywords || []).some(k => { const nk = normalize(k); return nk.includes(q) || q.includes(nk); }) ||
        normalize(p.name).includes(q) || normalize(p.brand).includes(q)
    );
    if (foundLocal) { renderPerfume(foundLocal); return; }

    if (!externalLoaded) {
        pendingQuery = rawQuery;
        resultDiv.innerHTML = `<div class="perfume-title" style="font-size:1.05rem">⏳ جاري تحميل قاعدة العطور...</div>
        <div class="perfume-brand">سيتم البحث تلقائياً بمجرد انتهاء التحميل</div>`;
        resultDiv.classList.remove('hidden');
        return;
    }

    if (externalPerfumes.length > 0) {
        const words = q.split(/\s+/).filter(Boolean);
        const exactNameMatch = externalPerfumes.find(p => normalize(p.name) === q);
        if (exactNameMatch) { renderPerfume(exactNameMatch); return; }

        const matches = externalPerfumes.filter(p => {
            const full = normalize((p.name || "") + " " + (p.brand || ""));
            return words.every(w => full.includes(w));
        });
        if (matches.length === 1) { renderPerfume(matches[0]); return; }
        if (matches.length > 1) { renderExternalList(matches, rawQuery); return; }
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
            ${shown.map((p, idx) => `<span class="note-tag" style="cursor:pointer" onclick="openExternalIndex(${idx})">${esc(p.name)}${p.brand ? " — " + esc(p.brand) : ""}${p.year ? " (" + esc(p.year) + ")" : ""}</span>`).join('')}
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

        <div class="perfume-actions">
            <button class="btn-secondary" onclick="findSimilarPerfumes()">🔄 عطور شبيهة / بدائل</button>
            <button class="btn-secondary" onclick="useCurrentInBlend()">🧪 استخدم في خلط</button>
            ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener" class="source-link">المصدر ↗</a>` : ""}
        </div>

        <div id="dupeContainer" class="hidden" style="margin-top:14px"></div>

        <div class="recipe-box">
            <h4>🧪 حاسبة التركيب ونسب الخلط</h4>
            <div class="calc-controls">
                <label>حجم القارورة:
                    <select id="calcSize" onchange="onCalcChange('size', this.value)">
                        <option value="30">30 مل</option><option value="50" selected>50 مل</option><option value="100">100 مل</option>
                    </select>
                </label>
                <label>التركيز:
                    <select id="calcConc" onchange="onCalcChange('conc', this.value)">
                        <option value="0.10">EDT (10%)</option><option value="0.15" selected>EDP (15%)</option><option value="0.20">Extrait (20%)</option>
                    </select>
                </label>
            </div>
            <div id="recipeContent"></div>
        </div>
    `;
    resultDiv.classList.remove('hidden');
    updateRecipeContent();
    resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function getBaseNameWords(name) {
    const stop = new Set(["eau","de","parfum","toilette","edp","edt","elixir","intense","extrait","man","men","woman","women","for","hommes","homme","le","la","the","by","cologne","sport","night","noir","blue","gold"]);
    return normalize(cleanPerfumeName(name)).split(/\s+/).filter(w => w && !stop.has(w));
}

function nameSimilarity(a, b) {
    const wa = getBaseNameWords(a), wb = getBaseNameWords(b);
    if (!wa.length || !wb.length) return false;
    const setB = new Set(wb);
    return wa.some(w => w.length >= 3 && setB.has(w));
}

function familyTokens(fam) {
    const f = normalize(fam || "");
    const map = {
        "منعش": ["منعش","مائي","حمضي","عشبي","فاكهي"],
        "مائي": ["مائي","منعش","بحري","حمضي"],
        "حمضي": ["حمضي","منعش","مائي"],
        "خشبي": ["خشبي","شرقي","منعش"],
        "شرقي": ["شرقي","خشبي","حلو","زهري","مسكي"],
        "حلو": ["حلو","غورماند","شرقي","فانيليا"],
        "غورماند": ["حلو","شرقي"],
        "زهري": ["زهري","شرقي","فاكهي","منعش"],
        "فاكهي": ["فاكهي","منعش","زهري"],
        "مسكي": ["مسكي","بودري","ناعم"],
        "بودري": ["بودري","مسكي","زهري"]
    };
    const out = new Set();
    f.split(/\s+/).forEach(w => {
        if (!w) return;
        out.add(w);
        (map[w] || []).forEach(x => out.add(x));
    });
    if (!out.size) out.add("متعدد");
    return out;
}

function familySimilarity(famA, famB) {
    if (!famA || !famB) return 0;
    if (normalize(famA) === normalize(famB)) return 1;
    const ta = familyTokens(famA), tb = familyTokens(famB);
    let common = 0;
    ta.forEach(t => { if (tb.has(t)) common++; });
    if (!common) return 0;
    return Math.min(0.85, common / Math.min(ta.size, tb.size));
}

function findSimilarPerfumes() {
    if (!currentPerfume) return;
    const container = document.getElementById('dupeContainer');
    if (!container) return;

    const target = currentPerfume;
    const targetSet = getCanonicalNoteSet(target);
    const targetFam = getFamily(target);
    const targetGender = translateGender(target.gender);
    const targetNameNorm = normalize(target.name);
    const targetBrandNorm = normalize(target.brand || "");

    const strictCandidates = [];
    const familyFallback = [];

    for (const p of allPerfumes) {
        if (normalize(p.name) === targetNameNorm && normalize(p.brand || "") === targetBrandNorm) continue;

        const candSet = getCanonicalNoteSet(p);
        const fam = getFamily(p);
        const gender = translateGender(p.gender);
        const famSim = familySimilarity(targetFam, fam);
        const genderSim = (!targetGender || !gender || targetGender === gender || targetGender === "للجنسين" || gender === "للجنسين") ? 1 : 0;
        const nameSim = nameSimilarity(target.name, p.name);

        const sharedKeys = [];
        candSet.forEach(k => { if (targetSet.has(k)) sharedKeys.push(k); });

        const sharedGroupKeys = sharedKeys.filter(k => !k.startsWith("raw:"));
        const sharedRawKeys = sharedKeys.filter(k => k.startsWith("raw:"));

        const sharedCount = sharedKeys.length;
        const minSize = Math.max(1, Math.min(targetSet.size, candSet.size));
        const unionSize = Math.max(1, targetSet.size + candSet.size - sharedCount);
        const overlap = sharedCount / minSize;
        const jaccard = sharedCount / unionSize;

        const qualifiesStrict =
            sharedCount >= 2 ||
            (sharedCount >= 1 && famSim >= 0.34) ||
            (nameSim && sharedCount >= 1) ||
            (nameSim && famSim >= 0.5);

        if (!qualifiesStrict) {
            if (famSim >= 0.5 && genderSim && (candSet.size > 0 || p.family)) {
                familyFallback.push({ p, fam, gender, famSim, genderSim, sharedCount: 0, sharedKeys: [] });
            }
            continue;
        }

        let pct = 30 + (overlap * 34) + (jaccard * 24) + (famSim * 10) + (genderSim * 4) + (nameSim ? 10 : 0);
        pct = Math.min(99, Math.max(56, Math.round(pct)));

        const labels = [];
        sharedGroupKeys.slice(0, 5).forEach(k => labels.push(CANONICAL_LABELS[k] || k));
        sharedRawKeys.slice(0, 2).forEach(k => labels.push(displayNote(k.replace("raw:", ""))));

        const reasons = [];
        if (sharedCount > 0) reasons.push(`يشارك ${sharedCount} مكون/عائلة فرعية (${labels.slice(0, 4).join("، ")})`);
        if (famSim >= 0.5) reasons.push(`نفس العائلة العطرية: ${fam}`);
        if (nameSim) reasons.push(`إصدار/اسم مشابه لـ ${cleanPerfumeName(target.name)}`);

        strictCandidates.push({
            p, pct, fam, gender, famSim, nameSim,
            sharedCount, sharedLabels: labels,
            isFamilyFallback: false,
            reason: reasons.join(" • ")
        });
    }

    strictCandidates.sort((a, b) => b.pct - a.pct || b.sharedCount - a.sharedCount || b.famSim - a.famSim);
    let topDupes = strictCandidates.slice(0, 8);

    if (topDupes.length < 5) {
        familyFallback.sort((a, b) => b.famSim - a.famSim || b.genderSim - a.genderSim);
        const existingNames = new Set(topDupes.map(d => normalize(d.p.name) + "|" + normalize(d.p.brand || "")));
        for (const fb of familyFallback) {
            const key = normalize(fb.p.name) + "|" + normalize(fb.p.brand || "");
            if (existingNames.has(key)) continue;
            existingNames.add(key);
            topDupes.push({
                p: fb.p,
                pct: Math.round(52 + fb.famSim * 10 + fb.genderSim * 4),
                fam: fb.fam,
                gender: fb.gender,
                famSim: fb.famSim,
                nameSim: false,
                sharedCount: 0,
                sharedLabels: [],
                isFamilyFallback: true,
                reason: `بديل قريب من نفس العائلة العطرية (${fb.fam})${fb.gender ? " • " + fb.gender : ""}`
            });
            if (topDupes.length >= 8) break;
        }
    }

    window._currentDupes = topDupes;

    if (!topDupes.length) {
        container.innerHTML = `<div class="section-title">🔄 عطور شبيهة / بدائل</div>
        <p class="hint">لم نجد بدائل قريبة لهذا العطر في القاعدة الحالية.</p>`;
        container.classList.remove('hidden');
        return;
    }

    container.innerHTML = `
        <div class="section-title">🔄 عطور شبيهة / بدائل (${topDupes.length})</div>
        <p class="hint" style="margin-top:0;margin-bottom:10px">مرتبة حسب نسبة التشابه في المكونات والعائلة العطرية مع <strong>${esc(target.name)}</strong></p>
        ${topDupes.map((d, i) => `
            <div class="suggest-card ${i === 0 ? 'top1' : ''}">
                <div class="suggest-head">
                    <div class="suggest-name">${i === 0 ? '🥇 ' : ''}${esc(d.p.name)}</div>
                    <div class="match-badge">تشابه ${d.pct}%</div>
                </div>
                <div class="suggest-brand">${esc(d.p.brand || 'غير معروف')} ${d.fam ? '• ' + esc(d.fam) : ''} ${d.gender ? '• ' + esc(d.gender) : ''}</div>
                <div class="notes-list" style="margin-bottom:8px">
                    ${d.sharedLabels && d.sharedLabels.length
                        ? d.sharedLabels.slice(0, 5).map(n => `<span class="note-tag shared">${esc(n)}</span>`).join('')
                        : `<span class="note-tag">${d.isFamilyFallback ? 'نفس العائلة العطرية' : 'مكونات متقاربة'}</span>`}
                </div>
                <div class="suggest-reason">${esc(d.reason)}</div>
                <div class="suggest-actions">
                    <button class="btn-secondary" onclick="openDupePerfume(${i})">🔍 عرض المكونات</button>
                    <button class="btn-secondary" onclick="blendWithDupe(${i})">🧪 دمج معه</button>
                </div>
            </div>
        `).join('')}
    `;
    container.classList.remove('hidden');
    setTimeout(() => container.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
}

function openDupePerfume(idx) {
    const d = window._currentDupes?.[idx];
    if (d?.p) renderPerfume(d.p);
}

function blendWithDupe(idx) {
    const d = window._currentDupes?.[idx];
    if (!d?.p || !currentPerfume) return;
    selectedBlendA = currentPerfume;
    selectedBlendB = d.p;
    const inputA = document.getElementById('blendAInput');
    const inputB = document.getElementById('blendBInput');
    if (inputA) inputA.value = currentPerfume.name;
    if (inputB) inputB.value = d.p.name;
    switchTab('blend');
    setTimeout(() => onBlendClick(), 100);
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
        return `<div class="recipe-layer"><div class="recipe-layer-head"><strong>${name}</strong><span dir="ltr">${oil} مل (${layerPct}%)</span></div>${rows}</div>`;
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
        if (!q) { listEl.classList.add('hidden'); listEl.innerHTML = ''; return; }

        const matches = allPerfumes.filter(p => normalize((p.name || "") + " " + (p.brand || "")).includes(q)).slice(0, 10);
        if (!matches.length) { listEl.classList.add('hidden'); listEl.innerHTML = ''; return; }

        listEl.innerHTML = matches.map((p, i) => `<div class="autocomplete-item" data-i="${i}">${esc(p.name)} <small>— ${esc(p.brand || "")}</small></div>`).join('');
        listEl.classList.remove('hidden');

        listEl.querySelectorAll('.autocomplete-item').forEach((item, i) => {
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

    inputEl.addEventListener('blur', () => { setTimeout(() => listEl.classList.add('hidden'), 250); });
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
    return allPerfumes.find(p => normalize((p.name || "") + " " + (p.brand || "")).includes(q)) || null;
}

function onBlendClick() {
    const inputA = document.getElementById('blendAInput');
    const inputB = document.getElementById('blendBInput');
    const a = findPerfumeForBlend(inputA ? inputA.value : '', selectedBlendA);
    const b = findPerfumeForBlend(inputB ? inputB.value : '', selectedBlendB);

    if (!a) { showToast("⚠️ لم نجد الزيت الأول، اختر اسماً من القائمة المقترحة"); return; }
    if (!b) { showToast("⚠️ لم نجد الزيت الثاني، اختر اسماً من القائمة المقترحة"); return; }
    if (normalize(a.name) === normalize(b.name) && normalize(a.brand || "") === normalize(b.brand || "")) {
        showToast("⚠️ اختر عطرين مختلفين للخلط"); return;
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
    if (/oud|عود|amber|عنبر|vanilla|فانيليا|musk|مسك|tonka|تونكا|benzoin|بنزوين|patchouli|باتشولي|leather|جلد|tobacco|تبغ|sandal|صندل/.test(text)) longevity = "طويل (8–12 ساعة)";
    if (/citrus|حمض|lemon|ليمون|bergamot|برغموت|aquatic|مائي|marine|بحري|mint|نعناع/.test(text) && !/oud|عود|amber|عنبر|vanilla|فانيليا/.test(text)) longevity = "خفيف إلى متوسط (4–6 ساعات)";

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
    const famA = getFamily(a), famB = getFamily(b);
    const rawA = [...(a.top || []), ...(a.heart || []), ...(a.base || [])];
    const rawB = [...(b.top || []), ...(b.heart || []), ...(b.base || [])];
    const setB = new Set(rawB.map(normalize));
    const sharedSet = new Set();
    const sharedRaws = [];
    rawA.forEach(r => {
        const k = normalize(r);
        if (k && setB.has(k) && !sharedSet.has(k)) { sharedSet.add(k); sharedRaws.push(r); }
    });

    const aFirst = ratioA >= ratioB;
    const mergedTop = mergeLayerNotes(a.top, b.top, aFirst, sharedSet);
    const mergedHeart = mergeLayerNotes(a.heart, b.heart, aFirst, sharedSet);
    const mergedBase = mergeLayerNotes(a.base, b.base, aFirst, sharedSet);
    const mergedAllRaws = [...mergedTop.map(x => x.raw), ...mergedHeart.map(x => x.raw), ...mergedBase.map(x => x.raw)];

    const totalOil = +(size * conc).toFixed(2);
    const oilA = +(totalOil * ratioA / 100).toFixed(2);
    const oilB = +(totalOil - oilA).toFixed(2);
    const fix = +(size * 0.02).toFixed(2);
    const water = +(size * 0.10).toFixed(2);
    let alcohol = +(size - totalOil - fix - water).toFixed(2);
    if (alcohol < 0) alcohol = 0;

    const cleanA = cleanPerfumeName(a.name), cleanB = cleanPerfumeName(b.name);
    const hybridName = `${cleanA} × ${cleanB}`;
    const suggestedName = `${firstWords(cleanA, 2)} ${familySuffix(famB)}`;
    const performance = estimatePerformance(mergedAllRaws.join(" "));
    const combinedFamily = famA === famB ? `${famA} مزدوج` : `${famA} + ${famB}`;

    return {
        a, b, ratioA, ratioB, size, conc, famA, famB, combinedFamily,
        mergedTop, mergedHeart, mergedBase, sharedRaws,
        totalOil, oilA, oilB, fix, water, alcohol, hybridName, suggestedName, performance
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
    const sharedText = res.sharedRaws.length ? res.sharedRaws.map(n => esc(displayNote(n))).join("، ") : "لا يوجد";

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
                <div class="recipe-note-row"><span>زيت ${esc(cleanPerfumeName(res.a.name))} (${res.ratioA}%)</span><span dir="ltr">${res.oilA} مل ≈ ${dropsA} قطرة</span></div>
                <div class="recipe-note-row"><span>زيت ${esc(cleanPerfumeName(res.b.name))} (${res.ratioB}%)</span><span dir="ltr">${res.oilB} مل ≈ ${dropsB} قطرة</span></div>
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
    setTimeout(() => blendResult.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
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
        `الموسم: ${b.performance.season} | الوقت: ${b.performance.time}`
    ];
    copyText(lines.join("\n"));
}

async function copyText(text) {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            showToast("✅ تم نسخ النص");
            return;
        }
    } catch (e) {}

    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast("✅ تم نسخ النص"); }
    catch (e) { showToast("⚠️ تعذر النسخ، انسخ النص يدوياً"); }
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
    if (section) setTimeout(() => section.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    showToast("تم اختيار العطر الأول — اختر الزيت الثاني");
}

// ==========================================
// 7) تبويب تجربة الزبون
// ==========================================
function loadTasteList() {
    try {
        const raw = localStorage.getItem(TASTE_STORAGE_KEY);
        if (raw) {
            const arr = JSON.parse(raw);
            if (Array.isArray(arr)) tasteList = arr;
        }
    } catch (e) { tasteList = []; }
    renderTasteList();
}

function saveTasteList() {
    try { localStorage.setItem(TASTE_STORAGE_KEY, JSON.stringify(tasteList)); } catch (e) {}
}

function ratingLabel(score) {
    if (score === 2) return "❤️ يعجبني جداً";
    if (score === 1) return "👍 يعجبني";
    if (score === 0) return "😐 قليل";
    return "👎 لم يعجبني";
}

function ratingClass(score) {
    if (score === 2) return "r2";
    if (score === 1) return "r1";
    if (score === 0) return "r0";
    return "r-1";
}

function setupTasteAutocomplete() {
    const inputEl = document.getElementById('tasteInput');
    const listEl = document.getElementById('tasteAutocomplete');
    if (!inputEl || !listEl) return;

    inputEl.addEventListener('input', () => {
        selectedTastePerfume = null;
        const prev = document.getElementById('tastePreview');
        if (prev) prev.classList.add('hidden');

        const q = normalize(inputEl.value);
        if (!q) { listEl.classList.add('hidden'); listEl.innerHTML = ''; return; }

        const matches = allPerfumes.filter(p => normalize((p.name || "") + " " + (p.brand || "")).includes(q)).slice(0, 10);
        if (!matches.length) { listEl.classList.add('hidden'); listEl.innerHTML = ''; return; }

        listEl.innerHTML = matches.map((p, i) => `<div class="autocomplete-item" data-i="${i}">${esc(p.name)} <small>— ${esc(p.brand || "")}</small></div>`).join('');
        listEl.classList.remove('hidden');

        listEl.querySelectorAll('.autocomplete-item').forEach((item, i) => {
            const choose = () => {
                const chosen = matches[i];
                if (!chosen) return;
                selectedTastePerfume = chosen;
                inputEl.value = chosen.name;
                listEl.classList.add('hidden');
                listEl.innerHTML = '';
                showTastePreview(chosen);
            };
            item.addEventListener('pointerdown', (e) => { e.preventDefault(); choose(); });
            item.addEventListener('click', (e) => { e.preventDefault(); choose(); });
        });
    });

    inputEl.addEventListener('blur', () => { setTimeout(() => listEl.classList.add('hidden'), 250); });
}

function showTastePreview(p) {
    const box = document.getElementById('tastePreview');
    const info = document.getElementById('tastePreviewInfo');
    if (!box || !info) return;
    const fam = getFamily(p);
    const gender = translateGender(p.gender);
    info.innerHTML = `
        <div class="taste-preview-title">${esc(p.name)}</div>
        <div class="taste-preview-brand">${esc(p.brand || "غير معروف")} ${gender ? "• " + esc(gender) : ""} ${fam ? "• " + esc(fam) : ""}</div>
        <div class="notes-list">${[...(p.top || []), ...(p.heart || []), ...(p.base || [])].slice(0, 8).map(n => `<span class="note-tag">${esc(displayNote(n))}</span>`).join('')}</div>
    `;
    box.classList.remove('hidden');
}

function cancelTastePreview() {
    selectedTastePerfume = null;
    const box = document.getElementById('tastePreview');
    const inputEl = document.getElementById('tasteInput');
    if (box) box.classList.add('hidden');
    if (inputEl) inputEl.value = '';
}

function confirmAddTaste(score) {
    if (!selectedTastePerfume) { showToast("⚠️ اختر عطراً أولاً من القائمة"); return; }
    const existsIdx = tasteList.findIndex(x => normalize(x.name) === normalize(selectedTastePerfume.name) && normalize(x.brand || "") === normalize(selectedTastePerfume.brand || ""));
    if (existsIdx >= 0) {
        tasteList[existsIdx].score = score;
    } else {
        tasteList.unshift({
            id: Date.now() + Math.random().toString(36).slice(2, 6),
            name: selectedTastePerfume.name,
            brand: selectedTastePerfume.brand || "",
            family: getFamily(selectedTastePerfume),
            gender: selectedTastePerfume.gender || "",
            top: selectedTastePerfume.top || [],
            heart: selectedTastePerfume.heart || [],
            base: selectedTastePerfume.base || [],
            score
        });
    }
    saveTasteList();
    renderTasteList();
    cancelTastePreview();
    showToast(`✅ تم إضافة العطر (${ratingLabel(score)})`);
}

function changeTasteItemScore(idx, newScore) {
    const item = tasteList[idx];
    if (!item) return;
    item.score = Number(newScore);
    saveTasteList();
    renderTasteList();
}

function removeTasteItem(idx) {
    tasteList.splice(idx, 1);
    saveTasteList();
    renderTasteList();
}

function clearTasteList() {
    if (!tasteList.length) return;
    tasteList = [];
    saveTasteList();
    renderTasteList();
    const resEl = document.getElementById('tasteResult');
    if (resEl) resEl.classList.add('hidden');
    showToast("تم تفريغ قائمة التجارب");
}

function renderTasteList() {
    const countEl = document.getElementById('tasteCount');
    const listEl = document.getElementById('tasteListItems');
    if (countEl) countEl.textContent = `قائمة التجارب (${tasteList.length})`;
    if (!listEl) return;

    if (!tasteList.length) {
        listEl.innerHTML = `<p class="hint" style="margin:0">لا توجد تجارب بعد — ابحث عن عطر بالأعلى وأضف تقييم الزبون له.</p>`;
        return;
    }

    listEl.innerHTML = tasteList.map((item, idx) => `
        <div class="taste-item">
            <div class="taste-item-info">
                <div class="taste-item-name">${esc(item.name)}</div>
                <div class="taste-item-brand">${esc(item.brand || "غير معروف")} • ${esc(item.family || "")}</div>
            </div>
            <div class="taste-item-rating">
                <span class="rating-pill ${ratingClass(item.score)}">${ratingLabel(item.score)}</span>
                <select class="taste-mini-select" onchange="changeTasteItemScore(${idx}, this.value)">
                    <option value="2" ${item.score === 2 ? "selected" : ""}>❤️ جداً</option>
                    <option value="1" ${item.score === 1 ? "selected" : ""}>👍 يعجبني</option>
                    <option value="0" ${item.score === 0 ? "selected" : ""}>😐 قليل</option>
                    <option value="-1" ${item.score === -1 ? "selected" : ""}>👎 لم يعجبني</option>
                </select>
                <button class="icon-btn" title="حذف" onclick="removeTasteItem(${idx})">✕</button>
            </div>
        </div>
    `).join('');
}

function getPerfumeNoteKeys(p) {
    const keys = getCanonicalNoteSet(p);
    if (keys.size) return keys;
    const notes = [...(p.top || []), ...(p.heart || []), ...(p.base || [])];
    const set = new Set();
    notes.forEach(n => {
        const rawKey = normalize(n);
        if (rawKey) set.add(rawKey);
        const arKey = normalize(displayNote(n));
        if (arKey) set.add(arKey);
    });
    return set;
}

function analyzeTasteAndRecommend() {
    const resEl = document.getElementById('tasteResult');
    if (!resEl) return;
    if (!tasteList.length) { showToast("⚠️ أضف عطراً واحداً على الأقل مع تقييمه أولاً"); return; }

    const sortedTasted = [...tasteList].sort((a, b) => b.score - a.score);
    const bestTried = sortedTasted[0];

    const posNoteWeights = {}, negNoteWeights = {}, posFamilyWeights = {}, negFamilyWeights = {}, posGenderCount = {};

    tasteList.forEach(item => {
        const score = Number(item.score);
        const keys = getPerfumeNoteKeys(item);
        const fam = getFamily(item);

        if (score >= 1) {
            const w = score === 2 ? 3 : 1.5;
            if (fam) posFamilyWeights[fam] = (posFamilyWeights[fam] || 0) + w;
            const g = translateGender(item.gender);
            if (g) posGenderCount[g] = (posGenderCount[g] || 0) + w;
            keys.forEach(k => { posNoteWeights[k] = (posNoteWeights[k] || 0) + w; });
        } else if (score <= 0) {
            const w = score === -1 ? 3 : 1.2;
            if (fam) negFamilyWeights[fam] = (negFamilyWeights[fam] || 0) + w;
            keys.forEach(k => { negNoteWeights[k] = (negNoteWeights[k] || 0) + w; });
        }
    });

    const topPosNotes = Object.entries(posNoteWeights).sort((a, b) => b[1] - a[1]).slice(0, 8).map(x => x[0]);
    const topNegNotes = Object.entries(negNoteWeights).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]);
    const topPosFamilies = Object.entries(posFamilyWeights).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    const preferredGender = Object.entries(posGenderCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "";

    const tastedKeys = new Set(tasteList.map(x => normalize(x.name) + "|" + normalize(x.brand || "")));
    const candidates = allPerfumes.filter(p => !tastedKeys.has(normalize(p.name) + "|" + normalize(p.brand || "")));

    const scored = candidates.map(p => {
        const keys = getPerfumeNoteKeys(p);
        const fam = getFamily(p);
        let score = 50;
        let posHits = 0;
        keys.forEach(k => { if (posNoteWeights[k]) posHits += posNoteWeights[k]; });
        score += Math.min(35, posHits * 3.5);
        if (fam && posFamilyWeights[fam]) score += Math.min(14, posFamilyWeights[fam] * 4);

        let negHits = 0;
        keys.forEach(k => { if (negNoteWeights[k]) negHits += negNoteWeights[k]; });
        score -= Math.min(35, negHits * 4);
        if (fam && negFamilyWeights[fam]) score -= Math.min(12, negFamilyWeights[fam] * 4);

        const g = translateGender(p.gender);
        if (preferredGender && g === preferredGender) score += 5;

        const pct = Math.max(42, Math.min(98, Math.round(score)));
        const sharedPosKeys = [];
        keys.forEach(k => { if (posNoteWeights[k]) sharedPosKeys.push(k); });
        const uniqShared = sharedPosKeys.map(k => k.startsWith("raw:") ? displayNote(k.replace("raw:", "")) : (CANONICAL_LABELS[k] || k)).slice(0, 4);

        const reasons = [];
        if (uniqShared.length) reasons.push(`يشارك مكونات أعجبت الزبون مثل: ${uniqShared.join("، ")}`);
        if (fam && posFamilyWeights[fam]) reasons.push(`ينتمي للعائلة المحبوبة: ${fam}`);
        if (preferredGender && g === preferredGender) reasons.push(`مناسب للفئة المفضلة: ${g}`);
        if (negHits === 0 && topNegNotes.length) reasons.push(`خالٍ من المكونات التي نفّر منها`);
        if (!reasons.length) reasons.push(`عطر مميز بتوازن عالي قريب من ذوق الزبون`);
        return { p, pct, reason: reasons.join(" • "), fam, gender: g };
    }).sort((a, b) => b.pct - a.pct).slice(0, 5);

    const bestFull = allPerfumes.find(p => normalize(p.name) === normalize(bestTried.name) && normalize(p.brand || "") === normalize(bestTried.brand || "")) || bestTried;

    function keyLabel(k) {
        if (k.startsWith("raw:")) return displayNote(k.replace("raw:", ""));
        return CANONICAL_LABELS[k] || k;
    }

    resEl.innerHTML = `
        <div class="best-tried-box">
            <div class="best-tried-badge">🏆 الأفضل فيما جرّبه الزبون</div>
            <div class="perfume-title" style="font-size:1.25rem">${esc(bestTried.name)}</div>
            <div class="perfume-brand">${esc(bestTried.brand || "غير معروف")} • التقييم: ${ratingLabel(bestTried.score)}</div>
            <div class="suggest-actions">
                <button class="btn-secondary" onclick="openBestTriedInSearch()">🔍 عرض مكوناته</button>
                <button class="btn-secondary" onclick="sendBestTriedToBlend()">🧪 استخدمه في الدمج</button>
            </div>
        </div>

        <div class="section-title">بصمة ذوق الزبون</div>
        <div class="profile-chips">
            ${topPosFamilies.map(f => `<span class="chip-pos">عائلة محبوبة: ${esc(f)}</span>`).join('')}
            ${topPosNotes.slice(0, 5).map(k => `<span class="chip-pos">${esc(keyLabel(k))}</span>`).join('')}
            ${topNegNotes.slice(0, 4).map(k => `<span class="chip-neg">${esc(keyLabel(k))}</span>`).join('')}
        </div>

        <div class="section-title">✨ أفضل 5 عطور جديدة مقترحة للزبون</div>
        ${scored.map((s, i) => `
            <div class="suggest-card ${i === 0 ? 'top1' : ''}">
                <div class="suggest-head">
                    <div class="suggest-name">${i === 0 ? '🥇 ' : ''}${esc(s.p.name)}</div>
                    <div class="match-badge">توافق ${s.pct}%</div>
                </div>
                <div class="suggest-brand">${esc(s.p.brand || "غير معروف")} ${s.fam ? "• " + esc(s.fam) : ""}</div>
                <div class="suggest-reason">${esc(s.reason)}</div>
                <div class="suggest-actions">
                    <button class="btn-secondary" onclick="openSuggestedPerfume(${i})">🔍 المكونات</button>
                    <button class="btn-secondary" onclick="blendBestWithSuggested(${i})">🧪 دمج مع الأفضل</button>
                </div>
            </div>
        `).join('')}

        <button class="copy-btn" onclick="copyTasteReport()">📋 نسخ تقرير التوصية</button>
    `;

    window._tasteReport = { bestTried: bestFull, scored, topPosNotes, topNegNotes, topPosFamilies };
    resEl.classList.remove('hidden');
    setTimeout(() => resEl.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
}

function openBestTriedInSearch() {
    if (!window._tasteReport) return;
    renderPerfume(window._tasteReport.bestTried);
}

function sendBestTriedToBlend() {
    if (!window._tasteReport) return;
    currentPerfume = window._tasteReport.bestTried;
    useCurrentInBlend();
}

function openSuggestedPerfume(idx) {
    const s = window._tasteReport?.scored?.[idx];
    if (s?.p) renderPerfume(s.p);
}

function blendBestWithSuggested(idx) {
    const rep = window._tasteReport;
    if (!rep) return;
    const best = rep.bestTried, sug = rep.scored?.[idx]?.p;
    if (!best || !sug) return;
    selectedBlendA = best; selectedBlendB = sug;
    const inputA = document.getElementById('blendAInput'), inputB = document.getElementById('blendBInput');
    if (inputA) inputA.value = best.name;
    if (inputB) inputB.value = sug.name;
    switchTab('blend');
    setTimeout(() => onBlendClick(), 100);
}

function blendTopTwoTasted() {
    if (tasteList.length < 2) { showToast("⚠️ أضف عطرين على الأقل لتوليد خلطة منهما"); return; }
    const sorted = [...tasteList].sort((a, b) => b.score - a.score);
    const a = allPerfumes.find(p => normalize(p.name) === normalize(sorted[0].name) && normalize(p.brand || "") === normalize(sorted[0].brand || "")) || sorted[0];
    const b = allPerfumes.find(p => normalize(p.name) === normalize(sorted[1].name) && normalize(p.brand || "") === normalize(sorted[1].brand || "")) || sorted[1];
    selectedBlendA = a; selectedBlendB = b;
    const inputA = document.getElementById('blendAInput'), inputB = document.getElementById('blendBInput');
    if (inputA) inputA.value = a.name;
    if (inputB) inputB.value = b.name;
    switchTab('blend');
    setTimeout(() => onBlendClick(), 100);
}

function copyTasteReport() {
    const rep = window._tasteReport;
    if (!rep) return;
    function keyLabel(k) {
        if (k.startsWith("raw:")) return displayNote(k.replace("raw:", ""));
        return CANONICAL_LABELS[k] || k;
    }
    const lines = [
        `🏆 الأفضل فيما جرّبه الزبون: ${rep.bestTried.name} — ${rep.bestTried.brand || ""} (${ratingLabel(rep.bestTried.score)})`,
        `العائلات المحبوبة: ${rep.topPosFamilies.join("، ") || "غير محدد"}`,
        `مكونات مفضلة: ${rep.topPosNotes.slice(0, 6).map(keyLabel).join("، ") || "غير محدد"}`,
        `مكونات غير مفضلة: ${rep.topNegNotes.slice(0, 4).map(keyLabel).join("، ") || "لا يوجد"}`,
        ``,
        `✨ أفضل العطور المقترحة:`
    ];
    rep.scored.forEach((s, i) => {
        lines.push(`${i + 1}. ${s.p.name} (${s.p.brand || ""}) — توافق ${s.pct}% — ${s.reason}`);
    });
    copyText(lines.join("\n"));
}

// ==========================================
// 8) التركيب المخصص والتشغيل
// ==========================================
function generateCustom() {
    const famSelect = document.getElementById('familySelect');
    const fam = famSelect ? famSelect.value : 'oriental';
    const customs = {
        oriental: { name: "مزيج شرقي ملكي", top: ["برغموت","زعفران"], heart: ["عود","ورد طائفي"], base: ["عنبر","مسك","فانيليا"] },
        fresh: { name: "مزيج منعش صيفي", top: ["ليمون","جريب فروت","نعناع"], heart: ["ملاحظات بحرية","لافندر"], base: ["مسك أبيض","خشب الأرز"] },
        woody: { name: "مزيج خشبي دافئ", top: ["فلفل أسود","هيل"], heart: ["خشب الصندل","أرز"], base: ["فيتيفر","عنبر","تونكا"] },
        floral: { name: "مزيج زهري ناعم", top: ["برغموت","ليتشي"], heart: ["ورد","ياسمين","فاوانيا"], base: ["مسك أبيض","فانيليا"] }
    };
    const c = customs[fam] || customs.oriental;
    renderPerfume({ name: c.name, brand: "تركيب مخصص", family: "مخصص", gender: "للجنسين", top: c.top, heart: c.heart, base: c.base, recipe: { top: 30, heart: 35, base: 35 } });
}

rebuildAllPerfumes();
setupBlendAutocomplete('blendAInput', 'blendAList', 'A');
setupBlendAutocomplete('blendBInput', 'blendBList', 'B');
initBlendControls();
setupTasteAutocomplete();
loadTasteList();
loadExternalPerfumes();