// ==========================================
// 1) القاعدة المحلية (9 عطور مع نسب تركيب دقيقة)
// ==========================================
const perfumesDB = [
    {
        name: "Sauvage (سوفاج)",
        brand: "Dior",
        keywords: ["sauvage", "dior", "سوفاج", "ديور"],
        top: ["برغموت (Bergamot)", "فلفل أسود (Pepper)"],
        heart: ["خزامى (Lavender)", "بهار (Sichuan Pepper)", "حب الهال"],
        base: ["عنبر (Ambroxan)", "مسك", "خشب الأرز", "فانيليا"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "Khamrah (خمرة)",
        brand: "Lattafa",
        keywords: ["khamrah", "خمرة", "لطافة", "lat", "التوابل"],
        top: ["قرفة", "جوزة الطيب", "برغموت"],
        heart: ["تمر", "زبيب / عنب", "فاوانيا"],
        base: ["فانيليا", "بنزوين", "عود", "تونكا"],
        recipe: { top: 20, heart: 40, base: 40 }
    },
    {
        name: "Aventus (أفنتوس)",
        brand: "Creed",
        keywords: ["aventus", "creed", "أفنتوس", "كريد"],
        top: ["أناناس", "برغموت", "تفاح أسود"],
        heart: ["خشب البتولا", "ياسمين", "بخور"],
        base: ["مسك", "عنبر", "فانيليا", "طحلب البلوط"],
        recipe: { top: 30, heart: 35, base: 35 }
    },
    {
        name: "Baccarat Rouge 540",
        brand: "MFK",
        keywords: ["baccarat", "540", "باكارات", "بكارات"],
        top: ["زعفران", "ياسمين"],
        heart: ["خشب الأرز", "عنبر"],
        base: ["مسك", "راتنج التنوب", "سكر كريمي/غورماند"],
        recipe: { top: 20, heart: 40, base: 40 }
    },
    {
        name: "Hawas (هواس)",
        brand: "Rasasi",
        keywords: ["hawas", "rasasi", "هواس", "رصاصي"],
        top: ["برغموت", "تفاح", "قرفة"],
        heart: ["ماء البحر / زنبق الماء", "ياسمين", "أمبروكسان"],
        base: ["مسك", "عنبر", "خشب الأرز"],
        recipe: { top: 30, heart: 35, base: 35 }
    },
    {
        name: "Bleu de Chanel",
        brand: "Chanel",
        keywords: ["bleu", "chanel", "بلو", "شانيل"],
        top: ["ليمون", "نعناع", "جريب فروت"],
        heart: ["زنجبيل", "جوزة الطيب", "ياسمين"],
        base: ["بخور", "أرز", "صندل", "مسك"],
        recipe: { top: 30, heart: 30, base: 40 }
    },
    {
        name: "Oud Wood (عود وود)",
        brand: "Tom Ford",
        keywords: ["oud wood", "tom ford", "عود", "توم فورد"],
        top: ["عود كمبودي", "بهارات"],
        heart: ["خشب الصندل", "حبوب التونكا"],
        base: ["فانيليا", "عنبر", "أرز"],
        recipe: { top: 15, heart: 40, base: 45 }
    },
    {
        name: "9 PM",
        brand: "Afnan",
        keywords: ["9pm", "9 pm", "افنان", "تسعة"],
        top: ["تفاح", "قرفة", "برغموت"],
        heart: ["خزامى", "زهر البرتقال"],
        base: ["فانيليا", "حبوب التونكا", "عنبر"],
        recipe: { top: 25, heart: 35, base: 40 }
    },
    {
        name: "Asad (أسد)",
        brand: "Lattafa",
        keywords: ["asad", "اسد", "أسد", "لطافة"],
        top: ["أناناس", "فلفل أسود"],
        heart: ["تبغ", "قرفة", "قهوة"],
        base: ["فانيليا", "عنبر", "خشب الأرز"],
        recipe: { top: 25, heart: 35, base: 40 }
    }
];

// ==========================================
// 2) تحميل قاعدة Scento (1,500+ عطر) من perfumes.jsonl
// ==========================================
const SCENTO_URLS = [
    "./perfumes.jsonl",
    "https://raw.githubusercontent.com/Scento-com/perfume-dataset/main/perfumes.jsonl"
];

let externalPerfumes = [];
let externalLoaded = false;
let pendingQuery = null;
let currentExternalList = [];

const input = document.getElementById('perfumeInput');
const resultDiv = document.getElementById('result');
const notFoundDiv = document.getElementById('notFound');

document.getElementById('searchBtn').addEventListener('click', () => {
    searchPerfume(input.value);
});

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchPerfume(input.value);
});

