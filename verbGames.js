/**
 * Standalone Verb Learning Games Engine
 * Powers 3 independent mini-games (completely separate from Room Pile Finder):
 *   1. Action Matcher (`動詞アクション`) — verb + particle -> matching item
 *   2. Verb Rush      (`動詞ラッシュ`)   — conjugated Japanese order -> action card
 *   3. Switch Lab     (`自他動詞ラボ`)   — transitive (を) vs intransitive (が)
 *
 * Uses `item.img` real PNG sprites when present, cleanly falling back to crisp
 * illustrated badges/emojis so basic builds work immediately and real art drops in later.
 */

const VERB_STORAGE_KEYS = {
    xp: 'verbGamesXP',
    bestStreak: 'verbGamesBestStreak',
    actionCleared: 'verbActionClearedScenes',
    switchMastered: 'verbSwitchMasteredPairs'
};

const verbGamesState = {
    activeGame: null, // 'action' | 'rush' | 'switch'
    xp: 0,
    bestStreak: 0,
    // Action Matcher
    sceneId: 'kitchen_verbs',
    actionChallengeIdx: 0,
    actionFoundIds: [],
    actionScore: 0,
    actionMistakes: 0,
    actionCleared: [],
    // Verb Rush
    rushRound: 0,
    rushTotal: 10,
    rushScore: 0,
    rushStreak: 0,
    rushCurrent: null,
    rushOptions: [],
    rushTimeLeft: 100,
    rushTimer: null,
    rushLocked: false,
    // Switch Lab
    switchMode: 'explore', // 'explore' | 'quiz'
    switchIdx: 0,
    switchState: 'transitive', // 'transitive' | 'intransitive'
    switchActiveAnim: false,
    switchMastered: [],
    switchQuizCorrect: 0,
    switchQuizTotal: 0,
    switchQuizTarget: 'transitive',
    switchQuizLocked: false
};

function loadVerbGamesProgress() {
    try {
        verbGamesState.xp = parseInt(localStorage.getItem(VERB_STORAGE_KEYS.xp) || '0', 10) || 0;
        verbGamesState.bestStreak = parseInt(localStorage.getItem(VERB_STORAGE_KEYS.bestStreak) || '0', 10) || 0;
        verbGamesState.actionCleared = JSON.parse(localStorage.getItem(VERB_STORAGE_KEYS.actionCleared) || '[]');
        verbGamesState.switchMastered = JSON.parse(localStorage.getItem(VERB_STORAGE_KEYS.switchMastered) || '[]');
    } catch (_) {
        verbGamesState.actionCleared = [];
        verbGamesState.switchMastered = [];
    }
}

function saveVerbGamesProgress() {
    try {
        localStorage.setItem(VERB_STORAGE_KEYS.xp, String(verbGamesState.xp));
        localStorage.setItem(VERB_STORAGE_KEYS.bestStreak, String(verbGamesState.bestStreak));
        localStorage.setItem(VERB_STORAGE_KEYS.actionCleared, JSON.stringify(verbGamesState.actionCleared));
        localStorage.setItem(VERB_STORAGE_KEYS.switchMastered, JSON.stringify(verbGamesState.switchMastered));
    } catch (_) {}
}

function stopVerbGamesTimers() {
    if (verbGamesState.rushTimer) {
        clearInterval(verbGamesState.rushTimer);
        verbGamesState.rushTimer = null;
    }
}

function escapeVerbText(str) {
    return String(str || '').replace(/[&<>"']/g, c => (
        c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
    ));
}

function renderVerbArt(obj, cls = 'vg-item-art') {
    if (obj && obj.img) {
        return `<img class="${cls} vg-real-img" src="${escapeVerbText(obj.img)}" alt="${escapeVerbText(obj.en || obj.jp || obj.dict || '')}" draggable="false" decoding="async">`;
    }
    return `<span class="${cls} vg-emoji-art" aria-hidden="true">${escapeVerbText((obj && obj.emoji) || '✨')}</span>`;
}

function particlePillHTML(particleStr) {
    return String(particleStr || '').split('/').map(p => p.trim()).filter(Boolean).map(p => {
        const meta = (typeof VERB_PARTICLE_COLORS !== 'undefined' && VERB_PARTICLE_COLORS[p])
            || { bg: '#e2e8f0', text: '#334155', border: '#94a3b8', role: '' };
        return `<span class="vg-particle-pill" style="background:${meta.bg};color:${meta.text};border-color:${meta.border};" title="${escapeVerbText(meta.role)}">${escapeVerbText(p)}</span>`;
    }).join('');
}

function shuffleVerbArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function speakVerbSafe(text) {
    if (typeof speakCharacter === 'function') {
        try { speakCharacter(text); } catch (_) {}
    }
}

function soundVerbSafe(type) {
    if (typeof playSound === 'function') {
        try { playSound(type); } catch (_) {}
    }
}

function exitVerbGameScreen() {
    stopVerbGamesTimers();
    if (typeof cancelSpeechSafe === 'function') cancelSpeechSafe();
    showScreen('menuScreen');
}

/* ============================================================================
 * 1. ACTION MATCHER (動詞アクション)
 * ============================================================================ */
function startActionMatcherGame(sceneId) {
    loadVerbGamesProgress();
    stopVerbGamesTimers();
    verbGamesState.activeGame = 'action';
    if (sceneId && VERB_ACTION_SCENES.some(s => s.id === sceneId)) {
        verbGamesState.sceneId = sceneId;
    }
    verbGamesState.actionChallengeIdx = 0;
    verbGamesState.actionFoundIds = [];
    verbGamesState.actionScore = 0;
    verbGamesState.actionMistakes = 0;

    showScreen('verbGameScreen');
    renderActionMatcher();
    const scene = getCurrentActionScene();
    const ch = scene.challenges[0];
    if (ch) speakVerbSafe(ch.jp);
}

function getCurrentActionScene() {
    return VERB_ACTION_SCENES.find(s => s.id === verbGamesState.sceneId) || VERB_ACTION_SCENES[0];
}

function switchActionScene(sceneId) {
    startActionMatcherGame(sceneId);
}

function renderActionMatcher(feedbackMsg, feedbackType) {
    const root = document.getElementById('verbGameBody');
    if (!root) return;
    const scene = getCurrentActionScene();
    const ch = scene.challenges[verbGamesState.actionChallengeIdx];
    const targets = scene.items.filter(it => it.verbs.includes(ch.id));
    const foundCount = verbGamesState.actionFoundIds.length;

    const tabsHTML = VERB_ACTION_SCENES.map(s => {
        const cleared = verbGamesState.actionCleared.includes(s.id);
        return `<button type="button" class="vg-scene-tab ${s.id === scene.id ? 'active' : ''}" onclick="switchActionScene('${s.id}')">
            <span>${s.icon}</span>
            <span>${escapeVerbText(s.title)}</span>
            ${cleared ? '<span class="vg-tab-check">✓</span>' : ''}
        </button>`;
    }).join('');

    const itemsHTML = scene.items.map(it => {
        const isFound = verbGamesState.actionFoundIds.includes(it.id);
        return `<button type="button" class="vg-object-card ${isFound ? 'found' : ''}" id="vg-obj-${it.id}" onclick="tapActionObject('${it.id}')">
            <div class="vg-object-media">${renderVerbArt(it)}</div>
            <div class="vg-object-jp">${escapeVerbText(it.jp)}</div>
            <div class="vg-object-en">${escapeVerbText(it.en)}</div>
            ${isFound ? '<span class="vg-found-badge">✓</span>' : ''}
        </button>`;
    }).join('');

    root.innerHTML = `
        <div class="vg-topbar">
            <button type="button" class="vg-back-btn" onclick="exitVerbGameScreen()">← Back</button>
            <div class="vg-top-title">🎬 Action Matcher</div>
            <div class="vg-stat-pill">⭐ ${verbGamesState.actionScore}</div>
        </div>

        <div class="vg-scene-tabs">${tabsHTML}</div>

        <div class="vg-prompt-card" style="background:${scene.bgGradient};">
            <div class="vg-prompt-glass">
                <div class="vg-prompt-meta">
                    <span class="vg-step-chip">Verb ${verbGamesState.actionChallengeIdx + 1}/${scene.challenges.length}</span>
                    <div class="vg-particle-row">${particlePillHTML(ch.particle)}</div>
                    <button type="button" class="vg-speak-btn" onclick="speakVerbSafe('${escapeVerbText(ch.example)}')" aria-label="Listen">🔊</button>
                </div>
                <div class="vg-verb-hero">
                    <ruby>${escapeVerbText(ch.jp)}<rt>${escapeVerbText(ch.reading)}</rt></ruby>
                    <span class="vg-verb-en">${escapeVerbText(ch.en)}</span>
                </div>
                <div class="vg-prompt-sub">
                    <span>${escapeVerbText(ch.hint)}</span>
                    <strong>${foundCount} / ${targets.length}</strong>
                </div>
                <div class="vg-progress-track">
                    <div class="vg-progress-fill" style="width:${Math.round((foundCount / Math.max(1, targets.length)) * 100)}%;"></div>
                </div>
                <div class="vg-example-line" id="vgActionFeedback">
                    ${feedbackMsg
                        ? `<span class="vg-fb-${feedbackType || 'info'}">${escapeVerbText(feedbackMsg)}</span>`
                        : `💡 ${escapeVerbText(ch.example)} <small>(${escapeVerbText(ch.exEn)})</small>`}
                </div>
            </div>
        </div>

        <div class="vg-object-grid">${itemsHTML}</div>
    `;
}

