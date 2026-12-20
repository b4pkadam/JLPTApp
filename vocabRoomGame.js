/**
 * Wide Panoramic Room Collector — Realistic Japanese Vocabulary Game
 * Features:
 *  - 8 HD 1600×900 wide draggable/pannable isometric rooms, each backed by 100–105 STRICTLY UNIQUE
 *    Japanese vocabulary items (810 unique items total, ZERO repeats across locations!).
 *  - Realistic shaded 2.5D illustrated SVG props with specular reflections, ribbed caps, cloth folds,
 *    and actual JAPANESE KANJI labels printed directly on bottles, cartons, cans, jars, tubes, & boxes
 *    (e.g. 水, お茶, 牛乳, 醤油, 洗剤, 柔軟, 化粧, 香水, 珈琲, etc.).
 *  - Frosted glass / blurred room preview background inside the collector containers & holding tray.
 *  - Starts strictly with ONLY 2 containers open (+ 1 locked 3rd container for 700 coins).
 *  - Tighter, harder scoring economy (+10 pts, +3 coins, +4 XP per match).
 *  - Strict top-layer occlusion: buried items underneath another item cannot be picked.
 */

const svgPropCache = {};

function escapeSvgText(str) {
    return String(str || '').replace(/[&<>"']/g, c => (
        c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
    ));
}

function getLabelFontSize(label) {
    const len = (label || '').length;
    if (len <= 1) return 15;
    if (len === 2) return 11;
    if (len === 3) return 8.6;
    return 7.2;
}

/**
 * Generates realistic shaded 2.5D cartoon SVG artwork with specular reflections,
 * subtle depth shading, and crisp printed Japanese Kanji labels where appropriate.
 */
