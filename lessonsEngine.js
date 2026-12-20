/**
 * N5 Lesson Arcade Engine — Game-Type Minna no Nihongo Lessons
 * Features:
 *   - Curved SVG Zigzag Learning Path (L1–L25) with progress road, landmarks, stars & PLAY halo.
 *   - Multi-voice Japanese TTS Cast (alternates all installed ja-JP voices + distinct pitch/rate
 *     profiles for Speaker A / B / Teacher / Slow mode).
 *   - Full Hiragana/Furigana support across ALL 4 question types + top-bar toggle.
 *   - Sentence Builder reads each Japanese word aloud the instant you tap its tile!
 *   - Compact 📖 Notes drawer with Words (ます/dict side-by-side) · Grammar · Dialogue (Play All).
 */

const LESSONS_STORAGE_KEY = 'jlptLessonsProgress';

const PARTICLE_COLORS = {
    'は': { bg: '#dbeafe', text: '#1d4ed8', border: '#60a5fa' },
    'も': { bg: '#fce7f3', text: '#be185d', border: '#f472b6' },
    'の': { bg: '#fef3c7', text: '#b45309', border: '#fbbf24' },
    'か': { bg: '#f3e8ff', text: '#7e22ce', border: '#c084fc' },
    'を': { bg: '#bfdbfe', text: '#1e40af', border: '#3b82f6' },
    'に': { bg: '#dcfce7', text: '#15803d', border: '#4ade80' },
    'へ': { bg: '#ccfbf1', text: '#0f766e', border: '#2dd4bf' },
    'で': { bg: '#ffedd5', text: '#c2410c', border: '#fb923c' },
    'と': { bg: '#e0e7ff', text: '#4338ca', border: '#818cf8' },
    'から': { bg: '#fef9c3', text: '#a16207', border: '#facc15' },
    'まで': { bg: '#fee2e2', text: '#b91c1c', border: '#f87171' }
};

const PATH_LANDMARKS = [
    { afterIdx: 0, icon: '⛩️', label: 'Start', side: 'right' },
    { afterIdx: 2, icon: '🌸', label: 'Sakura', side: 'left' },
    { afterIdx: 4, icon: '🚄', label: 'Travel', side: 'right' },
    { afterIdx: 7, icon: '🍜', label: 'Kitchen', side: 'left' },
    { afterIdx: 10, icon: '🗻', label: 'Mt. Fuji', side: 'right' },
    { afterIdx: 13, icon: '🏯', label: 'Verbs', side: 'left' },
    { afterIdx: 17, icon: '🏮', label: 'Fest', side: 'right' },
    { afterIdx: 21, icon: '🍁', label: 'Mastery', side: 'left' },
    { afterIdx: 24, icon: '🎌', label: 'N5 Goal', side: 'right' }
];

// Multi-voice cast profiles so speakers sound genuinely different even on 1-voice devices
const VOICE_CAST = [
    { role: 'female', pitch: 1.12, rate: 0.92 },
    { role: 'male', pitch: 0.82, rate: 0.90 },
    { role: 'bright', pitch: 1.24, rate: 0.96 },
    { role: 'calm', pitch: 0.94, rate: 0.85 }
];

const lessonsState = {
    view: 'map',           // 'map' | 'quest'
    lessonId: 1,
    showFurigana: true,
    voiceMode: 'cast',     // 'cast' (multi-voice rotate) | 'slow' (clear 0.72x)
    voiceTurn: 0,
    progress: {},
    // Quest state
    rounds: [],
    roundIdx: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    locked: false,
    // Sentence builder working slots
    sbSelected: [],
    sbPool: [],
    // Cheat sheet drawer
    notesOpen: false,
    notesTab: 'grammar',
    dialoguePlaying: false
};

function loadLessonsProgress() {
    try {
        const raw = localStorage.getItem(LESSONS_STORAGE_KEY);
        lessonsState.progress = raw ? JSON.parse(raw) : {};
    } catch (_) {
        lessonsState.progress = {};
    }
}

function saveLessonsProgress() {
    try {
        localStorage.setItem(LESSONS_STORAGE_KEY, JSON.stringify(lessonsState.progress));
    } catch (_) {}
}

function escLsn(str) {
    return String(str || '').replace(/[&<>"']/g, c => (
        c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
    ));
}