function tapActionObject(itemId) {
    const scene = getCurrentActionScene();
    const ch = scene.challenges[verbGamesState.actionChallengeIdx];
    const obj = scene.items.find(i => i.id === itemId);
    if (!obj || verbGamesState.actionFoundIds.includes(itemId)) return;

    const btnEl = document.getElementById(`vg-obj-${itemId}`);
    if (obj.verbs.includes(ch.id)) {
        verbGamesState.actionFoundIds.push(itemId);
        verbGamesState.actionScore += 20;
        verbGamesState.xp += 6;
        saveVerbGamesProgress();
        soundVerbSafe('correct');
        speakVerbSafe(`${obj.jp}を${ch.jp}`);

        const targets = scene.items.filter(it => it.verbs.includes(ch.id));
        if (verbGamesState.actionFoundIds.length >= targets.length) {
            if (verbGamesState.actionChallengeIdx + 1 >= scene.challenges.length) {
                if (!verbGamesState.actionCleared.includes(scene.id)) {
                    verbGamesState.actionCleared.push(scene.id);
                }
                verbGamesState.xp += 30;
                saveVerbGamesProgress();
                if (typeof addXP === 'function') addXP(30);
                soundVerbSafe('levelup');
                if (typeof createConfetti === 'function') createConfetti();
                renderActionSummary(scene);
                return;
            }
            verbGamesState.actionChallengeIdx++;
            verbGamesState.actionFoundIds = [];
            const nextCh = scene.challenges[verbGamesState.actionChallengeIdx];
            setTimeout(() => {
                renderActionMatcher(`Nice! Next verb: ${nextCh.jp} (${nextCh.en})`, 'success');
                speakVerbSafe(nextCh.jp);
            }, 420);
            renderActionMatcher(`✓ ${obj.jp} — ${ch.example}`, 'success');
        } else {
            renderActionMatcher(`✓ ${obj.jp} (${obj.en}) matches ${ch.jp}!`, 'success');
        }
    } else {
        verbGamesState.actionMistakes++;
        soundVerbSafe('wrong');
        if (btnEl) {
            btnEl.classList.remove('vg-shake');
            void btnEl.offsetWidth;
            btnEl.classList.add('vg-shake');
        }
        const fb = document.getElementById('vgActionFeedback');
        if (fb) {
            fb.innerHTML = `<span class="vg-fb-error">✗ ${escapeVerbText(obj.jp)} doesn't fit「${escapeVerbText(ch.jp)}」— ${escapeVerbText(ch.hint)}</span>`;
        }
    }
}

function renderActionSummary(scene) {
    const root = document.getElementById('verbGameBody');
    if (!root) return;
    const nextIdx = (VERB_ACTION_SCENES.findIndex(s => s.id === scene.id) + 1) % VERB_ACTION_SCENES.length;
    const nextScene = VERB_ACTION_SCENES[nextIdx];
    root.innerHTML = `
        <div class="vg-topbar">
            <button type="button" class="vg-back-btn" onclick="exitVerbGameScreen()">← Back</button>
            <div class="vg-top-title">🎬 Scene Clear!</div>
            <div class="vg-stat-pill">⭐ ${verbGamesState.actionScore}</div>
        </div>
        <div class="vg-summary-card">
            <div class="vg-summary-icon">${scene.icon}</div>
            <h2>${escapeVerbText(scene.jpTitle)} Clear!</h2>
            <p>${escapeVerbText(scene.title)} — ${scene.challenges.length} verbs practiced</p>
            <div class="vg-summary-metrics">
                <div><strong>${verbGamesState.actionScore}</strong><span>Points</span></div>
                <div><strong>${verbGamesState.actionMistakes}</strong><span>Mistakes</span></div>
                <div><strong>+30</strong><span>Verb XP</span></div>
            </div>
            <div class="vg-summary-actions">
                <button type="button" class="vg-btn-secondary" onclick="startActionMatcherGame('${scene.id}')">Replay</button>
                <button type="button" class="vg-btn-primary" onclick="startActionMatcherGame('${nextScene.id}')">Next: ${escapeVerbText(nextScene.title)} →</button>
            </div>
        </div>
    `;
}