function getPropSVG(itemOrKey) {
    const item = typeof itemOrKey === 'object' && itemOrKey
        ? itemOrKey
        : (typeof UNIQUE_VOCAB_DATA !== 'undefined' && UNIQUE_VOCAB_DATA.flat[itemOrKey])
            || (typeof VOCAB_PROP_CATALOG !== 'undefined' && VOCAB_PROP_CATALOG[itemOrKey])
            || { key: String(itemOrKey), shape: String(itemOrKey), color: '#60a5fa', accent: '#1e3a8a', label: '' };

    // Use real illustrated/photorealistic PNG sprite whenever available, falling back cleanly to vector art
    if (item.img) {
        const alt = escapeSvgText(item.english || item.char || '');
        const safeSrc = escapeSvgText(item.img);
        return `<img class="prop-real-img" src="${safeSrc}" alt="${alt}" draggable="false" decoding="async">`;
    }

    const cacheKey = `${item.key}|${item.shape}|${item.color}|${item.accent}|${item.label || ''}`;
    if (svgPropCache[cacheKey]) return svgPropCache[cacheKey];

    const O = '#2e1f1a';
    const C = item.color || '#60a5fa';
    const A = item.accent || '#1e40af';
    const L = item.label || '';
    const fs = getLabelFontSize(L);
    const labelText = (x, y, fill = '#1e293b', vertical = false) => {
        if (!L) return '';
        const safe = escapeSvgText(L);
        if (vertical && L.length <= 3) {
            return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Hiragino Kaku Gothic ProN, Noto Sans JP, sans-serif" font-weight="900" font-size="${fs}" fill="${fill}" style="writing-mode: vertical-rl;">${safe}</text>`;
        }
        return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Hiragino Kaku Gothic ProN, Noto Sans JP, sans-serif" font-weight="900" font-size="${fs}" fill="${fill}">${safe}</text>`;
    };

    let body = '';
    switch (item.shape) {
        case 'bottle':
            body = `
                <rect x="31" y="7" width="18" height="10" rx="2.5" fill="${A}" stroke="${O}" stroke-width="2.4"/>
                <line x1="34" y1="9" x2="34" y2="15" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
                <line x1="38" y1="9" x2="38" y2="15" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
                <line x1="42" y1="9" x2="42" y2="15" stroke="rgba(0,0,0,0.22)" stroke-width="1.2"/>
                <path d="M31 17 L24 27 Q22 30 22 34 L22 65 Q22 71 29 71 L51 71 Q58 71 58 65 L58 34 Q58 30 56 27 L49 17 Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/>
                <path d="M46 28 Q54 32 54 64 Q54 68 49 69 L51 69 Q56 69 56 64 L56 32 Q55 29 48 20 Z" fill="rgba(0,0,0,0.14)"/>
                <rect x="23.5" y="37" width="33" height="22" rx="3" fill="rgba(255,253,248,0.95)" stroke="${A}" stroke-width="2"/>
                <rect x="23.5" y="37" width="33" height="4.5" fill="${A}"/>
                ${labelText(40, 50.5, '#1e293b')}
                <path d="M27.5 28 L27.5 64" stroke="rgba(255,255,255,0.68)" stroke-width="3.6" stroke-linecap="round"/>
                <circle cx="32" cy="23" r="1.8" fill="rgba(255,255,255,0.75)"/>`;
            break;

        case 'carton':
            body = `
                <polygon points="22,23 40,9 58,23" fill="#ffffff" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
                <polygon points="40,9 58,23 40,23" fill="rgba(0,0,0,0.08)"/>
                <rect x="24" y="9" width="32" height="6" rx="2" fill="${A}" stroke="${O}" stroke-width="2"/>
                <rect x="22" y="23" width="36" height="47" rx="3" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <rect x="22" y="23" width="36" height="9" fill="${A}"/>
                <rect x="49" y="23" width="9" height="47" fill="rgba(0,0,0,0.11)"/>
                <rect x="24" y="35" width="30" height="24" rx="2.5" fill="rgba(255,255,255,0.96)" stroke="${A}" stroke-width="1.6"/>
                ${labelText(39, 47.5, '#0f172a')}
                <path d="M26 26 L26 66" stroke="rgba(255,255,255,0.45)" stroke-width="2.8" stroke-linecap="round"/>`;
            break;

        case 'can':
            body = `
                <ellipse cx="40" cy="18" rx="19" ry="6" fill="#e2e8f0" stroke="${O}" stroke-width="2.5"/>
                <rect x="21" y="18" width="38" height="47" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <ellipse cx="40" cy="65" rx="19" ry="6" fill="${C}" stroke="${O}" stroke-width="2.6"/>
                <rect x="48" y="19" width="11" height="45" fill="rgba(0,0,0,0.16)"/>
                <rect x="22" y="30" width="36" height="23" fill="rgba(255,253,248,0.95)" stroke="${A}" stroke-width="1.8"/>
                ${labelText(40, 42, '#1e293b')}
                <ellipse cx="40" cy="18" rx="13" ry="3.5" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
                <path d="M27 21 L27 63" stroke="rgba(255,255,255,0.55)" stroke-width="3.6" stroke-linecap="round"/>`;
            break;

        case 'pump':
            body = `
                <path d="M26 11 L47 11 Q53 11 53 16 L46 16 L46 15 L36 15 L36 22 L31 22 L31 15 L26 15 Z" fill="#f8fafc" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
                <rect x="33" y="19" width="14" height="7" rx="2" fill="${A}" stroke="${O}" stroke-width="2"/>
                <rect x="20" y="25" width="40" height="45" rx="11" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <rect x="48" y="26" width="11" height="42" rx="6" fill="rgba(0,0,0,0.13)"/>
                <rect x="24" y="37" width="32" height="22" rx="4" fill="rgba(255,255,255,0.96)" stroke="${A}" stroke-width="1.8"/>
                ${labelText(40, 48.5, '#0f172a')}
                <path d="M26 31 L26 63" stroke="rgba(255,255,255,0.62)" stroke-width="3.8" stroke-linecap="round"/>`;
            break;

        case 'spray':
            body = `
                <path d="M31 10 L50 10 L56 17 L46 19 L46 25 L34 25 L34 19 Z" fill="#f8fafc" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>
                <rect x="23" y="24" width="34" height="46" rx="10" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <rect x="24.5" y="37" width="31" height="21" rx="3" fill="rgba(255,255,255,0.95)" stroke="${A}" stroke-width="1.8"/>
                ${labelText(40, 48, '#1e293b')}
                <path d="M28 30 L28 63" stroke="rgba(255,255,255,0.62)" stroke-width="3.4" stroke-linecap="round"/>`;
            break;

        case 'dropper':
            body = `
                <ellipse cx="40" cy="14" rx="7" ry="8" fill="#1e293b" stroke="${O}" stroke-width="2.2"/>
                <rect x="30" y="21" width="20" height="7" rx="2" fill="#e2e8f0" stroke="${O}" stroke-width="2.2"/>
                <rect x="24" y="28" width="32" height="41" rx="9" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <rect x="26" y="39" width="28" height="19" rx="3" fill="rgba(255,255,255,0.96)" stroke="${A}" stroke-width="1.6"/>
                ${labelText(40, 49, '#0f172a')}
                <path d="M29 33 L29 62" stroke="rgba(255,255,255,0.65)" stroke-width="3.2" stroke-linecap="round"/>`;
            break;

        case 'tube':
            body = `
                <polygon points="21,12 59,12 52,58 28,58" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/>
                <rect x="20" y="10" width="40" height="6" rx="2" fill="${A}" stroke="${O}" stroke-width="2"/>
                <rect x="29" y="58" width="22" height="12" rx="3" fill="#f8fafc" stroke="${O}" stroke-width="2.4"/>
                <rect x="27" y="26" width="26" height="20" rx="3" fill="rgba(255,255,255,0.94)" stroke="${A}" stroke-width="1.5"/>
                ${labelText(40, 36.5, '#0f172a')}
                <path d="M26 20 L31 53" stroke="rgba(255,255,255,0.52)" stroke-width="3.2" stroke-linecap="round"/>`;
            break;

        case 'jar':
            body = `
                <rect x="17" y="30" width="46" height="36" rx="11" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <rect x="49" y="31" width="13" height="33" rx="6" fill="rgba(0,0,0,0.14)"/>
                <ellipse cx="40" cy="27" rx="24" ry="8.5" fill="${A}" stroke="${O}" stroke-width="2.6"/>
                <ellipse cx="40" cy="24" rx="18" ry="5" fill="rgba(255,255,255,0.34)"/>
                <rect x="24" y="40" width="32" height="18" rx="4" fill="rgba(255,253,248,0.95)" stroke="${A}" stroke-width="1.5"/>
                ${labelText(40, 49.5, '#1e293b')}
                <path d="M23 36 L23 58" stroke="rgba(255,255,255,0.55)" stroke-width="3.2" stroke-linecap="round"/>`;
            break;

        case 'box':
            body = `
                <polygon points="11,30 35,17 69,28 45,42" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
                <polygon points="11,30 45,42 45,69 11,57" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
                <polygon points="45,42 69,28 69,55 45,69" fill="${A}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
                <polygon points="11,30 45,42 45,69 11,57" fill="rgba(255,255,255,0.18)"/>
                <g transform="translate(28, 50) skewY(19)">
                    <rect x="-12" y="-8.5" width="24" height="17" rx="2.5" fill="rgba(255,255,255,0.95)" stroke="${A}" stroke-width="1.4"/>
                    ${labelText(0, 0.5, '#0f172a')}
                </g>`;
            break;

        case 'book':
            body = `
                <rect x="16" y="12" width="48" height="56" rx="5" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <rect x="16" y="12" width="11" height="56" rx="3" fill="${A}" stroke="${O}" stroke-width="2.4"/>
                <rect x="30" y="21" width="29" height="22" rx="3" fill="#fffdf7" stroke="${A}" stroke-width="1.8"/>
                ${labelText(44.5, 32.5, '#0f172a')}
                <line x1="30" y1="53" x2="58" y2="53" stroke="rgba(255,255,255,0.5)" stroke-width="3" stroke-linecap="round"/>`;
            break;

        case 'notebook':
            body = `
                <rect x="18" y="12" width="46" height="56" rx="6" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <path d="M13 20 L23 20 M13 31 L23 31 M13 42 L23 42 M13 53 L23 53 M13 62 L23 62" stroke="${O}" stroke-width="3.6" stroke-linecap="round"/>
                <rect x="27" y="22" width="31" height="20" rx="3" fill="#ffffff" stroke="${A}" stroke-width="1.6"/>
                ${labelText(42.5, 32.5, '#0f172a')}`;
            break;

        case 'card':
            body = `
                <g transform="rotate(-8 40 40)">
                    <rect x="13" y="20" width="54" height="40" rx="5" fill="${C}" stroke="${O}" stroke-width="2.6"/>
                    <rect x="18" y="26" width="44" height="28" rx="3" fill="rgba(255,255,255,0.9)" stroke="${A}" stroke-width="1.5"/>
                    ${labelText(40, 40.5, '#0f172a')}
                </g>`;
            break;

        case 'cup':
            body = `
                <path d="M21 20 L59 20 L53 66 Q40 72 27 66 Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/>
                <ellipse cx="40" cy="20" rx="19" ry="5.5" fill="${A}" stroke="${O}" stroke-width="2.4"/>
                <path d="M28 28 L31 61" stroke="rgba(255,255,255,0.62)" stroke-width="3.6" stroke-linecap="round"/>`;
            break;

        case 'bowl':
            body = `
                <ellipse cx="40" cy="34" rx="28" ry="10" fill="${A}" stroke="${O}" stroke-width="2.6"/>
                <path d="M12 34 C12 61 24 68 40 68 C56 68 68 61 68 34 Z" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <path d="M20 43 C23 56 30 62 36 63" stroke="rgba(255,255,255,0.52)" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
            break;

        case 'pan':
            body = `
                <rect x="49" y="45" width="24" height="9" rx="4" transform="rotate(24 61 49)" fill="${A}" stroke="${O}" stroke-width="2.4"/>
                <ellipse cx="34" cy="40" rx="25" ry="18" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                <ellipse cx="34" cy="38" rx="19" ry="12" fill="rgba(255,255,255,0.12)" stroke="#111827" stroke-width="2"/>`;
            break;

        case 'knife':
            body = `
                <g transform="rotate(-28 40 40)">
                    <path d="M11 32 L50 32 L50 47 L22 47 Q12 43 11 32Z" fill="#e2e8f0" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
                    <rect x="49" y="33" width="22" height="12" rx="4" fill="${A}" stroke="${O}" stroke-width="2.4"/>
                    <path d="M16 35 L47 35" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
                </g>`;
            break;

        case 'board':
            body = `
                <g transform="rotate(-14 40 40)">
                    <rect x="11" y="23" width="58" height="36" rx="7" fill="${C}" stroke="${O}" stroke-width="2.8"/>
                    <circle cx="19" cy="41" r="4" fill="#fff8ef" stroke="${O}" stroke-width="2"/>
                    <line x1="28" y1="31" x2="62" y2="31" stroke="rgba(0,0,0,0.12)" stroke-width="2.4"/>
                    <line x1="28" y1="46" x2="62" y2="46" stroke="rgba(0,0,0,0.12)" stroke-width="2.4"/>
                </g>`;
            break;

        case 'chopsticks':
            body = `
                <line x1="12" y1="54" x2="68" y2="21" stroke="${C}" stroke-width="5.5" stroke-linecap="round"/>
                <line x1="12" y1="54" x2="68" y2="21" stroke="${O}" stroke-width="1.6" stroke-linecap="round"/>
                <line x1="14" y1="62" x2="70" y2="31" stroke="${A}" stroke-width="5.5" stroke-linecap="round"/>
                <line x1="14" y1="62" x2="70" y2="31" stroke="${O}" stroke-width="1.6" stroke-linecap="round"/>`;
            break;

        case 'cheese':
            body = `
                <polygon points="10,49 44,23 70,38 36,64" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/>
                <polygon points="10,49 36,64 36,52 10,37" fill="${A}" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
                <circle cx="38" cy="44" r="4.5" fill="rgba(180,83,9,0.45)"/><circle cx="51" cy="39" r="3.2" fill="rgba(180,83,9,0.4)"/>`;
            break;

        case 'lipstick':
            body = `
                <g transform="rotate(-18 40 40)">
                    <path d="M32 28 L32 14 Q40 8 48 19 L48 28 Z" fill="${C}" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/>
                    <rect x="29" y="28" width="22" height="16" rx="2" fill="#e2e8f0" stroke="${O}" stroke-width="2.2"/>
                    <rect x="28" y="43" width="24" height="27" rx="4" fill="#1e293b" stroke="${O}" stroke-width="2.6"/>
                </g>`;
            break;

        case 'ring':
            body = `
                <circle cx="40" cy="44" r="21" fill="none" stroke="${C}" stroke-width="8.5"/>
                <circle cx="40" cy="44" r="21" fill="none" stroke="${O}" stroke-width="2.2"/>
                <polygon points="33,20 40,11 47,20 40,26" fill="${A}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/>`;
            break;

        case 'roll':
            body = `
                <ellipse cx="40" cy="21" rx="19" ry="7" fill="#fff" stroke="${O}" stroke-width="2.4"/>
                <ellipse cx="40" cy="21" rx="6" ry="2.5" fill="#94a3b8"/>
                <rect x="21" y="21" width="38" height="44" fill="${C}" stroke="${O}" stroke-width="2.6"/>
                <ellipse cx="40" cy="65" rx="19" ry="7" fill="${A}" stroke="${O}" stroke-width="2.4"/>`;
            break;

        case 'cloud':
            body = `
                <path d="M22 57 C11 57 9 41 21 37 C23 23 44 19 52 31 C65 29 72 41 67 51 C65 56 59 57 55 57 Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/>
                <circle cx="33" cy="44" r="2.2" fill="${O}"/><circle cx="47" cy="44" r="2.2" fill="${O}"/>
                <path d="M36 49 Q40 53 44 49" stroke="${O}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
            break;

        // Rich iconic shapes inheriting item color & accent so every item looks distinct!
        case 'nail_clipper':
            body = `<g transform="rotate(-32 40 40)"><path d="M18 39 L63 29 Q68 28 69 34 L69 40 Q68 44 63 45 L18 52 Q12 52 12 45 Q12 40 18 39Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><path d="M22 41 L64 32" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><path d="M24 34 L62 21 Q66 19 67 24 L67 29 L26 39 Z" fill="#9fb2c7" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><rect x="20" y="34" width="10" height="15" rx="3" fill="${A}" stroke="${O}" stroke-width="2"/><circle cx="25" cy="41.5" r="2.5" fill="#fff"/></g>`;
            break;
        case 'wallet':
            body = `<rect x="12" y="21" width="56" height="42" rx="9" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="12" y="21" width="56" height="16" rx="8" fill="rgba(255,255,255,0.16)" stroke="${O}" stroke-width="2.6"/><path d="M18 28 L62 28 M18 57 L62 57" stroke="rgba(0,0,0,0.32)" stroke-width="1.8" stroke-dasharray="4 3"/><rect x="44" y="36" width="26" height="16" rx="6" fill="${C}" stroke="${O}" stroke-width="2.6"/><circle cx="53" cy="44" r="4.2" fill="${A}" stroke="${O}" stroke-width="1.8"/>`;
            break;
        case 'scissors':
            body = `<g transform="rotate(-18 40 40)"><path d="M28 42 L68 18 L64 29 L33 48 Z" fill="#dbe3ec" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><path d="M31 35 L69 57 L60 60 L26 42 Z" fill="#b9c8d6" stroke="${O}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="40" cy="41" r="3" fill="#ffd166" stroke="${O}" stroke-width="1.8"/><ellipse cx="19" cy="28" rx="9" ry="7" transform="rotate(-24 19 28)" fill="none" stroke="${C}" stroke-width="5.2"/><ellipse cx="19" cy="28" rx="9" ry="7" transform="rotate(-24 19 28)" fill="none" stroke="${O}" stroke-width="1.8"/><ellipse cx="19" cy="52" rx="9" ry="7" transform="rotate(24 19 52)" fill="none" stroke="${C}" stroke-width="5.2"/><ellipse cx="19" cy="52" rx="9" ry="7" transform="rotate(24 19 52)" fill="none" stroke="${O}" stroke-width="1.8"/></g>`;
            break;
        case 'mirror':
            body = `<g transform="rotate(22 40 40)"><rect x="34" y="47" width="12" height="25" rx="6" fill="${C}" stroke="${O}" stroke-width="2.6"/><ellipse cx="40" cy="30" rx="22" ry="20" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="30" rx="16.5" ry="14.5" fill="${A}" stroke="${O}" stroke-width="2"/><path d="M29 36 L43 20 M36 41 L50 25" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity="0.82"/></g>`;
            break;
        case 'perfume':
            body = `<rect x="33" y="12" width="14" height="10" rx="2" fill="#e6b85c" stroke="${O}" stroke-width="2.3"/><path d="M47 17 L57 17" stroke="#6f5a7e" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="64" cy="19" rx="8.5" ry="6.5" fill="${A}" stroke="${O}" stroke-width="2.3"/><circle cx="40" cy="46" r="22" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="27" y="39" width="26" height="16" rx="4" fill="rgba(255,255,255,0.92)" stroke="${A}" stroke-width="1.4"/>${labelText(40, 47.5, '#1e293b')}<path d="M24 37 C23 44 23 51 27 57" stroke="rgba(255,255,255,0.65)" stroke-width="3.6" stroke-linecap="round" fill="none"/>`;
            break;
        case 'cotton_swabs':
            body = `<rect x="20" y="34" width="40" height="35" rx="7" fill="#d7f2ec" stroke="${O}" stroke-width="2.6"/><rect x="23" y="14" width="5" height="24" rx="2" transform="rotate(-14 25 26)" fill="#fffdf8" stroke="${O}" stroke-width="1.8"/><circle cx="22" cy="14" r="4.4" fill="#fff" stroke="${O}" stroke-width="1.8"/><rect x="33" y="10" width="5" height="28" rx="2" transform="rotate(-4 35 24)" fill="#fffdf8" stroke="${O}" stroke-width="1.8"/><circle cx="34" cy="10" r="4.4" fill="#fff" stroke="${O}" stroke-width="1.8"/><rect x="44" y="11" width="5" height="27" rx="2" transform="rotate(6 46 24)" fill="#fffdf8" stroke="${O}" stroke-width="1.8"/><circle cx="48" cy="11" r="4.4" fill="#fff" stroke="${O}" stroke-width="1.8"/><rect x="53" y="16" width="5" height="22" rx="2" transform="rotate(15 55 27)" fill="#fffdf8" stroke="${O}" stroke-width="1.8"/><circle cx="58" cy="16" r="4.4" fill="#fff" stroke="${O}" stroke-width="1.8"/><path d="M18 35 Q40 43 62 35 L60 62 Q40 70 20 62 Z" fill="${C}" stroke="${O}" stroke-width="2.6"/>`;
            break;
        case 'nail_polish':
            body = `<rect x="31" y="9" width="18" height="25" rx="4" fill="${A}" stroke="${O}" stroke-width="2.5"/><path d="M22 34 Q22 29 30 29 L50 29 Q58 29 58 34 L61 62 Q61 69 52 69 L28 69 Q19 69 19 62 Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><rect x="28" y="42" width="24" height="17" rx="3" fill="rgba(255,255,255,0.92)" stroke="${A}" stroke-width="1.4"/>${labelText(40, 51, '#0f172a')}<path d="M24 39 L26 61" stroke="rgba(255,255,255,0.68)" stroke-width="3.6" stroke-linecap="round"/>`;
            break;
        case 'soap':
            body = `<g transform="rotate(-12 40 40)"><polygon points="15,43 42,27 67,40 40,58" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><polygon points="15,43 40,58 40,68 15,53" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><polygon points="40,58 67,40 67,50 40,68" fill="rgba(0,0,0,0.16)" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="41" cy="42" rx="11" ry="6" fill="${A}"/></g>`;
            break;
        case 'brush':
            body = `<g transform="rotate(34 40 40)"><rect x="33" y="42" width="14" height="29" rx="6" fill="${C}" stroke="${O}" stroke-width="2.6"/><ellipse cx="40" cy="27" rx="16" ry="20" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="27" rx="11.5" ry="15" fill="${A}" stroke="${O}" stroke-width="2"/><circle cx="35" cy="21" r="1.8" fill="#fff"/><circle cx="45" cy="21" r="1.8" fill="#fff"/><circle cx="40" cy="27" r="1.8" fill="#fff"/><circle cx="35" cy="33" r="1.8" fill="#fff"/><circle cx="45" cy="33" r="1.8" fill="#fff"/></g>`;
            break;
        case 'comb':
            body = `<g transform="rotate(-24 40 40)"><rect x="11" y="25" width="58" height="28" rx="6" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M18 39 L18 53 M25 39 L25 53 M32 39 L32 53 M39 39 L39 53 M46 39 L46 53 M53 39 L53 53 M60 39 L60 53" stroke="${O}" stroke-width="2.8" stroke-linecap="round"/><path d="M16 31 L64 31" stroke="rgba(255,255,255,0.55)" stroke-width="3.2" stroke-linecap="round"/></g>`;
            break;
        case 'curler':
            body = `<g transform="rotate(-28 40 40)"><rect x="10" y="32" width="38" height="16" rx="5" fill="${C}" stroke="${O}" stroke-width="2.6"/><rect x="44" y="31" width="26" height="18" rx="7" fill="${A}" stroke="${O}" stroke-width="2.6"/><line x1="17" y1="33" x2="17" y2="47" stroke="${O}" stroke-width="1.8"/><line x1="25" y1="33" x2="25" y2="47" stroke="${O}" stroke-width="1.8"/><circle cx="57" cy="40" r="3" fill="#fff"/></g>`;
            break;
        case 'towel':
            body = `<g transform="rotate(8 40 40)"><rect x="13" y="24" width="54" height="32" rx="10" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M16 40 L64 40" stroke="${A}" stroke-width="3.2" stroke-linecap="round"/><rect x="13" y="45" width="54" height="11" rx="5" fill="${A}" stroke="${O}" stroke-width="2.3"/><path d="M20 30 L58 30" stroke="rgba(255,255,255,0.5)" stroke-width="3" stroke-linecap="round"/></g>`;
            break;
        case 'clip':
            body = `<g transform="rotate(-16 40 40)"><path d="M15 44 C20 23 60 23 65 44 L61 52 C53 45 27 45 19 52 Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><path d="M25 31 L27 45 M36 28 L37 44 M46 28 L45 44 M56 31 L54 45" stroke="${A}" stroke-width="2.8" stroke-linecap="round"/></g>`;
            break;
        case 'tissue':
            body = `<path d="M29 32 Q36 11 45 20 Q53 11 55 32 Z" fill="#fff" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/><polygon points="10,43 32,29 70,40 48,55" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><polygon points="10,43 48,55 48,68 10,56" fill="${A}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><polygon points="48,55 70,40 70,53 48,68" fill="${A}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><g transform="translate(29, 55) skewY(17)">${labelText(0, 0.5, '#0f172a')}</g>`;
            break;
        case 'apple':
            body = `<path d="M40 22 C23 18 14 31 16 48 C18 65 29 72 40 69 C51 72 62 65 64 48 C66 31 57 18 40 22Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M25 30 C21 36 21 47 25 53" stroke="rgba(255,255,255,0.55)" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="M40 22 Q41 11 46 8" stroke="#6f4e37" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="M42 15 Q56 6 60 18 Q50 23 42 15Z" fill="${A}" stroke="${O}" stroke-width="2.2"/>`;
            break;
        case 'banana':
            body = `<path d="M16 54 C24 69 54 68 67 42 C70 35 67 22 61 17 C59 27 52 44 26 48 C20 49 14 50 16 54Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/><path d="M24 55 C38 61 55 54 62 36" stroke="rgba(255,255,255,0.52)" stroke-width="3.2" stroke-linecap="round" fill="none"/><rect x="59" y="12" width="6" height="8" rx="2" transform="rotate(18 62 16)" fill="${A}" stroke="${O}" stroke-width="1.8"/>`;
            break;
        case 'strawberry':
            body = `<path d="M40 70 C24 66 16 44 20 30 C24 20 56 20 60 30 C64 44 56 66 40 70Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M24 26 Q32 14 40 22 Q48 14 56 26 Q48 31 40 28 Q32 31 24 26Z" fill="${A}" stroke="${O}" stroke-width="2.2"/><circle cx="31" cy="39" r="2.1" fill="#ffe066"/><circle cx="43" cy="37" r="2.1" fill="#ffe066"/><circle cx="50" cy="45" r="2.1" fill="#ffe066"/><circle cx="35" cy="50" r="2.1" fill="#ffe066"/><circle cx="44" cy="56" r="2.1" fill="#ffe066"/>`;
            break;
        case 'grapes':
            body = `<path d="M40 18 L40 8 M40 13 Q52 8 56 17 Q46 21 40 13Z" stroke="${A}" stroke-width="3" fill="${A}"/><circle cx="30" cy="29" r="9" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="49" cy="29" r="9" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="40" cy="33" r="9" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="27" cy="43" r="9" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="52" cy="43" r="9" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="40" cy="47" r="9" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="33" cy="58" r="8.5" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="46" cy="58" r="8.5" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="40" cy="67" r="8" fill="${C}" stroke="${O}" stroke-width="2.2"/>`;
            break;
        case 'watermelon':
            body = `<circle cx="40" cy="42" r="27" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M26 19 Q18 42 26 65 M40 15 Q37 42 40 69 M54 19 Q62 42 54 65" stroke="${A}" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="40" cy="42" r="27" fill="none" stroke="${O}" stroke-width="2.8"/>`;
            break;
        case 'rice':
            body = `<path d="M22 36 Q40 15 58 36 Z" fill="#fff" stroke="${O}" stroke-width="2.6"/><path d="M16 36 L64 36 C63 58 53 66 40 66 C27 66 17 58 16 36Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="27" y="64" width="26" height="5" rx="2" fill="#1d3557" stroke="${O}" stroke-width="2"/>`;
            break;
        case 'bread':
            body = `<path d="M14 48 C14 26 26 20 40 20 C54 20 66 26 66 48 C66 59 58 62 40 62 C22 62 14 59 14 48Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M26 28 L34 38 M40 26 L48 36 M53 29 L58 38" stroke="${A}" stroke-width="3.6" stroke-linecap="round"/>`;
            break;
        case 'egg':
            body = `<path d="M40 14 C54 14 61 34 61 48 C61 61 52 68 40 68 C28 68 19 61 19 48 C19 34 26 14 40 14Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M30 28 C27 35 27 45 30 51" stroke="rgba(255,255,255,0.72)" stroke-width="3.8" stroke-linecap="round" fill="none"/>`;
            break;
        case 'mug':
            body = `<path d="M55 31 C69 31 69 53 55 53" fill="none" stroke="${C}" stroke-width="7.5" stroke-linecap="round"/><path d="M55 31 C69 31 69 53 55 53" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><rect x="17" y="24" width="40" height="42" rx="10" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="37" cy="24" rx="20" ry="6" fill="${A}" stroke="${O}" stroke-width="2.4"/>`;
            break;
        case 'plate':
            body = `<ellipse cx="40" cy="43" rx="30" ry="20" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="43" rx="21" ry="13" fill="#fff" stroke="${A}" stroke-width="2.4"/>`;
            break;
        case 'spoon':
            body = `<g transform="rotate(-38 40 40)"><rect x="35" y="34" width="10" height="37" rx="5" fill="${C}" stroke="${O}" stroke-width="2.5"/><ellipse cx="40" cy="22" rx="12" ry="15" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M35 16 Q35 23 38 27" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
            break;
        case 'fork':
            body = `<g transform="rotate(-38 40 40)"><rect x="35" y="34" width="10" height="37" rx="5" fill="${C}" stroke="${O}" stroke-width="2.5"/><path d="M28 11 L28 28 Q28 36 40 36 Q52 36 52 28 L52 11 M36 11 L36 27 M44 11 L44 27" fill="none" stroke="${O}" stroke-width="3.2" stroke-linecap="round"/></g>`;
            break;
        case 'pot':
            body = `<rect x="8" y="38" width="12" height="7" rx="3" fill="${C}" stroke="${O}" stroke-width="2.3"/><rect x="60" y="38" width="12" height="7" rx="3" fill="${C}" stroke="${O}" stroke-width="2.3"/><rect x="17" y="32" width="46" height="31" rx="8" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="31" rx="23" ry="7" fill="rgba(0,0,0,0.16)" stroke="${O}" stroke-width="2.6"/><circle cx="40" cy="21" r="5" fill="${A}" stroke="${O}" stroke-width="2.3"/>`;
            break;
        case 'pencil':
            body = `<g transform="rotate(-38 40 40)"><rect x="32" y="16" width="16" height="40" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="32" y="10" width="16" height="9" rx="2" fill="${A}" stroke="${O}" stroke-width="2.3"/><polygon points="32,56 48,56 40,70" fill="#faedcd" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><polygon points="37,65 43,65 40,70" fill="${O}"/></g>`;
            break;
        case 'bag':
            body = `<path d="M30 22 C30 12 50 12 50 22" stroke="${O}" stroke-width="3.8" fill="none"/><rect x="18" y="20" width="44" height="46" rx="10" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M18 28 Q40 48 62 28 L62 24 Q62 20 56 20 L24 20 Q18 20 18 24 Z" fill="rgba(0,0,0,0.16)" stroke="${O}" stroke-width="2.2"/><rect x="36" y="42" width="8" height="10" rx="2" fill="${A}" stroke="${O}" stroke-width="1.8"/>`;
            break;
        case 'watch':
            body = `<rect x="30" y="10" width="20" height="60" rx="6" fill="${C}" stroke="${O}" stroke-width="2.6"/><circle cx="40" cy="40" r="18" fill="${A}" stroke="${O}" stroke-width="3.2"/><path d="M40 40 L40 29 M40 40 L48 43" stroke="#1d3557" stroke-width="2.8" stroke-linecap="round"/><circle cx="40" cy="40" r="2.5" fill="#e63946"/>`;
            break;
        case 'glasses':
            body = `<path d="M12 36 L26 20 M68 36 L54 20" stroke="${C}" stroke-width="3.8" stroke-linecap="round"/><circle cx="25" cy="43" r="14" fill="rgba(144,224,239,0.55)" stroke="${A}" stroke-width="3.8"/><circle cx="55" cy="43" r="14" fill="rgba(144,224,239,0.55)" stroke="${A}" stroke-width="3.8"/><path d="M38 41 Q40 37 42 41" stroke="${A}" stroke-width="3.8" fill="none"/>`;
            break;
        case 'umbrella':
            body = `<path d="M40 16 L40 60 C40 67 49 67 49 61" stroke="#6f4e37" stroke-width="3.8" stroke-linecap="round" fill="none"/><path d="M12 42 C14 20 66 20 68 42 Q59 37 50 42 Q40 37 30 42 Q21 37 12 42Z" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/>`;
            break;
        case 'phone':
            body = `<rect x="23" y="10" width="34" height="60" rx="7" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="27" y="17" width="26" height="40" rx="3" fill="${A}" stroke="${O}" stroke-width="1.8"/><circle cx="40" cy="63" r="3" fill="#e2e8f0"/>`;
            break;
        case 'camera':
            body = `<rect x="29" y="19" width="22" height="10" rx="3" fill="${C}" stroke="${O}" stroke-width="2.2"/><rect x="11" y="27" width="58" height="39" rx="8" fill="${C}" stroke="${O}" stroke-width="2.8"/><circle cx="40" cy="47" r="14" fill="#1e293b" stroke="${O}" stroke-width="2.8"/><circle cx="40" cy="47" r="8.5" fill="${A}"/>`;
            break;
        case 'padlock':
            body = `<path d="M25 37 L25 23 C25 12 55 12 55 23 L55 37" fill="none" stroke="${A}" stroke-width="8" stroke-linecap="round"/><path d="M25 37 L25 23 C25 12 55 12 55 23 L55 37" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/><rect x="17" y="34" width="46" height="35" rx="8" fill="${C}" stroke="${O}" stroke-width="2.8"/><circle cx="40" cy="50" r="5" fill="#1e293b"/><rect x="37.5" y="51" width="5" height="10" rx="2" fill="#1e293b"/>`;
            break;
        case 'hat':
            body = `<path d="M22 46 L27 25 Q40 20 53 25 L58 46 Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="23" y="38" width="34" height="7" fill="${A}" stroke="${O}" stroke-width="1.8"/><ellipse cx="40" cy="48" rx="31" ry="9" fill="${C}" stroke="${O}" stroke-width="2.8"/>`;
            break;
        case 'beanie':
            body = `<circle cx="40" cy="15" r="8" fill="${A}" stroke="${O}" stroke-width="2.4"/><path d="M17 48 C17 21 63 21 63 48 Z" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="14" y="45" width="52" height="17" rx="8" fill="rgba(0,0,0,0.16)" stroke="${O}" stroke-width="2.6"/>`;
            break;
        case 'ruler':
            body = `<g transform="rotate(-32 40 40)"><rect x="10" y="29" width="60" height="22" rx="4" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M20 29 L20 39 M29 29 L29 36 M38 29 L38 40 M47 29 L47 36 M56 29 L56 40" stroke="${O}" stroke-width="2.2" stroke-linecap="round"/></g>`;
            break;
        case 'eraser':
            body = `<g transform="rotate(-22 40 40)"><rect x="14" y="25" width="52" height="30" rx="6" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="14" y="25" width="22" height="30" rx="5" fill="${A}" stroke="${O}" stroke-width="2.6"/></g>`;
            break;
        case 'dog':
            body = `<ellipse cx="20" cy="42" rx="9" ry="16" transform="rotate(14 20 42)" fill="${A}" stroke="${O}" stroke-width="2.6"/><ellipse cx="60" cy="42" rx="9" ry="16" transform="rotate(-14 60 42)" fill="${A}" stroke="${O}" stroke-width="2.6"/><circle cx="40" cy="42" r="23" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="51" rx="13" ry="10" fill="#faedcd"/><circle cx="31" cy="38" r="3.4" fill="${O}"/><circle cx="49" cy="38" r="3.4" fill="${O}"/><ellipse cx="40" cy="47" rx="5.5" ry="4" fill="${O}"/>`;
            break;
        case 'cat':
            body = `<polygon points="18,34 22,12 36,24" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><polygon points="62,34 58,12 44,24" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="40" cy="44" r="23" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="52" rx="13" ry="10" fill="${A}"/><circle cx="31" cy="40" r="3.4" fill="${O}"/><circle cx="49" cy="40" r="3.4" fill="${O}"/><polygon points="36,48 44,48 40,52" fill="#ff758f"/>`;
            break;
        case 'bird':
            body = `<ellipse cx="40" cy="46" rx="22" ry="19" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="51" rx="13" ry="11" fill="#e0fbfc"/><circle cx="32" cy="39" r="3" fill="${O}"/><circle cx="48" cy="39" r="3" fill="${O}"/><polygon points="35,43 45,43 40,51" fill="${A}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
            break;
        case 'fish':
            body = `<polygon points="56,40 73,24 70,40 73,56" fill="${A}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="36" cy="40" rx="25" ry="17" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M36 24 C32 34 32 46 36 56" stroke="#fff" stroke-width="4.5" fill="none"/><circle cx="22" cy="36" r="4" fill="#fff" stroke="${O}" stroke-width="1.8"/><circle cx="21" cy="36" r="2" fill="${O}"/>`;
            break;
        case 'rabbit':
            body = `<ellipse cx="30" cy="23" rx="7" ry="18" transform="rotate(-10 30 23)" fill="${C}" stroke="${O}" stroke-width="2.6"/><ellipse cx="50" cy="23" rx="7" ry="18" transform="rotate(10 50 23)" fill="${C}" stroke="${O}" stroke-width="2.6"/><ellipse cx="30" cy="23" rx="3.2" ry="11" transform="rotate(-10 30 23)" fill="${A}"/><ellipse cx="50" cy="23" rx="3.2" ry="11" transform="rotate(10 50 23)" fill="${A}"/><circle cx="40" cy="50" r="21" fill="${C}" stroke="${O}" stroke-width="2.8"/><circle cx="32" cy="47" r="3" fill="${O}"/><circle cx="48" cy="47" r="3" fill="${O}"/><ellipse cx="40" cy="53" rx="4" ry="2.8" fill="#ff758f"/>`;
            break;
        case 'duck':
            body = `<ellipse cx="38" cy="51" rx="24" ry="16" fill="${C}" stroke="${O}" stroke-width="2.8"/><circle cx="44" cy="29" r="15" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M56 27 Q68 29 66 34 Q59 38 55 34 Z" fill="${A}" stroke="${O}" stroke-width="2.2" stroke-linejoin="round"/><circle cx="49" cy="26" r="2.8" fill="${O}"/>`;
            break;
        case 'car':
            body = `<path d="M20 38 L27 22 L53 22 L60 38 Z" fill="${C}" stroke="${O}" stroke-width="2.6" stroke-linejoin="round"/><path d="M25 36 L30 26 L50 26 L55 36 Z" fill="${A}" stroke="${O}" stroke-width="1.8"/><rect x="10" y="36" width="60" height="20" rx="7" fill="${C}" stroke="${O}" stroke-width="2.8"/><circle cx="24" cy="57" r="8.5" fill="#2b2d42" stroke="${O}" stroke-width="2.6"/><circle cx="56" cy="57" r="8.5" fill="#2b2d42" stroke="${O}" stroke-width="2.6"/>`;
            break;
        case 'train':
            body = `<rect x="16" y="16" width="48" height="44" rx="9" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="16" y="42" width="48" height="9" fill="${A}"/><rect x="23" y="23" width="34" height="15" rx="3" fill="#264653" stroke="${O}" stroke-width="1.8"/><circle cx="25" cy="53" r="3" fill="#ffd166"/><circle cx="55" cy="53" r="3" fill="#ffd166"/>`;
            break;
        case 'bus':
            body = `<rect x="11" y="22" width="58" height="34" rx="7" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="17" y="27" width="13" height="12" rx="2" fill="${A}"/><rect x="33" y="27" width="13" height="12" rx="2" fill="${A}"/><rect x="49" y="27" width="14" height="12" rx="2" fill="${A}"/><circle cx="24" cy="57" r="8" fill="#2b2d42" stroke="${O}" stroke-width="2.6"/><circle cx="56" cy="57" r="8" fill="#2b2d42" stroke="${O}" stroke-width="2.6"/>`;
            break;
        case 'airplane':
            body = `<g transform="rotate(-22 40 40)"><polygon points="36,34 14,15 24,15 48,34" fill="${A}" stroke="${O}" stroke-width="2.3" stroke-linejoin="round"/><polygon points="36,46 14,65 24,65 48,46" fill="${A}" stroke="${O}" stroke-width="2.3" stroke-linejoin="round"/><ellipse cx="40" cy="40" rx="29" ry="9" fill="${C}" stroke="${O}" stroke-width="2.8"/></g>`;
            break;
        case 'ship':
            body = `<rect x="34" y="16" width="10" height="16" rx="2" fill="${A}" stroke="${O}" stroke-width="2.2"/><rect x="24" y="28" width="32" height="16" rx="3" fill="#fff" stroke="${O}" stroke-width="2.6"/><polygon points="10,43 70,43 60,62 20,62" fill="${C}" stroke="${O}" stroke-width="2.8" stroke-linejoin="round"/>`;
            break;
        case 'flower':
            body = `<path d="M40 42 L40 70" stroke="#40916c" stroke-width="4.8" stroke-linecap="round"/><circle cx="40" cy="20" r="10" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="53" cy="29" r="10" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="48" cy="43" r="10" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="32" cy="43" r="10" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="27" cy="29" r="10" fill="${C}" stroke="${O}" stroke-width="2.2"/><circle cx="40" cy="33" r="8.5" fill="${A}" stroke="${O}" stroke-width="2.2"/>`;
            break;
        case 'ball':
            body = `<circle cx="40" cy="40" r="26" fill="${C}" stroke="${O}" stroke-width="2.8"/><path d="M16 32 Q40 44 64 32 M16 48 Q40 36 64 48" stroke="${A}" stroke-width="4.5" fill="none"/><path d="M26 20 A22 22 0 0 1 54 20" stroke="rgba(255,255,255,0.45)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
            break;
        case 'guitar':
            body = `<g transform="rotate(-35 40 40)"><rect x="36" y="8" width="8" height="32" rx="2" fill="${A}" stroke="${O}" stroke-width="2.2"/><ellipse cx="40" cy="44" rx="14" ry="11" fill="${C}" stroke="${O}" stroke-width="2.6"/><ellipse cx="40" cy="56" rx="18" ry="14" fill="${C}" stroke="${O}" stroke-width="2.8"/><circle cx="40" cy="47" r="5" fill="#4a2b13"/></g>`;
            break;
        case 'bear':
            body = `<circle cx="24" cy="22" r="9" fill="${C}" stroke="${O}" stroke-width="2.6"/><circle cx="56" cy="22" r="9" fill="${C}" stroke="${O}" stroke-width="2.6"/><circle cx="40" cy="43" r="22" fill="${C}" stroke="${O}" stroke-width="2.8"/><ellipse cx="40" cy="50" rx="11" ry="8.5" fill="${A}"/><circle cx="32" cy="39" r="3" fill="${O}"/><circle cx="48" cy="39" r="3" fill="${O}"/><ellipse cx="40" cy="47" rx="4.5" ry="3.2" fill="${O}"/>`;
            break;
        case 'tree':
            body = `<rect x="34" y="45" width="12" height="24" rx="2" fill="${A}" stroke="${O}" stroke-width="2.6"/><circle cx="26" cy="38" r="14" fill="${C}" stroke="${O}" stroke-width="2.6"/><circle cx="54" cy="38" r="14" fill="${C}" stroke="${O}" stroke-width="2.6"/><circle cx="40" cy="24" r="16" fill="${C}" stroke="${O}" stroke-width="2.8"/>`;
            break;
        default:
            body = `<rect x="18" y="20" width="44" height="44" rx="10" fill="${C}" stroke="${O}" stroke-width="2.8"/><rect x="24" y="31" width="32" height="22" rx="4" fill="rgba(255,255,255,0.92)" stroke="${A}" stroke-width="1.5"/>${labelText(40, 42.5, '#0f172a')}`;
    }

    const svg = `<svg viewBox="0 0 80 80" width="100%" height="100%" shape-rendering="geometricPrecision" aria-hidden="true">${body}</svg>`;
    svgPropCache[cacheKey] = svg;
    return svg;
}

const COIN_SVG = `<svg class="coin-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#f5b324" stroke="#7d4500" stroke-width="2"/><circle cx="12" cy="12" r="7" fill="#ffe066" stroke="#d48806" stroke-width="1.4"/><circle cx="9.2" cy="8.8" r="2.2" fill="#fff7c2"/></svg>`;
const COIN_SVG_SM = `<svg class="coin-svg sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#f5b324" stroke="#7d4500" stroke-width="2"/><circle cx="12" cy="12" r="7" fill="#ffe066" stroke="#d48806" stroke-width="1.4"/><circle cx="9.2" cy="8.8" r="2.2" fill="#fff7c2"/></svg>`;
const LOCK_SVG = `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#e9f4ff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M7 11V7a5 5 0 0 1 10 0v4"/><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#7eb6ee" stroke="#e9f4ff" stroke-width="1.8"/></svg>`;

const VOCAB_STORAGE_KEYS = {
    coins: 'vocabSortCoins',
    maxLevel: 'vocabSortMaxLevel',
    bin3Unlocked: 'vocabSortBin3Unlocked',
    trayUnlockedCount: 'vocabSortTrayUnlockedCount',
    clearedLocations: 'vocabSortClearedLocations'
};

// Economy tuned harder as requested:
const BIN3_UNLOCK_COST = 700;
const TRAY_SLOT_UNLOCK_COST = 500;
const FILL_COIN_COST = 90;
const CLEAR_TRAY_COST = 150;
const MATCH_POINTS = 10;          // reduced from 100 → 10
const MATCH_COINS = 3;            // reduced from 10 → 3
const MATCH_XP = 4;               // reduced from 10 → 4
const BIN_COMPLETE_COINS = 15;    // reduced from 40 → 15
const BIN_COMPLETE_POINTS = 25;
const LEVEL_COMPLETE_COINS = 45;  // reduced from 120 → 45

const vocabPileState = {
    level: 1,
    maxUnlockedLevel: 1,
    locationIndex: 0,
    activeLocGroup: 'core',
    clearedLocations: [],   // strictly sequential: clearing room[i] unlocks room[i+1]
    coins: 120,             // modest starter balance
    bin3Unlocked: false,    // STRICTLY only 2 containers open from the beginning
    trayUnlockedSlots: 5,
    freeFillsLeft: 1,
    bins: [],
    binsQueue: [],
    tray: [],
    floorItems: [],
    score: 0,
    correctPicks: 0,
    wrongPicks: 0,
    sessionXP: 0,
    streak: 0,
    bestSessionStreak: 0,
    showFurigana: true,
    showHint: true,
    isLevelOver: false,
    toastTimer: null,
    timerInterval: null,
    panBound: false,
    wasDragged: false
};

function getCurrentRoom() {
    return ROOM_LOCATIONS[vocabPileState.locationIndex % ROOM_LOCATIONS.length];
}

function getUniquePoolForRoom(room) {
    if (typeof UNIQUE_VOCAB_DATA !== 'undefined' && UNIQUE_VOCAB_DATA.byRoom[room.id]) {
        return UNIQUE_VOCAB_DATA.byRoom[room.id];
    }
    // Queued fallback rooms pull from room-assigned keys without polluting HD rooms
    return (room.items || []).map((k, idx) => ({
        key: `${room.id}_fb_${idx}_${k}`,
        roomId: room.id,
        char: k,
        reading: k,
        english: k,
        shape: k,
        color: room.wallColor || '#60a5fa',
        accent: room.accentColor || '#ffffff',
        label: ''
    }));
}

function isLocationCleared(locId) {
    return vocabPileState.clearedLocations.includes(locId);
}

function isLocationUnlocked(locId) {
    const idx = ROOM_LOCATIONS.findIndex(r => r.id === locId);
    if (idx <= 0) return idx === 0; // First location (Salon) is always unlocked
    return isLocationCleared(ROOM_LOCATIONS[idx - 1].id);
}

function getCurrentUnlockedFrontierIndex() {
    for (let i = 0; i < ROOM_LOCATIONS.length; i++) {
        if (!isLocationCleared(ROOM_LOCATIONS[i].id)) return i;
    }
    return 0;
}

function loadVocabPersistence() {
    try {
        const c = parseInt(localStorage.getItem(VOCAB_STORAGE_KEYS.coins) || '', 10);
        if (!isNaN(c) && c >= 0) vocabPileState.coins = c;
        const lv = parseInt(localStorage.getItem(VOCAB_STORAGE_KEYS.maxLevel) || '1', 10);
        if (!isNaN(lv) && lv >= 1) vocabPileState.maxUnlockedLevel = lv;
        // Start with strictly 2 containers open unless player explicitly unlocked the 3rd
        vocabPileState.bin3Unlocked = localStorage.getItem(VOCAB_STORAGE_KEYS.bin3Unlocked) === '1';
        const tr = parseInt(localStorage.getItem(VOCAB_STORAGE_KEYS.trayUnlockedCount) || '5', 10);
        if (!isNaN(tr) && tr >= 5 && tr <= 7) vocabPileState.trayUnlockedSlots = tr;
        const cl = JSON.parse(localStorage.getItem(VOCAB_STORAGE_KEYS.clearedLocations) || '[]');
        vocabPileState.clearedLocations = Array.isArray(cl) ? cl : [];
    } catch (_) {
        vocabPileState.clearedLocations = [];
    }
}

function saveVocabPersistence() {
    try {
        localStorage.setItem(VOCAB_STORAGE_KEYS.coins, String(vocabPileState.coins));
        localStorage.setItem(VOCAB_STORAGE_KEYS.maxLevel, String(vocabPileState.maxUnlockedLevel));
        localStorage.setItem(VOCAB_STORAGE_KEYS.bin3Unlocked, vocabPileState.bin3Unlocked ? '1' : '0');
        localStorage.setItem(VOCAB_STORAGE_KEYS.trayUnlockedCount, String(vocabPileState.trayUnlockedSlots));
        localStorage.setItem(VOCAB_STORAGE_KEYS.clearedLocations, JSON.stringify(vocabPileState.clearedLocations));
    } catch (_) {}
}

function playVocabTone(kind) {
    try {
        if (typeof audioContext === 'undefined' || !audioContext) return;
        const now = audioContext.currentTime;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.connect(gain);
        gain.connect(audioContext.destination);

        if (kind === 'blocked') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.09);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.11);
            osc.start(now); osc.stop(now + 0.12);
        } else if (kind === 'tray') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(310, now);
            osc.frequency.exponentialRampToValueAtTime(230, now + 0.1);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
            osc.start(now); osc.stop(now + 0.13);
        } else if (kind === 'unlock') {
            [523, 659, 784].forEach((freq, i) => {
                const o = audioContext.createOscillator();
                const g = audioContext.createGain();
                o.connect(g); g.connect(audioContext.destination);
                o.frequency.value = freq;
                g.gain.setValueAtTime(0.18, now + i * 0.08);
                g.gain.exponentialRampToValueAtTime(0.01, now + i * 0.08 + 0.2);
                o.start(now + i * 0.08); o.stop(now + i * 0.08 + 0.21);
            });
        }
    } catch (_) {}
}

