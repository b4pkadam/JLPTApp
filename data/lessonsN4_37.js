/**
 * JLPT N4 Structured Lesson — Lesson 37 (第37課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 62 Kotoba (ALL Minna no Nihongo II Lesson 37 verbs with ます + dict + passive cue, materials, roles, objects, events & expressions)
 *  - 8 Grammar Patterns (Passive conjugation table, Direct passive, Indirect/Possessive/Suffering passive, Event/Impersonal passive, 〜によって creators, から vs で materials, Master に/によって/から/で comparison, key L37 collocations)
 *  - 10 Example Sentences (Reibun)
 *  - Full 12-line Kaiwa (Dialogue — 散々な一日と世界遺産 / A tough unlucky day & world-famous architecture)
 *  - BIG Renshuu A (7 transformation groups) / B (18 full sentences) / C (5 dialogues) + Quick Reference Card
 *  - Rich Game Pack (158 playable rounds!):
 *      · 62 Speed Match (all kotoba)
 *      · 24 BIG Interactive Renshuu (れんしゅう) Practice questions
 *      · 18 Particle & Grammar Fill-in prompts (tagged kind: 'particle' | 'grammar')
 *      · 16 Sentence Builder prompts
 *      · 16 Kanji → Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
 *      · 11 Listening (聴解) audio-only comprehension prompts
 *      · 11 Roleplay Reply prompts (with optReadings & optEn)
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[37] = {
    id: 37,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Passive Voice & World Facts',
    titleJp: '受身形（〜られる・〜によって）',
    summary: 'Complete Lesson 37: passive form (受身形) conjugations, direct & suffering/possessive passive, event/fact passive, 〜によって (created by), 〜から vs 〜で (materials), 62 kotoba, 24 BIG Renshuu drills & kanji-to-hiragana choice quiz.',
    vocab: [
        // ===== Verbs (polite ます + dict + passive form!) =====
        { cat: 'Verbs', jp: 'ほめます', reading: 'ほめます', en: 'praise', pos: 'verb', polite: 'ほめます', dict: 'ほめる · G2 → ほめられる' },
        { cat: 'Verbs', jp: 'しかります', reading: 'しかります', en: 'scold', pos: 'verb', polite: 'しかります', dict: 'しかる · G1 → しかられる' },
        { cat: 'Verbs', jp: 'さそいます', reading: 'さそいます', en: 'invite (to join)', pos: 'verb', polite: 'さそいます', dict: 'さそう · G1 → さそわれる' },
        { cat: 'Verbs', jp: '起こします', reading: 'おこします', en: 'wake (someone) up', pos: 'verb', polite: '起こします', dict: '起こす · G1 → 起こされる' },
        { cat: 'Verbs', jp: '招待します', reading: 'しょうたいします', en: 'invite (formally)', pos: 'verb', polite: '招待します', dict: '招待する · G3 → 招待される' },
        { cat: 'Verbs', jp: 'たのみます', reading: 'たのみます', en: 'ask / request', pos: 'verb', polite: 'たのみます', dict: 'たのむ · G1 → たのまれる' },
        { cat: 'Verbs', jp: '注意します', reading: 'ちゅういします', en: 'warn / advise / caution', pos: 'verb', polite: '注意します', dict: '注意する · G3 → 注意される' },
        { cat: 'Verbs', jp: 'とります', reading: 'とります', en: 'steal / rob / take', pos: 'verb', polite: 'とります', dict: 'とる · G1 → とられる' },
        { cat: 'Verbs', jp: 'ふみます', reading: 'ふみます', en: 'step on (a foot)', pos: 'verb', polite: 'ふみます', dict: 'ふむ · G1 → ふまれる' },
        { cat: 'Verbs', jp: 'こわします', reading: 'こわします', en: 'break / destroy (tr.)', pos: 'verb', polite: 'こわします', dict: 'こわす · G1 → こわされる' },
        { cat: 'Verbs', jp: 'よごします', reading: 'よごします', en: 'make dirty / stain (tr.)', pos: 'verb', polite: 'よごします', dict: 'よごす · G1 → よごされる' },
        { cat: 'Verbs', jp: 'かみます', reading: 'かみます', en: 'bite', pos: 'verb', polite: 'かみます', dict: 'かむ · G1 → かまれる' },
        { cat: 'Verbs', jp: '行います', reading: 'おこないます', en: 'hold / carry out (an event)', pos: 'verb', polite: '行います', dict: '行う · G1 → 行われる' },
        { cat: 'Verbs', jp: '輸出します', reading: 'ゆしゅつします', en: 'export', pos: 'verb', polite: '輸出します', dict: '輸出する · G3 → 輸出される' },
        { cat: 'Verbs', jp: '輸入します', reading: 'ゆにゅうします', en: 'import', pos: 'verb', polite: '輸入します', dict: '輸入する · G3 → 輸入される' },
        { cat: 'Verbs', jp: '翻訳します', reading: 'ほんやくします', en: 'translate (written text)', pos: 'verb', polite: '翻訳します', dict: '翻訳する · G3 → 翻訳される' },
        { cat: 'Verbs', jp: '発明します', reading: 'はつめいします', en: 'invent', pos: 'verb', polite: '発明します', dict: '発明する · G3 → 発明される' },
        { cat: 'Verbs', jp: '発見します', reading: 'はっけんします', en: 'discover', pos: 'verb', polite: '発見します', dict: '発見する · G3 → 発見される' },
        { cat: 'Verbs', jp: '設計します', reading: 'せっけいします', en: 'design (building / machine)', pos: 'verb', polite: '設計します', dict: '設計する · G3 → 設計される' },
        { cat: 'Verbs', jp: '埋め立てます', reading: 'うめたてます', en: 'reclaim (land from sea)', pos: 'verb', polite: '埋め立てます', dict: '埋め立てる · G2 → 埋め立てられる' },
        { cat: 'Verbs', jp: '建てます', reading: 'たてます', en: 'build / construct', pos: 'verb', polite: '建てます', dict: '建てる · G2 → 建てられる' },
        { cat: 'Verbs', jp: '使います', reading: 'つかいます', en: 'use', pos: 'verb', polite: '使います', dict: '使う · G1 → 使われる' },

        // ===== People, Roles & Characters =====
        { cat: 'People & Roles', jp: 'どろぼう', reading: 'どろぼう', en: 'thief / burglar', pos: 'noun' },
        { cat: 'People & Roles', jp: 'けいかん', reading: 'けいかん', en: 'police officer', pos: 'noun' },
        { cat: 'People & Roles', jp: '建築家', reading: 'けんちくか', en: 'architect', pos: 'noun' },
        { cat: 'People & Roles', jp: '科学者', reading: 'かがくしゃ', en: 'scientist', pos: 'noun' },
        { cat: 'People & Roles', jp: '部長', reading: 'ぶちょう', en: 'department manager', pos: 'noun' },
        { cat: 'People & Roles', jp: '課長', reading: 'かちょう', en: 'section manager', pos: 'noun' },
        { cat: 'People & Roles', jp: '先生', reading: 'せんせい', en: 'teacher', pos: 'noun' },
        { cat: 'People & Roles', jp: '犬', reading: 'いぬ', en: 'dog', pos: 'noun' },

        // ===== Materials, Industry & Society =====
        { cat: 'Materials & Society', jp: '米', reading: 'こめ', en: 'rice (uncooked)', pos: 'noun' },
        { cat: 'Materials & Society', jp: '麦', reading: 'むぎ', en: 'wheat / barley', pos: 'noun' },
        { cat: 'Materials & Society', jp: '石油', reading: 'せきゆ', en: 'oil / petroleum', pos: 'noun' },
        { cat: 'Materials & Society', jp: '原料', reading: 'げんりょう', en: 'raw material', pos: 'noun' },
        { cat: 'Materials & Society', jp: '製品', reading: 'せいひん', en: 'manufactured product', pos: 'noun' },
        { cat: 'Materials & Society', jp: '技術', reading: 'ぎじゅつ', en: 'technology / technique', pos: 'noun' },
        { cat: 'Materials & Society', jp: '歴史', reading: 'れきし', en: 'history', pos: 'noun' },
        { cat: 'Materials & Society', jp: '工場', reading: 'こうじょう', en: 'factory', pos: 'noun' },
        { cat: 'Materials & Society', jp: '会議', reading: 'かいぎ', en: 'conference / meeting', pos: 'noun' },
        { cat: 'Materials & Society', jp: 'オリンピック', reading: 'おりんぴっく', en: 'the Olympics', pos: 'noun' },

        // ===== Places, Objects & Culture =====
        { cat: 'Places & Objects', jp: '建物', reading: 'たてもの', en: 'building', pos: 'noun' },
        { cat: 'Places & Objects', jp: '橋', reading: 'はし', en: 'bridge', pos: 'noun' },
        { cat: 'Places & Objects', jp: '漫画', reading: 'まんが', en: 'comic / manga', pos: 'noun' },
        { cat: 'Places & Objects', jp: '小説', reading: 'しょうせつ', en: 'novel', pos: 'noun' },
        { cat: 'Places & Objects', jp: '手紙', reading: 'てがみ', en: 'letter', pos: 'noun' },
        { cat: 'Places & Objects', jp: '言葉', reading: 'ことば', en: 'word / language', pos: 'noun' },
        { cat: 'Places & Objects', jp: 'デート', reading: 'でーと', en: 'date (romantic)', pos: 'noun' },
        { cat: 'Places & Objects', jp: '泥', reading: 'どろ', en: 'mud', pos: 'noun' },
        { cat: 'Places & Objects', jp: '足', reading: 'あし', en: 'foot / leg', pos: 'noun' },
        { cat: 'Places & Objects', jp: '財布', reading: 'さいふ', en: 'wallet', pos: 'noun' },
        { cat: 'Places & Objects', jp: 'カメラ', reading: 'かめら', en: 'camera', pos: 'noun' },
        { cat: 'Places & Objects', jp: '雨', reading: 'あめ', en: 'rain', pos: 'noun' },

        // ===== World & Expressions =====
        { cat: 'World & Expressions', jp: '世界', reading: 'せかい', en: 'world', pos: 'noun' },
        { cat: 'World & Expressions', jp: '世界中', reading: 'せかいじゅう', en: 'all over the world', pos: 'noun' },
        { cat: 'World & Expressions', jp: '国', reading: 'くに', en: 'country', pos: 'noun' },
        { cat: 'World & Expressions', jp: '有名', reading: 'ゆうめい', en: 'famous', pos: 'な-adj' },
        { cat: 'World & Expressions', jp: '〜中', reading: '〜じゅう', en: 'all over / throughout ~', pos: 'suffix' },
        { cat: 'World & Expressions', jp: '〜によって', reading: '〜によって', en: 'by (creator / inventor)', pos: 'grammar' },
        { cat: 'World & Expressions', jp: 'よかったですね', reading: 'よかったですね', en: 'that’s great! / lucky you!', pos: 'phrase' },
        { cat: 'World & Expressions', jp: '書きます', reading: 'かきます', en: 'write', pos: 'verb', polite: '書きます', dict: '書く · G1 → 書かれる' },
        { cat: 'World & Expressions', jp: '起こります', reading: 'おこります', en: 'happen / occur (int.)', pos: 'verb', polite: '起こります', dict: '起こる · G1 int.' },
        { cat: 'World & Expressions', jp: '作ります', reading: 'つくります', en: 'make / manufacture', pos: 'verb', polite: '作ります', dict: '作る · G1 → 作られる' }
    ],

    grammar: [
        {
            pattern: '受身形 (Passive Form Conjugation Table)',
            meaning: 'How to form the passive verb (Group 1, Group 2, Group 3)',
            formula: 'G1: a-line + れる (う→われる!) ｜ G2: ます→られる ｜ G3: される・来られる(こられる)',
            note: 'BIG G1 TRAP: Verbs ending in う change to わ (NOT あ!): さそう → さそわれる, つかう → つかわれる, いう → いわれる! Passive verbs ALL conjugate like G2 (ます・ない・て・た).',
            table: [
                { type: 'G1 (u-verb)', plain: 'しかる / ふむ / こわす', form: 'しかられる / ふまれる / こわされる' },
                { type: 'G1 (う → わ!)', plain: 'さそう / 使う / 行う', form: 'さそわれる / 使われる / 行われる' },
                { type: 'G2 (ru-verb)', plain: 'ほめる / 食べる / 建てる', form: 'ほめられる / 食べられる / 建てられる' },
                { type: 'G3 (irreg.)', plain: 'する / 来る (くる)', form: 'される / 来られる (こられる)' }
            ],
            examples: [
                { jp: '私は先生にほめられました。', reading: 'わたしはせんせいにほめられました。', en: 'I was praised by my teacher.' },
                { jp: '友達に映画にさそわれました。', reading: 'ともだちにえいがにさそわれました。', en: 'I was invited to a movie by a friend.' }
            ]
        },
        {
            pattern: 'Direct Passive: [Person 1] は [Person 2] に V passive',
            meaning: 'Person 1 directly receives an action from Person 2',
            formula: '[Receiver は] + [Doer に] + [V passive]',
            note: 'Used for praise, scolding, inviting, asking, warning, or being bitten/stepped on directly!',
            examples: [
                { jp: '私は課長に何度も注意されました。', reading: 'わたしはかちょうになんどもちゅういされました。', en: 'I was warned many times by the section manager.' },
                { jp: '山田さんは結婚式に招待されました。', reading: 'やまださんはけっこんしきにしょうたいされました。', en: 'Mr. Yamada was invited to the wedding.' }
            ]
        },
        {
            pattern: 'Possessive / Indirect Passive (迷惑の受身 — Suffering!)',
            meaning: 'Someone did something to your possession (or an annoying event affected you!)',
            formula: '[Owner は] + [Doer に] + [Possession を] + [V passive]   ｜   [Victim は] 雨に 降られました',
            note: 'Super Japanese pattern! Unlike English, you can even make INTRANSITIVE verbs passive when affected negatively: 私は雨に降られました (I got caught in the rain!), 子どもに泣かれました!',
            examples: [
                { jp: '私は満員電車で男の人に足をふまれました。', reading: 'わたしはまんいんでんしゃでおとこのひとにあしをふまれました。', en: 'I had my foot stepped on by a man on the crowded train.' },
                { jp: '弟に大切なカメラをこわされました。', reading: 'おとうとにたいせつなかめらをこわされました。', en: 'My little brother broke my precious camera (on me).' },
                { jp: '帰り道で急に雨に降られました。', reading: 'かえりみちできゅうにあめにふられました。', en: 'On the way home I suddenly got caught in the rain.' }
            ]
        },
        {
            pattern: 'Impersonal / Event Passive: [Thing / Event] が V passive',
            meaning: 'State objective facts, news, events, exports, or global usage (doer is unimportant)',
            formula: '[Event / Thing は・が] + [Place で] + [V passive]',
            note: 'Very common in news and articles! Use で for the location where an event is held or something is made/used.',
            examples: [
                { jp: '来年、東京で国際会議が行われます。', reading: 'らいねん、とうきょうでこくさいかいぎがおこなわれます。', en: 'An international conference will be held in Tokyo next year.' },
                { jp: '日本の漫画は世界中で読まれています。', reading: 'にほんのまんがはせかいじゅうでよまれています。', en: 'Japanese manga are read all over the world.' },
                { jp: 'この製品はたくさんの国へ輸出されています。', reading: 'このせいひんはたくさんのくにへゆしゅつされています。', en: 'This product is exported to many countries.' }
            ]
        },
        {
            pattern: '[Creation] は [Creator] によって V passive',
            meaning: '“Was created / written / invented / discovered / designed by ~”',
            formula: '[Work / Discovery は] + [Creator によって] + [発明・発見・設計・書かれる・建てられる]',
            note: 'BIG N4 TRAP: Use によって ONLY for creators, authors, inventors, scientists, and architects! Do NOT use によって for everyday actions like praise/scold (use に!).',
            examples: [
                { jp: 'この橋は有名な建築家によって設計されました。', reading: 'このはしはゆうめいなけんちくかによってせっけいされました。', en: 'This bridge was designed by a famous architect.' },
                { jp: '電話はベルによって発明されました。', reading: 'でんわはべるによってはつめいされました。', en: 'The telephone was invented by Bell.' },
                { jp: 'この小説は多くの言語に翻訳されています。', reading: 'このしょうせつはおおくのげんごにほんやくされています。', en: 'This novel has been translated into many languages.' }
            ]
        },
        {
            pattern: 'Materials: N から 作られます vs N で 作られます',
            meaning: 'Two ways to say “is made from / made of”',
            formula: 'Transformed / hidden material → から   ｜   Visible physical material → で',
            note: 'You cannot easily see wheat in beer or rice in sake → から! You CAN clearly see wood in a desk → で!',
            table: [
                { type: '〜から (from)', plain: '日本酒は米から作られます', form: 'Chemically/completely transformed' },
                { type: '〜から (from)', plain: 'プラスチックは石油から作られます', form: 'Raw material (原料)' },
                { type: '〜で (of)', plain: '机は木で作られます', form: 'Material stays clearly visible' },
                { type: '〜で (of)', plain: 'この建物は石で作られました', form: 'Physical material visible' }
            ],
            examples: [
                { jp: 'パンは麦から作られます。', reading: 'ぱんはむぎからつくられます。', en: 'Bread is made from wheat.' }
            ]
        },
        {
            pattern: 'Master Contrast: に vs によって vs から vs で',
            meaning: 'Never mix up passive particles on JLPT N4!',
            formula: 'Doer (に) ｜ Creator (によって) ｜ Raw Material (から) ｜ Visible Material / Place (で)',
            note: 'Quick check: Is it a person praising/scolding/stepping? → に! Is it an author/inventor/architect? → によって! Is it a transformed ingredient? → から!',
            table: [
                { type: 'に', plain: '先生にほめられました / 雨に降られました', form: 'Action doer / weather' },
                { type: 'によって', plain: '有名な建築家によって設計されました', form: 'Creator / inventor / author' },
                { type: 'から', plain: 'ビールは麦から作られます', form: 'Transformed raw material' },
                { type: 'で', plain: '東京でオリンピックが行われます', form: 'Location / visible material' }
            ],
            examples: [
                { jp: 'よかったですね！', reading: 'よかったですね！', en: 'That’s great / lucky you! (warm reply to good news!)' }
            ]
        },
        {
            pattern: 'Key L37 Collocations & 〜中 (All Over)',
            meaning: '世界中 · 日本中 · 会社中 · 雨に降られる · 足をふまれる',
            formula: '[Place] + 中 (じゅう) = throughout / all over [Place]',
            note: 'Watch the reading! When it means “all over a place” it’s 〜じゅう (世界中 = せかいじゅう, 日本中 = にほんじゅう)!',
            examples: [
                { jp: '日本語の言葉が世界中で使われています。', reading: 'にほんごのことばがせかいじゅうでつかわれています。', en: 'Japanese words are used all over the world.' }
            ]
        }
    ],

    sentences: [
        { jp: '私は先生にほめられました。', reading: 'わたしはせんせいにほめられました。', en: 'I was praised by my teacher.' },
        { jp: '電車で男の人に足をふまれました。', reading: 'でんしゃでおとこのひとにあしをふまれました。', en: 'I had my foot stepped on by a man on the train.' },
        { jp: 'どろぼうに財布をとられました。', reading: 'どろぼうにさいふをとられました。', en: 'My wallet was stolen by a thief.' },
        { jp: '帰り道で雨に降られました。', reading: 'かえりみちであめにふられました。', en: 'I got caught in the rain on the way home.' },
        { jp: '来年、東京で会議が行われます。', reading: 'らいねん、とうきょうでかいぎがおこなわれます。', en: 'A conference will be held in Tokyo next year.' },
        { jp: 'この橋は有名な建築家によって設計されました。', reading: 'このはしはゆうめいなけんちくかによってせっけいされました。', en: 'This bridge was designed by a famous architect.' },
        { jp: 'ビールは麦から作られます。', reading: 'びーるはむぎからつくられます。', en: 'Beer is made from barley.' },
        { jp: 'この机は木で作られています。', reading: 'このつくえはきでつくられています。', en: 'This desk is made of wood.' },
        { jp: '日本の漫画は世界中で読まれています。', reading: 'にほんのまんがはせかいじゅうでよまれています。', en: 'Japanese manga are read all over the world.' },
        { jp: '弟に大事なカメラをこわされました。', reading: 'おとうとにだいじなかめらをこわされました。', en: 'My little brother broke my important camera.' }
    ],

    dialogue: {
        title: 'Kaiwa: What a Day! & Famous Architecture (大変な一日・建築)',
        lines: [
            { speaker: 'A', jp: 'どうしたんですか。なんだか疲れているみたいですね。', reading: 'どうしたんですか。なんだかつかれているみたいですね。', en: 'What happened? You look kind of exhausted.' },
            { speaker: 'B', jp: '聞いてくださいよ。昨日は本当に大変だったんです。', reading: 'きいてくださいよ。きのうはほんとうにたいへんだったんです。', en: 'Listen to this. Yesterday was seriously awful.' },
            { speaker: 'A', jp: 'ええ、何かあったんですか。', reading: 'ええ、なにかあったんですか。', en: 'Oh no, did something happen?' },
            { speaker: 'B', jp: 'まず、朝、電車で足をふまれて、白い靴を泥でよごされました。', reading: 'まず、あさ、でんしゃであしをふまれて、しろいくつをどろでよごされました。', en: 'First, on the train this morning my foot got stepped on and my white shoes were dirtied with mud.' },
            { speaker: 'A', jp: 'わあ、それはかわいそうに。', reading: 'わあ、それはかわいそうに。', en: 'Whoa, I feel so sorry for you.' },
            { speaker: 'B', jp: 'それで、会社に着いたら遅刻して課長にしかられました。', reading: 'それで、かいしゃについたらちこくしてかちょうにしかられました。', en: 'Then when I got to work, I was late and got scolded by the section manager.' },
            { speaker: 'A', jp: 'ついてない日でしたね…。', reading: 'ついてないひでしたね…。', en: 'What an unlucky day…' },
            { speaker: 'B', jp: 'さらに帰り道で急に雨に降られて、犬にまで足をかまれそうになりました！', reading: 'さらにかえりみちできゅうにあめにふられて、いぬにまであしをかまれそうになりました！', en: 'On top of that, I got caught in the rain on the way home and nearly got bitten by a dog!' },
            { speaker: 'A', jp: 'えっ、けがはなかったですか。', reading: 'えっ、けがはなかったですか。', en: 'What?! You weren’t hurt, were you?' },
            { speaker: 'B', jp: 'ええ、大丈夫でした。あ、でも今日、部長に新しい設計をほめられたんですよ！', reading: 'ええ、だいじょうぶでした。あ、でもきょう、ぶちょうにあたらしいせっけいをほめられたんですよ！', en: 'Yes, I’m fine. Oh, and today the manager actually praised my new design!' },
            { speaker: 'A', jp: 'それはよかったですね！その建物は有名になりますよ。', reading: 'それはよかったですね！そのたてものはゆうめいになりますよ。', en: 'That’s great! That building is going to become famous!' },
            { speaker: 'B', jp: 'ありがとう！世界中で知られるように頑張ります。', reading: 'ありがとう！せかいじゅうでしられるようにがんばります。', en: 'Thanks! I’ll work hard so it becomes known all over the world.' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · G1 Passive (a-line + れる)', items: [
                { jp: 'しかります → しかられます', reading: 'しかります → しかられます', en: 'scold → be scolded' },
                { jp: 'ふみます → ふまれます', reading: 'ふみます → ふまれます', en: 'step on → be stepped on' },
                { jp: 'とります → とられます', reading: 'とります → とられます', en: 'steal → be stolen' },
                { jp: 'こわします → こわされます', reading: 'こわします → こわされます', en: 'break → be broken' }
            ]},
            { title: 'A-2 · G1 Trap (う → われる!)', items: [
                { jp: 'さそいます → さそわれます', reading: 'さそいます → さそわれます', en: 'invite → be invited (NOT あれる!)' },
                { jp: '使います → 使われます', reading: 'つかいます → つかわれます', en: 'use → be used' },
                { jp: '行います → 行われます', reading: 'おこないます → おこなわれます', en: 'hold → be held' },
                { jp: '言います → 言われます', reading: 'いいます → いわれます', en: 'say → be told' }
            ]},
            { title: 'A-3 · G2 & G3 Passive (られる / される / 来られる)', items: [
                { jp: 'ほめます → ほめられます', reading: 'ほめます → ほめられます', en: 'praise → be praised' },
                { jp: '建てます → 建てられます', reading: 'たてます → たてられます', en: 'build → be built' },
                { jp: '招待します → 招待されます', reading: 'しょうたいします → しょうたいされます', en: 'invite → be invited (G3)' },
                { jp: '来ます → 来られます（こられます）', reading: 'きます → こられます', en: 'come → be come (irregular!)' }
            ]},
            { title: 'A-4 · Direct Passive (〜に V passive)', items: [
                { jp: '私は先生にほめられました。', reading: 'わたしはせんせいにほめられました。', en: 'I was praised by the teacher.' },
                { jp: '私は課長にしかられました。', reading: 'わたしはかちょうにしかられました。', en: 'I was scolded by the section manager.' },
                { jp: '友達にパーティーにさそわれました。', reading: 'ともだちにぱーてぃーにさそわれました。', en: 'I was invited to a party by a friend.' }
            ]},
            { title: 'A-5 · Possessive & Suffering Passive', items: [
                { jp: '私は弟にカメラをこわされました。', reading: 'わたしはおとうとにかめらをこわされました。', en: 'My little brother broke my camera.' },
                { jp: '私はどろぼうに財布をとられました。', reading: 'わたしはどろぼうにさいふをとられました。', en: 'My wallet was stolen by a thief.' },
                { jp: '私は雨に降られました。', reading: 'わたしはあめにふられました。', en: 'I got caught in the rain.' }
            ]},
            { title: 'A-6 · Creations with 〜によって', items: [
                { jp: 'この橋は有名な建築家によって設計されました。', reading: 'このはしはゆうめいなけんちくかによってせっけいされました。', en: 'This bridge was designed by a famous architect.' },
                { jp: '新しい星が科学者によって発見されました。', reading: 'あたらしいほしがかがくしゃによってはっけんされました。', en: 'A new star was discovered by a scientist.' },
                { jp: 'この小説は世界中で翻訳されています。', reading: 'このしょうせつはせかいじゅうでほんやくされています。', en: 'This novel has been translated all over the world.' }
            ]},
            { title: 'A-7 · Materials: 〜から vs 〜で', items: [
                { jp: '日本酒は米から作られます。', reading: 'にほんしゅはこめからつくられます。', en: 'Sake is made from rice (transformed).' },
                { jp: 'プラスチックは石油から作られます。', reading: 'ぷらすちっくはせきゆからつくられます。', en: 'Plastic is made from petroleum.' },
                { jp: 'この机は木で作られます。', reading: 'このつくえはきでつくられます。', en: 'This desk is made of wood (visible).' }
            ]}
        ],
        b: [
            { jp: '私は試験でいい点を取って、先生にほめられました。', reading: 'わたしはしけんでいいてんをとって、せんせいにほめられました。', en: 'I got a good score on the exam and was praised by the teacher.' },
            { jp: '昨日、大事な仕事に遅れて部長に注意されました。', reading: 'きのう、だいじなしごとにおくれてぶちょうにちゅういされました。', en: 'Yesterday I was late for important work and warned by the manager.' },
            { jp: '週末、同僚にドライブにさそわれました。', reading: 'しゅうまつ、どうりょうにどらいぶにさそわれました。', en: 'On the weekend, I was invited on a drive by a coworker.' },
            { jp: '朝六時に母に起こされました。', reading: 'あさろくじにははにおこされました。', en: 'I was woken up by my mother at 6 a.m.' },
            { jp: 'バスで寝ていたら、だれかに財布をとられました。', reading: 'ばすでねていたら、だれかにさいふをとられました。', en: 'While sleeping on the bus, someone stole my wallet.' },
            { jp: '公園で遊んでいたとき、犬に手をかまれました。', reading: 'こうえんであそんでいたとき、いぬにてをかまれました。', en: 'While playing in the park, a dog bit my hand.' },
            { jp: '雨の日に車に泥をかけられて、服をよごされました。', reading: 'あめのひにくるまにどろをかけられて、ふくをよごされました。', en: 'On a rainy day a car splashed mud and got my clothes dirty.' },
            { jp: 'デートの帰りに急に雨に降られてしまいました。', reading: 'でーとのかえりにきゅうにあめにふられてしまいました。', en: 'On the way back from my date, I suddenly got caught in the rain.' },
            { jp: 'けいかんに道をたずねられて、少しびっくりしました。', reading: 'けいかんにみちをたずねられて、すこしびっくりしました。', en: 'I was a little surprised when a police officer asked me for directions.' },
            { jp: '四年ごとにオリンピックが行われます。', reading: 'よねんごとにおりんぴっくがおこなわれます。', en: 'The Olympics are held every four years.' },
            { jp: 'この工場で作られた製品は世界へ輸出されています。', reading: 'このこうじょうでつくられたせいひんはせかいへゆしゅつされています。', en: 'Products made in this factory are exported to the world.' },
            { jp: '日本は外国からたくさんの石油を輸入しています。', reading: 'にほんはがいこくからたくさんのせきゆをゆにゅうしています。', en: 'Japan imports a lot of petroleum from foreign countries.' },
            { jp: 'この古い建物は有名な建築家によって設計されました。', reading: 'このふるいたてものはゆうめいなけんちくかによってせっけいされました。', en: 'This old building was designed by a famous architect.' },
            { jp: '新しい薬が日本の科学者によって発明されました。', reading: 'あたらしいくすりがにほんのかがくしゃによってはつめいされました。', en: 'A new medicine was invented by a Japanese scientist.' },
            { jp: 'この海を埋め立てて、大きな空港が建てられました。', reading: 'このうみをうめたてて、おおきなくうこうがたてられました。', en: 'By reclaiming this sea, a big airport was built.' },
            { jp: 'この小説は三十以上の国の言葉に翻訳されています。', reading: 'このしょうせつはさんじゅういじょうのくにのことばにほんやくされています。', en: 'This novel has been translated into more than 30 languages.' },
            { jp: 'パンは麦から作られますが、もちは米から作られます。', reading: 'ぱんはむぎからつくられますが、もちはこめからつくられます。', en: 'Bread is made from wheat, while mochi is made from rice.' },
            { jp: 'この島には面白い歴史があるので、世界中から人が来ます。', reading: 'このしまにはおもしろいれきしがあるので、せかいじゅうからひとがきます。', en: 'This island has an interesting history, so people come from all over the world.' }
        ],
        c: [
            {
                title: 'C-1 · Sharing Good News (よかったですね)',
                lines: [
                    { speaker: 'A', jp: '今日、部長に新しい設計をほめられました！', reading: 'きょう、ぶちょうにあたらしいせっけいをほめられました！', en: 'Today the department manager praised my new design!' },
                    { speaker: 'B', jp: 'わあ、それはよかったですね！', reading: 'わあ、それはよかったですね！', en: 'Wow, that’s wonderful!' }
                ]
            },
            {
                title: 'C-2 · Unlucky Morning (迷惑の受身)',
                lines: [
                    { speaker: 'A', jp: 'どうしたんですか。服が汚れていますね。', reading: 'どうしたんですか。ふくがよごれていますね。', en: 'What happened? Your clothes are dirty.' },
                    { speaker: 'B', jp: 'ええ、通る車に泥でよごされたんです。', reading: 'ええ、とおるくるまにどろでよごされたんです。', en: 'Yeah, a passing car splashed mud on me and dirtied them.' }
                ]
            },
            {
                title: 'C-3 · Famous Creations (〜によって)',
                lines: [
                    { speaker: 'A', jp: 'この橋はだれによって設計されたんですか。', reading: 'このはしはだれによってせっけいされたんですか。', en: 'Who was this bridge designed by?' },
                    { speaker: 'B', jp: '百年前に有名な建築家によって設計されました。', reading: 'ひゃくねんまえにゆうめいなけんちくかによってせっけいされました。', en: 'It was designed a hundred years ago by a famous architect.' }
                ]
            },
            {
                title: 'C-4 · Raw Materials (から vs で)',
                lines: [
                    { speaker: 'A', jp: '日本酒は何から作られますか。', reading: 'にほんしゅはなにからつくられますか。', en: 'What is Japanese sake made from?' },
                    { speaker: 'B', jp: '米から作られます。ビールは麦から作られますよ。', reading: 'こめからつくられます。びーるはむぎからつくられますよ。', en: 'It’s made from rice. Beer is made from barley.' }
                ]
            },
            {
                title: 'C-5 · Events Around the World',
                lines: [
                    { speaker: 'A', jp: '次のオリンピックはどこで行われますか。', reading: 'つぎのおりんぴっくはどこでおこなわれますか。', en: 'Where will the next Olympics be held?' },
                    { speaker: 'B', jp: 'まだわかりませんが、世界中で楽しみにされています。', reading: 'まだわかりませんが、せかいじゅうでたのしみにされています。', en: 'I’m not sure yet, but it’s looked forward to all over the world.' }
                ]
            }
        ],
        culture: {
            title: 'Reference: Passive Master Card (L37)',
            items: [
                { icon: '🗣️', jp: '先生にほめられる', reading: 'せんせいにほめられる', en: 'Direct passive — mark the doer with に.' },
                { icon: '☔', jp: '雨に降られる', reading: 'あめにふられる', en: 'Suffering passive — even intransitive verbs work!' },
                { icon: '📷', jp: '弟にカメラをこわされる', reading: 'おとうとにかめらをこわされる', en: 'Possessive passive — owner は, doer に, object を.' },
                { icon: '🏛️', jp: '建築家によって設計される', reading: 'けんちくかによってせっけいされる', en: 'Creator/inventor/author → によって (NOT に!).' },
                { icon: '🌾', jp: '米から作られる', reading: 'こめからつくられる', en: 'Transformed ingredient/raw material → から.' },
                { icon: '🪵', jp: '木で作られる', reading: 'きでつくられる', en: 'Visible physical material / event place → で.' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 18 Particle & Grammar Fill-ins (accurately tagged!)
        particles: [
            { kind: 'particle', before: '私は先生', beforeR: 'わたしはせんせい', after: 'ほめられました。', afterR: 'ほめられました。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'I was praised by the teacher.', explain: 'Mark the doer in direct passive with に!' },
            { kind: 'particle', before: '電車で男の人に足', beforeR: 'でんしゃでおとこのひとにあし', after: 'ふまれました。', afterR: 'ふまれました。', answer: 'を', options: ['を', 'が', 'に', 'で'], en: 'I had my foot stepped on by a man.', explain: 'Possessive passive keeps を on your body part/item!' },
            { kind: 'particle', before: 'どろぼう', beforeR: 'どろぼう', after: '財布をとられました。', afterR: 'さいふをとられました。', answer: 'に', options: ['に', 'を', 'で', 'から'], en: 'My wallet was stolen by a thief.', explain: 'The doer (thief) takes に!' },
            { kind: 'particle', before: '帰り道で雨', beforeR: 'かえりみちであめ', after: '降られました。', afterR: 'ふられました。', answer: 'に', options: ['に', 'が', 'を', 'で'], en: 'I got caught in the rain on the way home.', explain: 'Fixed suffering passive: 雨に降られました!' },
            { kind: 'grammar', before: 'この橋は有名な建築家', beforeR: 'このはしはゆうめいなけんちくか', after: '設計されました。', afterR: 'せっけいされました。', answer: 'によって', options: ['によって', 'から', 'を', 'まで'], en: 'This bridge was designed by a famous architect.', explain: 'Use によって for creators, authors, inventors & architects!' },
            { kind: 'grammar', before: '電話はベル', beforeR: 'でんわはべる', after: '発明されました。', afterR: 'はつめいされました。', answer: 'によって', options: ['によって', 'で', 'から', 'と'], en: 'The telephone was invented by Bell.', explain: 'Inventors take によって in passive sentences.' },
            { kind: 'particle', before: '日本酒は米', beforeR: 'にほんしゅはこめ', after: '作られます。', afterR: 'つくられます。', answer: 'から', options: ['から', 'で', 'に', 'を'], en: 'Sake is made from rice.', explain: 'Transformed raw material (can’t see the rice) → から!' },
            { kind: 'particle', before: 'この机は木', beforeR: 'このつくえはき', after: '作られています。', afterR: 'つくられています。', answer: 'で', options: ['で', 'から', 'に', 'を'], en: 'This desk is made of wood.', explain: 'Visible physical material (you see wood!) → で!' },
            { kind: 'particle', before: '来年、東京', beforeR: 'らいねん、とうきょう', after: '会議が行われます。', afterR: 'かいぎがおこなわれます。', answer: 'で', options: ['で', 'に', 'を', 'から'], en: 'Next year a conference will be held in Tokyo.', explain: 'Event location takes で (東京で行われます)!' },
            { kind: 'particle', before: '日本の漫画は世界', beforeR: 'にほんのまんがはせかい', after: 'で読まれています。', afterR: 'でよまれています。', answer: '中', options: ['中', 'に', 'へ', 'と'], en: 'Japanese manga are read all over the world.', explain: '世界中 (せかいじゅう) = all over the world!' },
            { kind: 'grammar', before: '友達に映画に', beforeR: 'ともだちにえいがに', after: '。', afterR: '。', answer: 'さそわれました', options: ['さそわれました', 'さそあれました', 'さそられました', 'さそされました'], en: 'I was invited to a movie by a friend.', explain: 'G1 う-verb trap: さそう → さそわれる (NOT あれる)!' },
            { kind: 'grammar', before: 'この言葉は世界中で', beforeR: 'このことばはせかいじゅうで', after: '。', afterR: '。', answer: '使われています', options: ['使われています', '使あれています', '使られています', '使されています'], en: 'This word is used all over the world.', explain: '使う → 使われる (う changes to わ + れる)!' },
            { kind: 'grammar', before: '大事なカメラを弟に', beforeR: 'だいじなかめらをおとうとに', after: '。', afterR: '。', answer: 'こわされました', options: ['こわされました', 'こわしられました', 'こわせられました', 'こわされられました'], en: 'My little brother broke my precious camera.', explain: 'G1 す → さ + れる → こわされる!' },
            { kind: 'grammar', before: '部長に何度も', beforeR: 'ぶちょうになんども', after: '。', afterR: '。', answer: '注意されました', options: ['注意されました', '注意しられました', '注意せられました', '注意なられました'], en: 'I was warned many times by the manager.', explain: 'G3 する → される → 注意される!' },
            { kind: 'particle', before: 'オリンピック', beforeR: 'おりんぴっく', after: '四年ごとに行われます。', afterR: 'よねんごとにおこなわれます。', answer: 'は', options: ['は', 'を', 'に', 'で'], en: 'The Olympics are held every four years.', explain: 'Topic of the general fact takes は.' },
            { kind: 'particle', before: 'この小説は多くの言語', beforeR: 'このしょうせつはおおくのげんご', after: '翻訳されています。', afterR: 'ほんやくされています。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'This novel is translated into many languages.', explain: 'Resulting language of 翻訳する takes に!' },
            { kind: 'particle', before: 'プラスチックは石油', beforeR: 'ぷらすちっくはせきゆ', after: '作られます。', afterR: 'つくられます。', answer: 'から', options: ['から', 'で', 'に', 'へ'], en: 'Plastic is made from petroleum.', explain: 'Petroleum is transformed into plastic → から!' },
            { kind: 'particle', before: '弟', beforeR: 'おとうと', after: '足をかまれたわけではなく、犬にかまれました。', afterR: 'あしをかまれたわけではなく、いぬにかまれました。', answer: 'に', options: ['に', 'を', 'で', 'から'], en: 'It wasn’t my brother who bit my leg; a dog bit it.', explain: 'Doer of passive biting takes に.' }
        ],

        // 24 BIG Interactive Renshuu (れんしゅう) Practice Questions!
        renshuu: [
            { tag: '練習A · G1 Passive', prompt: 'しかる (scold) → passive form?', reading: 'しかる', en: 'Conjugate Group 1 verb しかる to passive.', options: ['しかられる', 'しかりられる', 'しかされる', 'しかわれる'], answer: 0, explain: 'G1 rule: る → ら + れる → しかられる!' },
            { tag: '練習A · G1 う-Trap!', prompt: 'さそう (invite) → passive form?', reading: 'さそう', en: 'Watch the famous G1 う-ending trap!', options: ['さそわれる', 'さそあれる', 'さそられる', 'さそされる'], answer: 0, explain: 'Verbs ending in う change to わ (NOT あ!) + れる → さそわれる!' },
            { tag: '練習A · G1 Passive', prompt: 'ふむ (step on) → passive form?', reading: 'ふむ', en: 'Conjugate ふむ to passive.', options: ['ふまれる', 'ふめれる', 'ふもれる', 'ふみれる'], answer: 0, explain: 'G1 む → ま + れる → ふまれる!' },
            { tag: '練習A · G1 Passive', prompt: 'よごす (make dirty) → passive form?', reading: 'よごす', en: 'Conjugate よごす to passive.', options: ['よごされる', 'よごしられる', 'よごせられる', 'よごすられる'], answer: 0, explain: 'G1 す → さ + れる → よごされる!' },
            { tag: '練習A · G1 Passive', prompt: '行う (おこなう, hold event) → passive form?', reading: 'おこなう', en: '“An event is held.”', options: ['行われる (おこなわれる)', '行あれる (おこなあれる)', '行られる (おこなられる)', '行される (おこなされる)'], answer: 0, explain: 'G1 う → わ + れる → 行われる (おこなわれる)!' },
            { tag: '練習A · G2 Passive', prompt: 'ほめる (praise) → passive form?', reading: 'ほめる', en: 'Conjugate Group 2 verb ほめる to passive.', options: ['ほめられる', 'ほまられる', 'ほめれる', 'ほめされる'], answer: 0, explain: 'G2 rule: replace る with られる → ほめられる!' },
            { tag: '練習A · G2 Passive', prompt: '埋め立てる (reclaim land) → passive?', reading: 'うめたてる', en: 'Conjugate G2 埋め立てる to passive.', options: ['埋め立てられる', '埋め立てれる', '埋め立てされる', '埋め立られる'], answer: 0, explain: 'G2: る → られる → 埋め立てられる!' },
            { tag: '練習A · G3 Passive', prompt: '招待する (invite) → passive form?', reading: 'しょうたいする', en: 'Conjugate Group 3 verb to passive.', options: ['招待される', '招待しられる', '招待せられる', '招待なれる'], answer: 0, explain: 'All G3 〜する verbs become 〜される!' },
            { tag: '練習A · G3 Irregular!', prompt: '来る (くる, come) → passive form?', reading: 'くる', en: 'Watch the irregular pronunciation!', options: ['来られる (こられる)', '来られる (きられる)', '来される (くされる)', '来れる (これる)'], answer: 0, explain: 'Irregular G3 passive: 来る (くる) → 来られる (こられる)!' },
            { tag: '練習A · G1 Passive', prompt: 'かむ (bite) → passive form?', reading: 'かむ', en: '“I was bitten by a dog.”', options: ['かまれる', 'かめれる', 'かまられる', 'かみられる'], answer: 0, explain: 'G1 む → ま + れる → かまれる!' },
            { tag: '練習B · Direct Passive', prompt: '先生は私をほめました。 → Passive?', reading: 'わたしはせんせいにほめられました。', en: 'Rewrite from “I” as the subject!', options: ['私は先生にほめられました。', '先生は私にほめられました。', '私は先生をほめられました。', '私は先生によってほめられました。'], answer: 0, explain: 'Receiver becomes は, doer becomes に → 私は先生にほめられました!' },
            { tag: '練習B · Possessive Passive', prompt: '弟が私のカメラをこわしました。 → Passive?', reading: 'わたしはおとうとにかめらをこわされました。', en: 'Express annoyance with passive!', options: ['私は弟にカメラをこわされました。', '私のカメラは弟をこわされました。', '弟は私にカメラをこわされました。', '私はカメラに弟をこわされました。'], answer: 0, explain: 'Owner は + Doer に + Item を + passive verb!' },
            { tag: '練習B · Suffering Passive', prompt: '「帰り道で急に ＿＿＿＿。」', reading: 'かえりみちできゅうにあめにふられました。', en: '“I suddenly got caught in the rain on the way home.”', options: ['雨に降られました', '雨を降られました', '雨が降られました', '雨によって降られました'], answer: 0, explain: 'Suffering passive with weather: 雨に降られました!' },
            { tag: '練習B · に vs によって!', prompt: '「この建物は有名な建築家＿＿設計されました。」', reading: 'このたてものはゆうめいなけんちくかによってせっけいされました。', en: 'Pick the BEST particle for a famous architect/creator.', options: ['によって', 'から', 'を', 'と'], answer: 0, explain: 'For creators, authors, architects & inventors, use によって!' },
            { tag: '練習B · に vs によって Trap!', prompt: 'Which sentence is NATURAL Japanese?', reading: 'わたしはかちょうにしかられました。', en: '“I was scolded by the section manager.”', options: ['私は課長にしかられました。', '私は課長によってしかられました。', '私は課長からしかられました。', '私は課長でしかられました。'], answer: 0, explain: 'Do NOT use によって for everyday actions like scolding/praising — use に!' },
            { tag: '練習B · Material Trap (から vs で)', prompt: '「ビールは麦＿＿作られます。」', reading: 'びーるはむぎからつくられます。', en: 'Beer is made from barley (transformed).', options: ['から (transformed)', 'で (visible)', 'に', 'によって'], answer: 0, explain: 'You cannot see raw barley in beer → use から!' },
            { tag: '練習B · Material Trap (から vs で)', prompt: '「この古い橋は石＿＿作られました。」', reading: 'このふるいはしはいしでつくられました。', en: 'This old bridge is made of stone (visible).', options: ['で (visible)', 'から (transformed)', 'に', 'を'], answer: 0, explain: 'The stone material stays clearly visible → use で!' },
            { tag: '練習B · Import vs Export', prompt: '外国へ製品を売ること ＝ ＿＿＿＿?', reading: 'ゆしゅつ', en: 'What is “to sell/send products to foreign countries”?', options: ['輸出します (ゆしゅつ)', '輸入します (ゆにゅう)', '翻訳します (ほんやく)', '発見します (はっけん)'], answer: 0, explain: '輸出 (export, 出=go out) ↔ 輸入 (import, 入=come in)!' },
            { tag: '練習B · Invent vs Discover', prompt: '新しい星を見つけること ＝ ＿＿＿＿?', reading: 'はっけん', en: 'Finding a star that already existed =', options: ['発見します (discover)', '発明します (invent)', '設計します (design)', '翻訳します (translate)'], answer: 0, explain: '発見 = discover (existed already); 発明 = invent (create new!).' },
            { tag: '練習B · Invent vs Discover', prompt: '新しい機械や薬を初めて作ること ＝ ＿＿＿＿?', reading: 'はつめい', en: 'Creating a brand-new machine/medicine =', options: ['発明します (invent)', '発見します (discover)', '注意します (warn)', '埋め立てます (reclaim)'], answer: 0, explain: '発明 = invent something new (e.g., Bell invented the phone)!' },
            { tag: '練習B · 〜中 Reading', prompt: '「世界中」の正しい読み方は？', reading: 'せかいじゅう', en: 'Meaning: “all over the world”.', options: ['せかいじゅう', 'せかいちゅう', 'せかいなか', 'せかいじゅ'], answer: 0, explain: '“All over [place]” is pronounced じゅう (世界中 = せかいじゅう)!' },
            { tag: '練習B · Event Passive', prompt: '「来年、東京で大きな会議が ＿＿＿＿。」', reading: 'らいねん、とうきょうでおおきなかいぎがおこなわれます。', en: '“Next year a big conference will be held in Tokyo.”', options: ['行われます (おこなわれます)', '行います (おこないます)', '行かれました (いかれました)', '起こされました (おこされました)'], answer: 0, explain: '会議 + が + 行われます = a conference will be held!' },
            { tag: '練習C · Polite Reaction', prompt: 'A: 「部長にほめられました！」 → Best B reply?', reading: 'ぶちょうにほめられました！', en: 'A shares good news: “I was praised by the manager!”', options: ['それはよかったですね！', '雨に降られましたね。', '財布をとられましたね。', 'どろぼうですね。'], answer: 0, explain: 'よかったですね！ warmly congratulates someone on good news!' },
            { tag: '練習C · Empathy Reply', prompt: 'A: 「電車で財布をとられてしまいました…。」', reading: 'でんしゃでさいふをとられてしまいました', en: 'Best reply when someone’s wallet was stolen?', options: ['えっ、大丈夫ですか。すぐけいかんに連絡しましたか。', 'それはよかったですね！', '麦から作られますよ。', '有名な建築家ですね。'], answer: 0, explain: 'Respond with concern and ask if they contacted a police officer (けいかん)!' }
        ],

        // 16 Sentence Builder prompts
        sentences: [
            { en: 'I was praised by the teacher.', tokens: ['私は', '先生に', 'ほめられ', 'ました'], readings: ['わたしは', 'せんせいに', 'ほめられ', 'ました'], full: '私は先生にほめられました。', fullR: 'わたしはせんせいにほめられました。' },
            { en: 'I was scolded by the section manager.', tokens: ['課長に', 'しかられ', 'ました'], readings: ['かちょうに', 'しかられ', 'ました'], full: '課長にしかられました。', fullR: 'かちょうにしかられました。' },
            { en: 'I was invited to a movie by a friend.', tokens: ['友達に', '映画に', 'さそわれ', 'ました'], readings: ['ともだちに', 'えいがに', 'さそわれ', 'ました'], full: '友達に映画にさそわれました。', fullR: 'ともだちにえいがにさそわれました。' },
            { en: 'I had my foot stepped on on the train.', tokens: ['電車で', '足を', 'ふまれ', 'ました'], readings: ['でんしゃで', 'あしを', 'ふまれ', 'ました'], full: '電車で足をふまれました。', fullR: 'でんしゃであしをふまれました。' },
            { en: 'My wallet was stolen by a thief.', tokens: ['どろぼうに', '財布を', 'とられ', 'ました'], readings: ['どろぼうに', 'さいふを', 'とられ', 'ました'], full: 'どろぼうに財布をとられました。', fullR: 'どろぼうにさいふをとられました。' },
            { en: 'My brother broke my camera.', tokens: ['弟に', 'カメラを', 'こわされ', 'ました'], readings: ['おとうとに', 'かめらを', 'こわされ', 'ました'], full: '弟にカメラをこわされました。', fullR: 'おとうとにかめらをこわされました。' },
            { en: 'I got caught in the rain.', tokens: ['帰り道で', '雨に', '降られ', 'ました'], readings: ['かえりみちで', 'あめに', 'ふられ', 'ました'], full: '帰り道で雨に降られました。', fullR: 'かえりみちであめにふられました。' },
            { en: 'A dog bit my hand.', tokens: ['公園で', '犬に', '手を', 'かまれました'], readings: ['こうえんで', 'いぬに', 'てを', 'かまれました'], full: '公園で犬に手をかまれました。', fullR: 'こうえんでいぬにてをかまれました。' },
            { en: 'The conference is held in Tokyo.', tokens: ['会議は', '東京で', '行われ', 'ます'], readings: ['かいぎは', 'とうきょうで', 'おこなわれ', 'ます'], full: '会議は東京で行われます。', fullR: 'かいぎはとうきょうでおこなわれます。' },
            { en: 'Japanese manga are read worldwide.', tokens: ['日本の', '漫画は', '世界中で', '読まれています'], readings: ['にほんの', 'まんがは', 'せかいじゅうで', 'よまれています'], full: '日本の漫画は世界中で読まれています。', fullR: 'にほんのまんがはせかいじゅうでよまれています。' },
            { en: 'This bridge was designed by an architect.', tokens: ['この橋は', '建築家に', 'よって', '設計されました'], readings: ['このはしは', 'けんちくかに', 'よって', 'せっけいされました'], full: 'この橋は建築家によって設計されました。', fullR: 'このはしはけんちくかによってせっけいされました。' },
            { en: 'The phone was invented by Bell.', tokens: ['電話は', 'ベルによって', '発明', 'されました'], readings: ['でんわは', 'べるによって', 'はつめい', 'されました'], full: '電話はベルによって発明されました。', fullR: 'でんわはべるによってはつめいされました。' },
            { en: 'Sake is made from rice.', tokens: ['日本酒は', '米から', '作られ', 'ます'], readings: ['にほんしゅは', 'こめから', 'つくられ', 'ます'], full: '日本酒は米から作られます。', fullR: 'にほんしゅはこめからつくられます。' },
            { en: 'This desk is made of wood.', tokens: ['この机は', '木で', '作られて', 'います'], readings: ['このつくえは', 'きで', 'つくられて', 'います'], full: 'この机は木で作られています。', fullR: 'このつくえはきでつくられています。' },
            { en: 'This novel is translated into many languages.', tokens: ['この小説は', '多くの', '言語に', '翻訳されています'], readings: ['このしょうせつは', 'おおくの', 'げんごに', 'ほんやくされています'], full: 'この小説は多くの言語に翻訳されています。', fullR: 'このしょうせつはおおくのげんごにほんやくされています。' },
            { en: 'Products are exported to many countries.', tokens: ['製品は', 'たくさんの', '国へ', '輸出されます'], readings: ['せいひんは', 'たくさんの', 'くにへ', 'ゆしゅつされます'], full: '製品はたくさんの国へ輸出されます。', fullR: 'せいひんはたくさんのくにへゆしゅつされます。' }
        ],

        // 11 Roleplay Reply prompts (with optReadings & optEn!)
        roleplay: [
            {
                speaker: '今日、部長に新しい設計をほめられました！',
                reading: 'きょう、ぶちょうにあたらしいせっけいをほめられました！',
                options: ['わあ、それはよかったですね！', '雨に降られましたね。', '米から作られます。', 'けいかんです。'],
                optReadings: ['わあ、それはよかったですね！', 'あめにふられましたね。', 'こめからつくられます。', 'けいかんです。'],
                optEn: ['Wow, that’s great!', 'You got caught in the rain.', 'It’s made from rice.', 'It’s a police officer.'],
                answer: 0,
                en: 'Today the department manager praised my new design!'
            },
            {
                speaker: 'どうしたんですか。服が汚れていますね。',
                reading: 'どうしたんですか。ふくがよごれていますね。',
                options: ['ええ、車に泥でよごされたんです。', 'いいえ、輸出されました。', '有名です。', '科学者です。'],
                optReadings: ['ええ、くるまにどろでよごされたんです。', 'いいえ、ゆしゅつされました。', 'ゆうめいです。', 'かがくしゃです。'],
                optEn: ['Yes, a car splashed mud on them and dirtied them.', 'No, it was exported.', 'It’s famous.', 'A scientist.'],
                answer: 0,
                en: 'What happened? Your clothes are dirty.'
            },
            {
                speaker: 'この建物はだれによって設計されたんですか。',
                reading: 'このたてものはだれによってせっけいされたんですか。',
                options: ['有名な日本の建築家によって設計されました。', '弟にこわされました。', '麦から作られます。', '足をふまれました。'],
                optReadings: ['ゆうめいなにほんのけんちくかによってせっけいされました。', 'おとうとにこわされました。', 'むぎからつくられます。', 'あしをふまれました。'],
                optEn: ['It was designed by a famous Japanese architect.', 'My brother broke it.', 'It’s made from barley.', 'My foot was stepped on.'],
                answer: 0,
                en: 'Who was this building designed by?'
            },
            {
                speaker: '日本酒は何から作られますか。',
                reading: 'にほんしゅはなにからつくられますか。',
                options: ['米から作られますよ。', '東京で行われます。', '雨に降られました。', 'よかったですね。'],
                optReadings: ['こめからつくられますよ。', 'とうきょうでおこなわれます。', 'あめにふられました。', 'よかったですね。'],
                optEn: ['It’s made from rice.', 'It’s held in Tokyo.', 'I got rained on.', 'That’s great.'],
                answer: 0,
                en: 'What is Japanese sake made from?'
            },
            {
                speaker: '満員電車、大変でしたね。',
                reading: 'まんいんでんしゃ、たいへんでしたね。',
                options: ['ええ、知らない人に足をふまれて困りました。', 'ええ、発見されました。', '石油です。', '橋です。'],
                optReadings: ['ええ、しらないひとにあしをふまれてこまりました。', 'ええ、はっけんされました。', 'せきゆです。', 'はしです。'],
                optEn: ['Yes, a stranger stepped on my foot and it was awful.', 'Yes, it was discovered.', 'It’s petroleum.', 'It’s a bridge.'],
                answer: 0,
                en: 'The crowded train must have been rough.'
            },
            {
                speaker: 'どうしてそんなに怒っているんですか。',
                reading: 'どうしてそんなにおこっているんですか。',
                options: ['弟に大事なカメラをこわされたんです！', '小説が翻訳されました。', 'オリンピックです。', '原料です。'],
                optReadings: ['おとうとにだいじなかめらをこわされたんです！', 'しょうせつがほんやくされました。', 'おりんぴっくです。', 'げんりょうです。'],
                optEn: ['My little brother broke my important camera!', 'The novel was translated.', 'It’s the Olympics.', 'Raw material.'],
                answer: 0,
                en: 'Why are you so upset?'
            },
            {
                speaker: '次の国際会議はどこで行われますか。',
                reading: 'つぎのこくさいかいぎはどこでおこなわれますか。',
                options: ['来年の春、大阪で行われる予定です。', '犬にかまれました。', '母に起こされました。', '財布です。'],
                optReadings: ['らいねんのはる、おおさかでおこなわれるよていです。', 'いぬにかまれました。', 'ははにおこされました。', 'さいふです。'],
                optEn: ['It’s scheduled to be held in Osaka next spring.', 'A dog bit me.', 'My mom woke me up.', 'A wallet.'],
                answer: 0,
                en: 'Where will the next international conference be held?'
            },
            {
                speaker: 'この漫画、外国でも人気がありますか。',
                reading: 'このまんが、がいこくでもにんきがありますか。',
                options: ['はい、たくさんの言葉に翻訳されて世界中で読まれています。', 'いいえ、どろです。', '課長にしかられました。', '朝六時です。'],
                optReadings: ['はい、たくさんのことばにほんやくされてせかいじゅうでよまれています。', 'いいえ、どろです。', 'かちょうにしかられました。', 'あさろくじです。'],
                optEn: ['Yes, it’s translated into many languages and read worldwide.', 'No, it’s mud.', 'I was scolded by the manager.', '6 a.m.'],
                answer: 0,
                en: 'Is this manga popular overseas too?'
            },
            {
                speaker: 'バスで財布をとられてしまいました…。',
                reading: 'ばすでさいふをとられてしまいました。',
                options: ['えっ、大丈夫ですか。すぐけいかんに話しましょう。', 'それはよかったですね！', '木で作られますよ。', '技術ですね。'],
                optReadings: ['えっ、だいじょうぶですか。すぐけいかんにはなしましょう。', 'それはよかったですね！', 'きでつくられますよ。', 'ぎじゅつですね。'],
                optEn: ['Oh no, are you okay? Let’s tell a police officer right away.', 'That’s great!', 'It’s made of wood.', 'Technology.'],
                answer: 0,
                en: 'My wallet was stolen on the bus…'
            },
            {
                speaker: 'パーティー、楽しかったですか。',
                reading: 'ぱーてぃー、たのしかったですか。',
                options: ['はい、招待されてうれしかったです！', 'いいえ、原料です。', '犬にかまれました。', '工場です。'],
                optReadings: ['はい、しょうたいされてうれしかったです！', 'いいえ、げんりょうです。', 'いぬにかまれました。', 'こうじょうです。'],
                optEn: ['Yes, I was so happy to be invited!', 'No, raw material.', 'A dog bit me.', 'A factory.'],
                answer: 0,
                en: 'Was the party fun?'
            },
            {
                speaker: '日本の製品は海外でどうですか。',
                reading: 'にほんのせいひんはかいがいでどうですか。',
                options: ['世界中の国へ輸出されて、よく使われています。', '雨に降られました。', '弟にこわされました。', 'デートでした。'],
                optReadings: ['せかいじゅうのくにへゆしゅつされて、よくつかわれています。', 'あめにふられました。', 'おとうとにこわされました。', 'でーとでした。'],
                optEn: ['They’re exported worldwide and widely used.', 'I got caught in the rain.', 'My brother broke it.', 'It was a date.'],
                answer: 0,
                en: 'How are Japanese products viewed overseas?'
            }
        ],

        // 11 Audio-only Listening (聴解) rounds
        listening: [
            { role: 'A', jp: '昨日、電車で隣の人に足をふまれて、靴がどろでよごされました。', reading: 'きのう、でんしゃでとなりのひとにあしをふまれて、くつがどろでよごされました。', en: 'Yesterday on the train the person next to me stepped on my foot and dirtied my shoes with mud.', question: 'What happened to the speaker’s shoes?', options: ['They got dirtied with mud', 'They were stolen', 'They were lost on a bus', 'They got praised'], answer: 0, explain: '靴がどろでよごされました.' },
            { role: 'B', jp: 'この美しい橋は百年前、有名な建築家によって設計されました。', reading: 'このうつくしいはしはひゃくねんまえ、ゆうめいなけんちくかによってせっけいされました。', en: 'This beautiful bridge was designed 100 years ago by a famous architect.', question: 'Who designed the bridge?', options: ['A famous architect', 'A scientist', 'A police officer', 'A section manager'], answer: 0, explain: '有名な建築家によって設計されました.' },
            { role: 'A', jp: 'ビールは麦から作られますが、日本酒は米から作られます。', reading: 'びーるはむぎからつくられますが、にほんしゅはこめからつくられます。', en: 'Beer is made from barley, while Japanese sake is made from rice.', question: 'What is Japanese sake made from?', options: ['Rice (米)', 'Barley (麦)', 'Oil (石油)', 'Wood (木)'], answer: 0, explain: '日本酒は米から作られます.' },
            { role: 'B', jp: 'この漫画は二十以上の言葉に翻訳されて、世界中で読まれています。', reading: 'このまんがはにじゅういじょうのことばにほんやくされて、せかいじゅうでよまれています。', en: 'This manga has been translated into over 20 languages and is read all over the world.', question: 'Into how many languages has it been translated?', options: ['Over 20', 'Only 2', '5', '100'], answer: 0, explain: '二十以上の言葉 = over 20 languages.' },
            { role: 'A', jp: '帰り道で急に雨に降られて、ぬれてしまいました。', reading: 'かえりみちできゅうにあめにふられて、ぬれてしまいました。', en: 'On the way home I suddenly got caught in the rain and got wet.', question: 'What happened on the way home?', options: ['Got caught in the rain', 'Got bitten by a dog', 'Wallet was stolen', 'Was invited to dinner'], answer: 0, explain: '急に雨に降られて = suddenly got caught in the rain.' },
            { role: 'B', jp: '来年、東京で大きな国際会議が行われる予定です。', reading: 'らいねん、とうきょうでおおきなこくさいかいぎがおこなわれるよていです。', en: 'Next year a big international conference is scheduled to be held in Tokyo.', question: 'Where will the conference be held?', options: ['Tokyo', 'Osaka', 'Kyoto', 'Abroad'], answer: 0, explain: '東京で行われる予定です.' },
            { role: 'A', jp: '弟に大切なカメラをこわされて、本当に困りました。', reading: 'おとうとにたいせつなかめらをこわされて、ほんとうにこまりました。', en: 'My little brother broke my important camera, and I was really troubled.', question: 'What did the little brother break?', options: ['An important camera', 'A watch', 'A desk', 'A phone'], answer: 0, explain: '大切なカメラをこわされて.' },
            { role: 'B', jp: '日本は外国からたくさんの石油を輸入しています。', reading: 'にほんはがいこくからたくさんのせきゆをゆにゅうしています。', en: 'Japan imports a lot of petroleum from foreign countries.', question: 'What does Japan import?', options: ['Petroleum (石油)', 'Cars', 'Manga', 'Rice'], answer: 0, explain: '石油を輸入しています.' },
            { role: 'A', jp: 'この薬は日本の科学者によって発見されました。', reading: 'このくすりはにほんのかがくしゃによってはっけんされました。', en: 'This medicine was discovered by a Japanese scientist.', question: 'Who discovered the medicine?', options: ['A Japanese scientist', 'An architect', 'A thief', 'A manager'], answer: 0, explain: '日本の科学者によって発見されました.' },
            { role: 'B', jp: '試験でいい点を取って、先生にほめられました！', reading: 'しけんでいいてんをとって、せんせいにほめられました！', en: 'I got a good score on the test and was praised by my teacher!', question: 'Why was the speaker praised?', options: ['Got a good test score', 'Woke up early', 'Helped a police officer', 'Designed a bridge'], answer: 0, explain: 'いい点を取って、ほめられました.' },
            { role: 'A', jp: 'この空港は海を埋め立てて建てられました。', reading: 'このくうこうはうみをうめたててたてられました。', en: 'This airport was built by reclaiming land from the sea.', question: 'How was the airport built?', options: ['By reclaiming the sea', 'Inside a mountain', 'On top of a bridge', 'In a factory'], answer: 0, explain: '海を埋め立てて = reclaiming the sea.' }
        ],

        // 16 Kanji -> Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
        writing: [
            { mode: 'draw', level: 'n4', jp: '米', reading: 'こめ', en: 'rice (uncooked)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['こめ', 'むぎ', 'まめ', 'さけ'] },
            { mode: 'draw', level: 'n4', jp: '麦', reading: 'むぎ', en: 'wheat / barley', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['むぎ', 'こめ', 'あぶら', 'しお'] },
            { mode: 'draw', level: 'n4', jp: '橋', reading: 'はし', en: 'bridge (橋)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['はし', 'かわ', 'みち', 'しま'] },
            { mode: 'draw', level: 'n4', jp: '建', reading: 'たてる', en: 'build (建てます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['たてる', 'こわす', 'なおす', 'つくる'] },
            { mode: 'draw', level: 'n4', jp: '行', reading: 'おこなう', en: 'hold an event (行います)', hint: 'Special L37 reading!', hiraganaOptions: ['おこなう', 'ひろい', 'つかう', 'わらう'] },
            { mode: 'draw', level: 'n4', jp: '泥', reading: 'どろ', en: 'mud (泥)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['どろ', 'あめ', 'みず', 'いし'] },
            { mode: 'draw', level: 'n4', jp: '犬', reading: 'いぬ', en: 'dog (犬)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['いぬ', 'ねこ', 'とり', 'うま'] },
            { mode: 'draw', level: 'n4', jp: '世界', reading: 'せかい', en: 'world (世界)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['せかい', 'れきし', 'ぎじゅつ', 'せいひん'] },
            { mode: 'type', jp: '輸出', reading: 'ゆしゅつ', en: 'export', hint: 'Choose hiragana or type!', hiraganaOptions: ['ゆしゅつ', 'ゆにゅう', 'ほんやく', 'はつめい'], accept: ['輸出', 'ゆしゅつ', 'yushutsu'] },
            { mode: 'type', jp: '輸入', reading: 'ゆにゅう', en: 'import', hint: 'Choose hiragana or type!', hiraganaOptions: ['ゆにゅう', 'ゆしゅつ', 'せっけい', 'しょうたい'], accept: ['輸入', 'ゆにゅう', 'yunyuu', 'yunyu'] },
            { mode: 'type', jp: '翻訳', reading: 'ほんやく', en: 'translation', hint: 'Choose hiragana or type!', hiraganaOptions: ['ほんやく', 'はっけん', 'はつめい', 'ちゅうい'], accept: ['翻訳', 'ほんやく', 'honyaku'] },
            { mode: 'type', jp: '発明', reading: 'はつめい', en: 'invention', hint: 'Choose hiragana or type!', hiraganaOptions: ['はつめい', 'はっけん', 'ほんやく', 'せっけい'], accept: ['発明', 'はつめい', 'hatsumei'] },
            { mode: 'type', jp: '発見', reading: 'はっけん', en: 'discovery', hint: 'Choose hiragana or type!', hiraganaOptions: ['はっけん', 'はつめい', 'ぎじゅつ', 'れきし'], accept: ['発見', 'はっけん', 'hakken'] },
            { mode: 'type', jp: '建築家', reading: 'けんちくか', en: 'architect', hint: 'Choose hiragana or type!', hiraganaOptions: ['けんちくか', 'かがくしゃ', 'けいかん', 'どろぼう'], accept: ['建築家', 'けんちくか', 'kenchikuka'] },
            { mode: 'type', jp: '科学者', reading: 'かがくしゃ', en: 'scientist', hint: 'Choose hiragana or type!', hiraganaOptions: ['かがくしゃ', 'けんちくか', 'いしゃ', 'うんてんしゅ'], accept: ['科学者', 'かがくしゃ', 'kagakusha'] },
            { mode: 'type', jp: '世界中', reading: 'せかいじゅう', en: 'all over the world', hint: 'Watch じゅう vs ちゅう!', hiraganaOptions: ['せかいじゅう', 'せかいちゅう', 'にほんじゅう', 'くにじゅう'], accept: ['世界中', 'せかいじゅう', 'sekaijuu', 'sekaiju'] }
        ]
    }
};
