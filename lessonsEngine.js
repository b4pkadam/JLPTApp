/**
 * N5 & N4 Lesson Arcade Engine — Game-Type Minna no Nihongo Lessons
 * Features:
 *   - Full live localStorage progress saving on EVERY round (resume mid-lesson anytime!).
 *   - Dynamic ALL-word + ALL-grammar round builder (NO hard 16-question cap!).
 *   - Clean distraction-free quest screen (no external game links inside lessons).
 *   - Male / Female / Cast / Slow multi-voice Japanese TTS engine.
 *   - Curved SVG Zigzag Learning Path (L1–L25 N5 + L26 N4 Start!).
 *   - Full Hiragana/Furigana toggle across all 4 round types + speak-on-tile-tap.
 */

const LESSONS_STORAGE_KEY = 'jlptLessonsProgress';

const PARTICLE_COLORS = {
    'は': { bg: '#dbeafe', text: '#1d4ed8', border: '#60a5fa' },
    'も': { bg: '#fce7f3', text: '#be185d', border: '#f472b6' },
    'の': { bg: '#fef3c7', text: '#b45309', border: '#fbbf24' },
    'か': { bg: '#f3e8ff', text: '#7e22ce', border: '#c084fc' },
    'じゃ': { bg: '#ffe4e6', text: '#be123c', border: '#fb7185' },
    'を': { bg: '#bfdbfe', text: '#1e40af', border: '#3b82f6' },
    'に': { bg: '#dcfce7', text: '#15803d', border: '#4ade80' },
    'へ': { bg: '#ccfbf1', text: '#0f766e', border: '#2dd4bf' },
    'で': { bg: '#ffedd5', text: '#c2410c', border: '#fb923c' },
    'と': { bg: '#e0e7ff', text: '#4338ca', border: '#818cf8' },
    'から': { bg: '#fef9c3', text: '#a16207', border: '#facc15' },
    'まで': { bg: '#fee2e2', text: '#b91c1c', border: '#f87171' }
};

const PATH_LANDMARKS = [
    { afterIdx: 0, icon: '⛩️', label: 'Start' },
    { afterIdx: 2, icon: '🌸', label: 'Sakura' },
    { afterIdx: 4, icon: '🚄', label: 'Travel' },
    { afterIdx: 7, icon: '🍜', label: 'Kitchen' },
    { afterIdx: 10, icon: '🗻', label: 'Mt. Fuji' },
    { afterIdx: 13, icon: '🏯', label: 'Verbs' },
    { afterIdx: 17, icon: '🏮', label: 'Fest' },
    { afterIdx: 21, icon: '🍁', label: 'Mastery' },
    { afterIdx: 24, icon: '🎌', label: 'N5 Goal' },
    { afterIdx: 25, icon: '🚀', label: 'N4 Start' }
];

const TILE_PALETTES = [
    { bg: 'linear-gradient(180deg,#e0f2fe 0%,#bae6fd 100%)', border: '#0284c7', text: '#0c4a6e', shadow: '#0369a1' }, // Sky
    { bg: 'linear-gradient(180deg,#ffe4e6 0%,#fecdd3 100%)', border: '#e11d48', text: '#881337', shadow: '#be123c' }, // Coral
    { bg: 'linear-gradient(180deg,#dcfce7 0%,#bbf7d0 100%)', border: '#16a34a', text: '#14532d', shadow: '#15803d' }, // Mint
    { bg: 'linear-gradient(180deg,#fef3c7 0%,#fde68a 100%)', border: '#d97706', text: '#78350f', shadow: '#b45309' }, // Amber
    { bg: 'linear-gradient(180deg,#f3e8ff 0%,#e9d5ff 100%)', border: '#7c3aed', text: '#4c1d95', shadow: '#6d28d9' }, // Violet
    { bg: 'linear-gradient(180deg,#ccfbf1 0%,#99f6e4 100%)', border: '#0d9488', text: '#134e4a', shadow: '#0f766e' }  // Teal
];