function getPileLevelConfig(level) {
    const lv = Math.max(1, level);
    const totalWordTypes = lv === 1 ? 6 : lv <= 3 ? 7 : 8;
    const perTarget = lv === 1 ? 4 : 5;
    const decoyCount = lv === 1 ? 36 : 44; // pulls unique decoys from the 100–105 room bank!
    const autoFurigana = lv < 5;
    return { level: lv, totalWordTypes, perTarget, decoyCount, autoFurigana };
}

function startVocabSortGame(startLevel, locationId) {
    loadVocabPersistence();
    const frontierIdx = getCurrentUnlockedFrontierIndex();
    if (locationId && isLocationUnlocked(locationId)) {
        vocabPileState.locationIndex = ROOM_LOCATIONS.findIndex(r => r.id === locationId);
    } else {
        vocabPileState.locationIndex = frontierIdx;
    }
    vocabPileState.level = typeof startLevel === 'number'
        ? Math.min(startLevel, vocabPileState.maxUnlockedLevel)
        : vocabPileState.locationIndex + 1;
    vocabPileState.score = 0;
    vocabPileState.correctPicks = 0;
    vocabPileState.wrongPicks = 0;
    vocabPileState.sessionXP = 0;
    vocabPileState.streak = 0;
    vocabPileState.bestSessionStreak = 0;

    showScreen('vocabSortScreen');
    initPanViewportHandlers();
    setupPileLevel(vocabPileState.level, true);
}

