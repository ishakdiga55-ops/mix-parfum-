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
        keywords: ["khamrah", "خمرة", "لطافة", "lat",
                    "التوابل"],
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
        heart: ["خشب الأرز", "عنبر"]
        , base: ["مسك", "راتنج التنوب", "سكر كريمي/غورماند"],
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
        base: ["فانيلا", "عنبر", "أرز"],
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

const input = document.getElementById('perfumeInput');
const resultDiv = document.getElementById('result');
const notFoundDiv = document.getElementById('notFound');

document.getElementById('searchBtn').addEventListener('click', () => {
    searchPerfume(input.value);
});

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchPerfume(input.value);
});

function normalize(str) {
    return str.toLowerCase().trim()
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي');
}

function searchPerfume(query) {
    const q = normalize(query);
    if (!q) return;

    resultDiv.classList.add('hidden');
    notFoundDiv.classList.add('hidden');

    const found = perfumesDB.find(p => 
        p.keywords.some(k => normalize(k).includes(q) || q.includes(normalize(k)))
    );

    if (found) {
        renderResult(found);
    } else {
        notFoundDiv.classList.remove('hidden');
    }
}

function renderResult(p) {
    resultDiv.innerHTML = `
        <div class="perfume-title">${p.name}</div>
        <div class="perfume-brand">الماركة: ${p.brand}</div>

        <div class="section-title">مكونات المقدمة (Top Notes)</div>
        <div class="notes-list">${p.top.map(n => `<span class="note-tag">${n}</span>`).join('')}</div>

        <div class="section-title">مكونات القلب (Heart Notes)</div>
        <div class="notes-list">${p.heart.map(n => `<span class="note-tag">${n}</span>`).join('')}</div>

        <div class="section-title">مكونات القاعدة (Base Notes)</div>
        <div class="notes-list">${p.base.map(n => `<span class="note-tag">${n}</span>`).join('')}</div>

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

function generateCustom() {
    const fam = document.getElementById('familySelect').value;
    const customs = {
        oriental: { name: "مزيج شرقي ملكي", top: ["برغموت", "زعفران"], heart: ["عود", "ورد طائفي"], base: ["عنبر", "مسك", "فانيليا"] },
        fresh: { name: "مزيج منعش صيفي", top: ["ليمون", "جريب فروت", "نعناع"], heart: ["ملاحظات بحرية", "لافندر"], base: ["مسك أبيض", "خشب الأرز"] },
        woody: { name: "مزيج خشبي دافئ", top: ["فلفل أسود", "هيل"], heart: ["خشب الصندل", "أرز"], base: ["فيتيفر", "عنبر", "تونكا"] },
        floral: { name: "مزيج زهري ناعم", top: ["برغموت", "ليتشي"], heart: ["ورد", "ياسمين", "فاوانيا"], base: ["مسك أبيض", "فانيليا"] }
    };
    const c = customs[fam];
    renderResult({
        name: c.name,
        brand: "تركيب مخصص",
        top: c.top,
        heart: c.heart,
        base: c.base,
        recipe: { top: 30, heart: 35, base: 35 }
    });
}