function shuffleLsn(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/**
 * Discovers ALL Japanese voices on the device and returns them sorted cleanly.
 */
function getAllJapaneseVoices() {
    if (!('speechSynthesis' in window)) return [];
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.filter(v => /ja|jp/i.test(v.lang || '') || /japanese|kyoko|otoya|haruka|ichiro|o-ren|hattori/i.test(v.name || ''));
}

/**
 * Multi-voice Japanese TTS speaker:
 * - Rotates through available device ja-JP voices AND distinct pitch/rate presets.
 * - Supports explicit { role: 'A' | 'B' | 'word' | 'slow' } for natural conversations & tile reads.
 */
function speakLsn(text, opts = {}) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(String(text));
        utt.lang = 'ja-JP';

        const jaVoices = getAllJapaneseVoices();
        let profile;
        let voiceIdx = 0;

        if (lessonsState.voiceMode === 'slow' || opts.slow) {
            profile = { pitch: 1.0, rate: 0.72 };
            voiceIdx = 0;
        } else if (opts.role === 'A') {
            profile = VOICE_CAST[0];
            voiceIdx = 0;
        } else if (opts.role === 'B') {
            profile = VOICE_CAST[1];
            voiceIdx = jaVoices.length > 1 ? 1 : 0;
        } else if (opts.role === 'word') {
            profile = VOICE_CAST[lessonsState.voiceTurn % VOICE_CAST.length];
            voiceIdx = jaVoices.length ? (lessonsState.voiceTurn % jaVoices.length) : 0;
            lessonsState.voiceTurn++;
            profile = { ...profile, rate: Math.min(1.0, profile.rate + 0.05) };
        } else {
            profile = VOICE_CAST[lessonsState.voiceTurn % VOICE_CAST.length];
            voiceIdx = jaVoices.length ? (lessonsState.voiceTurn % jaVoices.length) : 0;
            lessonsState.voiceTurn++;
        }

        if (jaVoices.length > 0) {
            utt.voice = jaVoices[voiceIdx % jaVoices.length];
        }
        utt.pitch = typeof opts.pitch === 'number' ? opts.pitch : profile.pitch;
        utt.rate = typeof opts.rate === 'number' ? opts.rate : profile.rate;

        window.activeUtterances = window.activeUtterances || [];
        window.activeUtterances.push(utt);
        utt.onend = () => {
            window.activeUtterances = (window.activeUtterances || []).filter(u => u !== utt);
        };
        window.speechSynthesis.speak(utt);
    } catch (_) {}
}

function toggleVoiceMode() {
    lessonsState.voiceMode = lessonsState.voiceMode === 'cast' ? 'slow' : 'cast';
    renderLessonsView();
    speakLsn(lessonsState.voiceMode === 'slow' ? 'ゆっくり' : 'よろしくおねがいします', { slow: lessonsState.voiceMode === 'slow' });
}

function soundLsn(type) {
    if (typeof playSound === 'function') {
        try { playSound(type); } catch (_) {}
    }
}

function stopLsnAudio() {
    lessonsState.dialoguePlaying = false;
    if (typeof cancelSpeechSafe === 'function') cancelSpeechSafe();
}

function openLessonsScreen(lessonId) {
    loadLessonsProgress();
    stopLsnAudio();
    lessonsState.notesOpen = false;
    if (lessonId && window.JLPT_LESSONS_DATA && window.JLPT_LESSONS_DATA[lessonId]) {
        startLessonQuest(lessonId);
        return;
    }
    lessonsState.view = 'map';
    showScreen('lessonsScreen');
    renderLessonsView();
}

function openLessonDetail(id) {
    startLessonQuest(id);
}

function buildLessonRounds(lesson) {
    const rounds = [];
    const pack = lesson.gamePack || { particles: [], sentences: [], roleplay: [] };

    // 4× Speed Match (prioritize verbs with ます/dict side-by-side)
    const verbs = lesson.vocab.filter(v => v.pos === 'verb' && v.polite && v.dict);
    const others = shuffleLsn(lesson.vocab.filter(v => !(v.pos === 'verb' && v.polite && v.dict)));
    const matchTargets = [...shuffleLsn(verbs), ...others].slice(0, 4);

    matchTargets.forEach(target => {
        const distractors = shuffleLsn(lesson.vocab.filter(v => v.jp !== target.jp)).slice(0, 3);
        rounds.push({
            type: 'match',
            target,
            options: shuffleLsn([target, ...distractors])
        });
    });

    // 4× Particle Catcher (shuffle orb positions)
    (pack.particles || []).slice(0, 4).forEach(p => {
        rounds.push({ type: 'particle', ...p, options: shuffleLsn(p.options) });
    });

    // 4× Sentence Builder
    (pack.sentences || []).slice(0, 4).forEach(s => {
        rounds.push({ type: 'sentence', ...s });
    });

    // 4× Roleplay Reply (shuffle answer positions preserving each option's reading)
    (pack.roleplay || []).slice(0, 4).forEach(r => {
        const zipped = r.options.map((text, i) => ({
            text,
            reading: (r.optReadings && r.optReadings[i]) || '',
            isAnswer: i === r.answer
        }));
        const shuffled = shuffleLsn(zipped);
        rounds.push({
            type: 'roleplay',
            speaker: r.speaker,
            reading: r.reading,
            en: r.en,
            options: shuffled.map(x => x.text),
            optReadings: shuffled.map(x => x.reading),
            answer: shuffled.findIndex(x => x.isAnswer)
        });
    });

    // Interleave nicely across all 4 mechanics
    const order = [];
    const buckets = {
        match: rounds.filter(r => r.type === 'match'),
        particle: rounds.filter(r => r.type === 'particle'),
        sentence: rounds.filter(r => r.type === 'sentence'),
        roleplay: rounds.filter(r => r.type === 'roleplay')
    };
    for (let i = 0; i < 4; i++) {
        if (buckets.match[i]) order.push(buckets.match[i]);
        if (buckets.particle[i]) order.push(buckets.particle[i]);
        if (buckets.sentence[i]) order.push(buckets.sentence[i]);
        if (buckets.roleplay[i]) order.push(buckets.roleplay[i]);
    }
    return order;
}