function selectVocabLocation(locId) {
    const idx = ROOM_LOCATIONS.findIndex(r => r.id === locId);
    if (idx === -1) return;
    if (!isLocationUnlocked(locId)) {
        const prev = ROOM_LOCATIONS[idx - 1];
        playVocabTone('blocked');
        showVocabToast(`Clear ${prev.jpLabel} (${prev.label}) first!`, 'warn');
        return;
    }
    vocabPileState.locationIndex = idx;
    vocabPileState.level = idx + 1;
    closeVocabSettings();
    setupPileLevel(vocabPileState.level, true);
}

function setupPileLevel(level, keepLocation) {
    const cfg = getPileLevelConfig(level);
    vocabPileState.level = cfg.level;
    if (!keepLocation) {
        const nextIdx = Math.min(vocabPileState.locationIndex + 1, ROOM_LOCATIONS.length - 1);
        if (isLocationUnlocked(ROOM_LOCATIONS[nextIdx].id)) {
            vocabPileState.locationIndex = nextIdx;
        }
    }

    const room = getCurrentRoom();
    vocabPileState.isLevelOver = false;
    vocabPileState.freeFillsLeft = 1;
    vocabPileState.showFurigana = cfg.autoFurigana;
    vocabPileState.tray = new Array(7).fill(null);

    document.getElementById('vocabLevelModal')?.classList.remove('active');
    document.getElementById('vocabSettingsModal')?.classList.remove('active');

    // Apply room theme + blurred room glass variable for collector containers & holding tray!
    const scene = document.getElementById('vocabRoomScene');
    if (scene) {
        scene.style.setProperty('--room-wall', room.wallColor);
        scene.style.setProperty('--room-accent', room.accentColor || '#ffe066');
        scene.style.setProperty('--bin-room-bg', room.hasBespokeBg && room.image ? `url('${room.image}')` : 'none');
        scene.classList.toggle('hide-furigana', !vocabPileState.showFurigana);
    }
    const canvas = document.getElementById('vocabPanCanvas');
    if (canvas) {
        if (room.hasBespokeBg && room.image) {
            canvas.style.backgroundImage = `url('${room.image}')`;
            canvas.classList.remove('fallback-room');
        } else {
            canvas.style.backgroundImage = '';
            canvas.classList.add('fallback-room');
        }
    }
    vocabPileState.activeLocGroup = room.group || 'core';
    syncSettingsButtons();
    renderLocationPicker();

    // Draw STRICTLY from this room's unique 100–105 item bank (zero cross-room repeats!)
    const bank = getUniquePoolForRoom(room);
    const shuffledBank = shuffleArray([...bank]);
    const targets = shuffledBank.slice(0, cfg.totalWordTypes);
    const decoyPool = shuffledBank.slice(cfg.totalWordTypes, cfg.totalWordTypes + cfg.decoyCount);

    const floorList = [];
    let uid = 0;
    targets.forEach(t => {
        for (let i = 0; i < cfg.perTarget; i++) {
            floorList.push({ ...t, id: `it-${uid++}-${t.key}`, placed: false });
        }
    });
    decoyPool.forEach(d => {
        floorList.push({ ...d, id: `dc-${uid++}-${d.key}`, placed: false });
    });

    vocabPileState.floorItems = shuffleArray(floorList);
    assignWideRoomCoords(vocabPileState.floorItems, room);

    // Strictly 2 active containers initially (3rd unlocks permanently for 700 coins)
    const activeCount = vocabPileState.bin3Unlocked ? 3 : 2;
    vocabPileState.bins = [];
    vocabPileState.binsQueue = targets.map(t => ({ ...t, targetCount: cfg.perTarget }));
    for (let i = 0; i < activeCount; i++) {
        const next = vocabPileState.binsQueue.shift();
        if (next) {
            vocabPileState.bins.push({ item: next, count: 0, targetCount: next.targetCount, completing: false });
        }
    }

    renderBins();
    renderHoldingTray();
    renderMessyFloorPile(true);
    updateTopHUD();

    requestAnimationFrame(() => {
        centerRoomPan();
        refreshOcclusionStates();
        updatePanIndicator();
    });

    if (vocabPileState.bins[0]) {
        setTimeout(() => speakCharacter(vocabPileState.bins[0].item.reading), 260);
    }
    showVocabToast(`${room.jpLabel} (${bank.length} unique) — Drag ↔`, 'warn');
}