/* ============================================================================
 * 2. VERB RUSH (動詞ラッシュ) — Conjugated Form Speed Quiz
 * ============================================================================ */
function startVerbRushGame() {
    loadVerbGamesProgress();
    stopVerbGamesTimers();
    verbGamesState.activeGame = 'rush';
    verbGamesState.rushRound = 0;
    verbGamesState.rushScore = 0;
    verbGamesState.rushStreak = 0;
    showScreen('verbGameScreen');
    nextVerbRushRound();
}

function nextVerbRushRound() {
    stopVerbGamesTimers();
    if (verbGamesState.rushRound >= verbGamesState.rushTotal) {
        verbGamesState.xp += 25;
        saveVerbGamesProgress();
        if (typeof addXP === 'function') addXP(25);
        soundVerbSafe('levelup');
        if (typeof createConfetti === 'function') createConfetti();
        renderVerbRushSummary();
        return;
    }

    verbGamesState.rushRound++;
    verbGamesState.rushLocked = false;
    verbGamesState.rushTimeLeft = 100;

    const targetVerb = VERB_RUSH_CARDS[Math.floor(Math.random() * VERB_RUSH_CARDS.length)];
    const formObj = targetVerb.forms[Math.floor(Math.random() * targetVerb.forms.length)];
    const distractors = shuffleVerbArr(VERB_RUSH_CARDS.filter(v => v.id !== targetVerb.id)).slice(0, 3);
    verbGamesState.rushCurrent = { verb: targetVerb, form: formObj };
    verbGamesState.rushOptions = shuffleVerbArr([targetVerb, ...distractors]);

    renderVerbRushRound();
    speakVerbSafe(formObj.text);

    verbGamesState.rushTimer = setInterval(() => {
        if (verbGamesState.rushLocked || verbGamesState.activeGame !== 'rush') return;
        verbGamesState.rushTimeLeft = Math.max(0, verbGamesState.rushTimeLeft - 2.2);
        const bar = document.getElementById('vgRushTimerBar');
        if (bar) {
            bar.style.width = `${verbGamesState.rushTimeLeft}%`;
            bar.classList.toggle('urgent', verbGamesState.rushTimeLeft <= 30);
        }
        if (verbGamesState.rushTimeLeft <= 0) {
            answerVerbRush(null);
        }
    }, 180);
}

function renderVerbRushRound() {
    const root = document.getElementById('verbGameBody');
    if (!root || !verbGamesState.rushCurrent) return;
    const { form } = verbGamesState.rushCurrent;

    const cardsHTML = verbGamesState.rushOptions.map(opt => `
        <button type="button" class="vg-rush-card" id="vg-rush-${opt.id}" style="background:${opt.color};border-color:${opt.accent};" onclick="answerVerbRush('${opt.id}')">
            <div class="vg-rush-media">${renderVerbArt(opt, 'vg-rush-art')}</div>
            <div class="vg-rush-en" style="color:${opt.accent};">${escapeVerbText(opt.en)}</div>
            <div class="vg-rush-dict">${escapeVerbText(opt.dict)}</div>
        </button>
    `).join('');

    root.innerHTML = `
        <div class="vg-topbar">
            <button type="button" class="vg-back-btn" onclick="exitVerbGameScreen()">← Back</button>
            <div class="vg-top-title">⚡ Verb Rush</div>
            <div class="vg-stat-pill">🔥 ${verbGamesState.rushStreak} • ${verbGamesState.rushScore}</div>
        </div>

        <div class="vg-rush-stage">
            <div class="vg-rush-round-row">
                <span class="vg-step-chip">Order ${verbGamesState.rushRound}/${verbGamesState.rushTotal}</span>
                <span class="vg-form-badge">${escapeVerbText(form.form)}</span>
            </div>

            <div class="vg-speech-bubble">
                <div class="vg-speech-main">
                    <ruby>${escapeVerbText(form.text)}<rt>${escapeVerbText(form.reading)}</rt></ruby>
                </div>
                <button type="button" class="vg-speak-btn" onclick="speakVerbSafe('${escapeVerbText(form.text)}')" aria-label="Listen">🔊</button>
            </div>

            <div class="vg-timer-track">
                <div class="vg-timer-bar" id="vgRushTimerBar" style="width:100%;"></div>
            </div>

            <div class="vg-rush-feedback" id="vgRushFeedback">Pick the matching action card!</div>
        </div>

        <div class="vg-rush-grid">${cardsHTML}</div>
    `;
}