async function loadExternalPerfumes() {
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
                console.log("✅ تم تحميل قاعدة العطور:", externalPerfumes.length);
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

    // إذا فشل كل شيء
    externalLoaded = true;
    externalPerfumes = [];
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

loadExternalPerfumes();

// ==========================================
// 3) أدوات مساعدة
// ==========================================
function normalize(str) {
    return String(str || "").toLowerCase().trim()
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
    const hasTop = top.length > 0;
    const hasHeart = heart.length > 0;
    const hasBase = base.length > 0;

    if (!hasTop && !hasHeart && !hasBase) return { top: 30, heart: 35, base: 35 };
    if (!hasHeart && !hasBase) return { top: 100, heart: 0, base: 0 };
    if (!hasTop && !hasBase) return { top: 0, heart: 100, base: 0 };
    if (!hasTop && !hasHeart) return { top: 0, heart: 0, base: 100 };
    if (!hasTop) return { top: 0, heart: 45, base: 55 };
    if (!hasHeart) return { top: 40, heart: 0, base: 60 };
    if (!hasBase) return { top: 40, heart: 60, base: 0 };
    return { top: 25, heart: 35, base: 40 };
}

// ==========================================
// 4) البحث
// ==========================================
function searchPerfume(query) {
    const rawQuery = String(query || "").trim();
    const q = normalize(rawQuery);
    if (!q) return;

    resultDiv.classList.add('hidden');
    notFoundDiv.classList.add('hidden');

    // 1) البحث في القاعدة المحلية أولاً
    const foundLocal = perfumesDB.find(p =>
        p.keywords.some(k => normalize(k).includes(q) || q.includes(normalize(k))) ||
        normalize(p.name).includes(q)
    );

    if (foundLocal) {
        renderLocalResult(foundLocal);
        return;
    }

    // 2) إذا لم يتم تحميل القاعدة الخارجية بعد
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

        const exactNameMatch = externalPerfumes.find(p =>
            normalize(p.name) === q
        );
        if (exactNameMatch) {
            renderExternalResult(exactNameMatch);
            return;
        }

        const matches = externalPerfumes.filter(p => {
            const full = normalize(p.name + " " + p.brand);
            return words.every(w => full.includes(w));
        });

        if (matches.length === 1) {
            renderExternalResult(matches[0]);
            return;
        }

        if (matches.length > 1) {
            renderExternalList(matches, rawQuery);
            return;
        }
    }

    notFoundDiv.classList.remove('hidden');
}

// ==========================================
// 5) عرض النتائج
// ==========================================
function renderLocalResult(p) {
    resultDiv.innerHTML = `
        <div class="perfume-title">${esc(p.name)}</div>
        <div class="perfume-brand">الماركة: ${esc(p.brand)}</div>

        <div class="section-title">مكونات المقدمة (Top Notes)</div>
        <div class="notes-list">${p.top.map(n => `<span class="note-tag">${esc(n)}</span>`).join('')}</div>

        <div class="section-title">مكونات القلب (Heart Notes)</div>
        <div class="notes-list">${p.heart.map(n => `<span class="note-tag">${esc(n)}</span>`).join('')}</div>

        <div class="section-title">مكونات القاعدة (Base Notes)</div>
        <div class="notes-list">${p.base.map(n => `<span class="note-tag">${esc(n)}</span>`).join('')}</div>

        <div class="recipe-box">
            <h4>🧪 نسب التركيب المقترحة (لـ 50 مل عطر)</h4>
            <div class="recipe-row"><span>الزيوت العطرية الكلية (تركيز EDP):</span> <strong>15 مل</strong></div>
            <div class="recipe-row"><span>المقدمة:</span> <strong>${p.recipe.top}% من الزيوت</strong></div>
            <div class="recipe-row"><span>القلب:</span> <strong>${p.recipe.heart}% من الزيوت</strong></div>
            <div class="recipe-row"><span>القاعدة:</span> <strong>${p.recipe.base}% من الزيوت</strong></div>
            <div class="recipe-row"><span>الكحول الإيثيلي (96%):</span> <strong>30 مل</strong></div>
            <div class="recipe-row"><span>ماء مقطر + مثبت:</span> <strong>5 مل</strong></div>
        </div>
    `;
    resultDiv.classList.remove('hidden');
}

