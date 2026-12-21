// ==========================================
// الكيميائي — أوراكل العطور (lab2.js)
// يضيف: عجلة الكيميائي + بطاقة الرائحة الشخصية
// (فوق app.js و lab.js دون تعديل أي منهما)
// ==========================================
(function () {
    "use strict";

    const TASTE_KEY = "alchemist_taste_list_v1";

    const WHEEL_FAMILIES = [
        { key: 'شرقي', emoji: '👑' },
        { key: 'منعش', emoji: '🌊' },
        { key: 'خشبي', emoji: '🌲' },
        { key: 'زهري', emoji: '🌸' },
        { key: 'فاكهي', emoji: '🍑' },
        { key: 'مسكي', emoji: '🤍' },
        { key: 'غورماند', emoji: '🍯' },
        { key: 'مائي', emoji: '💧' }
    ];

    const PERSONALITY_MAP = {
        'شرقي': {
            title: 'الشرقي الملكي', emoji: '👑', element: 'النار والذهب',
            desc: 'روحك تعشق الفخامة والدفء، وتترك أثراً لا يُنسى أينما حللت. العود والعنبر لغتك الخاصة.',
            strength: 'حضور طاغٍ وثبات أسطوري', avoid: 'العطور المائية الخفيفة جداً'
        },
        'منعش': {
            title: 'المنعش الحر', emoji: '🌊', element: 'الهواء والماء',
            desc: 'تسكنك خفة وحيوية، وتميل للحياة البسيطة والانطلاقة الصافية التي تنعش الروح.',
            strength: 'خفة وحيوية لا تُقاوم', avoid: 'العطور الشرقية الثقيلة'
        },
        'خشبي': {
            title: 'الخشبي الصامت', emoji: '🌲', element: 'الأرض',
            desc: 'هادئ وعميق، لا تحب الضجيج، وتترك انطباعاً راسخاً بلا كلام.',
            strength: 'عمق ووقار', avoid: 'العطور الحلوة المفرطة'
        },
        'زهري': {
            title: 'الزهري الحالم', emoji: '🌸', element: 'الماء والهواء',
            desc: 'رقيق وشاعري، تلمس الجمال في التفاصيل الصغيرة، ورائحتك تشبه ربيعاً دائماً.',
            strength: 'رقة وجاذبية', avoid: 'العطور الدخانية الثقيلة'
        },
        'فاكهي': {
            title: 'الفاكهي المرح', emoji: '🍑', element: 'الطبيعة',
            desc: 'مشرق ومحبب، تنشر البهجة حيثما كنت وتُشبه صيفاً لا ينتهي.',
            strength: 'مرح وجاذبية فورية', avoid: 'العطور الجلدية الثقيلة'
        },
        'مسكي': {
            title: 'المسكي النقي', emoji: '🤍', element: 'الروح',
            desc: 'نقي وصافٍ، تحب البساطة والهدوء، ورائحتك تشبه نقاء الصباح.',
            strength: 'نقاء وهدوء', avoid: 'العطور الحارة الصاخبة'
        },
        'غورماند': {
            title: 'الحلو الفاتن', emoji: '🍯', element: 'النار والحلاوة',
            desc: 'دافئ ومغري، لا تُقاوم، ورائحتك تُشبه حلوى فاخرة.',
            strength: 'جاذبية دافئة', avoid: 'العطور الجافة القاسية'
        },
        'مائي': {
            title: 'المائي الهادئ', emoji: '💧', element: 'الماء',
            desc: 'منعش وبارد مثل نسمة بحر، تبعث الطمأنينة حيثما حللت.',
            strength: 'انطلاقة نقية', avoid: 'العطور الشرقية الثقيلة'
        },
        'متعدد': {
            title: 'المتعدد الغامض', emoji: '✨', element: 'الكل',
            desc: 'تحب التجربة والتنوع، لا تقيّدك عائلة واحدة، وروحك تجمع الأضداد.',
            strength: 'تنوع وتجدد', avoid: 'العطور الأحادية المملة'
        }
    };

    let currentRotation = 0;
    let spinning = false;

    function safeGet(id) { return document.getElementById(id); }

    function normalizeFamilyKey(fam) {
        if (!fam) return 'متعدد';
        const f = String(fam).trim();
        if (PERSONALITY_MAP[f]) return f;
        for (const k of Object.keys(PERSONALITY_MAP)) {
            if (f.indexOf(k) !== -1) return k;
        }
        return 'متعدد';
    }

    function buildWheelSvg() {
        const svg = safeGet('wheelSvg');
        if (!svg) return;
        const slicesGroup = svg.querySelector('.wheel-slices');
        if (!slicesGroup) return;

        const n = WHEEL_FAMILIES.length;
        const anglePer = 360 / n;
        const cx = 100, cy = 100, r = 88;
        let inner = '';

        for (let i = 0; i < n; i++) {
            const startDeg = i * anglePer - 90;
            const endDeg = (i + 1) * anglePer - 90;
            const x1 = cx + r * Math.cos(startDeg * Math.PI / 180);
            const y1 = cy + r * Math.sin(startDeg * Math.PI / 180);
            const x2 = cx + r * Math.cos(endDeg * Math.PI / 180);
            const y2 = cy + r * Math.sin(endDeg * Math.PI / 180);

            const ratio = i / n;
            const rC = Math.round(246 + (139 - 246) * ratio);
            const gC = Math.round(226 + (105 - 226) * ratio);
            const bC = Math.round(122 + (20 - 122) * ratio);
            const fill = 'rgb(' + rC + ',' + gC + ',' + bC + ')';

            inner += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(2) + ' ' + y1.toFixed(2) +
                     ' A ' + r + ' ' + r + ' 0 0 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) +
                     ' Z" fill="' + fill + '" stroke="#1a1206" stroke-width="0.7"/>';

            const midDeg = (startDeg + endDeg) / 2;
            const labelR = r * 0.62;
            const lx = cx + labelR * Math.cos(midDeg * Math.PI / 180);
            const ly = cy + labelR * Math.sin(midDeg * Math.PI / 180);

            inner += '<text x="' + lx.toFixed(2) + '" y="' + ly.toFixed(2) +
                     '" text-anchor="middle" dominant-baseline="central" font-size="18" ' +
                     'style="pointer-events:none;user-select:none">' + WHEEL_FAMILIES[i].emoji + '</text>';
        }

        slicesGroup.innerHTML = inner;
    }

    function spinWheel() {
        if (spinning) return;
        const svg = safeGet('wheelSvg');
        if (!svg) return;

        spinning = true;
        const btn = safeGet('spinWheelBtn');
        if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; }
        const resultEl = safeGet('wheelResult');
        if (resultEl) resultEl.classList.add('hidden');

        const n = WHEEL_FAMILIES.length;
        const anglePer = 360 / n;
        const randomIndex = Math.floor(Math.random() * n);
        const segmentCenter = randomIndex * anglePer + anglePer / 2;
        const targetMod = (360 - segmentCenter) % 360;
        const currentMod = currentRotation % 360;
        const delta = (targetMod - currentMod + 360) % 360;
        const extraTurns = 5 + Math.floor(Math.random() * 3);
        const newRotation = currentRotation + extraTurns * 360 + delta;

        currentRotation = newRotation;
        svg.style.transition = 'transform 3.2s cubic-bezier(0.17, 0.67, 0.2, 0.99)';
        svg.style.transform = 'rotate(' + currentRotation + 'deg)';

        setTimeout(function () {
            spinning = false;
            if (btn) { btn.disabled = false; btn.style.opacity = '1'; }
            showWheelResult(randomIndex);
        }, 3400);
    }

    function showWheelResult(index) {
        const family = WHEEL_FAMILIES[index].key;
        const emoji = WHEEL_FAMILIES[index].emoji;

        // نفضّل العطور المحلية (المعروفة) أولاً
        let candidates = [];
        if (typeof perfumesDB !== 'undefined' && Array.isArray(perfumesDB)) {
            candidates = perfumesDB.filter(function (p) {
                try { return normalizeFamilyKey(getFamily(p)) === family; } catch (e) { return false; }
            });
        }
        if (!candidates.length && typeof allPerfumes !== 'undefined' && Array.isArray(allPerfumes)) {
            candidates = allPerfumes.filter(function (p) {
                try { return normalizeFamilyKey(getFamily(p)) === family; } catch (e) { return false; }
            });
        }
        if (!candidates.length && typeof allPerfumes !== 'undefined' && Array.isArray(allPerfumes) && allPerfumes.length) {
            candidates = allPerfumes;
        }

        const picked = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : null;
        window._wheelPickedPerfume = picked;

        const resultEl = safeGet('wheelResult');
        if (!resultEl) return;

        let html = '<div class="wheel-result-header">' +
            '<div class="wheel-result-emoji">' + emoji + '</div>' +
            '<div>' +
                '<div class="wheel-result-title">عائلة ' + esc(family) + '</div>' +
                '<div class="wheel-result-sub">العجلة اختارت هذه العائلة لك</div>' +
            '</div>' +
        '</div>';

        if (picked) {
            const topNotes = (picked.top || []).slice(0, 3).map(function (n) {
                return '<span class="note-tag">' + esc(displayNote(n)) + '</span>';
            }).join('');
            html += '<div class="wheel-perfume-card">' +
                '<div class="wheel-perfume-label">🎯 جرّب هذا العطر من العائلة</div>' +
                '<div class="perfume-title" style="font-size:1.15rem">' + esc(picked.name) + '</div>' +
                '<div class="perfume-brand">' + esc(picked.brand || 'غير معروف') + '</div>' +
                '<div class="notes-list" style="margin-top:8px">' + topNotes + '</div>' +
                '<div class="suggest-actions" style="margin-top:10px">' +
                    '<button class="btn-secondary" onclick="openWheelPerfume()">🔍 عرض المكونات</button>' +
                    '<button class="btn-secondary" onclick="blendWheelPerfume()">🧪 استخدم في خلط</button>' +
                '</div>' +
            '</div>';
        } else {
            html += '<p class="hint">لم نجد عطوراً من هذه العائلة في القاعدة الحالية.</p>';
        }

        html += '<button class="btn-secondary" style="margin-top:10px;width:100%" onclick="spinOracleWheel()">🎡 أدر مجدداً</button>';

        resultEl.innerHTML = html;
        resultEl.classList.remove('hidden');
    }

    window.spinOracleWheel = spinWheel;
    window.openWheelPerfume = function () {
        const p = window._wheelPickedPerfume;
        if (!p) return;
        if (typeof renderPerfume === 'function') {
            currentPerfume = p;
            renderPerfume(p);
        }
    };
    window.blendWheelPerfume = function () {
        const p = window._wheelPickedPerfume;
        if (!p) return;
        selectedBlendA = p;
        const inputA = safeGet('blendAInput');
        if (inputA) inputA.value = p.name;
        if (typeof switchTab === 'function') switchTab('blend');
        if (typeof showToast === 'function') showToast('تم اختيار العطر الأول — اختر الزيت الثاني');
    };

    // ==========================================
    // بطاقة الرائحة الشخصية (Tarot Card)
    // ==========================================
    function getTasteFromStorage() {
        try {
            const raw = localStorage.getItem(TASTE_KEY);
            if (raw) {
                const arr = JSON.parse(raw);
                if (Array.isArray(arr)) return arr;
            }
        } catch (e) {}
        return [];
    }

    function keyToLabel(k) {
        if (k.indexOf('raw:') === 0) {
            return typeof displayNote === 'function' ? displayNote(k.slice(4)) : k.slice(4);
        }
        return (typeof CANONICAL_LABELS !== 'undefined' && CANONICAL_LABELS[k]) || k;
    }

    function analyzePersonality(tasteList) {
        if (!tasteList.length) return null;

        const familyWeights = {};
        const posNotes = {};
        const negNotes = {};

        tasteList.forEach(function (item) {
            const score = Number(item.score);
            const rawFam = item.family || (typeof getFamily === 'function' ? getFamily(item) : 'متعدد');
            const fam = normalizeFamilyKey(rawFam);

            const keys = (typeof getPerfumeNoteKeys === 'function')
                ? getPerfumeNoteKeys(item)
                : new Set();

            if (score >= 1) {
                const w = score === 2 ? 3 : 1.5;
                familyWeights[fam] = (familyWeights[fam] || 0) + w;
                keys.forEach(function (k) { posNotes[k] = (posNotes[k] || 0) + w; });
            } else if (score <= 0) {
                const w = score === -1 ? 3 : 1.2;
                keys.forEach(function (k) { negNotes[k] = (negNotes[k] || 0) + w; });
            }
        });

        let dominantFamily = 'متعدد';
        let maxWeight = 0;
        Object.keys(familyWeights).forEach(function (fam) {
            if (familyWeights[fam] > maxWeight) {
                maxWeight = familyWeights[fam];
                dominantFamily = fam;
            }
        });

        const sortedTasted = tasteList.slice().sort(function (a, b) {
            return Number(b.score) - Number(a.score);
        });
        const bestTried = sortedTasted[0];

        const topPosNotes = Object.keys(posNotes)
            .sort(function (a, b) { return posNotes[b] - posNotes[a]; })
            .slice(0, 5);
        const topNegNotes = Object.keys(negNotes)
            .sort(function (a, b) { return negNotes[b] - negNotes[a]; })
            .slice(0, 3);

        return {
            dominantFamily: dominantFamily,
            bestTried: bestTried,
            topPosNotes: topPosNotes,
            topNegNotes: topNegNotes,
            totalCount: tasteList.length
        };
    }

    function makeTarotCard() {
        const card = safeGet('tarotCard');
        if (!card) return;

        const tasteList = getTasteFromStorage();
        if (!tasteList.length) {
            card.innerHTML = '<div class="tarot-empty">' +
                '<div class="tarot-empty-emoji">🔮</div>' +
                '<div class="tarot-empty-title">لا توجد تقييمات بعد</div>' +
                '<div class="tarot-empty-desc">لتكشف بطاقتك العطرية، أضف بعض العطور التي جرّبتها في قسم «تقييم» مع رأيك بها.</div>' +
                '<button class="btn-gold-main" onclick="switchTab(\'taste\')">🎯 اذهب إلى تجربة الزبون</button>' +
            '</div>';
            card.classList.remove('hidden');
            return;
        }

        const analysis = analyzePersonality(tasteList);
        if (!analysis) { card.classList.add('hidden'); return; }

        const personality = PERSONALITY_MAP[analysis.dominantFamily] || PERSONALITY_MAP['متعدد'];
        const best = analysis.bestTried || { name: 'غير محدد', brand: '' };

        let avoidText;
        if (analysis.topNegNotes.length) {
            avoidText = 'مكونات لم تُعجبك: ' + analysis.topNegNotes.map(keyToLabel).join('، ');
        } else {
            avoidText = personality.avoid;
        }

        const chips = analysis.topPosNotes.length
            ? analysis.topPosNotes.map(function (k) {
                return '<span class="tarot-chip">' + esc(keyToLabel(k)) + '</span>';
            }).join('')
            : '<span class="tarot-chip">غير محدد</span>';

        const dateStr = new Date().toLocaleDateString('ar-DZ');

        card.innerHTML = '<div class="tarot-card-inner">' +
            '<div class="tarot-corner tl">✦</div>' +
            '<div class="tarot-corner tr">✦</div>' +
            '<div class="tarot-corner bl">✦</div>' +
            '<div class="tarot-corner br">✦</div>' +

            '<div class="tarot-emoji">' + personality.emoji + '</div>' +
            '<div class="tarot-element">عنصرك: ' + esc(personality.element) + '</div>' +
            '<div class="tarot-title">' + esc(personality.title) + '</div>' +
            '<div class="tarot-desc">' + esc(personality.desc) + '</div>' +

            '<div class="tarot-divider"><span>◆</span></div>' +

            '<div class="tarot-section">' +
                '<div class="tarot-label">✦ عطر التوقيع</div>' +
                '<div class="tarot-value gold">' + esc(best.name) + (best.brand ? ' — ' + esc(best.brand) : '') + '</div>' +
            '</div>' +

            '<div class="tarot-section">' +
                '<div class="tarot-label">✦ عائلتك المفضلة</div>' +
                '<div class="tarot-value">' + esc(analysis.dominantFamily) + '</div>' +
            '</div>' +

            '<div class="tarot-section">' +
                '<div class="tarot-label">✦ نقطة قوتك</div>' +
                '<div class="tarot-value">' + esc(personality.strength) + '</div>' +
            '</div>' +

            '<div class="tarot-section">' +
                '<div class="tarot-label">✦ مكوناتك المفضلة</div>' +
                '<div class="tarot-chips">' + chips + '</div>' +
            '</div>' +

            '<div class="tarot-section">' +
                '<div class="tarot-label">✦ تجنّب</div>' +
                '<div class="tarot-value">' + esc(avoidText) + '</div>' +
            '</div>' +

            '<div class="tarot-footer">الكيميائي • PARFUMS ALCHEMIST<br>تاريخ القراءة: ' + esc(dateStr) + ' • بناءً على ' + analysis.totalCount + ' تقييم</div>' +
        '</div>' +
        '<button class="tarot-copy-btn" onclick="copyTarotCard()">📋 نسخ البطاقة كنص</button>';

        card.classList.remove('hidden');
        window._currentTarotAnalysis = analysis;
        window._currentTarotPersonality = personality;
        window._currentTarotAvoid = avoidText;
    }

    window.drawOracleCard = makeTarotCard;
    window.copyTarotCard = function () {
        const analysis = window._currentTarotAnalysis;
        const personality = window._currentTarotPersonality;
        const avoidText = window._currentTarotAvoid;
        if (!analysis || !personality) return;

        const best = analysis.bestTried || { name: 'غير محدد', brand: '' };
        const topLabels = analysis.topPosNotes.map(keyToLabel);

        const lines = [
            '🔮 بطاقة الرائحة الشخصية — الكيميائي',
            '',
            personality.emoji + ' ' + personality.title,
            'عنصرك: ' + personality.element,
            '',
            personality.desc,
            '',
            '✦ عطر التوقيع: ' + best.name + (best.brand ? ' — ' + best.brand : ''),
            '✦ عائلتك المفضلة: ' + analysis.dominantFamily,
            '✦ نقطة قوتك: ' + personality.strength,
            '✦ مكوناتك المفضلة: ' + (topLabels.join('، ') || 'غير محدد'),
            '✦ تجنّب: ' + avoidText,
            '',
            'الكيميائي • PARFUMS ALCHEMIST'
        ];
        if (typeof copyText === 'function') copyText(lines.join('\n'));
    };

    // ==========================================
    // تغليف switchTab لتفعيل التبويب الخامس
    // ==========================================
    if (typeof window.switchTab === 'function') {
        const _origSwitchTabOracle = window.switchTab;
        window.switchTab = function (tab) {
            if (tab === 'oracle') {
                ['tabSearch', 'tabBlend', 'tabTaste', 'tabLab'].forEach(function (id) {
                    const el = safeGet(id);
                    if (el) el.classList.add('hidden');
                });
                ['tabSearchBtn', 'tabBlendBtn', 'tabTasteBtn', 'tabLabBtn'].forEach(function (id) {
                    const b = safeGet(id);
                    if (b) { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); }
                });
                const oraclePanel = safeGet('tabOracle');
                if (oraclePanel) oraclePanel.classList.remove('hidden');
                const oracleBtn = safeGet('tabOracleBtn');
                if (oracleBtn) {
                    oracleBtn.classList.add('active');
                    oracleBtn.setAttribute('aria-selected', 'true');
                }
                updateTarotButton();
                return;
            }
            _origSwitchTabOracle(tab);
            const oraclePanel = safeGet('tabOracle');
            if (oraclePanel) oraclePanel.classList.add('hidden');
            const oracleBtn = safeGet('tabOracleBtn');
            if (oracleBtn) {
                oracleBtn.classList.remove('active');
                oracleBtn.setAttribute('aria-selected', 'false');
            }
        };
    }

    function updateTarotButton() {
        const btn = safeGet('makeTarotBtn');
        if (!btn) return;
        const tasteList = getTasteFromStorage();
        if (tasteList.length > 0) {
            btn.textContent = '🔮 اكشف بطاقتي العطرية (' + tasteList.length + ' تقييم)';
        } else {
            btn.textContent = '🔮 اكشف بطاقتي العطرية';
        }
    }

    // ==========================================
    // التهيئة
    // ==========================================
    function initOracle() {
        buildWheelSvg();
        updateTarotButton();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOracle);
    } else {
        initOracle();
    }
})();