function answerVerbRush(chosenId) {
    if (verbGamesState.rushLocked || !verbGamesState.rushCurrent) return;
    verbGamesState.rushLocked = true;
    stopVerbGamesTimers();

    const { verb, form } = verbGamesState.rushCurrent;
    const isCorrect = chosenId === verb.id;
    const fb = document.getElementById('vgRushFeedback');

    document.querySelectorAll('.vg-rush-card').forEach(el => { el.disabled = true; });
    const rightEl = document.getElementById(`vg-rush-${verb.id}`);
    if (rightEl) rightEl.classList.add('correct');

    if (isCorrect) {
        verbGamesState.rushStreak++;
        verbGamesState.bestStreak = Math.max(verbGamesState.bestStreak, verbGamesState.rushStreak);
        const speedBonus = Math.round(verbGamesState.rushTimeLeft * 0.25);
        const pts = 20 + speedBonus + (verbGamesState.rushStreak >= 3 ? 10 : 0);
        verbGamesState.rushScore += pts;
        verbGamesState.xp += 8;
        saveVerbGamesProgress();
        soundVerbSafe('correct');
        if (fb) fb.innerHTML = `<span class="vg-fb-success">✓ +${pts} — ${escapeVerbText(form.en)} (${escapeVerbText(verb.dict)})</span>`;
    } else {
        verbGamesState.rushStreak = 0;
        if (chosenId) {
            const wrongEl = document.getElementById(`vg-rush-${chosenId}`);
            if (wrongEl) wrongEl.classList.add('wrong');
        }
        soundVerbSafe('wrong');
        if (fb) fb.innerHTML = `<span class="vg-fb-error">${chosenId ? '✗' : '⏱'} ${escapeVerbText(form.text)} = ${escapeVerbText(form.en)} (${escapeVerbText(verb.dict)})</span>`;
    }

    setTimeout(() => {
        if (verbGamesState.activeGame === 'rush') nextVerbRushRound();
    }, 1150);
}

function renderVerbRushSummary() {
    const root = document.getElementById('verbGameBody');
    if (!root) return;
    root.innerHTML = `
        <div class="vg-topbar">
            <button type="button" class="vg-back-btn" onclick="exitVerbGameScreen()">← Back</button>
            <div class="vg-top-title">⚡ Rush Complete!</div>
            <div class="vg-stat-pill">🏆 ${verbGamesState.rushScore}</div>
        </div>
        <div class="vg-summary-card">
            <div class="vg-summary-icon">⚡</div>
            <h2>Verb Rush Complete!</h2>
            <p>You practiced ${verbGamesState.rushTotal} real conjugated orders.</p>
            <div class="vg-summary-metrics">
                <div><strong>${verbGamesState.rushScore}</strong><span>Points</span></div>
                <div><strong>🔥 ${verbGamesState.bestStreak}</strong><span>Best Streak</span></div>
                <div><strong>+25</strong><span>Verb XP</span></div>
            </div>
            <div class="vg-summary-actions">
                <button type="button" class="vg-btn-secondary" onclick="exitVerbGameScreen()">Home</button>
                <button type="button" class="vg-btn-primary" onclick="startVerbRushGame()">Play Again →</button>
            </div>
        </div>
    `;
}

/* ============================================================================
 * 3. SWITCH LAB (自他動詞ラボ) — Transitive (を) vs Intransitive (が)
 * ============================================================================ */