const lessonsState = {
    view: 'map',           // 'map' | 'quest'
    lessonId: 1,
    showFurigana: true,
    voiceTurn: 0,
    progress: {},          // { [id]: { bestScore, stars, cleared, savedRun? } }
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
    sbSwapIdx: null,       // index in sbSelected currently armed for swap
    sbDragIdx: null,       // index in sbSelected being dragged
    // Cheat sheet drawer
    notesOpen: false,
    notesTab: 'grammar',
    dialoguePlaying: false
};

// Warm up voices early so mobile/Android WebViews expose all installed Japanese voices
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.addEventListener('voiceschanged', () => {
            try { window.speechSynthesis.getVoices(); } catch (_) {}
        });
    } catch (_) {}
}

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

function persistActiveRun() {
    const id = lessonsState.lessonId;
    if (!id || !lessonsState.rounds.length) return;
    const prev = lessonsState.progress[id] || { bestScore: 0, stars: 0, cleared: false };
    if (lessonsState.roundIdx >= lessonsState.rounds.length) {
        delete prev.savedRun;
    } else {
        prev.savedRun = {
            rounds: lessonsState.rounds,
            roundIdx: lessonsState.roundIdx,
            score: lessonsState.score,
            correctCount: lessonsState.correctCount,
            streak: lessonsState.streak,
            bestStreak: lessonsState.bestStreak
        };
    }
    lessonsState.progress[id] = prev;
    saveLessonsProgress();
}

function clearSavedRun(id) {
    if (lessonsState.progress[id]) {
        delete lessonsState.progress[id].savedRun;
        saveLessonsProgress();
    }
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

/* ============================================================================
 * MALE / FEMALE MULTI-VOICE JAPANESE TTS ENGINE
 * ============================================================================ */
function getAllJapaneseVoices() {
    if (!('speechSynthesis' in window)) return [];
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.filter(v =>
        /ja|jp/i.test(v.lang || '') ||
        /japanese|kyoko|otoya|haruka|ichiro|keita|nanami|daichi|o-ren|hattori|ayumi/i.test(v.name || '')
    );
}

function pickJapaneseVoiceForGender(gender) {
    const ja = getAllJapaneseVoices();
    if (!ja.length) return null;
    const isMaleName = (v) => /otoya|ichiro|keita|daichi|hattori|shota|takumi|male|man|boy/i.test(v.name || '');
    const isFemaleName = (v) => /kyoko|haruka|nanami|o-ren|ayumi|sayaka|female|woman|girl|siri/i.test(v.name || '');

    if (gender === 'male') {
        return ja.find(isMaleName) || (ja.length > 1 ? ja[1] : ja[0]);
    }
    if (gender === 'female') {
        return ja.find(isFemaleName) || ja[0];
    }
    return ja[0];
}

function speakLsn(text, opts = {}) {
    if (!text || !('speechSynthesis' in window)) return;
    try {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(String(text));
        utt.lang = 'ja-JP';

        // Always alternate clearly between Female (A) and Male (B) automatically!
        let gender;
        if (opts.role === 'A' || opts.gender === 'female') {
            gender = 'female';
        } else if (opts.role === 'B' || opts.gender === 'male') {
            gender = 'male';
        } else {
            gender = lessonsState.voiceTurn % 2 === 0 ? 'female' : 'male';
            lessonsState.voiceTurn++;
        }

        const chosenVoice = pickJapaneseVoiceForGender(gender);
        if (chosenVoice) utt.voice = chosenVoice;

        // Strong pitch & rate contrast so Male vs Female sound unmistakably distinct even on 1-voice devices
        utt.pitch = typeof opts.pitch === 'number' ? opts.pitch : (gender === 'male' ? 0.62 : 1.32);
        utt.rate = typeof opts.rate === 'number' ? opts.rate : (gender === 'male' ? 0.88 : 0.96);

        window.activeUtterances = window.activeUtterances || [];
        window.activeUtterances.push(utt);
        utt.onend = () => {
            window.activeUtterances = (window.activeUtterances || []).filter(u => u !== utt);
        };
        window.speechSynthesis.speak(utt);
    } catch (_) {}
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
        startLessonQuest(lessonId, false);
        return;
    }
    lessonsState.view = 'map';
    showScreen('lessonsScreen');
    renderLessonsView();
}