function startLessonQuest(id) {
    const lesson = window.JLPT_LESSONS_DATA && window.JLPT_LESSONS_DATA[id];
    if (!lesson) return;
    stopLsnAudio();
    lessonsState.view = 'quest';
    lessonsState.lessonId = id;
    lessonsState.rounds = buildLessonRounds(lesson);
    lessonsState.roundIdx = 0;
    lessonsState.score = 0;
    lessonsState.correctCount = 0;
    lessonsState.streak = 0;
    lessonsState.bestStreak = 0;
    lessonsState.locked = false;
    lessonsState.notesOpen = false;
    prepareCurrentRound();
    showScreen('lessonsScreen');
    renderLessonsView();
    const scr = document.getElementById('lessonsScreen');
    if (scr) scr.scrollTop = 0;
    autoSpeakCurrentRound();
}

function prepareCurrentRound() {
    const r = lessonsState.rounds[lessonsState.roundIdx];
    lessonsState.locked = false;
    if (r && r.type === 'sentence') {
        lessonsState.sbSelected = [];
        lessonsState.sbPool = shuffleLsn(r.tokens.map((t, idx) => ({
            id: `${idx}_${t}`,
            text: t,
            reading: (r.readings && r.readings[idx]) || t
        })));
    }
}

function autoSpeakCurrentRound() {
    const r = lessonsState.rounds[lessonsState.roundIdx];
    if (!r) return;
    if (r.type === 'match') speakLsn(r.target.reading || r.target.jp);
    else if (r.type === 'roleplay') speakLsn(r.reading || r.speaker, { role: 'A' });
}

function backToLessonsMap() {
    stopLsnAudio();
    lessonsState.notesOpen = false;
    lessonsState.view = 'map';
    renderLessonsView();
}

function exitLessonsToHome() {
    stopLsnAudio();
    lessonsState.notesOpen = false;
    showScreen('menuScreen');
}

function toggleLessonFurigana() {
    lessonsState.showFurigana = !lessonsState.showFurigana;
    renderLessonsView();
}

function toggleLessonNotes(open) {
    lessonsState.notesOpen = typeof open === 'boolean' ? open : !lessonsState.notesOpen;
    if (!lessonsState.notesOpen) stopLsnAudio();
    renderLessonsView();
}

function setLessonNotesTab(tab) {
    stopLsnAudio();
    lessonsState.notesTab = tab;
    renderLessonsView();
}

function renderJpWithReading(jp, reading, isSentence = false) {
    if (!lessonsState.showFurigana || !reading || reading === jp) {
        return `<span class="lsn-jp-plain">${escLsn(jp)}</span>`;
    }
    if (isSentence) {
        return `<span class="lsn-jp-plain">${escLsn(jp)}</span><div class="lsn-reading-sub">${escLsn(reading)}</div>`;
    }
    return `<ruby class="lsn-ruby">${escLsn(jp)}<rt>${escLsn(reading)}</rt></ruby>`;
}

function renderLessonsView() {
    const root = document.getElementById('lessonsBody');
    if (!root) return;
    if (lessonsState.view === 'quest') {
        renderQuestView(root);
    } else {
        renderLessonsMapView(root);
    }
}

/* ============================================================================
 * SVG ZIGZAG LEARNING PATH (L1 → L25)
 * ============================================================================ */