function startSwitchLabGame(mode) {
    loadVerbGamesProgress();
    stopVerbGamesTimers();
    verbGamesState.activeGame = 'switch';
    verbGamesState.switchMode = mode === 'quiz' ? 'quiz' : 'explore';
    verbGamesState.switchIdx = 0;
    verbGamesState.switchState = 'transitive';
    verbGamesState.switchQuizCorrect = 0;
    verbGamesState.switchQuizTotal = 0;
    verbGamesState.switchQuizLocked = false;
    verbGamesState.switchQuizTarget = Math.random() < 0.5 ? 'transitive' : 'intransitive';
    showScreen('verbGameScreen');
    renderSwitchLab();
}

function getSwitchIllustrationSVG(pair, activeSide) {
    const isPerson = activeSide === 'transitive';
    const badgeColor = isPerson ? '#2563eb' : '#7c3aed';
    const badgeText = isPerson ? '✋ Person acts (を)' : '✨ Happens itself (が)';
    const mainIcon = isPerson ? pair.emojiClosed : pair.emojiOpen;
    return `
        <div class="vg-switch-stage ${isPerson ? 'is-trans' : 'is-intrans'}">
            <div class="vg-switch-actor-pill" style="background:${badgeColor};">${badgeText}</div>
            <div class="vg-switch-visual">
                <span class="vg-switch-actor-icon">${isPerson ? '🧑' : '🍃'}</span>
                <span class="vg-switch-arrow">${isPerson ? '➜' : '↺'}</span>
                <span class="vg-switch-object-icon">${escapeVerbText(mainIcon)}</span>
            </div>
            <div class="vg-switch-noun">${escapeVerbText(pair.jpNoun)} <small>${escapeVerbText(pair.title)}</small></div>
        </div>
    `;
}

function renderSwitchLab(feedbackHtml) {
    const root = document.getElementById('verbGameBody');
    if (!root) return;
    const pair = SWITCH_LAB_PAIRS[verbGamesState.switchIdx];
    const isQuiz = verbGamesState.switchMode === 'quiz';
    const activeSide = isQuiz ? verbGamesState.switchQuizTarget : verbGamesState.switchState;
    const activeObj = pair[activeSide];
    const masteredCount = verbGamesState.switchMastered.length;

    const exploreControls = `
        <div class="vg-switch-toggle-row">
            <button type="button" class="vg-switch-btn trans ${activeSide === 'transitive' ? 'active' : ''}" onclick="toggleSwitchSide('transitive')">
                <span class="vg-sb-tag">他動詞・を</span>
                <strong>${escapeVerbText(pair.transitive.verb)}</strong>
                <small>${escapeVerbText(pair.transitive.reading)}</small>
            </button>
            <button type="button" class="vg-switch-btn intrans ${activeSide === 'intransitive' ? 'active' : ''}" onclick="toggleSwitchSide('intransitive')">
                <span class="vg-sb-tag">自動詞・が</span>
                <strong>${escapeVerbText(pair.intransitive.verb)}</strong>
                <small>${escapeVerbText(pair.intransitive.reading)}</small>
            </button>
        </div>
        <div class="vg-switch-sentence">
            <div class="vg-switch-jp">${escapeVerbText(activeObj.sentence)}</div>
            <div class="vg-switch-en">${escapeVerbText(activeObj.en)}</div>
            <button type="button" class="vg-speak-btn" onclick="speakVerbSafe('${escapeVerbText(activeObj.sentence)}')">🔊</button>
        </div>
        <div class="vg-switch-nav">
            <button type="button" class="vg-btn-secondary" onclick="stepSwitchPair(-1)">← Prev</button>
            <button type="button" class="vg-btn-primary" onclick="stepSwitchPair(1)">Next Pair →</button>
        </div>
    `;

    const quizChoices = shuffleVerbArr([
        { side: 'transitive', data: pair.transitive },
        { side: 'intransitive', data: pair.intransitive }
    ]);

    const quizControls = `
        <div class="vg-switch-quiz-prompt">
            Look at the scene above — which verb + particle fits?
        </div>
        <div class="vg-switch-toggle-row">
            ${quizChoices.map(c => `
                <button type="button" class="vg-switch-btn ${c.side === 'transitive' ? 'trans' : 'intrans'}" id="vg-sq-${c.side}" onclick="answerSwitchQuiz('${c.side}')">
                    <span class="vg-sb-tag">${escapeVerbText(pair.jpNoun)} ${c.data.particle}</span>
                    <strong>${escapeVerbText(c.data.verb)}</strong>
                    <small>${escapeVerbText(c.data.reading)}</small>
                </button>
            `).join('')}
        </div>
        <div class="vg-rush-feedback" id="vgSwitchFb">${feedbackHtml || 'Tap the matching pair!'}</div>
        <div class="vg-switch-nav">
            <button type="button" class="vg-btn-secondary" onclick="startSwitchLabGame('explore')">Explore Mode</button>
            <button type="button" class="vg-btn-primary" onclick="nextSwitchQuiz()">Skip / Next →</button>
        </div>
    `;

    root.innerHTML = `
        <div class="vg-topbar">
            <button type="button" class="vg-back-btn" onclick="exitVerbGameScreen()">← Back</button>
            <div class="vg-top-title">🔄 Switch Lab</div>
            <div class="vg-stat-pill">${masteredCount}/${SWITCH_LAB_PAIRS.length} ★</div>
        </div>

        <div class="vg-mode-pills">
            <button type="button" class="vg-scene-tab ${!isQuiz ? 'active' : ''}" onclick="setSwitchMode('explore')">🔍 Explore</button>
            <button type="button" class="vg-scene-tab ${isQuiz ? 'active' : ''}" onclick="setSwitchMode('quiz')">🎯 Quiz (${verbGamesState.switchQuizCorrect}/${verbGamesState.switchQuizTotal})</button>
        </div>

        <div class="vg-switch-card">
            <div class="vg-switch-index">Pair ${verbGamesState.switchIdx + 1} / ${SWITCH_LAB_PAIRS.length}</div>
            ${getSwitchIllustrationSVG(pair, activeSide)}
            ${isQuiz ? quizControls : exploreControls}
        </div>
    `;
}