function openLessonDetail(id) {
    startLessonQuest(id, false);
}

/**
 * Dynamic ALL-Word + ALL-Grammar Round Builder (NO hardcoded 16-question cap!)
 * Covers 100% of lesson.vocab, 100% of gamePack.particles,
 * 100% of gamePack.sentences, and 100% of gamePack.roleplay.
 */
function buildLessonRounds(lesson) {
    const pack = lesson.gamePack || { particles: [], sentences: [], roleplay: [] };

    // 1. Speed Match for EVERY SINGLE vocab word (verbs first interleaved nicely)
    const vocabShuffled = shuffleLsn(lesson.vocab || []);
    const matchBucket = vocabShuffled.map(target => {
        const distractors = shuffleLsn(lesson.vocab.filter(v => v.jp !== target.jp)).slice(0, 3);
        return {
            type: 'match',
            target,
            options: shuffleLsn([target, ...distractors])
        };
    });

    // 2. Particle Catcher for EVERY particle prompt
    const particleBucket = shuffleLsn((pack.particles || []).map(p => ({
        type: 'particle',
        ...p,
        options: shuffleLsn(p.options)
    })));

    // 3. Sentence Builder for EVERY sentence prompt
    const sentenceBucket = shuffleLsn((pack.sentences || []).map(s => ({
        type: 'sentence',
        ...s
    })));

    // 4. Roleplay Reply for EVERY dialogue prompt (shuffled preserving readings)
    const roleplayBucket = shuffleLsn((pack.roleplay || []).map(r => {
        const zipped = r.options.map((text, i) => ({
            text,
            reading: (r.optReadings && r.optReadings[i]) || '',
            isAnswer: i === r.answer
        }));
        const shuffled = shuffleLsn(zipped);
        return {
            type: 'roleplay',
            speaker: r.speaker,
            reading: r.reading,
            en: r.en,
            options: shuffled.map(x => x.text),
            optReadings: shuffled.map(x => x.reading),
            answer: shuffled.findIndex(x => x.isAnswer)
        };
    }));

    // Interleave all 4 buckets evenly until ALL buckets are completely drained
    const result = [];
    const maxLen = Math.max(matchBucket.length, particleBucket.length, sentenceBucket.length, roleplayBucket.length);
    for (let i = 0; i < maxLen; i++) {
        if (matchBucket[i]) result.push(matchBucket[i]);
        if (particleBucket[i]) result.push(particleBucket[i]);
        if (sentenceBucket[i]) result.push(sentenceBucket[i]);
        if (roleplayBucket[i]) result.push(roleplayBucket[i]);
    }
    return result;
}

function startLessonQuest(id, forceRestart = false) {
    loadLessonsProgress();
    const lesson = window.JLPT_LESSONS_DATA && window.JLPT_LESSONS_DATA[id];
    if (!lesson) return;
    stopLsnAudio();
    lessonsState.view = 'quest';
    lessonsState.lessonId = id;
    lessonsState.notesOpen = false;

    const saved = !forceRestart && lessonsState.progress[id] && lessonsState.progress[id].savedRun;
    if (saved && Array.isArray(saved.rounds) && saved.rounds.length > 0 && saved.roundIdx < saved.rounds.length) {
        lessonsState.rounds = saved.rounds;
        lessonsState.roundIdx = saved.roundIdx;
        lessonsState.score = saved.score || 0;
        lessonsState.correctCount = saved.correctCount || 0;
        lessonsState.streak = saved.streak || 0;
        lessonsState.bestStreak = saved.bestStreak || 0;
    } else {
        lessonsState.rounds = buildLessonRounds(lesson);
        lessonsState.roundIdx = 0;
        lessonsState.score = 0;
        lessonsState.correctCount = 0;
        lessonsState.streak = 0;
        lessonsState.bestStreak = 0;
        persistActiveRun();
    }

    lessonsState.locked = false;
    prepareCurrentRound();
    showScreen('lessonsScreen');
    renderLessonsView();
    const scr = document.getElementById('lessonsScreen');
    if (scr) scr.scrollTop = 0;
    autoSpeakCurrentRound();
}