function assignWideRoomCoords(items, room) {
    const spots = shuffleArray([...room.surfaces]);
    const b = room.floorBounds;
    const placed = [];

    items.forEach((item, idx) => {
        if (room.hasBespokeBg && idx < 10 && spots[idx]) {
            const sp = spots[idx];
            item.x = Number((sp.x + (Math.random() - 0.5) * 2.0).toFixed(2));
            item.y = Number((sp.y + (Math.random() - 0.5) * 1.4).toFixed(2));
            item.scale = Number(sp.s.toFixed(2));
            item.rot = Math.round((Math.random() - 0.5) * 22);
            item.z = Math.round(item.y) + idx;
            placed.push({ x: item.x, y: item.y, z: item.z });
            return;
        }

        let bestX = 50, bestY = 76, bestScore = -1;
        for (let attempt = 0; attempt < 18; attempt++) {
            const candX = b.minX + Math.random() * (b.maxX - b.minX);
            const candY = b.minY + Math.random() * (b.maxY - b.minY);
            let nearest = 999;
            for (const p of placed) {
                const d = Math.hypot((candX - p.x) * 1.65, candY - p.y);
                if (d < nearest) nearest = d;
            }
            if (nearest >= 4.4 && nearest <= 12) {
                bestX = candX; bestY = candY; bestScore = nearest; break;
            }
            if (nearest > bestScore) { bestScore = nearest; bestX = candX; bestY = candY; }
        }

        const z = 50 + idx;
        item.x = Number(bestX.toFixed(2));
        item.y = Number(bestY.toFixed(2));
        item.rot = Math.round((Math.random() - 0.5) * 54);
        item.scale = Number((0.82 + ((bestY - b.minY) / (b.maxY - b.minY)) * 0.22).toFixed(2));
        item.z = z;
        placed.push({ x: item.x, y: item.y, z });
    });
}