function renderLessonsMapView(root) {
    const catalog = window.JLPT_LESSONS_CATALOG || [];
    const readyCount = catalog.filter(l => l.ready).length;
    const clearedCount = catalog.filter(l => lessonsState.progress[l.id]?.cleared).length;

    // Next recommended lesson (first ready lesson not cleared yet)
    const nextRec = catalog.find(l => l.ready && !lessonsState.progress[l.id]?.cleared) || catalog.find(l => l.ready);
    const nextRecId = nextRec ? nextRec.id : 1;

    // Compute smooth zigzag coordinates across a 360px virtual SVG width
    const STEP_Y = 122;
    const START_Y = 64;
    const X_PATTERN = [110, 250, 110, 250]; // crisp balanced left-right zigzag road!
    const nodes = catalog.map((item, idx) => ({
        ...item,
        idx,
        x: X_PATTERN[idx % X_PATTERN.length],
        y: START_Y + idx * STEP_Y
    }));
    const totalHeight = START_Y + (nodes.length - 1) * STEP_Y + 90;

    // Build curved SVG road segments (completed segments turn bright emerald!)
    let roadPaths = '';
    for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const midY = (a.y + b.y) / 2;
        const d = `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
        const segCleared = !!lessonsState.progress[a.id]?.cleared;
        roadPaths += `
            <path d="${d}" fill="none" stroke="${segCleared ? '#16a34a' : 'rgba(148,163,184,0.38)'}" stroke-width="14" stroke-linecap="round"/>
            <path d="${d}" fill="none" stroke="${segCleared ? '#86efac' : 'rgba(255,255,255,0.65)'}" stroke-width="4" stroke-dasharray="9 11" stroke-linecap="round"/>
        `;
    }

    const landmarksHTML = PATH_LANDMARKS.map(lm => {
        const n = nodes[Math.min(lm.afterIdx, nodes.length - 1)];
        // Place landmark neatly on the open side opposite the node circle
        const leftPct = n.x < 180 ? 84 : 16;
        return `
            <div class="zz-landmark" style="left:${leftPct}%; top:${n.y + 44}px;">
                <span class="zz-lm-icon">${lm.icon}</span>
                <span class="zz-lm-label">${escLsn(lm.label)}</span>
            </div>`;
    }).join('');

    const nodesHTML = nodes.map(n => {
        const p = lessonsState.progress[n.id] || {};
        const cleared = !!p.cleared;
        const isNext = n.ready && n.id === nextRecId && !cleared;
        const stars = p.stars ? '⭐'.repeat(p.stars) : '';
        const leftPct = (n.x / 360) * 100;
        const labelSide = n.x < 180 ? 'label-right' : 'label-left';

        if (n.ready) {
            return `
                <div class="zz-node-wrap ${labelSide}" style="left:${leftPct.toFixed(1)}%; top:${n.y}px;">
                    ${isNext ? '<span class="zz-play-tag">PLAY!</span>' : ''}
                    <button type="button" class="zz-node ready ${cleared ? 'cleared' : ''} ${isNext ? 'pulse' : ''}" onclick="startLessonQuest(${n.id})">
                        <span class="zz-node-num">L${n.id}</span>
                        <span class="zz-node-sub">${cleared ? '✓' : '🎮'}</span>
                    </button>
                    <div class="zz-node-caption">
                        <strong>${escLsn(n.titleJp)}</strong>
                        <span>${escLsn(n.titleEn)}</span>
                        ${stars ? `<small class="zz-stars">${stars} ${p.bestScore}%</small>` : ''}
                    </div>
                </div>`;
        }
        return `
            <div class="zz-node-wrap ${labelSide}" style="left:${leftPct.toFixed(1)}%; top:${n.y}px;">
                <div class="zz-node locked">
                    <span class="zz-node-num">L${n.id}</span>
                    <span class="zz-node-sub">🔒</span>
                </div>
                <div class="zz-node-caption locked">
                    <strong>${escLsn(n.titleJp)}</strong>
                    <span>${escLsn(n.titleEn)}</span>
                </div>
            </div>`;
    }).join('');

    const voicesFound = getAllJapaneseVoices().length;

    root.innerHTML = `
        <div class="lsn-topbar">
            <button type="button" class="lsn-back-btn" onclick="exitLessonsToHome()">← Home</button>
            <div class="lsn-top-title">🗾 N5 Journey</div>
            <div class="lsn-stat-pill">${clearedCount}/${readyCount} ✓</div>
        </div>

        <div class="lsn-banner zz-banner">
            <div class="zz-banner-row">
                <div>
                    <h2>Road to JLPT N5</h2>
                    <p>Free-browse any open lesson • <strong>L1–L5</strong> ready • ${voicesFound > 1 ? `${voicesFound} JP voices` : 'Multi-pitch cast'}</p>
                </div>
                <button type="button" class="zz-start-cta" onclick="startLessonQuest(${nextRecId})">▶ L${nextRecId}</button>
            </div>
            <div class="zz-prog-track"><div style="width:${Math.round((clearedCount / Math.max(1, catalog.length)) * 100)}%"></div></div>
        </div>

        <div class="zz-path-container" style="height:${totalHeight}px;">
            <svg class="zz-road-svg" viewBox="0 0 360 ${totalHeight}" preserveAspectRatio="none">
                ${roadPaths}
            </svg>
            ${landmarksHTML}
            ${nodesHTML}
        </div>
    `;
}

/* ============================================================================
 * PLAYABLE 16-ROUND LESSON QUEST
 * ============================================================================ */
function renderQuestView(root) {
    const lesson = window.JLPT_LESSONS_DATA[lessonsState.lessonId];
    if (!lesson) {
        renderLessonsMapView(root);
        return;
    }

    const total = lessonsState.rounds.length;
    const pctDone = Math.round((lessonsState.roundIdx / Math.max(1, total)) * 100);
    const linked = (lesson.gamePack && lesson.gamePack.linkedGames) || [];

    const linkedBar = `
        <div class="lga-linked-row">
            <button type="button" class="lga-util-chip ${lessonsState.showFurigana ? 'active' : ''}" onclick="toggleLessonFurigana()">
                ${lessonsState.showFurigana ? 'あ ふりがな ON' : 'あ ふりがな OFF'}
            </button>
            <button type="button" class="lga-util-chip ${lessonsState.voiceMode === 'slow' ? 'slow' : 'active'}" onclick="toggleVoiceMode()">
                ${lessonsState.voiceMode === 'slow' ? '🐢 Slow' : '🎙️ Cast'}
            </button>
            ${linked.map(g => `<button type="button" class="lga-link-chip" onclick="${g.fn}">${escLsn(g.label)}</button>`).join('')}
        </div>`;

    let stageHTML = '';
    if (lessonsState.roundIdx >= total) {
        stageHTML = renderQuestSummary(lesson);
    } else {
        const r = lessonsState.rounds[lessonsState.roundIdx];
        if (r.type === 'match') stageHTML = renderMatchRound(r);
        else if (r.type === 'particle') stageHTML = renderParticleRound(r);
        else if (r.type === 'sentence') stageHTML = renderSentenceRound(r);
        else if (r.type === 'roleplay') stageHTML = renderRoleplayRound(r);
    }

    root.innerHTML = `
        <div class="lsn-topbar">
            <button type="button" class="lsn-back-btn" onclick="backToLessonsMap()">← Path</button>
            <div class="lsn-top-title">L${lesson.id} • ${escLsn(lesson.titleEn)}</div>
            <button type="button" class="lsn-furi-btn" onclick="toggleLessonNotes(true)">📖 Notes</button>
        </div>

        <div class="lga-hud-bar">
            <span class="lga-hud-step">${Math.min(lessonsState.roundIdx + 1, total)}/${total}</span>
            <div class="lga-hud-track"><div style="width:${pctDone}%"></div></div>
            <span class="lga-hud-streak">🔥${lessonsState.streak} · ⭐${lessonsState.score}</span>
        </div>

        ${linkedBar}
        <div class="lga-stage">${stageHTML}</div>
        ${lessonsState.notesOpen ? renderNotesDrawer(lesson) : ''}
    `;
}

function renderMatchRound(r) {
    const t = r.target;
    const isVerb = !!(t.polite && t.dict);
    return `
        <div class="lga-card">
            <div class="lga-type-pill match">⚡ Speed Match</div>
            <div class="lga-match-prompt" onclick="speakLsn('${escLsn(t.reading || t.jp)}')">
                <div class="lga-jp-hero">${renderJpWithReading(t.jp, t.reading)}</div>
                ${isVerb ? `
                    <div class="lsn-verb-pair" style="justify-content:center;">
                        <span class="lsn-vp polite">ます: ${escLsn(t.polite)}</span>
                        <span class="lsn-vp dict">dict: ${escLsn(t.dict)}</span>
                    </div>` : ''}
                <span class="lga-tap-audio">🔊 Tap to hear</span>
            </div>
            <div class="lga-opt-grid">
                ${r.options.map((opt, idx) => `
                    <button type="button" class="lga-opt-btn" id="lga-opt-${idx}" onclick="answerMatchRound(${idx})">
                        <strong>${escLsn(opt.en)}</strong>
                        <small>${escLsn(opt.pos)}</small>
                    </button>
                `).join('')}
            </div>
            <div class="lga-feedback" id="lgaFeedback"></div>
        </div>
    `;
}

function renderParticleRound(r) {
    const beforeHtml = renderJpWithReading(r.before, r.beforeR);
    const afterHtml = r.after ? renderJpWithReading(r.after, r.afterR) : '';
    const fullReading = `${r.beforeR || r.before}${r.answer}${r.afterR || r.after}`;
    return `
        <div class="lga-card">
            <div class="lga-type-pill particle">🎯 Particle Catcher</div>
            <div class="lga-pc-sentence" onclick="speakLsn('${escLsn(fullReading)}')">
                <span>${beforeHtml}</span>
                <span class="lga-blank-slot" id="lgaBlank">？</span>
                <span>${afterHtml}</span>
            </div>
            <div class="lga-pc-en">${escLsn(r.en)}</div>
            <div class="lga-orb-row">
                ${r.options.map((p, idx) => {
                    const c = PARTICLE_COLORS[p] || { bg: '#e2e8f0', text: '#334155', border: '#94a3b8' };
                    return `<button type="button" class="lga-orb" id="lga-orb-${idx}" style="background:${c.bg};color:${c.text};border-color:${c.border};" onclick="answerParticleRound('${escLsn(p)}', ${idx})">${escLsn(p)}</button>`;
                }).join('')}
            </div>
            <div class="lga-feedback" id="lgaFeedback"></div>
        </div>
    `;
}

function renderSentenceRound(r) {
    const builtHTML = lessonsState.sbSelected.length
        ? lessonsState.sbSelected.map((tok, i) => `
            <button type="button" class="lga-tile placed" onclick="removeSentenceTile(${i})">
                ${renderJpWithReading(tok.text, tok.reading)}
            </button>
        `).join('')
        : '<span class="lga-slot-placeholder">Tap the blocks below (reads each word aloud!)…</span>';

    const usedIds = new Set(lessonsState.sbSelected.map(t => t.id));
    const poolHTML = lessonsState.sbPool.map(tok => `
        <button type="button" class="lga-tile ${usedIds.has(tok.id) ? 'used' : ''}" ${usedIds.has(tok.id) ? 'disabled' : ''} onclick="pickSentenceTile('${escLsn(tok.id)}')">
            ${renderJpWithReading(tok.text, tok.reading)}
        </button>
    `).join('');

    return `
        <div class="lga-card">
            <div class="lga-type-pill sentence">🧩 Sentence Builder</div>
            <div class="lga-sb-en">“${escLsn(r.en)}”</div>
            <div class="lga-sb-tray">${builtHTML}</div>
            <div class="lga-sb-pool">${poolHTML}</div>
            <div class="lga-sb-actions">
                <button type="button" class="lsn-sec-btn" onclick="clearSentenceTiles()">Clear</button>
                <button type="button" class="lsn-primary-btn" ${lessonsState.sbSelected.length === r.tokens.length ? '' : 'disabled'} onclick="checkSentenceRound()">Check Sentence ✓</button>
            </div>
            <div class="lga-feedback" id="lgaFeedback"></div>
        </div>
    `;
}

function renderRoleplayRound(r) {
    return `
        <div class="lga-card">
            <div class="lga-type-pill roleplay">💬 Roleplay Reply</div>
            <div class="lga-rp-bubble" onclick="speakLsn('${escLsn(r.reading || r.speaker)}', { role: 'A' })">
                <span class="lga-rp-avatar">🧑</span>
                <div class="lga-rp-body">
                    <div class="lga-rp-jp">${renderJpWithReading(r.speaker, r.reading, true)}</div>
                    <div class="lga-rp-en">${escLsn(r.en)}</div>
                </div>
                <span class="lga-tap-audio">🔊</span>
            </div>
            <div class="lga-rp-label">Choose your best reply:</div>
            <div class="lsn-q-options">
                ${r.options.map((opt, idx) => {
                    const read = (r.optReadings && r.optReadings[idx]) || '';
                    return `
                        <button type="button" class="lsn-q-opt" id="lga-rp-${idx}" onclick="answerRoleplayRound(${idx})">
                            ${renderJpWithReading(opt, read, true)}
                        </button>`;
                }).join('')}
            </div>
            <div class="lga-feedback" id="lgaFeedback"></div>
        </div>
    `;
}

function finishRound(ok, msg) {
    lessonsState.locked = true;
    if (ok) {
        lessonsState.correctCount++;
        lessonsState.streak++;
        lessonsState.bestStreak = Math.max(lessonsState.bestStreak, lessonsState.streak);
        const bonus = lessonsState.streak >= 3 ? 10 : 0;
        lessonsState.score += 20 + bonus;
        soundLsn('correct');
    } else {
        lessonsState.streak = 0;
        soundLsn('wrong');
    }
    const fb = document.getElementById('lgaFeedback');
    if (fb) {
        fb.className = `lga-feedback show ${ok ? 'ok' : 'bad'}`;
        fb.innerHTML = `${msg}<div style="margin-top:10px;"><button type="button" class="lsn-primary-btn" onclick="advanceQuestRound()">${lessonsState.roundIdx + 1 >= lessonsState.rounds.length ? 'Finish Lesson →' : 'Next Round →'}</button></div>`;
    }
}

function answerMatchRound(idx) {
    if (lessonsState.locked) return;
    const r = lessonsState.rounds[lessonsState.roundIdx];
    const chosen = r.options[idx];
    const ok = chosen.jp === r.target.jp;
    document.querySelectorAll('.lga-opt-btn').forEach(b => { b.disabled = true; });
    const rightIdx = r.options.findIndex(o => o.jp === r.target.jp);
    document.getElementById(`lga-opt-${rightIdx}`)?.classList.add('correct');
    if (!ok) document.getElementById(`lga-opt-${idx}`)?.classList.add('wrong');
    speakLsn(r.target.reading || r.target.jp);
    finishRound(ok, ok
        ? `✓ <strong>${escLsn(r.target.jp)}</strong> = ${escLsn(r.target.en)}`
        : `✗ <strong>${escLsn(r.target.jp)}</strong> means <strong>${escLsn(r.target.en)}</strong>`);
}

function answerParticleRound(chosen, idx) {
    if (lessonsState.locked) return;
    const r = lessonsState.rounds[lessonsState.roundIdx];
    const ok = chosen === r.answer;
    document.querySelectorAll('.lga-orb').forEach(b => { b.disabled = true; });
    const blank = document.getElementById('lgaBlank');
    if (blank) {
        blank.textContent = r.answer;
        blank.classList.add(ok ? 'ok' : 'bad');
    }
    const rightIdx = r.options.indexOf(r.answer);
    document.getElementById(`lga-orb-${rightIdx}`)?.classList.add('correct');
    if (!ok) document.getElementById(`lga-orb-${idx}`)?.classList.add('wrong');
    speakLsn(`${r.beforeR || r.before}${r.answer}${r.afterR || r.after}`, { role: 'A' });
    finishRound(ok, `${ok ? '✓' : '✗'} <strong>${escLsn(r.answer)}</strong> — ${escLsn(r.explain)}`);
}

function pickSentenceTile(id) {
    if (lessonsState.locked) return;
    const tok = lessonsState.sbPool.find(t => t.id === id);
    if (!tok || lessonsState.sbSelected.some(t => t.id === id)) return;
    // Immediately speak the word the learner picked!
    speakLsn(tok.reading || tok.text, { role: 'word' });
    lessonsState.sbSelected.push(tok);
    renderLessonsView();
}

function removeSentenceTile(idx) {
    if (lessonsState.locked) return;
    lessonsState.sbSelected.splice(idx, 1);
    renderLessonsView();
}

function clearSentenceTiles() {
    if (lessonsState.locked) return;
    lessonsState.sbSelected = [];
    renderLessonsView();
}

function checkSentenceRound() {
    if (lessonsState.locked) return;
    const r = lessonsState.rounds[lessonsState.roundIdx];
    const built = lessonsState.sbSelected.map(t => t.text).join('');
    const target = r.tokens.join('');
    const ok = built === target;
    speakLsn(r.fullR || r.full, { role: 'B' });
    finishRound(ok, `${ok ? '✓ Perfect!' : '✗ Correct order:'} <strong>${escLsn(r.full)}</strong><div class="lsn-reading-sub" style="color:inherit;opacity:0.85;">${escLsn(r.fullR || '')}</div>`);
}

function answerRoleplayRound(idx) {
    if (lessonsState.locked) return;
    const r = lessonsState.rounds[lessonsState.roundIdx];
    const ok = idx === r.answer;
    document.querySelectorAll('.lsn-q-opt').forEach(b => { b.disabled = true; });
    document.getElementById(`lga-rp-${r.answer}`)?.classList.add('correct');
    if (!ok) document.getElementById(`lga-rp-${idx}`)?.classList.add('wrong');
    const ansRead = (r.optReadings && r.optReadings[r.answer]) || r.options[r.answer];
    speakLsn(ansRead, { role: 'B' });
    finishRound(ok, `${ok ? '✓ Natural reply!' : '✗ Best reply:'} <strong>${escLsn(r.options[r.answer])}</strong>`);
}

function advanceQuestRound() {
    lessonsState.roundIdx++;
    if (lessonsState.roundIdx >= lessonsState.rounds.length) {
        const lesson = window.JLPT_LESSONS_DATA[lessonsState.lessonId];
        const total = lessonsState.rounds.length;
        const pct = Math.round((lessonsState.correctCount / Math.max(1, total)) * 100);
        const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
        const prev = lessonsState.progress[lesson.id] || { bestScore: 0, stars: 0, cleared: false };
        lessonsState.progress[lesson.id] = {
            bestScore: Math.max(prev.bestScore || 0, pct),
            stars: Math.max(prev.stars || 0, stars),
            cleared: prev.cleared || pct >= 70
        };
        saveLessonsProgress();
        if (pct >= 70) {
            if (typeof addXP === 'function') addXP(40);
            soundLsn('levelup');
            if (typeof createConfetti === 'function') createConfetti();
        }
        renderLessonsView();
        return;
    }
    prepareCurrentRound();
    renderLessonsView();
    autoSpeakCurrentRound();
}

function renderQuestSummary(lesson) {
    const total = lessonsState.rounds.length;
    const pct = Math.round((lessonsState.correctCount / Math.max(1, total)) * 100);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    const passed = pct >= 70;
    const nextReady = !!(window.JLPT_LESSONS_DATA && window.JLPT_LESSONS_DATA[lesson.id + 1]);
    return `
        <div class="lsn-quiz-summary">
            <div class="lsn-qs-icon">${passed ? '🎉' : '🎮'}</div>
            <h3>第${lesson.id}課 Quest Complete!</h3>
            <div class="lsn-qs-stars">${stars ? '⭐'.repeat(stars) : 'Try again!'}</div>
            <div class="lsn-qs-score">${lessonsState.correctCount}/${total} (${pct}%) · ${lessonsState.score} pts</div>
            <p>Best streak: 🔥 ${lessonsState.bestStreak} ${passed ? '• Path segment unlocked!' : '• Score 70%+ to clear'}</p>
            <div class="lsn-qs-actions">
                <button type="button" class="lsn-sec-btn" onclick="startLessonQuest(${lesson.id})">Replay</button>
                ${nextReady
                    ? `<button type="button" class="lsn-primary-btn" onclick="startLessonQuest(${lesson.id + 1})">Play L${lesson.id + 1} →</button>`
                    : `<button type="button" class="lsn-primary-btn" onclick="backToLessonsMap()">Back to Path</button>`}
            </div>
        </div>
    `;
}

function renderNotesDrawer(lesson) {
    let body = '';
    if (lessonsState.notesTab === 'words') {
        body = `<div class="lsn-word-list">${lesson.vocab.map(w => `
            <div class="lsn-word-card" onclick="speakLsn('${escLsn(w.reading || w.jp)}')">
                <div>
                    <div class="lsn-word-jp">${renderJpWithReading(w.jp, w.reading)}</div>
                    <div class="lsn-word-en">${escLsn(w.en)}</div>
                    ${w.polite && w.dict ? `<div class="lsn-verb-pair"><span class="lsn-vp polite">ます: ${escLsn(w.polite)}</span><span class="lsn-vp dict">dict: ${escLsn(w.dict)}</span></div>` : ''}
                </div>
                <span class="lsn-mini-spk">🔊</span>
            </div>`).join('')}</div>`;
    } else if (lessonsState.notesTab === 'dialogue') {
        const d = lesson.dialogue;
        body = `
            <div class="lsn-d-head" style="margin-bottom:8px;">
                <strong>💬 ${escLsn(d.title)}</strong>
                <button type="button" class="lsn-playall-btn" onclick="playLessonDialogue(${lesson.id})">▶ Play All</button>
            </div>
            <div class="lsn-d-lines">${d.lines.map(l => `
                <div class="lsn-d-line ${l.speaker === 'A' ? 'spk-a' : 'spk-b'}" onclick="speakLsn('${escLsn(l.reading || l.jp)}', { role: '${escLsn(l.speaker)}' })">
                    <span class="lsn-d-spk">${escLsn(l.speaker)}</span>
                    <div class="lsn-d-body">
                        <div class="lsn-ex-jp">${renderJpWithReading(l.jp, l.reading, true)}</div>
                        <div class="lsn-ex-en">${escLsn(l.en)}</div>
                    </div>
                    <span class="lsn-mini-spk">🔊</span>
                </div>`).join('')}</div>`;
    } else {
        body = `<div class="lsn-grammar-list">${lesson.grammar.map((g, i) => `
            <div class="lsn-grammar-card">
                <div class="lsn-g-head"><span class="lsn-g-num">${i + 1}</span><div><div class="lsn-g-pattern">${escLsn(g.pattern)}</div><div class="lsn-g-meaning">${escLsn(g.meaning)}</div></div></div>
                <div class="lsn-g-formula">${escLsn(g.formula)}</div>
                <p class="lsn-g-note">💡 ${escLsn(g.note)}</p>
            </div>`).join('')}</div>`;
    }

    return `
        <div class="lga-drawer-backdrop" onclick="toggleLessonNotes(false)">
            <div class="lga-drawer" onclick="event.stopPropagation()">
                <div class="lga-drawer-head">
                    <strong>📖 L${lesson.id} Quick Notes</strong>
                    <div style="display:flex;gap:6px;align-items:center;">
                        <button type="button" class="lsn-furi-btn ${lessonsState.showFurigana ? 'active' : ''}" onclick="toggleLessonFurigana()">ふりがな</button>
                        <button type="button" class="lga-drawer-close" onclick="toggleLessonNotes(false)">✕</button>
                    </div>
                </div>
                <div class="lga-drawer-tabs">
                    <button type="button" class="${lessonsState.notesTab === 'grammar' ? 'active' : ''}" onclick="setLessonNotesTab('grammar')">Grammar</button>
                    <button type="button" class="${lessonsState.notesTab === 'words' ? 'active' : ''}" onclick="setLessonNotesTab('words')">Words</button>
                    <button type="button" class="${lessonsState.notesTab === 'dialogue' ? 'active' : ''}" onclick="setLessonNotesTab('dialogue')">Dialogue</button>
                </div>
                <div class="lga-drawer-body">${body}</div>
            </div>
        </div>
    `;
}

function playLessonDialogue(lessonId) {
    const lesson = window.JLPT_LESSONS_DATA && window.JLPT_LESSONS_DATA[lessonId];
    if (!lesson || !('speechSynthesis' in window)) return;
    stopLsnAudio();
    lessonsState.dialoguePlaying = true;
    const lines = lesson.dialogue.lines;
    const jaVoices = getAllJapaneseVoices();
    let i = 0;
    function next() {
        if (!lessonsState.dialoguePlaying || i >= lines.length) {
            lessonsState.dialoguePlaying = false;
            return;
        }
        const ln = lines[i];
        const u = new SpeechSynthesisUtterance(ln.reading || ln.jp);
        u.lang = 'ja-JP';
        const isB = ln.speaker === 'B';
        if (jaVoices.length > 1) {
            u.voice = jaVoices[isB ? 1 : 0];
        } else if (jaVoices.length === 1) {
            u.voice = jaVoices[0];
        }
        u.rate = lessonsState.voiceMode === 'slow' ? 0.72 : (isB ? 0.9 : 0.94);
        u.pitch = isB ? 0.8 : 1.15;
        u.onend = () => { i++; setTimeout(next, 280); };
        u.onerror = () => { lessonsState.dialoguePlaying = false; };
        window.speechSynthesis.speak(u);
    }
    next();
}

loadLessonsProgress();