function renderExternalList(matches, query) {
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
        ${matches.length > 30 ? `<p style="margin-top:10px;font-size:0.8rem;color:#9e98b5">تظهر أول 30 نتيجة فقط. اكتب اسماً أدق لتقليل النتائج.</p>` : ""}
    `;
    resultDiv.classList.remove('hidden');
}

function openExternalIndex(idx) {
    const p = currentExternalList[idx];
    if (p) renderExternalResult(p);
}

function renderExternalResult(p) {
    const recipe = calcRecipe(p.top, p.heart, p.base);
    const gender = translateGender(p.gender);

    const notesSection = (title, arr) => `
        <div class="section-title">${title}</div>
        <div class="notes-list">
            ${arr.length ? arr.map(n => `<span class="note-tag">${esc(n)}</span>`).join('') : `<span class="note-tag">غير متوفر</span>`}
        </div>
    `;

    resultDiv.innerHTML = `
        <div class="perfume-title">${esc(p.name)}</div>
        <div class="perfume-brand">
            ${p.brand ? "الماركة: " + esc(p.brand) : ""}
            ${gender ? " • " + gender : ""}
            ${p.year ? " • " + esc(p.year) : ""}
            ${p.family ? " • " + esc(p.family) : ""}
        </div>

        ${p.description ? `<p style="color:#c9c3db;font-size:0.88rem;line-height:1.6;margin-bottom:12px">${esc(p.description)}</p>` : ""}

        ${notesSection("مكونات المقدمة (Top Notes)", p.top)}
        ${notesSection("مكونات القلب (Heart Notes)", p.heart)}
        ${notesSection("مكونات القاعدة (Base Notes)", p.base)}

        <div class="recipe-box">
            <h4>🧪 نسب التركيب المقترحة (لـ 50 مل عطر)</h4>
            <div class="recipe-row"><span>الزيوت العطرية الكلية (تركيز EDP):</span> <strong>15 مل</strong></div>
            <div class="recipe-row"><span>المقدمة:</span> <strong>${recipe.top}% من الزيوت</strong></div>
            <div class="recipe-row"><span>القلب:</span> <strong>${recipe.heart}% من الزيوت</strong></div>
            <div class="recipe-row"><span>القاعدة:</span> <strong>${recipe.base}% من الزيوت</strong></div>
            <div class="recipe-row"><span>الكحول الإيثيلي (96%):</span> <strong>30 مل</strong></div>
            <div class="recipe-row"><span>ماء مقطر + مثبت:</span> <strong>5 مل</strong></div>
        </div>

        ${p.url ? `<div style="margin-top:10px;font-size:0.8rem"><a href="${esc(p.url)}" target="_blank" rel="noopener" style="color:#d4af37">المصدر ↗</a></div>` : ""}
    `;
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ==========================================
// 6) التركيب المخصص عند عدم وجود العطر
// ==========================================
function generateCustom() {
    const fam = document.getElementById('familySelect').value;
    const customs = {
        oriental: { name: "مزيج شرقي ملكي", top: ["برغموت", "زعفران"], heart: ["عود", "ورد طائفي"], base: ["عنبر", "مسك", "فانيليا"] },
        fresh: { name: "مزيج منعش صيفي", top: ["ليمون", "جريب فروت", "نعناع"], heart: ["ملاحظات بحرية", "لافندر"], base: ["مسك أبيض", "خشب الأرز"] },
        woody: { name: "مزيج خشبي دافئ", top: ["فلفل أسود", "هيل"], heart: ["خشب الصندل", "أرز"], base: ["فيتيفر", "عنبر", "تونكا"] },
        floral: { name: "مزيج زهري ناعم", top: ["برغموت", "ليتشي"], heart: ["ورد", "ياسمين", "فاوانيا"], base: ["مسك أبيض", "فانيليا"] }
    };
    const c = customs[fam];
    renderLocalResult({
        name: c.name,
        brand: "تركيب مخصص",
        top: c.top,
        heart: c.heart,
        base: c.base,
        recipe: { top: 30, heart: 35, base: 35 }
    });
}