function getBlockingItems(targetItem) {
    if (!targetItem || targetItem.placed) return [];
    const canvas = document.getElementById('vocabPanCanvas');
    const cW = (canvas && canvas.clientWidth) ? canvas.clientWidth : 996;
    const cH = (canvas && canvas.clientHeight) ? canvas.clientHeight : 560;
    const tx = (targetItem.x / 100) * cW;
    const ty = (targetItem.y / 100) * cH;
    const tr = 28 * (targetItem.scale || 1);

    const blockers = [];
    for (const other of vocabPileState.floorItems) {
        if (other.placed || other.id === targetItem.id || other.z <= targetItem.z) continue;
        const ox = (other.x / 100) * cW;
        const oy = (other.y / 100) * cH;
        const or = 28 * (other.scale || 1);
        if (Math.hypot(ox - tx, oy - ty) < (tr + or) * 0.66) blockers.push(other);
    }
    return blockers;
}

function refreshOcclusionStates() {
    for (const item of vocabPileState.floorItems) {
        if (item.placed) continue;
        const el = document.getElementById(`pile-prop-${item.id}`);
        if (!el) continue;
        el.classList.toggle('is-blocked', getBlockingItems(item).length > 0);
    }
}

function initPanViewportHandlers() {
    if (vocabPileState.panBound) return;
    const vp = document.getElementById('vocabPanViewport');
    if (!vp) return;
    vocabPileState.panBound = true;

    let isDown = false, startX = 0, startScroll = 0;
    vp.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        isDown = true; vocabPileState.wasDragged = false;
        startX = e.clientX; startScroll = vp.scrollLeft;
    });
    window.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 7) {
            vocabPileState.wasDragged = true;
            vp.classList.add('dragging');
            vp.scrollLeft = startScroll - dx;
        }
    });
    const endDrag = () => {
        if (!isDown) return;
        isDown = false; vp.classList.remove('dragging');
        setTimeout(() => { vocabPileState.wasDragged = false; }, 40);
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    vp.addEventListener('scroll', updatePanIndicator, { passive: true });
    window.addEventListener('resize', () => { updatePanIndicator(); refreshOcclusionStates(); });
}

function centerRoomPan() {
    const vp = document.getElementById('vocabPanViewport');
    if (vp) vp.scrollLeft = Math.round(Math.max(0, vp.scrollWidth - vp.clientWidth) / 2);
}
function nudgeRoomPan(dir) {
    const vp = document.getElementById('vocabPanViewport');
    if (vp) vp.scrollBy({ left: dir * Math.round(vp.clientWidth * 0.65), behavior: 'smooth' });
}
function scrollToItem(item) {
    const vp = document.getElementById('vocabPanViewport');
    const canvas = document.getElementById('vocabPanCanvas');
    if (vp && canvas && item) vp.scrollTo({ left: Math.max(0, (item.x / 100) * canvas.clientWidth - vp.clientWidth / 2), behavior: 'smooth' });
}
function updatePanIndicator() {
    const vp = document.getElementById('vocabPanViewport');
    const thumb = document.getElementById('vocabPanThumb');
    const leftBtn = document.getElementById('vocabPanLeftBtn');
    const rightBtn = document.getElementById('vocabPanRightBtn');
    if (!vp) return;
    const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth);
    const ratio = vp.scrollWidth > 0 ? Math.min(1, vp.clientWidth / vp.scrollWidth) : 1;
    const pct = maxScroll > 0 ? vp.scrollLeft / maxScroll : 0;
    if (thumb) {
        const w = Math.max(18, ratio * 100);
        thumb.style.width = `${w}%`; thumb.style.left = `${pct * (100 - w)}%`;
    }
    if (leftBtn) leftBtn.classList.toggle('hidden', vp.scrollLeft <= 12);
    if (rightBtn) rightBtn.classList.toggle('hidden', vp.scrollLeft >= maxScroll - 12);
}

function formatBinJP(kanji, reading) {
    if (kanji === reading) return escapeHtml(kanji);
    return `<ruby>${escapeHtml(kanji)}<rt>${escapeHtml(reading)}</rt></ruby>`;
}

function renderBins() {
    const row = document.getElementById('vocabBinsRow');
    if (!row) return;

    let html = '';
    for (let i = 0; i < 3; i++) {
        if (i === 2 && !vocabPileState.bin3Unlocked) {
            const canAfford = vocabPileState.coins >= BIN3_UNLOCK_COST;
            html += `
                <div class="vocab-bin locked" id="vocab-bin-${i}">
                    <div class="bin-body" onclick="unlockThirdBin()">
                        <span class="bin-glass-bg" aria-hidden="true"></span>
                        <span class="bin-lock-badge" aria-hidden="true">${LOCK_SVG}</span>
                        <button type="button" class="bin-unlock-btn ${canAfford ? '' : 'unaffordable'}" onclick="event.stopPropagation(); unlockThirdBin();">
                            ${BIN3_UNLOCK_COST} ${COIN_SVG_SM}
                        </button>
                    </div>
                </div>`;
            continue;
        }
        const bin = vocabPileState.bins[i];
        if (!bin || !bin.item) {
            html += `
                <div class="vocab-bin" id="vocab-bin-${i}" style="opacity: 0.45;">
                    <div class="bin-body" style="cursor: default;">
                        <span class="bin-glass-bg" aria-hidden="true"></span>
                        <div class="bin-word-wrap"><div class="bin-word">✓</div></div>
                        <div class="bin-counter">Done</div>
                    </div>
                </div>`;
            continue;
        }

        const fillLabel = vocabPileState.freeFillsLeft > 0 ? 'Fill ★' : `Fill ${FILL_COIN_COST}`;
        html += `
            <div class="vocab-bin" id="vocab-bin-${i}">
                <button type="button" class="bin-fill-tab" onclick="event.stopPropagation(); useBinFill(${i});" title="Auto-collect 1 matching item">
                    ${fillLabel}
                </button>
                <div class="bin-body" onclick="speakBinWord(${i})" title="Tap to listen">
                    <span class="bin-glass-bg" aria-hidden="true"></span>
                    <div class="bin-word-wrap">
                        <div class="bin-word">${formatBinJP(bin.item.char, bin.item.reading)}</div>
                        ${vocabPileState.showHint ? `<div class="bin-en">${escapeHtml(bin.item.english)}</div>` : ''}
                    </div>
                    <div class="bin-counter">${bin.count}/${bin.targetCount}</div>
                </div>
            </div>`;
    }
    row.innerHTML = html;
}

function renderHoldingTray() {
    const trayEl = document.getElementById('vocabHoldingTray');
    if (!trayEl) return;
    const openCount = vocabPileState.tray.slice(0, vocabPileState.trayUnlockedSlots).filter(Boolean).length;
    const isNearFull = openCount >= vocabPileState.trayUnlockedSlots - 1;

    let html = '';
    for (let i = 0; i < 7; i++) {
        if (i >= vocabPileState.trayUnlockedSlots) {
            const canAfford = vocabPileState.coins >= TRAY_SLOT_UNLOCK_COST;
            html += `
                <div class="tray-slot locked" onclick="unlockTraySlot()">
                    <button type="button" class="tray-slot-unlock ${canAfford ? '' : 'unaffordable'}">
                        <span>${TRAY_SLOT_UNLOCK_COST}</span>
                        ${COIN_SVG_SM}
                    </button>
                </div>`;
            continue;
        }
        const entry = vocabPileState.tray[i];
        if (entry) {
            html += `
                <button type="button" class="tray-slot filled" id="tray-slot-${i}" onclick="onTraySlotTap(${i})" title="${escapeHtml(entry.char)} (${escapeHtml(entry.english)})">
                    <span class="tray-slot-art">${getPropSVG(entry)}</span>
                </button>`;
        } else {
            html += `<div class="tray-slot ${isNearFull ? 'empty-alert' : ''}" id="tray-slot-${i}"></div>`;
        }
    }
    trayEl.innerHTML = html;
}

function setVocabLocationGroup(groupId) {
    vocabPileState.activeLocGroup = groupId;
    renderLocationPicker();
}

