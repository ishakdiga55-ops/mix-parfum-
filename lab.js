// ==========================================
// الكيميائي — المختبر المتقدم (lab.js)
// يضيف 5 ميزات فوق app.js دون تعديل app.js:
//  1) تحليل التناغم الكيميائي بين زيتين
//  2) محلل البنية الكيميائية (العائلات / المثبتات / النصيحة)
//  3) دفتر وصفات المختبر مع مؤقت تعتيق (21 يوماً)
//  4) التنبؤ بالأداء (الثبات / الانتشار / منحنى التطور)
//  5) موصي النسب المثالية للدمج
// ==========================================
(function () {
    "use strict";

    const LAB_KEY = "alchemist_recipe_lab_v1";
    let savedRecipes = [];

    // ---------- أدوات مساعدة ----------
    function debounce(fn, delay) {
        let timer = null;
        return function () {
            const args = arguments;
            clearTimeout(timer);
            timer = setTimeout(function () { fn.apply(null, args); }, delay);
        };
    }

    function safeGet(id) {
        return document.getElementById(id);
    }

    function canonicalLabelsFor(keys) {
        return keys.map(function (k) {
            if (k.indexOf("raw:") === 0) return displayNote(k.slice(4));
            return (typeof CANONICAL_LABELS !== "undefined" && CANONICAL_LABELS[k]) || k;
        });
    }

    function hasCanonical(p, keys) {
        const set = getCanonicalNoteSet(p);
        return keys.some(function (k) { return set.has(k); });
    }

    function perfumeWeight(p) {
        const set = getCanonicalNoteSet(p);
        const heavyKeys = ["oud", "amber", "vanilla", "tobacco", "leather", "incense", "birch", "woods", "sweet"];
        const mediumKeys = ["musk", "saffron", "spices_warm", "pepper", "iris_powdery", "rose", "cedar", "cardamom", "cinnamon"];
        const lightKeys = ["bergamot", "citrus", "fresh_aquatic", "apple", "pineapple", "fruits", "lavender", "fresh_green"];
        let heavy = 0, medium = 0, light = 0;
        set.forEach(function (k) {
            if (heavyKeys.indexOf(k) !== -1) heavy++;
            else if (mediumKeys.indexOf(k) !== -1) medium++;
            else if (lightKeys.indexOf(k) !== -1) light++;
        });
        let w = 1.5 + heavy * 0.32 + medium * 0.16 - light * 0.13;
        if (set.has("oud") || set.has("tobacco")) w += 0.2;
        return Math.max(1, Math.min(3, w));
    }

    function suggestSmartRatio(a, b) {
        const wa = perfumeWeight(a);
        const wb = perfumeWeight(b);
        let ratioA = 50;
        const diff = wb - wa;
        if (Math.abs(diff) >= 0.7) {
            ratioA = wa > wb ? 40 : 60;
        }
        ratioA = Math.round(ratioA / 5) * 5;
        return Math.max(20, Math.min(80, ratioA));
    }

    function computeCompatibility(a, b) {
        const setA = getCanonicalNoteSet(a);
        const setB = getCanonicalNoteSet(b);
        const shared = [];
        setA.forEach(function (k) { if (setB.has(k)) shared.push(k); });

        const minSize = Math.max(1, Math.min(setA.size, setB.size));
        const unionSize = Math.max(1, setA.size + setB.size - shared.length);
        const overlap = shared.length / minSize;
        const jaccard = shared.length / unionSize;

        const famA = getFamily(a);
        const famB = getFamily(b);
        let famSim = 0;
        if (typeof familySimilarity === "function") {
            famSim = familySimilarity(famA, famB);
        } else if (normalize(famA) === normalize(famB)) {
            famSim = 1;
        }

        const wa = perfumeWeight(a);
        const wb = perfumeWeight(b);

        let score = 38 + overlap * 20 + jaccard * 12 + famSim * 20;
        if (overlap > 0.65) score -= (overlap - 0.65) * 70;
        if (unionSize > 16) score -= Math.min(10, (unionSize - 16) * 1.5);
        if (wa >= 2.5 && wb >= 2.5) score -= 6;
        if (wa <= 1.4 && wb <= 1.4) score -= 3;
        if (Math.abs(wa - wb) >= 0.8) score += 4;

        score = Math.max(15, Math.min(98, Math.round(score)));

        let verdict = "";
        let verdictClass = "";
        if (score >= 75) {
            verdict = "✅ تناغم ممتاز — خلطة موفقة";
            verdictClass = "great";
        } else if (score >= 55) {
            verdict = "⚠️ تناغم متوسط — يحتاج ضبط النسب";
            verdictClass = "medium";
        } else {
            verdict = "❌ تناغم منخفض — قد لا تتوافق الرائحة";
            verdictClass = "low";
        }

        const warnings = [];
        const citrusA = hasCanonical(a, ["citrus", "fresh_aquatic", "bergamot"]);
        const citrusB = hasCanonical(b, ["citrus", "fresh_aquatic", "bergamot"]);
        const heavyA = hasCanonical(a, ["oud", "tobacco", "leather", "incense", "amber", "ambroxan"]);
        const heavyB = hasCanonical(b, ["oud", "tobacco", "leather", "incense", "amber", "ambroxan"]);
        const sweetA = hasCanonical(a, ["vanilla", "sweet"]);
        const sweetB = hasCanonical(b, ["vanilla", "sweet"]);

        if ((citrusA && heavyB) || (citrusB && heavyA)) {
            warnings.push("أحدهما حمضي طيّار والآخر ثقيل: ابدأ بالحمضيات ثم أضف الثقيل تدريجياً وانتظر التعتيق.");
        }
        if (sweetA && sweetB) {
            warnings.push("كلا الزيتين يحتويان حلويات (فانيليا/غورماند): قد تصبح الخلطة حلوة بإفراط.");
        }
        if (wa >= 2.5 && wb >= 2.5) {
            warnings.push("كلا الزيتين ثقيلان: قد تكون الخلطة خانقة — جرّب 60/40 أو 70/30.");
        }
        if (overlap > 0.65) {
            warnings.push("تشابه عالٍ بين المكونات: الخلطة قد لا تضيف جديداً.");
        }
        if (heavyA && heavyB && !citrusA && !citrusB) {
            warnings.push("لا توجد حمضيات لإعطاء انطلاقة خفيفة؛ قد تكون البداية ثقيلة.");
        }
        if (!warnings.length) {
            warnings.push("لا توجد ملاحظات كيميائية سلبية — مزيج متوازن.");
        }

        return {
            score: score,
            verdict: verdict,
            verdictClass: verdictClass,
            warnings: warnings,
            ratioSuggestion: suggestSmartRatio(a, b),
            sharedLabels: canonicalLabelsFor(shared),
            famA: famA,
            famB: famB,
            wa: wa,
            wb: wb
        };
    }

    // ---------- (1) صندوق التناغم ----------
    function getResolvedBlendPerfumes() {
        const inputA = safeGet("blendAInput");
        const inputB = safeGet("blendBInput");
        if (!inputA || !inputB) return { a: null, b: null };
        if (typeof findPerfumeForBlend !== "function") return { a: null, b: null };
        const selA = (typeof selectedBlendA !== "undefined") ? selectedBlendA : null;
        const selB = (typeof selectedBlendB !== "undefined") ? selectedBlendB : null;
        return {
            a: findPerfumeForBlend(inputA.value, selA),
            b: findPerfumeForBlend(inputB.value, selB)
        };
    }

    function updateCompatibilityBox() {
        const box = safeGet("compatibilityBox");
        if (!box) return;
        const pair = getResolvedBlendPerfumes();
        const a = pair.a;
        const b = pair.b;

        if (!a || !b || (normalize(a.name) === normalize(b.name) && normalize(a.brand || "") === normalize(b.brand || ""))) {
            box.classList.add("hidden");
            box.innerHTML = "";
            return;
        }

        const comp = computeCompatibility(a, b);
        box.innerHTML =
            '<div class="compat-head">' +
                '<span class="compat-score">' + comp.score + '%</span>' +
                '<span class="compat-verdict ' + comp.verdictClass + '">' + esc(comp.verdict) + '</span>' +
            '</div>' +
            '<div class="compat-names">' + esc(a.name) + ' <span>×</span> ' + esc(b.name) + '</div>' +
            '<div class="compat-fams">العائلات: ' + esc(comp.famA) + ' + ' + esc(comp.famB) + ' • النسبة المقترحة: <strong>' + comp.ratioSuggestion + '% / ' + (100 - comp.ratioSuggestion) + '%</strong></div>' +
            (comp.sharedLabels.length ? '<div class="compat-shared">مكونات مشتركة: ' + comp.sharedLabels.slice(0, 5).map(function (x) { return '<span class="note-tag shared">' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
            '<ul class="compat-warnings">' + comp.warnings.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>';
        box.classList.remove("hidden");
    }

    // ---------- (2) محلل البنية + (4) التنبؤ بالأداء ----------
    const BUCKET_MAP = {
        bergamot: "منعش", citrus: "منعش", fresh_aquatic: "مائي", fresh_green: "منعش", lavender: "منعش",
        apple: "فاكهي", pineapple: "فاكهي", fruits: "فاكهي",
        rose: "زهري", floral: "زهري", iris_powdery: "بودري",
        pepper: "شرقي", cardamom: "شرقي", cinnamon: "شرقي", spices_warm: "شرقي", saffron: "شرقي",
        incense: "شرقي", tobacco: "شرقي", oud: "شرقي", ambroxan: "شرقي", leather: "شرقي",
        musk: "مسكي", cedar: "خشبي", woods: "خشبي", birch: "خشبي",
        vanilla: "حلو", sweet: "حلو"
    };

    function analyzeFormula(p) {
        const set = getCanonicalNoteSet(p);
        const counts = {};
        set.forEach(function (k) {
            const bucket = BUCKET_MAP[k];
            if (bucket) counts[bucket] = (counts[bucket] || 0) + 1;
        });
        let total = 0;
        Object.keys(counts).forEach(function (k) { total += counts[k]; });
        if (total < 1) total = 1;

        const families = Object.keys(counts).map(function (name) {
            return { name: name, pct: Math.round((counts[name] / total) * 100) };
        }).sort(function (a, b) { return b.pct - a.pct; });

        const weight = perfumeWeight(p);
        let concentrationClass = "EDT";
        if (weight >= 2.5) concentrationClass = "Extrait / EDP قوي";
        else if (weight >= 1.9) concentrationClass = "EDP";
        else if (weight >= 1.4) concentrationClass = "EDT";
        else concentrationClass = "Eau Fraîche / خفيف";

        const fixativeKeys = ["ambroxan", "musk", "vanilla", "woods", "cedar", "incense", "oud", "saffron"];
        const fixatives = fixativeKeys.filter(function (k) { return set.has(k); }).map(function (k) {
            return (typeof CANONICAL_LABELS !== "undefined" && CANONICAL_LABELS[k]) || k;
        });

        const advice = [];
        if (weight >= 2.5) advice.push("عطر ثقيل: يُفضّل تركيز EDP 15–20% وتعتيق لا يقل عن 3 أسابيع.");
        if (weight <= 1.4) advice.push("عطر خفيف: يمكن استخدام EDT 10–12% وتعتيق أسبوعين.");
        if (fixatives.length >= 3) advice.push("يحتوي مثبتات طبيعية جيدة: ثبات طويل متوقع.");
        if (!fixatives.length) advice.push("قليل المثبتات: أضف قطرة مثبت طبيعي (مسك/بنزوين) لزيادة الثبات.");
        if (set.has("oud") || set.has("tobacco")) advice.push("وجود العود/التبغ يمنح ثباتاً قوياً ويحتاج وقتاً أطول للتعتيق.");

        return { families: families, fixatives: fixatives, concentrationClass: concentrationClass, weight: weight, advice: advice };
    }

    function predictPerformance(p) {
        const set = getCanonicalNoteSet(p);
        const weight = perfumeWeight(p);
        let hours;
        if (weight >= 2.6) hours = 10;
        else if (weight >= 2.2) hours = 8;
        else if (weight >= 1.8) hours = 6;
        else if (weight >= 1.4) hours = 4.5;
        else hours = 3;

        if (set.has("oud") || set.has("leather")) hours += 1.5;
        if (set.has("incense") || set.has("tobacco")) hours += 1;
        if (set.has("citrus") || set.has("fresh_aquatic")) hours -= 0.5;
        hours = Math.max(2.5, Math.min(14, hours));

        let sillage;
        if (weight >= 2.5) sillage = "قوي";
        else if (weight >= 1.9) sillage = "متوسط إلى قوي";
        else if (weight >= 1.4) sillage = "متوسط";
        else sillage = "هادئ";

        function summarize(arr, count) {
            if (!arr || !arr.length) return "غير محدد";
            return arr.slice(0, count).map(function (n) { return displayNote(n); }).join("، ");
        }

        const timeline = [
            { phase: "الانطلاقة (0–15 دقيقة)", desc: summarize(p.top || [], 3) },
            { phase: "القلب (15 دقيقة – 2 ساعة)", desc: summarize(p.heart || [], 3) },
            { phase: "القاعدة (2 ساعة فأكثر)", desc: summarize(p.base || [], 3) }
        ];

        return { hours: Math.round(hours), sillage: sillage, timeline: timeline };
    }

    function appendAnalyzerToResult(p) {
        const resultDiv = safeGet("result");
        if (!resultDiv) return;

        const analy = analyzeFormula(p);
        const perf = predictPerformance(p);

        const div = document.createElement("div");
        div.id = "formulaAnalyzer";
        div.className = "analyzer-card";

        let familiesHtml = "";
        if (analy.families.length) {
            familiesHtml = analy.families.map(function (f) {
                return '<div class="fam-bar-row">' +
                    '<span class="fam-bar-label">' + esc(f.name) + '</span>' +
                    '<span class="fam-bar-track"><span class="fam-bar-fill" style="width:' + f.pct + '%"></span></span>' +
                    '<span class="fam-bar-pct">' + f.pct + '%</span>' +
                '</div>';
            }).join("");
        } else {
            familiesHtml = '<p class="hint">لا توجد بيانات كافية</p>';
        }

        div.innerHTML =
            '<h4>🔬 تحليل البنية الكيميائية</h4>' +
            '<div class="badge-row">' +
                '<span class="badge">التصنيف: ' + esc(analy.concentrationClass) + '</span>' +
                '<span class="badge">قوة الانتشار: ' + esc(perf.sillage) + '</span>' +
                '<span class="badge">⏳ ثبات متوقع: ~' + perf.hours + ' ساعة</span>' +
            '</div>' +
            '<div class="section-title" style="margin-top:10px">توزيع العائلات الكيميائية</div>' +
            familiesHtml +
            '<div class="section-title" style="margin-top:10px">المثبتات الطبيعية</div>' +
            '<div class="notes-list">' + (analy.fixatives.length ? analy.fixatives.map(function (f) { return '<span class="note-tag shared">' + esc(f) + '</span>'; }).join("") : '<span class="note-tag">لا توجد</span>') + '</div>' +
            '<div class="section-title" style="margin-top:10px">منحنى التطور الزمني</div>' +
            '<div class="timeline-list">' + perf.timeline.map(function (t) { return '<div class="timeline-row"><strong>' + esc(t.phase) + '</strong><span>' + esc(t.desc) + '</span></div>'; }).join("") + '</div>' +
            '<div class="section-title" style="margin-top:10px">نصيحة الكيميائي</div>' +
            '<ul class="compat-warnings">' + analy.advice.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join("") + '</ul>';

        resultDiv.appendChild(div);
    }

    // ---------- (3) دفتر وصفات المختبر ----------
    function loadSavedRecipes() {
        try {
            const raw = localStorage.getItem(LAB_KEY);
            const arr = raw ? JSON.parse(raw) : [];
            savedRecipes = Array.isArray(arr) ? arr : [];
        } catch (e) {
            savedRecipes = [];
        }
    }

    function persistRecipes() {
        try {
            localStorage.setItem(LAB_KEY, JSON.stringify(savedRecipes));
        } catch (e) {}
    }

    function saveBlendRecipe(res) {
        if (!res) return;
        const today = new Date();
        const defaultName = res.hybridName + " — " + today.toLocaleDateString("ar-DZ");
        let name = null;
        try {
            name = window.prompt("اسم الوصفة (اختياري):", defaultName);
        } catch (e) {}
        if (name === null) return;
        name = String(name || "").trim() || defaultName;

        const ready = new Date(today.getTime() + 21 * 24 * 60 * 60 * 1000);

        const item = {
            id: "r" + Date.now() + Math.random().toString(36).slice(2, 6),
            name: name,
            createdISO: today.toISOString(),
            readyISO: ready.toISOString(),
            hybridName: res.hybridName,
            suggestedName: res.suggestedName,
            combinedFamily: res.combinedFamily,
            a: { name: res.a.name, brand: res.a.brand || "" },
            b: { name: res.b.name, brand: res.b.brand || "" },
            ratioA: res.ratioA,
            ratioB: res.ratioB,
            size: res.size,
            conc: res.conc,
            concLabel: concLabel(res.conc),
            oilA: res.oilA,
            oilB: res.oilB,
            totalOil: res.totalOil,
            alcohol: res.alcohol,
            water: res.water,
            fix: res.fix,
            performance: res.performance,
            mergedTop: (res.mergedTop || []).map(function (x) { return x.raw; }),
            mergedHeart: (res.mergedHeart || []).map(function (x) { return x.raw; }),
            mergedBase: (res.mergedBase || []).map(function (x) { return x.raw; })
        };

        loadSavedRecipes();
        savedRecipes.unshift(item);
        persistRecipes();
        showToast("✅ تم حفظ الوصفة في دفتر المختبر");
        renderLabTab();
    }

    function daysRemaining(readyISO) {
        const diff = new Date(readyISO).getTime() - Date.now();
        return Math.ceil(diff / (24 * 3600 * 1000));
    }

    function copyLabRecipe(item) {
        const topText = (item.mergedTop || []).map(function (n) { return displayNote(n); }).join("، ");
        const heartText = (item.mergedHeart || []).map(function (n) { return displayNote(n); }).join("، ");
        const baseText = (item.mergedBase || []).map(function (n) { return displayNote(n); }).join("، ");
        const lines = [
            "🧪 " + item.name,
            "التركيب: " + cleanPerfumeName(item.a.name) + " " + item.ratioA + "% + " + cleanPerfumeName(item.b.name) + " " + item.ratioB + "%",
            "الحجم: " + item.size + " مل — التركيز: " + item.concLabel,
            "زيت 1: " + item.oilA + " مل ≈ " + Math.round(item.oilA * 20) + " قطرة",
            "زيت 2: " + item.oilB + " مل ≈ " + Math.round(item.oilB * 20) + " قطرة",
            "إجمالي الزيوت: " + item.totalOil + " مل",
            "الكحول 96%: " + item.alcohol + " مل — ماء مقطر: " + item.water + " مل — مثبت: " + item.fix + " مل",
            "المقدمة: " + (topText || "غير متوفر"),
            "القلب: " + (heartText || "غير متوفر"),
            "القاعدة: " + (baseText || "غير متوفر"),
            "العائلة: " + item.combinedFamily,
            "الأداء المتوقع: ثبات " + item.performance.longevity + " — انتشار " + item.performance.sillage
        ];
        if (typeof copyText === "function") copyText(lines.join("\n"));
    }

    function renderLabTab() {
        loadSavedRecipes();
        const listEl = safeGet("labList");
        if (!listEl) return;

        if (!savedRecipes.length) {
            listEl.innerHTML = '<p class="hint">لا توجد وصفات محفوظة بعد — ولّد خلطة من تبويب «دمج زيتين» ثم اضغط «حفظ الوصفة في دفتر المختبر».</p>';
            return;
        }

        const sorted = savedRecipes.slice().sort(function (a, b) {
            return new Date(b.createdISO).getTime() - new Date(a.createdISO).getTime();
        });

        listEl.innerHTML = sorted.map(function (item) {
            const days = daysRemaining(item.readyISO);
            const statusHtml = days > 0
                ? '<span class="lab-status pending">⏳ قيد التعتيق — متبقٍ ' + days + ' يوم</span>'
                : '<span class="lab-status ready">✅ جاهز للاستخدام</span>';
            return '<div class="lab-card">' +
                '<div class="lab-title">' + esc(item.name) + '</div>' +
                '<div class="lab-meta">' +
                    '<div>' + esc(item.a.name) + ' ' + item.ratioA + '% × ' + esc(item.b.name) + ' ' + item.ratioB + '%</div>' +
                    '<div>الحجم: ' + item.size + ' مل — التركيز: ' + esc(item.concLabel) + '</div>' +
                    '<div>تاريخ الإنشاء: ' + new Date(item.createdISO).toLocaleDateString("ar-DZ") + ' — جاهز في: ' + new Date(item.readyISO).toLocaleDateString("ar-DZ") + '</div>' +
                '</div>' +
                statusHtml +
                '<div class="lab-actions">' +
                    '<button type="button" class="btn-secondary" data-action="copy" data-id="' + item.id + '">📋 نسخ الوصفة</button>' +
                    '<button type="button" class="btn-secondary" data-action="delete" data-id="' + item.id + '">🗑 حذف</button>' +
                '</div>' +
            '</div>';
        }).join("");

        listEl.querySelectorAll("button[data-action]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const id = btn.getAttribute("data-id");
                const action = btn.getAttribute("data-action");
                if (action === "copy") {
                    const item = savedRecipes.find(function (x) { return x.id === id; });
                    if (item) copyLabRecipe(item);
                } else if (action === "delete") {
                    savedRecipes = savedRecipes.filter(function (x) { return x.id !== id; });
                    persistRecipes();
                    renderLabTab();
                    showToast("🗑 تم حذف الوصفة");
                }
            });
        });
    }

    // ---------- تعزيز نتيجة الدمج ----------
    function enhanceBlendResult(res) {
        const box = safeGet("blendResult");
        if (!box) return;
        try {
            if (!box.querySelector(".blend-compat-line")) {
                const comp = computeCompatibility(res.a, res.b);
                const line = document.createElement("div");
                line.className = "blend-compat-line";
                line.innerHTML = '🤝 تناغم الزيتين: <strong>' + comp.score + '%</strong> — ' + esc(comp.verdict) + ' • النسبة المقترحة <strong>' + comp.ratioSuggestion + '% / ' + (100 - comp.ratioSuggestion) + '%</strong>';
                box.insertBefore(line, box.firstChild);
            }
            if (!box.querySelector(".save-recipe-btn")) {
                const saveBtn = document.createElement("button");
                saveBtn.type = "button";
                saveBtn.className = "copy-btn save-recipe-btn";
                saveBtn.style.marginTop = "10px";
                saveBtn.textContent = "💾 حفظ الوصفة في دفتر المختبر";
                saveBtn.addEventListener("click", function () { saveBlendRecipe(res); });
                box.appendChild(saveBtn);
            }
            updateCompatibilityBox();
        } catch (e) {
            console.warn("enhanceBlendResult error", e);
        }
    }

    // ---------- (5) موصي النسب المثالية ----------
    window.optimizeBlendRatio = function () {
        const pair = getResolvedBlendPerfumes();
        if (!pair.a || !pair.b) {
            showToast("⚠️ اختر الزيتين أولاً");
            return;
        }
        if (normalize(pair.a.name) === normalize(pair.b.name) && normalize(pair.a.brand || "") === normalize(pair.b.brand || "")) {
            showToast("⚠️ اختر عطرين مختلفين");
            return;
        }
        const comp = computeCompatibility(pair.a, pair.b);
        const ratioEl = safeGet("blendRatio");
        if (ratioEl) {
            ratioEl.value = String(comp.ratioSuggestion);
            ratioEl.dispatchEvent(new Event("input", { bubbles: true }));
        }
        updateCompatibilityBox();
        showToast("✨ النسبة المقترحة: " + comp.ratioSuggestion + "% / " + (100 - comp.ratioSuggestion) + "%");
    };

    // ---------- تغليف دوال app.js دون تعديلها ----------
    if (typeof window.renderPerfume === "function") {
        const _origRenderPerfume = window.renderPerfume;
        window.renderPerfume = function (p) {
            _origRenderPerfume(p);
            try { appendAnalyzerToResult(p); } catch (e) { console.warn("analyzer error", e); }
        };
    }

    if (typeof window.renderBlendResult === "function") {
        const _origRenderBlendResult = window.renderBlendResult;
        window.renderBlendResult = function (res) {
            _origRenderBlendResult(res);
            enhanceBlendResult(res);
        };
    }

    if (typeof window.switchTab === "function") {
        const _origSwitchTab = window.switchTab;
        window.switchTab = function (tab) {
            if (tab === "lab") {
                ["tabSearch", "tabBlend", "tabTaste"].forEach(function (id) {
                    const el = safeGet(id);
                    if (el) el.classList.add("hidden");
                });
                ["tabSearchBtn", "tabBlendBtn", "tabTasteBtn"].forEach(function (id) {
                    const b = safeGet(id);
                    if (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); }
                });
                const labPanel = safeGet("tabLab");
                if (labPanel) labPanel.classList.remove("hidden");
                const labBtn = safeGet("tabLabBtn");
                if (labBtn) { labBtn.classList.add("active"); labBtn.setAttribute("aria-selected", "true"); }
                renderLabTab();
                return;
            }
            _origSwitchTab(tab);
            const labPanel = safeGet("tabLab");
            if (labPanel) labPanel.classList.add("hidden");
            const labBtn = safeGet("tabLabBtn");
            if (labBtn) { labBtn.classList.remove("active"); labBtn.setAttribute("aria-selected", "false"); }
        };
    }

    // ---------- التهيئة ----------
    function initLab() {
        loadSavedRecipes();

        const inputA = safeGet("blendAInput");
        const inputB = safeGet("blendBInput");
        const debouncedUpdate = debounce(updateCompatibilityBox, 350);
        if (inputA) inputA.addEventListener("input", debouncedUpdate);
        if (inputB) inputB.addEventListener("input", debouncedUpdate);

        // اختيار من قائمة الاقتراحات لا يطلق حدث input — نراقب النقر
        document.addEventListener("pointerdown", function (e) {
            const t = e.target;
            if (t && t.closest && t.closest(".autocomplete-item")) {
                setTimeout(updateCompatibilityBox, 150);
            }
        });
        document.addEventListener("click", function (e) {
            const t = e.target;
            if (t && t.closest && t.closest(".autocomplete-item")) {
                setTimeout(updateCompatibilityBox, 150);
            }
        });

        renderLabTab();
    }

    initLab();
})();