function restartCurrentLesson() {
    startLessonQuest(lessonsState.lessonId, true);
}

function prepareCurrentRound() {
    const r = lessonsState.rounds[lessonsState.roundIdx];
    lessonsState.locked = false;
    if (r && r.type === 'sentence') {
        lessonsState.sbSelected = [];
        lessonsState.sbSwapIdx = null;
        lessonsState.sbDragIdx = null;
        lessonsState.sbPool = shuffleLsn(r.tokens.map((t, idx) => ({
            id: `${idx}_${t}`,
            text: t,
            reading: (r.readings && r.readings[idx]) || t,
            colorIdx: idx % TILE_PALETTES.length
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
    persistActiveRun();
    stopLsnAudio();
    lessonsState.notesOpen = false;
    lessonsState.view = 'map';
    renderLessonsView();
}

function exitLessonsToHome() {
    persistActiveRun();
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

const KANJI_RE = /[\u4E00-\u9FAF\u3400-\u4DBF々]+/;
const KANJI_GLOBAL_RE = /([\u4E00-\u9FAF\u3400-\u4DBF々]+)/g;

function kataToHira(str) {
    return String(str || '').replace(/[\u30A1-\u30F6]/g, ch =>
        String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
}

/**
 * Wraps ONLY kanji segments in <ruby>kanji<rt>reading</rt></ruby>.
 * - Katakana-only & hiragana-only words get ZERO furigana.
 * - Full sentences NEVER repeat the entire sentence in hiragana underneath!
 * - Mixed katakana + kanji (e.g. インドから来ました。) keeps インド clean and adds <ruby> only on 来.
 */
function buildKanjiOnlyRuby(jp, reading) {
    const text = String(jp || '');
    if (!text || !lessonsState.showFurigana || !KANJI_RE.test(text)) {
        return escLsn(text);
    }
    const read = String(reading || '').trim();
    if (!read || read === text) {
        return escLsn(text);
    }

    // Split text into alternating non-kanji / kanji tokens
    const parts = [];
    let last = 0;
    KANJI_GLOBAL_RE.lastIndex = 0;
    let m;
    while ((m = KANJI_GLOBAL_RE.exec(text)) !== null) {
        if (m.index > last) parts.push({ kanji: false, text: text.slice(last, m.index) });
        parts.push({ kanji: true, text: m[0] });
        last = m.index + m[0].length;
    }
    if (last < text.length) parts.push({ kanji: false, text: text.slice(last) });

    // Normalize both sides (katakana -> hiragana) strictly for anchor matching
    const normRead = kataToHira(read);
    const matches = new Array(parts.length).fill(null);

    // Greedily locate every non-kanji literal anchor in normRead in order
    let cursor = 0;
    let aligned = true;
    for (let i = 0; i < parts.length; i++) {
        if (parts[i].kanji) continue;
        const anchor = kataToHira(parts[i].text);
        if (!anchor) {
            matches[i] = { start: cursor, end: cursor };
            continue;
        }
        const idx = normRead.indexOf(anchor, cursor);
        if (idx === -1) {
            // Try matching anchor ignoring trailing punctuation differences (e.g. 。 vs empty)
            const trimmed = anchor.replace(/[。、！？・「」…\s]/g, '');
            if (!trimmed) {
                matches[i] = { start: cursor, end: cursor };
                continue;
            }
            const tIdx = normRead.indexOf(trimmed, cursor);
            if (tIdx === -1) {
                aligned = false;
                break;
            }
            matches[i] = { start: tIdx, end: tIdx + trimmed.length };
            cursor = tIdx + trimmed.length;
        } else {
            matches[i] = { start: idx, end: idx + anchor.length };
            cursor = idx + anchor.length;
        }
    }

    if (!aligned) {
        // Safe clean fallback: never dump a repeated full-hiragana sentence
        return escLsn(text);
    }

    let out = '';
    for (let i = 0; i < parts.length; i++) {
        if (!parts[i].kanji) {
            out += escLsn(parts[i].text);
            continue;
        }
        const prevEnd = i > 0 && matches[i - 1] ? matches[i - 1].end : 0;
        const nextStart = i + 1 < parts.length && matches[i + 1] ? matches[i + 1].start : read.length;
        const segRead = read.slice(prevEnd, nextStart).trim();
        if (segRead && segRead !== parts[i].text) {
            out += `<ruby class="lsn-ruby">${escLsn(parts[i].text)}<rt>${escLsn(segRead)}</rt></ruby>`;
        } else {
            out += escLsn(parts[i].text);
        }
    }
    return out;
}

function renderJpWithReading(jp, reading) {
    return buildKanjiOnlyRuby(jp, reading);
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
 * SVG ZIGZAG LEARNING PATH (L1–L25 N5 + L26 N4 Start!)
 * ============================================================================ */
function renderLessonsMapView(root) {
    const catalog = window.JLPT_LESSONS_CATALOG || [];
    const readyCount = catalog.filter(l => l.ready).length;
    const clearedCount = catalog.filter(l => lessonsState.progress[l.id]?.cleared).length;

    const nextRec = catalog.find(l => l.ready && !lessonsState.progress[l.id]?.cleared) || catalog.find(l => l.ready);
    const nextRecId = nextRec ? nextRec.id : 1;

    const STEP_Y = 122;
    const START_Y = 64;
    const X_PATTERN = [110, 250, 110, 250];
    const nodes = catalog.map((item, idx) => ({
        ...item,
        idx,
        x: X_PATTERN[idx % X_PATTERN.length],
        y: START_Y + idx * STEP_Y
    }));
    const totalHeight = START_Y + (nodes.length - 1) * STEP_Y + 90;

    let roadPaths = '';
    for (let i = 0; i < nodes.length - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const midY = (a.y + b.y) / 2;
        const d = `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
        const segCleared = !!lessonsState.progress[a.id]?.cleared;
        const isN4Road = b.level === 'n4';
        roadPaths += `
            <path d="${d}" fill="none" stroke="${segCleared ? '#16a34a' : (isN4Road ? 'rgba(14,165,233,0.45)' : 'rgba(148,163,184,0.38)')}" stroke-width="14" stroke-linecap="round"/>
            <path d="${d}" fill="none" stroke="${segCleared ? '#86efac' : 'rgba(255,255,255,0.65)'}" stroke-width="4" stroke-dasharray="9 11" stroke-linecap="round"/>
        `;
    }

    const landmarksHTML = PATH_LANDMARKS.map(lm => {
        const n = nodes[Math.min(lm.afterIdx, nodes.length - 1)];
        if (!n) return '';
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
        const hasSaved = !!(p.savedRun && p.savedRun.roundIdx > 0 && p.savedRun.roundIdx < p.savedRun.rounds.length);
        const isNext = n.ready && n.id === nextRecId && !cleared;
        const stars = p.stars ? '⭐'.repeat(p.stars) : '';
        const leftPct = (n.x / 360) * 100;
        const labelSide = n.x < 180 ? 'label-right' : 'label-left';
        const isN4 = n.level === 'n4';

        if (n.ready) {
            return `
                <div class="zz-node-wrap ${labelSide}" style="left:${leftPct.toFixed(1)}%; top:${n.y}px;">
                    ${hasSaved ? `<span class="zz-play-tag resume">RESUME ${p.savedRun.roundIdx + 1}/${p.savedRun.rounds.length}</span>` : (isNext ? '<span class="zz-play-tag">PLAY!</span>' : (isN4 ? '<span class="zz-play-tag n4">N4</span>' : ''))}
                    <button type="button" class="zz-node ready ${cleared ? 'cleared' : ''} ${isN4 ? 'n4node' : ''} ${isNext ? 'pulse' : ''}" onclick="startLessonQuest(${n.id}, false)">
                        <span class="zz-node-num">L${n.id}</span>
                        <span class="zz-node-sub">${cleared ? '✓' : (hasSaved ? '▶' : '🎮')}</span>
                    </button>
                    <div class="zz-node-caption">
                        <strong>${escLsn(n.titleJp)}</strong>
                        <span>${escLsn(n.titleEn)}</span>
                        ${stars ? `<small class="zz-stars">${stars} ${p.bestScore}%</small>` : (hasSaved ? `<small class="zz-stars" style="color:#d97706;">Saved: ${p.savedRun.roundIdx}/${p.savedRun.rounds.length}</small>` : `<small class="zz-stars" style="color:var(--primary);">${isN4 ? 'N4 · All words' : 'All words'}</small>`)}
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
            <div class="lsn-top-title">🗾 N5 &amp; N4 Path</div>
            <div class="lsn-stat-pill">${clearedCount}/${readyCount} ✓</div>
        </div>

        <div class="lsn-banner zz-banner">
            <div class="zz-banner-row">
                <div>
                    <h2>Road to JLPT N5 → N4</h2>
                    <p>Auto-saves every round • <strong>L1–L5 &amp; L26</strong> ready • ${voicesFound > 1 ? `${voicesFound} JP voices` : 'Male/Female pitch cast'}</p>
                </div>
                <button type="button" class="zz-start-cta" onclick="startLessonQuest(${nextRecId}, false)">▶ L${nextRecId}</button>
            </div>
            <div class="zz-prog-track"><div style="width:${Math.round((clearedCount / Math.max(1, readyCount)) * 100)}%"></div></div>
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
 * PLAYABLE FULL-COVERAGE LESSON QUEST (NO external game links!)
 * ============================================================================ */
function renderQuestView(root) {
    const lesson = window.JLPT_LESSONS_DATA[lessonsState.lessonId];
    if (!lesson) {
        renderLessonsMapView(root);
        return;
    }

    const total = lessonsState.rounds.length;
    const pctDone = Math.round((lessonsState.roundIdx / Math.max(1, total)) * 100);
    const utilBar = `
        <div class="lga-linked-row">
            <button type="button" class="lga-util-chip ${lessonsState.showFurigana ? 'active' : ''}" onclick="toggleLessonFurigana()">
                ${lessonsState.showFurigana ? 'あ ふりがな ON' : 'あ ふりがな OFF'}
            </button>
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
            <div class="lsn-top-title">L${lesson.id} (${String(lesson.level || 'n5').toUpperCase()}) • ${escLsn(lesson.titleEn)}</div>
            <button type="button" class="lsn-furi-btn" onclick="toggleLessonNotes(true)">📖 Notes</button>
        </div>

        <div class="lga-hud-bar">
            <span class="lga-hud-step">${Math.min(lessonsState.roundIdx + 1, total)}/${total}</span>
            <div class="lga-hud-track"><div style="width:${pctDone}%"></div></div>
            <span class="lga-hud-streak">🔥${lessonsState.streak} · ⭐${lessonsState.score}</span>
        </div>

        ${utilBar}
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

function renderTileStyle(colorIdx) {
    const pal = TILE_PALETTES[(colorIdx || 0) % TILE_PALETTES.length];
    return `background:${pal.bg};border-color:${pal.border};color:${pal.text};box-shadow:0 4px 0 ${pal.shadow};`;
}

function renderSentenceRound(r) {
    const builtHTML = lessonsState.sbSelected.length
        ? lessonsState.sbSelected.map((tok, i) => {
            const isArmed = lessonsState.sbSwapIdx === i;
            return `
                <div class="lga-slate-wrap ${isArmed ? 'swap-armed' : ''}"
                     draggable="true"
                     ondragstart="onSlateDragStart(event, ${i})"
                     ondragover="onSlateDragOver(event)"
                     ondrop="onSlateDrop(event, ${i})"
                     ondragend="onSlateDragEnd()">
                    <button type="button" class="lga-tile slate ${isArmed ? 'swap-armed' : ''}"
                            style="${renderTileStyle(tok.colorIdx)}"
                            onclick="onPlacedTileTap(${i})">
                        ${renderJpWithReading(tok.text, tok.reading)}
                    </button>
                    <button type="button" class="lga-slate-x" onclick="removeSentenceTile(${i})" aria-label="Remove">×</button>
                </div>`;
        }).join('')
        : '<span class="lga-slot-placeholder">Tap colorful slates below in order…</span>';

    const swapHint = lessonsState.sbSelected.length >= 2
        ? (lessonsState.sbSwapIdx !== null
            ? '🔄 Tap another slate to swap positions!'
            : '💡 Tap two placed slates (or drag) to swap order · × to remove')
        : '';

    const usedIds = new Set(lessonsState.sbSelected.map(t => t.id));
    const poolHTML = lessonsState.sbPool.map(tok => {
        const isUsed = usedIds.has(tok.id);
        return `
            <button type="button" class="lga-tile slate ${isUsed ? 'used' : ''}"
                    style="${isUsed ? '' : renderTileStyle(tok.colorIdx)}"
                    ${isUsed ? 'disabled' : ''}
                    onclick="pickSentenceTile('${escLsn(tok.id)}')">
                ${renderJpWithReading(tok.text, tok.reading)}
            </button>`;
    }).join('');

    return `
        <div class="lga-card">
            <div class="lga-type-pill sentence">🧩 Sentence Builder</div>
            <div class="lga-sb-en">“${escLsn(r.en)}”</div>
            <div class="lga-sb-tray">${builtHTML}</div>
            ${swapHint ? `<div class="lga-swap-hint">${swapHint}</div>` : ''}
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
            <div class="lga-type-pill roleplay">💬 Roleplay Reply (👩 → 👨)</div>
            <div class="lga-rp-bubble" onclick="speakLsn('${escLsn(r.reading || r.speaker)}', { role: 'A' })">
                <span class="lga-rp-avatar">👩</span>
                <div class="lga-rp-body">
                    <div class="lga-rp-jp">${renderJpWithReading(r.speaker, r.reading, true)}</div>
                    <div class="lga-rp-en">${escLsn(r.en)}</div>
                </div>
                <span class="lga-tap-audio">🔊</span>
            </div>
            <div class="lga-rp-label">👨 Choose your best reply:</div>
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
    // Save immediately after every single answer so progress is NEVER lost!
    const nextIdx = lessonsState.roundIdx + 1;
    const id = lessonsState.lessonId;
    const prev = lessonsState.progress[id] || { bestScore: 0, stars: 0, cleared: false };
    if (nextIdx >= lessonsState.rounds.length) {
        const pct = Math.round((lessonsState.correctCount / Math.max(1, lessonsState.rounds.length)) * 100);
        const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
        lessonsState.progress[id] = {
            bestScore: Math.max(prev.bestScore || 0, pct),
            stars: Math.max(prev.stars || 0, stars),
            cleared: prev.cleared || pct >= 70
        };
    } else {
        lessonsState.progress[id] = {
            ...prev,
            savedRun: {
                rounds: lessonsState.rounds,
                roundIdx: nextIdx,
                score: lessonsState.score,
                correctCount: lessonsState.correctCount,
                streak: lessonsState.streak,
                bestStreak: lessonsState.bestStreak
            }
        };
    }
    saveLessonsProgress();

    const fb = document.getElementById('lgaFeedback');
    if (fb) {
        fb.className = `lga-feedback show ${ok ? 'ok' : 'bad'}`;
        fb.innerHTML = `${msg}<div style="margin-top:10px;"><button type="button" class="lsn-primary-btn" onclick="advanceQuestRound()">${nextIdx >= lessonsState.rounds.length ? 'Finish Lesson →' : 'Next Round →'}</button></div>`;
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
    speakLsn(tok.reading || tok.text);
    lessonsState.sbSwapIdx = null;
    lessonsState.sbSelected.push(tok);
    renderLessonsView();
}

function swapPlacedTiles(i, j) {
    if (lessonsState.locked || i === j) return;
    const arr = lessonsState.sbSelected;
    if (i < 0 || j < 0 || i >= arr.length || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    soundLsn('correct');
    speakLsn(arr[j].reading || arr[j].text);
    lessonsState.sbSwapIdx = null;
    renderLessonsView();
}

function onPlacedTileTap(idx) {
    if (lessonsState.locked) return;
    if (lessonsState.sbSwapIdx === null) {
        lessonsState.sbSwapIdx = idx;
        const tok = lessonsState.sbSelected[idx];
        if (tok) speakLsn(tok.reading || tok.text);
        renderLessonsView();
    } else if (lessonsState.sbSwapIdx === idx) {
        lessonsState.sbSwapIdx = null;
        renderLessonsView();
    } else {
        swapPlacedTiles(lessonsState.sbSwapIdx, idx);
    }
}

function onSlateDragStart(e, idx) {
    if (lessonsState.locked) return;
    lessonsState.sbDragIdx = idx;
    if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(idx));
    }
}

function onSlateDragOver(e) {
    e.preventDefault();
}

function onSlateDrop(e, targetIdx) {
    e.preventDefault();
    const fromIdx = lessonsState.sbDragIdx !== null
        ? lessonsState.sbDragIdx
        : parseInt(e.dataTransfer?.getData('text/plain') || '', 10);
    lessonsState.sbDragIdx = null;
    if (!isNaN(fromIdx) && fromIdx !== targetIdx) {
        swapPlacedTiles(fromIdx, targetIdx);
    }
}

function onSlateDragEnd() {
    lessonsState.sbDragIdx = null;
}

function removeSentenceTile(idx) {
    if (lessonsState.locked) return;
    lessonsState.sbSwapIdx = null;
    lessonsState.sbSelected.splice(idx, 1);
    renderLessonsView();
}

function clearSentenceTiles() {
    if (lessonsState.locked) return;
    lessonsState.sbSwapIdx = null;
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
    finishRound(ok, `${ok ? '✓ Perfect!' : '✗ Correct order:'} <strong>${renderJpWithReading(r.full, r.fullR)}</strong>`);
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
        clearSavedRun(lesson.id);
        if (pct >= 70) {
            if (typeof addXP === 'function') addXP(50);
            soundLsn('levelup');
            if (typeof createConfetti === 'function') createConfetti();
        }
        renderLessonsView();
        return;
    }
    persistActiveRun();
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
            <p>All ${lesson.vocab.length} words &amp; ${lesson.grammar.length} grammar patterns practiced!<br>Best streak: 🔥 ${lessonsState.bestStreak}</p>
            <div class="lsn-qs-actions">
                <button type="button" class="lsn-sec-btn" onclick="startLessonQuest(${lesson.id}, true)">Replay</button>
                ${nextReady
                    ? `<button type="button" class="lsn-primary-btn" onclick="startLessonQuest(${lesson.id + 1}, false)">Play L${lesson.id + 1} →</button>`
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
                    <span class="lsn-d-spk">${l.speaker === 'A' ? '👩' : '👨'}</span>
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
                    <button type="button" class="${lessonsState.notesTab === 'words' ? 'active' : ''}" onclick="setLessonNotesTab('words')">Words (${lesson.vocab.length})</button>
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
    let i = 0;
    function next() {
        if (!lessonsState.dialoguePlaying || i >= lines.length) {
            lessonsState.dialoguePlaying = false;
            return;
        }
        const ln = lines[i];
        const u = new SpeechSynthesisUtterance(ln.reading || ln.jp);
        u.lang = 'ja-JP';
        const gender = ln.speaker === 'B' ? 'male' : 'female';
        const v = pickJapaneseVoiceForGender(gender);
        if (v) u.voice = v;
        u.rate = gender === 'male' ? 0.88 : 0.96;
        u.pitch = gender === 'male' ? 0.62 : 1.32;
        u.onend = () => { i++; setTimeout(next, 280); };
        u.onerror = () => { lessonsState.dialoguePlaying = false; };
        window.speechSynthesis.speak(u);
    }
    next();
}

loadLessonsProgress();