function renderLocationPicker() {
    const picker = document.getElementById('vocabLocationPicker');
    if (!picker) return;

    const groups = typeof LOCATION_GROUPS !== 'undefined' ? LOCATION_GROUPS : [{ id: 'core', label: 'Core', jp: '基本' }];
    const activeGroup = vocabPileState.activeLocGroup || 'core';
    const activeId = getCurrentRoom().id;
    const hdCount = ROOM_LOCATIONS.filter(r => r.hasBespokeBg).length;

    const tabsEl = document.getElementById('vocabLocTabs');
    if (tabsEl) {
        tabsEl.innerHTML = groups.map(g => `
            <button type="button" class="vocab-loc-tab ${g.id === activeGroup ? 'active' : ''}" onclick="setVocabLocationGroup('${g.id}')">
                ${g.id === 'core' ? '★ Core' : `${g.id}. ${g.label}`}
            </button>
        `).join('');
    }

    const metaEl = document.getElementById('vocabLocProgress');
    if (metaEl) {
        const clearedCount = vocabPileState.clearedLocations.length;
        metaEl.textContent = `${clearedCount}/${ROOM_LOCATIONS.length} Cleared • ${hdCount} HD Rooms`;
    }

    const filtered = ROOM_LOCATIONS.filter(r => (r.group || 'core') === activeGroup);
    picker.innerHTML = filtered.map(room => {
        const unlocked = isLocationUnlocked(room.id);
        const cleared = isLocationCleared(room.id);
        const bankSize = (typeof UNIQUE_VOCAB_DATA !== 'undefined' && UNIQUE_VOCAB_DATA.byRoom[room.id])
            ? UNIQUE_VOCAB_DATA.byRoom[room.id].length
            : (room.targetItems || 100);
        const badge = cleared
            ? '<span class="loc-badge-clear">✓ Clear</span>'
            : !unlocked
                ? '<span class="loc-badge-lock">🔒</span>'
                : room.hasBespokeBg
                    ? '<span class="loc-badge-hd">HD</span>'
                    : '<span class="loc-badge-soon">Soon</span>';
        return `
            <button type="button" class="vocab-loc-btn ${room.id === activeId ? 'active' : ''} ${unlocked ? '' : 'locked'}" onclick="selectVocabLocation('${room.id}')">
                <span class="loc-btn-top">
                    <span class="loc-btn-jp">${room.num ? `${room.num}. ` : ''}${escapeHtml(room.jpLabel)}</span>
                    ${badge}
                </span>
                <span class="loc-btn-en">${escapeHtml(room.label)} · ${unlocked ? `${bankSize}w` : 'Locked'}</span>
            </button>`;
    }).join('');
}

function renderMessyFloorPile(animateDrop) {
    const pileEl = document.getElementById('vocabMessyPile');
    if (!pileEl) return;

    pileEl.innerHTML = vocabPileState.floorItems.map((item, idx) => `
        <button type="button"
                class="pile-prop ${item.placed ? 'placed' : ''} ${animateDrop ? 'drop-in' : ''}"
                id="pile-prop-${escapeHtml(item.id)}"
                style="left: ${item.x}%; top: ${item.y}%; z-index: ${item.z}; --rot: ${item.rot}deg; --sc: ${item.scale}; --delay: ${(idx % 12) * 14}ms;"
                onclick="handlePilePropClick('${escapeHtml(item.id)}', this)">
            <span class="pile-prop-shadow"></span>
            <span class="pile-prop-art">${getPropSVG(item)}</span>
        </button>
    `).join('');
}

function findMatchingBinIndex(key) {
    return vocabPileState.bins.findIndex(b => b && !b.completing && b.item.key === key && b.count < b.targetCount);
}

function handlePilePropClick(itemId, btnEl) {
    if (vocabPileState.wasDragged || vocabPileState.isLevelOver) return;
    const item = vocabPileState.floorItems.find(i => i.id === itemId);
    if (!item || item.placed) return;

    const blockers = getBlockingItems(item);
    if (blockers.length > 0) {
        playVocabTone('blocked');
        btnEl.classList.remove('blocked-shake'); void btnEl.offsetWidth; btnEl.classList.add('blocked-shake');
        setTimeout(() => btnEl.classList.remove('blocked-shake'), 340);
        blockers.forEach(bl => {
            const blEl = document.getElementById(`pile-prop-${bl.id}`);
            if (blEl) { blEl.classList.remove('blocker-nudge'); void blEl.offsetWidth; blEl.classList.add('blocker-nudge'); setTimeout(() => blEl.classList.remove('blocker-nudge'), 380); }
        });
        showVocabToast('Clear the item on top first!', 'warn');
        return;
    }

    const matchIdx = findMatchingBinIndex(item.key);
    if (matchIdx !== -1) {
        item.placed = true;
        btnEl.classList.add('placed');
        refreshOcclusionStates();
        flySVG(btnEl, document.getElementById(`vocab-bin-${matchIdx}`), item);
        collectIntoBin(matchIdx, item, btnEl);
        return;
    }

    const emptySlotIdx = vocabPileState.tray.findIndex((s, idx) => idx < vocabPileState.trayUnlockedSlots && s === null);
    if (emptySlotIdx === -1) { showTrayFullModal(); return; }

    item.placed = true;
    btnEl.classList.add('placed');
    refreshOcclusionStates();
    vocabPileState.tray[emptySlotIdx] = { ...item };
    vocabPileState.streak = 0;

    playVocabTone('tray');
    speakCharacter(item.reading);
    flySVG(btnEl, document.getElementById(`tray-slot-${emptySlotIdx}`) || document.getElementById('vocabHoldingTray'), item);
    renderHoldingTray();
    showVocabToast(`${item.char} (${item.reading}) — ${item.english}`, '');
    updateTopHUD();

    const filledOpen = vocabPileState.tray.slice(0, vocabPileState.trayUnlockedSlots).filter(Boolean).length;
    if (filledOpen >= vocabPileState.trayUnlockedSlots) {
        setTimeout(() => {
            if (!vocabPileState.isLevelOver && vocabPileState.tray.slice(0, vocabPileState.trayUnlockedSlots).filter(Boolean).length >= vocabPileState.trayUnlockedSlots) showTrayFullModal();
        }, 380);
    }
}

function collectIntoBin(binIdx, item, anchorEl) {
    const bin = vocabPileState.bins[binIdx];
    if (!bin) return;

    bin.count++;
    vocabPileState.correctPicks++;
    vocabPileState.streak++;
    vocabPileState.bestSessionStreak = Math.max(vocabPileState.bestSessionStreak, vocabPileState.streak);

    const streakPts = vocabPileState.streak >= 5 ? 4 : vocabPileState.streak >= 3 ? 2 : 0;
    const pts = MATCH_POINTS + streakPts;
    const coinsEarned = MATCH_COINS + (vocabPileState.streak >= 5 ? 1 : 0);

    vocabPileState.coins += coinsEarned;
    vocabPileState.score += pts;
    vocabPileState.sessionXP += MATCH_XP;
    addXP(MATCH_XP);
    saveVocabPersistence();
    updateSpacedRepetition(bin.item.char, true);

    playSound('correct');
    speakCharacter(bin.item.reading);
    if (anchorEl) showFloatingPop(anchorEl, `+${pts}pts · +${coinsEarned}`);

    showVocabToast(`✓ ${bin.item.char} — ${bin.item.english} (${bin.count}/${bin.targetCount})`, 'success');
    renderBins();
    bounceBin(binIdx, false);
    updateTopHUD();

    if (bin.count >= bin.targetCount) {
        bin.completing = true;
        vocabPileState.coins += BIN_COMPLETE_COINS;
        vocabPileState.score += BIN_COMPLETE_POINTS;
        vocabPileState.sessionXP += 8;
        addXP(8);
        saveVocabPersistence();
        bounceBin(binIdx, true);
        createConfetti();

        setTimeout(() => {
            if (vocabPileState.isLevelOver) return;
            const nextWord = vocabPileState.binsQueue.shift();
            if (nextWord) {
                vocabPileState.bins[binIdx] = { item: nextWord, count: 0, targetCount: nextWord.targetCount, completing: false };
                renderBins();
                speakCharacter(nextWord.reading);
                flushTrayToMatchingBins();
            } else {
                vocabPileState.bins[binIdx] = null;
                renderBins();
                checkLevelComplete();
            }
            updateTopHUD();
        }, 460);
    }
}

function flushTrayToMatchingBins() {
    let delay = 80;
    for (let s = 0; s < vocabPileState.tray.length; s++) {
        const entry = vocabPileState.tray[s];
        if (!entry || findMatchingBinIndex(entry.key) === -1) continue;
        const capturedSlot = s, capturedEntry = entry;
        setTimeout(() => {
            if (vocabPileState.isLevelOver || !vocabPileState.tray[capturedSlot] || vocabPileState.tray[capturedSlot].id !== capturedEntry.id) return;
            const liveBinIdx = findMatchingBinIndex(capturedEntry.key);
            if (liveBinIdx === -1) return;
            const slotEl = document.getElementById(`tray-slot-${capturedSlot}`);
            vocabPileState.tray[capturedSlot] = null;
            flySVG(slotEl, document.getElementById(`vocab-bin-${liveBinIdx}`), capturedEntry);
            renderHoldingTray();
            collectIntoBin(liveBinIdx, capturedEntry, slotEl);
        }, delay);
        delay += 200;
    }
}

function checkLevelComplete() {
    if (!vocabPileState.bins.some(Boolean) && vocabPileState.binsQueue.length === 0) completeCurrentPileLevel();
}

function useBinFill(binIdx) {
    if (vocabPileState.isLevelOver) return;
    const bin = vocabPileState.bins[binIdx];
    if (!bin || bin.completing) return;
    if (vocabPileState.freeFillsLeft <= 0 && vocabPileState.coins < FILL_COIN_COST) {
        showVocabToast(`Need ${FILL_COIN_COST} coins to Fill`, 'error'); return;
    }
    const trayIdx = vocabPileState.tray.findIndex(s => s && s.key === bin.item.key);
    let sourceItem = null, sourceEl = null;
    if (trayIdx !== -1) {
        sourceItem = vocabPileState.tray[trayIdx];
        sourceEl = document.getElementById(`tray-slot-${trayIdx}`);
        vocabPileState.tray[trayIdx] = null;
        renderHoldingTray();
    } else {
        sourceItem = vocabPileState.floorItems.find(i => !i.placed && i.key === bin.item.key);
        if (!sourceItem) { showVocabToast('No more matching items left!', 'warn'); return; }
        sourceItem.placed = true;
        sourceEl = document.getElementById(`pile-prop-${sourceItem.id}`);
        if (sourceEl) sourceEl.classList.add('placed');
        refreshOcclusionStates();
    }
    if (vocabPileState.freeFillsLeft > 0) vocabPileState.freeFillsLeft--;
    else { vocabPileState.coins -= FILL_COIN_COST; saveVocabPersistence(); }
    flySVG(sourceEl, document.getElementById(`vocab-bin-${binIdx}`), sourceItem);
    collectIntoBin(binIdx, sourceItem, sourceEl);
}

function unlockThirdBin() {
    if (vocabPileState.bin3Unlocked) return;
    if (vocabPileState.coins < BIN3_UNLOCK_COST) {
        showVocabToast(`Need ${BIN3_UNLOCK_COST} coins to unlock 3rd bin`, 'warn'); return;
    }
    vocabPileState.coins -= BIN3_UNLOCK_COST;
    vocabPileState.bin3Unlocked = true;
    saveVocabPersistence();
    playVocabTone('unlock');
    const next = vocabPileState.binsQueue.shift();
    if (next) vocabPileState.bins[2] = { item: next, count: 0, targetCount: next.targetCount, completing: false };
    renderBins(); updateTopHUD(); showVocabToast('🎉 3rd Bin Unlocked!', 'success'); flushTrayToMatchingBins();
}