function setSwitchMode(mode) {
    startSwitchLabGame(mode);
}

function toggleSwitchSide(side) {
    verbGamesState.switchState = side;
    const pair = SWITCH_LAB_PAIRS[verbGamesState.switchIdx];
    renderSwitchLab();
    speakVerbSafe(pair[side].sentence);
}

function stepSwitchPair(delta) {
    const n = SWITCH_LAB_PAIRS.length;
    verbGamesState.switchIdx = (verbGamesState.switchIdx + delta + n) % n;
    verbGamesState.switchState = 'transitive';
    renderSwitchLab();
}

function answerSwitchQuiz(chosenSide) {
    if (verbGamesState.switchQuizLocked) return;
    verbGamesState.switchQuizLocked = true;
    verbGamesState.switchQuizTotal++;
    const pair = SWITCH_LAB_PAIRS[verbGamesState.switchIdx];
    const targetSide = verbGamesState.switchQuizTarget;
    const targetObj = pair[targetSide];
    const ok = chosenSide === targetSide;

    const fb = document.getElementById('vgSwitchFb');
    const chosenEl = document.getElementById(`vg-sq-${chosenSide}`);
    const rightEl = document.getElementById(`vg-sq-${targetSide}`);
    if (rightEl) rightEl.classList.add('correct');

    if (ok) {
        verbGamesState.switchQuizCorrect++;
        verbGamesState.xp += 10;
        if (!verbGamesState.switchMastered.includes(pair.id)) {
            verbGamesState.switchMastered.push(pair.id);
        }
        saveVerbGamesProgress();
        soundVerbSafe('correct');
        if (fb) fb.innerHTML = `<span class="vg-fb-success">✓ ${escapeVerbText(targetObj.sentence)} (${escapeVerbText(targetObj.en)})</span>`;
        if (verbGamesState.switchMastered.length === SWITCH_LAB_PAIRS.length && typeof createConfetti === 'function') {
            createConfetti();
        }
    } else {
        if (chosenEl) chosenEl.classList.add('wrong');
        soundVerbSafe('wrong');
        if (fb) fb.innerHTML = `<span class="vg-fb-error">✗ Correct: ${escapeVerbText(targetObj.sentence)}</span>`;
    }

    speakVerbSafe(targetObj.sentence);
    setTimeout(() => {
        if (verbGamesState.activeGame === 'switch' && verbGamesState.switchMode === 'quiz') {
            nextSwitchQuiz();
        }
    }, 1500);
}

function nextSwitchQuiz() {
    verbGamesState.switchIdx = (verbGamesState.switchIdx + 1) % SWITCH_LAB_PAIRS.length;
    verbGamesState.switchQuizTarget = Math.random() < 0.5 ? 'transitive' : 'intransitive';
    verbGamesState.switchQuizLocked = false;
    renderSwitchLab();
}

loadVerbGamesProgress();