function unlockTraySlot() {
    if (vocabPileState.trayUnlockedSlots >= 7) return;
    if (vocabPileState.coins < TRAY_SLOT_UNLOCK_COST) {
        showVocabToast(`Need ${TRAY_SLOT_UNLOCK_COST} coins to unlock slot`, 'warn'); return;
    }
    vocabPileState.coins -= TRAY_SLOT_UNLOCK_COST;
    vocabPileState.trayUnlockedSlots++;
    saveVocabPersistence();
    playVocabTone('unlock');
    renderHoldingTray(); updateTopHUD(); showVocabToast('🎉 Extra Tray Slot Unlocked!', 'success');
}

function onTraySlotTap(slotIdx) {
    const entry = vocabPileState.tray[slotIdx];
    if (!entry) return;
    speakCharacter(entry.reading);
    if (findMatchingBinIndex(entry.key) !== -1) flushTrayToMatchingBins();
    else showVocabToast(`${entry.char} (${entry.reading}) — ${entry.english}`, '');
}

function speakBinWord(binIdx) {
    const bin = vocabPileState.bins[binIdx];
    if (bin && bin.item) {
        speakCharacter(bin.item.reading);
        showVocabToast(`${bin.item.char} (${bin.item.reading}) — ${bin.item.english}`, '');
    }
}

function peekVocabHint() {
    if (vocabPileState.isLevelOver) return;
    const activeKeys = vocabPileState.bins.filter(b => b && !b.completing).map(b => b.item.key);
    let match = vocabPileState.floorItems.find(i => !i.placed && activeKeys.includes(i.key) && getBlockingItems(i).length === 0);
    let isBlocker = false;
    if (!match) {
        const buried = vocabPileState.floorItems.find(i => !i.placed && activeKeys.includes(i.key));
        if (buried) {
            match = getBlockingItems(buried).sort((a, b) => b.z - a.z)[0] || buried;
            isBlocker = true;
        }
    }
    if (!match) { flushTrayToMatchingBins(); return; }
    scrollToItem(match);
    const el = document.getElementById(`pile-prop-${match.id}`);
    if (el) { el.classList.add('hint-glow'); setTimeout(() => el.classList.remove('hint-glow'), 1700); }
    speakCharacter(match.reading);
    showVocabToast(isBlocker ? `Move ${match.char} first!` : `Here: ${match.char} (${match.english})`, 'warn');
}

function bounceBin(binIdx, complete) {
    const el = document.getElementById(`vocab-bin-${binIdx}`);
    if (!el) return;
    el.classList.remove('bin-bounce', 'bin-complete'); void el.offsetWidth;
    el.classList.add(complete ? 'bin-complete' : 'bin-bounce');
}

function flySVG(fromEl, toEl, item) {
    if (!fromEl || !toEl) return;
    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();
    const flyer = document.createElement('div');
    flyer.className = 'pile-flying-prop';
    flyer.innerHTML = getPropSVG(item);
    flyer.style.left = `${fromRect.left + fromRect.width / 2}px`;
    flyer.style.top = `${fromRect.top + fromRect.height / 2}px`;
    document.body.appendChild(flyer);
    const dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
    const dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
    requestAnimationFrame(() => {
        flyer.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.45) rotate(14deg)`;
        flyer.style.opacity = '0.25';
    });
    setTimeout(() => flyer.remove(), 380);
}

function showFloatingPop(anchorEl, text) {
    const rect = anchorEl.getBoundingClientRect();
    const pop = document.createElement('div');
    pop.className = 'pile-score-pop';
    pop.textContent = text;
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${rect.top + 4}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 740);
}

function showVocabToast(msg, type) {
    const el = document.getElementById('vocabFeedbackMsg');
    if (!el) return;
    clearTimeout(vocabPileState.toastTimer);
    el.textContent = msg;
    el.className = `vocab-toast show ${type || ''}`;
    vocabPileState.toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
}

function updateTopHUD() {
    const lv = document.getElementById('vocabSortLevelBadge');
    const coins = document.getElementById('vocabCoinBadge');
    const loc = document.getElementById('vocabLocationBadge');
    const streak = document.getElementById('streakCount');
    const room = getCurrentRoom();
    if (lv) lv.textContent = `Lv.${vocabPileState.level} · ${vocabPileState.score}pt`;
    if (coins) coins.innerHTML = `${COIN_SVG}<span>${vocabPileState.coins}</span>`;
    if (loc) loc.textContent = `${room.jpLabel}`;
    if (streak) streak.textContent = vocabPileState.streak;
}

function openVocabSettings() {
    const left = vocabPileState.floorItems.filter(i => !i.placed).length;
    const room = getCurrentRoom();
    const stats = document.getElementById('vocabSettingsStats');
    if (stats) stats.textContent = `${room.jpLabel} ${room.label} • Score ${vocabPileState.score} • ${left} left`;
    syncSettingsButtons();
    renderLocationPicker();
    document.getElementById('vocabSettingsModal')?.classList.add('active');
}

function closeVocabSettings() { document.getElementById('vocabSettingsModal')?.classList.remove('active'); }

function syncSettingsButtons() {
    const fg = document.getElementById('vocabFuriganaToggle');
    const en = document.getElementById('vocabHintToggle');
    if (fg) { fg.textContent = `あ Furigana: ${vocabPileState.showFurigana ? 'ON' : 'OFF'}`; fg.classList.toggle('off', !vocabPileState.showFurigana); }
    if (en) { en.textContent = `EN Meaning: ${vocabPileState.showHint ? 'ON' : 'OFF'}`; en.classList.toggle('off', !vocabPileState.showHint); }
}

function toggleVocabFurigana() {
    vocabPileState.showFurigana = !vocabPileState.showFurigana;
    document.getElementById('vocabRoomScene')?.classList.toggle('hide-furigana', !vocabPileState.showFurigana);
    syncSettingsButtons(); renderBins();
}

function toggleVocabHint() {
    vocabPileState.showHint = !vocabPileState.showHint;
    syncSettingsButtons(); renderBins();
}

function showTrayFullModal() {
    vocabPileState.isLevelOver = true;
    playSound('wrong');
    document.getElementById('vocabLevelModalTitle').textContent = '🧺 Tray Full!';
    document.getElementById('vocabLevelStars').textContent = '⚠️';
    document.getElementById('vocabLevelStats').textContent = `Return tray items (${CLEAR_TRAY_COST} coins) or retry Level ${vocabPileState.level}.`;
    const secBtn = document.getElementById('vocabSecondaryModalBtn');
    if (secBtn) { secBtn.textContent = 'Retry Level ↻'; secBtn.onclick = () => setupPileLevel(vocabPileState.level, true); }
    const nextBtn = document.getElementById('vocabNextLevelBtn');
    if (nextBtn) { nextBtn.textContent = `Clear Tray (${CLEAR_TRAY_COST})`; nextBtn.onclick = clearTrayToFloor; }
    document.getElementById('vocabLevelModal')?.classList.add('active');
}

function clearTrayToFloor() {
    if (vocabPileState.coins < CLEAR_TRAY_COST) { showVocabToast(`Need ${CLEAR_TRAY_COST} coins`, 'error'); return; }
    vocabPileState.coins -= CLEAR_TRAY_COST; saveVocabPersistence();
    for (let i = 0; i < vocabPileState.tray.length; i++) {
        const entry = vocabPileState.tray[i];
        if (!entry) continue;
        vocabPileState.tray[i] = null;
        const floorObj = vocabPileState.floorItems.find(f => f.id === entry.id);
        if (floorObj) floorObj.placed = false;
    }
    vocabPileState.isLevelOver = false;
    document.getElementById('vocabLevelModal')?.classList.remove('active');
    renderHoldingTray(); renderMessyFloorPile(false); refreshOcclusionStates(); updateTopHUD();
    showVocabToast('Tray returned to room!', 'success');
}

function completeCurrentPileLevel() {
    vocabPileState.isLevelOver = true;
    const currentRoom = getCurrentRoom();
    if (!vocabPileState.clearedLocations.includes(currentRoom.id)) {
        vocabPileState.clearedLocations.push(currentRoom.id);
    }

    const bonusCoins = LEVEL_COMPLETE_COINS + vocabPileState.level * 5;
    vocabPileState.coins += bonusCoins;
    vocabPileState.sessionXP += 15;
    addXP(15);
    if (vocabPileState.level + 1 > vocabPileState.maxUnlockedLevel) vocabPileState.maxUnlockedLevel = vocabPileState.level + 1;
    saveVocabPersistence();

    const nextIdx = Math.min(vocabPileState.locationIndex + 1, ROOM_LOCATIONS.length - 1);
    const nextRoom = ROOM_LOCATIONS[nextIdx];
    const unlockedNew = nextIdx !== vocabPileState.locationIndex;
    playSound('levelup'); createConfetti();

    document.getElementById('vocabLevelModalTitle').textContent = `🎉 ${currentRoom.jpLabel} Clear!`;
    document.getElementById('vocabLevelStars').textContent = '⭐⭐⭐';
    document.getElementById('vocabLevelStats').textContent = unlockedNew
        ? `Bonus +${bonusCoins} coins • Unlocked: ${nextRoom.jpLabel} (${nextRoom.label})!`
        : `Bonus +${bonusCoins} coins • All locations cleared!`;
    const secBtn = document.getElementById('vocabSecondaryModalBtn');
    if (secBtn) { secBtn.textContent = 'Save & Exit'; secBtn.onclick = finishVocabSortSession; }
    const nextBtn = document.getElementById('vocabNextLevelBtn');
    if (nextBtn) {
        nextBtn.textContent = unlockedNew ? `Next: ${nextRoom.label} →` : 'Play Again ↻';
        nextBtn.onclick = () => setupPileLevel(vocabPileState.level + 1, !unlockedNew);
    }
    updateTopHUD();
    document.getElementById('vocabLevelModal')?.classList.add('active');
}

function finishVocabSortSession() {
    cancelSpeechSafe();
    document.getElementById('vocabLevelModal')?.classList.remove('active');
    document.getElementById('vocabSettingsModal')?.classList.remove('active');
    userProgress.totalAnswers += vocabPileState.correctPicks;
    userProgress.correctTotal += vocabPileState.correctPicks;
    userProgress.longestStreak = Math.max(userProgress.longestStreak, vocabPileState.bestSessionStreak);
    userProgress.bestScore = Math.max(userProgress.bestScore, vocabPileState.score);
    const today = new Date().toDateString();
    if (!userProgress.studyDays.includes(today)) userProgress.studyDays.push(today);
    const room = getCurrentRoom();
    userProgress.practiceHistory.unshift({
        date: new Date().toISOString(), mode: `room-${room.id}-lv${vocabPileState.level}`,
        score: vocabPileState.score, accuracy: vocabPileState.correctPicks > 0 ? 100 : 0, xp: vocabPileState.sessionXP
    });
    userProgress.practiceHistory = userProgress.practiceHistory.slice(0, 10);
    saveProgress();
    document.getElementById('summaryScore').textContent = vocabPileState.score;
    document.getElementById('summaryAccuracy').textContent = vocabPileState.correctPicks > 0 ? '100%' : '0%';
    document.getElementById('summaryXP').textContent = `+${vocabPileState.sessionXP}`;
    document.getElementById('summaryStreak').textContent = vocabPileState.bestSessionStreak;
    document.getElementById('modalTitle').textContent = '🎉 Room Sorted!';
    document.getElementById('modalSubtitle').textContent = `Level ${vocabPileState.level} — Collected ${vocabPileState.correctPicks} words!`;
    createConfetti();
    document.getElementById('summaryModal')?.classList.add('active');
}

function exitVocabSortGame() {
    cancelSpeechSafe();
    document.getElementById('vocabLevelModal')?.classList.remove('active');
    document.getElementById('vocabSettingsModal')?.classList.remove('active');
    if (vocabPileState.correctPicks === 0) { showScreen('menuScreen'); return; }
    finishVocabSortSession();
}
