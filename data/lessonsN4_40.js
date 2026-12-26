/**
 * JLPT N4 Structured Lesson — Lesson 40 (第40課 / Minna no Nihongo II)
 * Complete Lesson Coverage (researched from Minna no Nihongo Shokyū II):
 *  - 60 Kotoba (ALL Minna no Nihongo II Lesson 40 verbs incl. 測/量/計, adjectives, measurement 〜さ nouns, events/parties, counters, crime/news & Kaiwa words)
 *  - 7 Grammar Patterns (Embedded WH-question 〜か, Embedded Yes/No 〜かどうか, Vてみます, い-adj + さ, 〜でしょうか, 〜か vs 〜かどうか + だ trap, 3 はかります kanji & key collocations)
 *  - 10 Example Sentences (Reibun)
 *  - Full 12-line Kaiwa (Dialogue — 試着と旅行の準備 / Trying on pants & checking flight/marathon schedule)
 *  - BIG Renshuu A (6 groups) / B (16 full sentences) / C (5 dialogues) + Quick Reference Card
 *  - Rich Game Pack (naturally sized — 152 playable rounds!):
 *      · 60 Speed Match (all kotoba)
 *      · 22 BIG Interactive Renshuu (れんしゅう) Practice questions
 *      · 18 Particle & Grammar Fill-in prompts (tagged kind: 'particle' | 'grammar')
 *      · 14 Sentence Builder prompts
 *      · 14 Kanji → Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
 *      · 12 Listening (聴解) audio-only comprehension prompts
 *      · 12 Roleplay Reply prompts (with optReadings & optEn)
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[40] = {
    id: 40,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Embedded Questions & Trying Out',
    titleJp: '〜か・〜かどうか・〜てみます',
    summary: 'Complete Lesson 40: indirect questions (〜か / 〜かどうか), trying things out (〜てみます), measurement nouns (〜さ: 長さ・重さ・高さ・大きさ), polite 〜でしょうか, the 3 はかります kanji, 60 kotoba, 22 BIG Renshuu drills & kanji-to-hiragana choice quiz.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '数えます', reading: 'かぞえます', en: 'count', pos: 'verb', polite: '数えます', dict: '数える (かぞえる) · G2 tr.' },
        { cat: 'Verbs', jp: '測ります', reading: 'はかります', en: 'measure (length / height / size)', pos: 'verb', polite: '測ります', dict: '測る (はかる) · G1 tr.' },
        { cat: 'Verbs', jp: '量ります', reading: 'はかります', en: 'weigh (weight / amount)', pos: 'verb', polite: '量ります', dict: '量る (はかる) · G1 tr.' },
        { cat: 'Verbs', jp: '計ります', reading: 'はかります', en: 'measure (time / temperature)', pos: 'verb', polite: '計ります', dict: '計る (はかる) · G1 tr.' },
        { cat: 'Verbs', jp: '確かめます', reading: 'たしかめます', en: 'confirm / make sure / check', pos: 'verb', polite: '確かめます', dict: '確かめる · G2 tr.' },
        { cat: 'Verbs', jp: '合います', reading: 'あいます', en: 'fit (サイズが〜) / match', pos: 'verb', polite: '合います', dict: '合う (あう) · G1 int.' },
        { cat: 'Verbs', jp: '出発します', reading: 'しゅっぱつします', en: 'depart / leave', pos: 'verb', polite: '出発します', dict: '出発する · G3 int.' },
        { cat: 'Verbs', jp: '到着します', reading: 'とうちゃくします', en: 'arrive', pos: 'verb', polite: '到着します', dict: '到着する · G3 int.' },
        { cat: 'Verbs', jp: '酔います', reading: 'よいます', en: 'get drunk / get motion-sick', pos: 'verb', polite: '酔います', dict: '酔う (よう) · G1 int.' },
        { cat: 'Verbs', jp: 'うまくいきます', reading: 'うまくいきます', en: 'go well / turn out well', pos: 'verb', polite: 'うまくいきます', dict: 'うまくいく · G1 int.' },
        { cat: 'Verbs', jp: '出ます', reading: 'でます', en: 'appear (問題が〜 on exam)', pos: 'verb', polite: '出ます', dict: '出る (でる) · G2 int.' },
        { cat: 'Verbs', jp: '調べます', reading: 'しらべます', en: 'check / investigate', pos: 'verb', polite: '調べます', dict: '調べる (しらべる) · G2 tr.' },

        // ===== Measurement Nouns (〜さ) & Limits =====
        { cat: 'Measurements & Limits', jp: '長さ', reading: 'ながさ', en: 'length', pos: 'noun' },
        { cat: 'Measurements & Limits', jp: '重さ', reading: 'おもさ', en: 'weight', pos: 'noun' },
        { cat: 'Measurements & Limits', jp: '高さ', reading: 'たかさ', en: 'height', pos: 'noun' },
        { cat: 'Measurements & Limits', jp: '大きさ', reading: 'おおきさ', en: 'size', pos: 'noun' },
        { cat: 'Measurements & Limits', jp: '深さ', reading: 'ふかさ', en: 'depth', pos: 'noun' },
        { cat: 'Measurements & Limits', jp: '広さ', reading: 'ひろさ', en: 'area / width / spaciousness', pos: 'noun' },
        { cat: 'Measurements & Limits', jp: '〜以上', reading: '〜いじょう', en: 'at least / ~ or more', pos: 'suffix' },
        { cat: 'Measurements & Limits', jp: '〜以下', reading: '〜いか', en: 'no more than / ~ or less', pos: 'suffix' },
        { cat: 'Measurements & Limits', jp: '〜キロ', reading: '〜きろ', en: 'kilogram / kilometer', pos: 'counter' },
        { cat: 'Measurements & Limits', jp: '〜センチ', reading: '〜せんち', en: 'centimeter', pos: 'counter' },
        { cat: 'Measurements & Limits', jp: '〜ミリ', reading: '〜みり', en: 'millimeter', pos: 'counter' },
        { cat: 'Measurements & Limits', jp: 'サイズ', reading: 'さいず', en: 'size', pos: 'noun' },

        // ===== Events, Parties & Travel =====
        { cat: 'Events & Travel', jp: '忘年会', reading: 'ぼうねんかい', en: 'year-end party', pos: 'noun' },
        { cat: 'Events & Travel', jp: '新年会', reading: 'しんねんかい', en: 'New Year’s party', pos: 'noun' },
        { cat: 'Events & Travel', jp: '二次会', reading: 'にじかい', en: 'second party / after-party', pos: 'noun' },
        { cat: 'Events & Travel', jp: '大会', reading: 'たいかい', en: 'tournament / convention', pos: 'noun' },
        { cat: 'Events & Travel', jp: 'マラソン', reading: 'まらそん', en: 'marathon', pos: 'noun' },
        { cat: 'Events & Travel', jp: 'コンテスト', reading: 'こんてすと', en: 'contest', pos: 'noun' },
        { cat: 'Events & Travel', jp: '〜便', reading: '〜びん', en: 'flight number / service', pos: 'suffix' },
        { cat: 'Events & Travel', jp: '宇宙', reading: 'うちゅう', en: 'space / universe', pos: 'noun' },
        { cat: 'Events & Travel', jp: '地球', reading: 'ちきゅう', en: 'the Earth', pos: 'noun' },
        { cat: 'Events & Travel', jp: 'オートバイ', reading: 'おーとばい', en: 'motorcycle', pos: 'noun' },
        { cat: 'Events & Travel', jp: '運転手', reading: 'うんてんしゅ', en: 'driver', pos: 'noun' },

        // ===== Objects, News & Paperwork =====
        { cat: 'Objects & News', jp: '表', reading: 'おもて', en: 'front / face / outside', pos: 'noun' },
        { cat: 'Objects & News', jp: '裏', reading: 'うら', en: 'back / reverse side', pos: 'noun' },
        { cat: 'Objects & News', jp: '返事', reading: 'へんじ', en: 'reply / answer', pos: 'noun' },
        { cat: 'Objects & News', jp: '申し込み', reading: 'もうしこみ', en: 'application / entry', pos: 'noun' },
        { cat: 'Objects & News', jp: '本当', reading: 'ほんとう', en: 'truth / real fact', pos: 'noun' },
        { cat: 'Objects & News', jp: '間違い', reading: 'まちがい', en: 'mistake / error', pos: 'noun' },
        { cat: 'Objects & News', jp: '傷', reading: 'きず', en: 'scratch / flaw / wound', pos: 'noun' },
        { cat: 'Objects & News', jp: 'ズボン', reading: 'ずぼん', en: 'trousers / pants', pos: 'noun' },
        { cat: 'Objects & News', jp: '犯人', reading: 'はんにん', en: 'criminal / culprit', pos: 'noun' },
        { cat: 'Objects & News', jp: '事件', reading: 'じけん', en: 'incident / case', pos: 'noun' },
        { cat: 'Objects & News', jp: '成績', reading: 'せいせき', en: 'grades / academic record', pos: 'noun' },
        { cat: 'Objects & News', jp: '予定', reading: 'よてい', en: 'schedule / plan', pos: 'noun' },

        // ===== Adjectives, Counters & Expressions =====
        { cat: 'Expressions', jp: '危険な', reading: 'きけんな', en: 'dangerous', pos: 'な-adj' },
        { cat: 'Expressions', jp: '必要な', reading: 'ひつような', en: 'necessary', pos: 'な-adj' },
        { cat: 'Expressions', jp: 'おつり', reading: 'おつり', en: 'change (money back)', pos: 'noun' },
        { cat: 'Expressions', jp: '〜個', reading: '〜こ', en: 'counter for small round items', pos: 'counter' },
        { cat: 'Expressions', jp: '〜本', reading: '〜ほん', en: 'counter for long objects', pos: 'counter' },
        { cat: 'Expressions', jp: '〜杯', reading: '〜はい', en: 'counter for cups / glasses', pos: 'counter' },
        { cat: 'Expressions', jp: '〜かどうか', reading: '〜かどうか', en: 'whether or not ~', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜てみます', reading: '〜てみます', en: 'try doing ~ (to see)', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜でしょうか', reading: '〜でしょうか', en: 'I wonder… / could it be…?', pos: 'grammar' },
        { cat: 'Expressions', jp: 'ところで', reading: 'ところで', en: 'by the way (topic shift)', pos: 'conjunction' },
        { cat: 'Expressions', jp: 'どうでしょうか', reading: 'どうでしょうか', en: 'how about it? (polite)', pos: 'phrase' },
        { cat: 'Expressions', jp: 'よかったら', reading: 'よかったら', en: 'if you like', pos: 'phrase' },
        { cat: 'Expressions', jp: 'もしもし', reading: 'もしもし', en: 'hello (on the phone)', pos: 'phrase' }
    ],

    grammar: [
        {
            pattern: '[Question word + Plain form] か、〜 (Embedded WH-Question)',
            meaning: 'Embed a question inside a larger sentence (I don’t know / Please check [when, where, what, who…])',
            formula: '[いつ・どこ・何・だれ・いくら] + [Plain form] + か、[わかりません / 確かめます / 教えてください]',
            note: 'CRITICAL RULE: Always use PLAIN form inside the embedded question — and DROP だ after Nouns & な-adjectives! (e.g. だれが犯人か, NOT だれが犯人だか!)',
            examples: [
                { jp: '会議がいつ終わるか、わかりません。', reading: 'かいぎがいつおわるか、わかりません。', en: 'I don’t know when the meeting will end.' },
                { jp: '箱の中に何個あるか、数えてください。', reading: 'はこのなかになんこあるか、かぞえてください。', en: 'Please count how many are inside the box.' },
                { jp: '飛行機の便が何時に出発するか、確かめます。', reading: 'ひこうきのびんがなんじにしゅっぱつするか、たしかめます。', en: 'I’ll confirm what time the flight departs.' }
            ]
        },
        {
            pattern: '[Plain form] かどうか、〜 (Embedded Yes/No Question)',
            meaning: '“Whether or not ~” (when there is NO question word!)',
            formula: '[Plain V / い-adj / な-adj / N (NO だ!)] + かどうか、[わかりません / 調べます / 確かめます]',
            note: 'Use 〜かどうか whenever the inner question would be answered Yes/No! Drop だ for nouns and な-adjectives: 本当かどうか (NOT 本当だかどうか!).',
            examples: [
                { jp: 'その話が本当かどうか、確かめてみます。', reading: 'そのはなしがほんとうかどうか、たしかめてみます。', en: 'I’ll check whether that story is true or not.' },
                { jp: 'このズボンがサイズに合うかどうか、はいてみます。', reading: 'このずぼんがさいずにあうかどうか、はいてみます。', en: 'I’ll try on these pants to see whether they fit or not.' },
                { jp: '明日、出発できるかどうか、まだわかりません。', reading: 'あした、しゅっぱつできるかどうか、まだわかりません。', en: 'I still don’t know whether we can depart tomorrow or not.' }
            ]
        },
        {
            pattern: 'V(て-form) + みます (Try Doing Something)',
            meaning: 'Try an action out to experience it, taste it, or check the result',
            formula: '[Vて-form] + みます / みました / みてください',
            note: 'Often paired with 〜かどうか in Lesson 40! おいしいかどうか食べてみます, 傷がないかどうか見てみます, うまくいくかどうかやってみます.',
            examples: [
                { jp: 'おいしいかどうかわからないので、少し食べてみます。', reading: 'おいしいかどうかわからないので、すこしたべてみます。', en: 'I don’t know if it’s tasty, so I’ll try eating a little.' },
                { jp: '間違いがないかどうか、もう一度数えてみてください。', reading: 'まちがいがないかどうか、もういちどかぞえてみてください。', en: 'Please try counting once more to check if there are any mistakes.' }
            ]
        },
        {
            pattern: 'い-adj stem + さ (Measurement Nouns)',
            meaning: 'Turn an adjective into a noun for degree or dimension (“-ness”)',
            formula: '長い→長さ ｜ 重い→重さ ｜ 高い→高さ ｜ 大きい→大きさ ｜ 深い→深さ ｜ 広い→広さ',
            note: 'Drop final い and add さ! Watch the irregular pair: いい → よさ (goodness). Ask with どのくらいですか.',
            table: [
                { type: '長さ (ながさ)', plain: '長い (long)', form: 'length (cm / m)' },
                { type: '重さ (おもさ)', plain: '重い (heavy)', form: 'weight (g / kg)' },
                { type: '高さ (たかさ)', plain: '高い (high/tall)', form: 'height (m)' },
                { type: '大きさ (おおきさ)', plain: '大きい (big)', form: 'size / dimensions' }
            ],
            examples: [
                { jp: 'この荷物の重さを量ってください。', reading: 'このにもつのおもさをはかってください。', en: 'Please weigh this piece of luggage.' },
                { jp: '富士山の高さは3,776メートルです。', reading: 'ふじさんのたかさは3,776めーとるです。', en: 'The height of Mt. Fuji is 3,776 meters.' }
            ]
        },
        {
            pattern: '〜でしょうか (Polite Question / Wondering)',
            meaning: 'A softer, more polite alternative to 〜ですか — “I wonder… / Could it be…?”',
            formula: '[Plain V / い-adj / な-adj / N (NO だ!)] + でしょうか',
            note: 'Sounds much more polite than 〜ですか when asking strangers, customers, or superiors: 間に合うでしょうか, 到着は何時でしょうか, 本当でしょうか.',
            examples: [
                { jp: 'もうすぐ出発の時間ですが、間に合うでしょうか。', reading: 'もうすぐしゅっぱつのじかんですが、まにあうでしょうか。', en: 'It’s almost departure time — I wonder if we’ll make it?' },
                { jp: '飛行機の到着は何時ごろでしょうか。', reading: 'ひこうきのとうちゃくはなんじごろでしょうか。', en: 'Around what time might the flight arrive?' }
            ]
        },
        {
            pattern: 'Master Check: 〜か vs 〜かどうか & The だ Trap!',
            meaning: 'Never mix up WH-questions vs Yes/No embedded questions',
            formula: 'Has Q-word (いつ・どこ・何・だれ) → 〜か   ｜   No Q-word (Yes/No) → 〜かどうか',
            note: 'BIG N4 TRAP: Never put だ before か, かどうか, or でしょうか! (✕ 本当だかどうか → ○ 本当かどうか, ✕ 危険だか → ○ 危険か).',
            table: [
                { type: 'WH-question', plain: 'いつ始まるか わかりません', form: 'Question word + か' },
                { type: 'Yes/No', plain: '始まるかどうか わかりません', form: 'NO Q-word + かどうか' },
                { type: 'N / な-adj', plain: '本当かどうか / 危険かどうか', form: 'DROP だ!' },
                { type: 'Polite', plain: '本当でしょうか / いつでしょうか', form: 'Softer than ですか' }
            ],
            examples: [
                { jp: 'テストがうまくいくかどうか、心配です。', reading: 'てすとがうまくいくかどうか、しんぱいです。', en: 'I’m worried about whether the test will go well or not.' }
            ]
        },
        {
            pattern: 'The 3 はかります Kanji, Counters & Key Collocations',
            meaning: '測る (length/size) · 量る (weight) · 計る (time/temp) ｜ 個 · 本 · 杯',
            formula: 'サイズが合う · おつりを数える · お酒に酔う · 問題が出る · 〜以上 / 〜以下',
            note: 'Look at the kanji clue: 測 (water/depth/length/size), 量 (amount/weight), 計 (measure/clock/time)! And counters: 1個(いっこ), 1本(いっぽん), 1杯(いっぱい).',
            examples: [
                { jp: '二十キロ以上の荷物は特別料金が必要です。', reading: 'にじゅっきろいじょうのにもつはとくべつりょうきんがひつようです。', en: 'Luggage 20 kg or more requires a special fee.' }
            ]
        }
    ],

    sentences: [
        { jp: '会議がいつ終わるか、わかりません。', reading: 'かいぎがいつおわるか、わかりません。', en: 'I don’t know when the meeting will end.' },
        { jp: 'その話が本当かどうか、確かめてください。', reading: 'そのはなしがほんとうかどうか、たしかめてください。', en: 'Please check whether that story is true or not.' },
        { jp: 'サイズが合うかどうか、ズボンをはいてみます。', reading: 'さいずがあうかどうか、ずぼんをはいてみます。', en: 'I’ll try on the pants to see whether the size fits.' },
        { jp: 'この荷物の重さを量ってください。', reading: 'このにもつのおもさをはかってください。', en: 'Please weigh this piece of luggage.' },
        { jp: 'おつりに間違いがないか、数えてみます。', reading: 'おつりにまちがいがないか、かぞえてみます。', en: 'I’ll count to check if there’s any mistake in the change.' },
        { jp: '忘年会に出るかどうかの返事をまだしていません。', reading: 'ぼうねんかいにでるかどうかのへんじをまだしていません。', en: 'I haven’t replied yet about whether I’ll attend the year-end party.' },
        { jp: '裏に傷がないかどうか、見てください。', reading: 'うらにきずがないかどうか、みてください。', en: 'Please look to see whether there are any scratches on the back.' },
        { jp: 'あしたの大会がうまくいくでしょうか。', reading: 'あしたのたいかいがうまくいくでしょうか。', en: 'I wonder if tomorrow’s tournament will go well?' },
        { jp: '二十キロ以下の荷物なら、無料で運べます。', reading: 'にじゅっきろいかのにもつなら、むりょうではこべます。', en: 'If the luggage is 20 kg or less, you can carry it for free.' },
        { jp: 'ところで、新年会の申し込みはいつまでですか。', reading: 'ところで、しんねんかいのもうしこみはいつまでですか。', en: 'By the way, when is the deadline to apply for the New Year’s party?' }
    ],

    dialogue: {
        title: 'Kaiwa: Trying On & Checking Trip Plans (試着と出発の確認)',
        lines: [
            { speaker: 'A', jp: 'すみません、このズボンの長さを測ってもらえますか。', reading: 'すみません、このずぼんのながさをはかってもらえますか。', en: 'Excuse me, could you measure the length of these pants for me?' },
            { speaker: 'B', jp: 'はい、かしこまりました。まずサイズが合うかどうか、はいてみてください。', reading: 'はい、かしこまりました。まずさいずがあうかどうか、はいてみてください。', en: 'Yes, certainly. First please try them on to see if the size fits.' },
            { speaker: 'A', jp: 'ありがとうございます。あ、ちょうどいいです！傷がないかも確かめますね。', reading: 'ありがとうございます。あ、ちょうどいいです！きずがないかもたしかめますね。', en: 'Thank you. Oh, they fit just right! I’ll check whether there are any flaws too.' },
            { speaker: 'B', jp: '表も裏もきれいですよ。こちらのお会計でよろしいでしょうか。', reading: 'おもてもうらもきれいですよ。こちらのおかいけいでよろしいでしょうか。', en: 'Both front and back are clean. Shall we ring this up for you?' },
            { speaker: 'A', jp: 'はい。あ、おつりに間違いがないか、念のため数えますね。', reading: 'はい。あ、おつりにまちがいがないか、ねんのためかぞえますね。', en: 'Yes. Oh, I’ll count the change just in case there’s any mistake.' },
            { speaker: 'B', jp: 'どうぞ、ごゆっくり。', reading: 'どうぞ、ごゆっくり。', en: 'Of course, take your time.' },
            { speaker: 'A', jp: 'ところで、明日の旅行の便は何時に出発するか、まだ確かめていないんです。', reading: 'ところで、あしたのりょこうのびんはなんじにしゅっぱつするか、まだたしかめていないんです。', en: 'By the way, I still haven’t confirmed what time tomorrow’s flight departs.' },
            { speaker: 'B', jp: 'お忙しいですね。荷物の重さはもう量りましたか。', reading: 'おいそがしいですね。にもつのおもさはもうはかりましたか。', en: 'You’re busy! Have you weighed your luggage yet?' },
            { speaker: 'A', jp: 'いいえ、二十キロ以下かどうかわかりません。帰ったらすぐ量ってみます。', reading: 'いいえ、にじゅっきろいかどうかわかりません。かえったらすぐはかってみます。', en: 'No, I don’t know if it’s 20 kg or less. I’ll weigh it as soon as I get home.' },
            { speaker: 'B', jp: '旅行、うまくいくといいですね。忘年会の返事も忘れないでくださいね。', reading: 'りょこう、うまくいくといいですね。ぼうねんかいのへんじもわすれないでくださいね。', en: 'I hope your trip goes well! Don’t forget to reply about the year-end party either.' },
            { speaker: 'A', jp: 'あ、本当ですね！二次会にも行くかどうか、今日中に連絡します。', reading: 'あ、ほんとうですね！にじかいにもいくかどうか、きょうじゅうにれんらくします。', en: 'Oh, you’re right! I’ll let you know today whether I’m going to the after-party too.' },
            { speaker: 'B', jp: 'よかったら、宇宙博物館の写真も見せてくださいね。', reading: 'よかったら、うちゅうはくぶつかんのしゃしんもみせてくださいね。', en: 'If you like, please show me photos of the space museum too!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · Embedded WH-Questions (〜か)', items: [
                { jp: '会議がいつ終わるか、わかりません。', reading: 'かいぎがいつおわるか、わかりません。', en: 'I don’t know when the meeting ends.' },
                { jp: '箱の中に何個あるか、数えてください。', reading: 'はこのなかになんこあるか、かぞえてください。', en: 'Please count how many are in the box.' },
                { jp: '犯人がだれか、まだわかりません。', reading: 'はんにんがだれか、まだわかりません。', en: 'We still don’t know who the culprit is.' }
            ]},
            { title: 'A-2 · Embedded Yes/No Questions (〜かどうか)', items: [
                { jp: 'この話が本当かどうか、調べます。', reading: 'このはなしがほんとうかどうか、しらべます。', en: 'I’ll check whether this story is true or not.' },
                { jp: '明日出発できるかどうか、わかりません。', reading: 'あしたしゅっぱつできるかどうか、わかりません。', en: 'I don’t know if we can depart tomorrow.' },
                { jp: 'お酒に酔わないかどうか、心配です。', reading: 'おさけによわないかどうか、しんぱいです。', en: 'I’m worried whether I’ll get drunk or not.' }
            ]},
            { title: 'A-3 · Vてみます (Try Doing ~)', items: [
                { jp: 'このズボンをはいてみます。', reading: 'このずぼんをはいてみます。', en: 'I’ll try on these pants.' },
                { jp: 'おいしいかどうか、食べてみます。', reading: 'おいしいかどうか、たべてみます。', en: 'I’ll try tasting it to see if it’s good.' },
                { jp: '表と裏に傷がないか、見てみます。', reading: 'おもてとうらにきずがないか、みてみます。', en: 'I’ll check the front and back for scratches.' }
            ]},
            { title: 'A-4 · い-adj → 〜さ (Dimension Nouns)', items: [
                { jp: '長い → 長さ (ながさ)', reading: 'ながい → ながさ', en: 'long → length' },
                { jp: '重い → 重さ (おもさ)', reading: 'おもい → おもさ', en: 'heavy → weight' },
                { jp: '高い → 高さ (たかさ)', reading: 'たかい → たかさ', en: 'high/tall → height' },
                { jp: '大きい → 大きさ (おおきさ)', reading: 'おおきい → おおきさ', en: 'big → size' }
            ]},
            { title: 'A-5 · Polite Wondering (〜でしょうか)', items: [
                { jp: '何時ごろ到着するでしょうか。', reading: 'なんじごろとうちゃくするでしょうか。', en: 'Around what time might it arrive?' },
                { jp: 'テストはうまくいくでしょうか。', reading: 'てすとはうまくいくでしょうか。', en: 'I wonder if the test will go well?' },
                { jp: 'この道は危険でしょうか。', reading: 'このみちはきけんでしょうか。', en: 'Might this road be dangerous?' }
            ]},
            { title: 'A-6 · 3 はかります Kanji (測・量・計)', items: [
                { jp: 'ズボンの長さを測ります。', reading: 'ずぼんのながさをはかります。', en: 'Measure length/height/size (測).' },
                { jp: '荷物の重さを量ります。', reading: 'にもつのおもさをはかります。', en: 'Weigh weight/amount (量).' },
                { jp: 'マラソンの時間を計ります。', reading: 'まらそんのじかんをはかります。', en: 'Measure time/speed (計).' }
            ]}
        ],
        b: [
            { jp: '出発の前に、飛行機の便と到着時間を確かめます。', reading: 'しゅっぱつのまえに、ひこうきのびんととうちゃくじかんをたしかめます。', en: 'Before departing, I confirm the flight and arrival time.' },
            { jp: 'この事件の犯人がだれか、警察が調べています。', reading: 'このじけんのはんにんがだれか、けいさつがしらべています。', en: 'The police are investigating who the culprit of this case is.' },
            { jp: '今年のマラソンの大会に出るかどうか、まだ決めていません。', reading: 'ことしのまらそんのたいかいにでるかどうか、まだきめていません。', en: 'I haven’t decided yet whether to enter this year’s marathon.' },
            { jp: '忘年会のあとに、二次会へ行く人が何人いるか数えます。', reading: 'ぼうねんかいのあとに、にじかいへいくひとがなんにんいるかかぞえます。', en: 'I’ll count how many people are going to the after-party after the year-end party.' },
            { jp: '新年会の申し込みの返事を、今週中に出してください。', reading: 'しんねんかいのもうしこみのへんじを、こんしゅうちゅうにだしてください。', en: 'Please send your reply to the New Year’s party application within this week.' },
            { jp: '写真コンテストの結果がどうなるか、とても楽しみです。', reading: 'しゃしんこんてすとのけっかがどうなるか、とてもたのしみです。', en: 'I’m really looking forward to how the photo contest results turn out.' },
            { jp: 'この箱は二十キロ以上あるので、一人で運ぶのは危険です。', reading: 'このはこはにじゅっきろいじょうあるので、ひとりではこぶのはきけんです。', en: 'This box is over 20 kg, so carrying it alone is dangerous.' },
            { jp: '長さは三十センチ以下、重さは五キロ以下でなければなりません。', reading: 'ながさはさんじゅっせんちいか、おもさはごきろいかでなければなりません。', en: 'The length must be 30 cm or less, and weight 5 kg or less.' },
            { jp: '紙の表に名前を書いて、裏に住所を書いてください。', reading: 'かみのおもてになまえをかいて、うらにじゅうしょをかいてください。', en: 'Write your name on the front of the paper and your address on the back.' },
            { jp: '答えに間違いがないかどうか、もう一度よく見てみます。', reading: 'こたえにまちがいがないかどうか、もういちどよくみてみます。', en: 'I’ll look carefully once more to check whether there are any mistakes.' },
            { jp: 'お酒を二杯飲んだら、かなり酔ってしまいました。', reading: 'おさけをにはいのんだら、かなりよってしまいました。', en: 'After drinking two glasses of sake, I got quite drunk.' },
            { jp: 'オートバイの運転手は必ずヘルメットをかぶることが必要です。', reading: 'おーとばいのうんてんしゅはかならずへるめっとをかぶることがひつようです。', en: 'It is necessary for motorcycle riders to always wear a helmet.' },
            { jp: '宇宙から地球を見ると、とても青くて美しいそうです。', reading: 'うちゅうからちきゅうをみると、とてもあおくてうつくしいそうです。', en: 'I heard that when you view Earth from space, it’s very blue and beautiful.' },
            { jp: '試験にどんな問題が出るか、先生に聞いてみました。', reading: 'しけんにどんなもんだいがでるか、せんせいにきいてみました。', en: 'I tried asking the teacher what kind of questions will appear on the exam.' },
            { jp: '成績がよかったので、奨学金の申し込みがうまくいきました。', reading: 'せいせきがよかったので、しょうがくきんのもうしこみがうまくいきました。', en: 'Since my grades were good, the scholarship application went well.' },
            { jp: '机の上にペンが三本と消しゴムが二個置いてあります。', reading: 'つくえのうえにぺんがさんぼんとけしごむがにこおいてあります。', en: 'There are three pens and two erasers placed on the desk.' }
        ],
        c: [
            {
                title: 'C-1 · Checking a Detail (〜か)',
                lines: [
                    { speaker: 'A', jp: '次のバスは何時に出発しますか。', reading: 'つぎのばすはなんじにしゅっぱつしますか。', en: 'What time does the next bus depart?' },
                    { speaker: 'B', jp: 'すみません、何時に出発するか、ちょっと確かめてみますね。', reading: 'すみません、なんじにしゅっぱつするか、ちょっとたしかめてみますね。', en: 'Sorry, let me check what time it departs.' }
                ]
            },
            {
                title: 'C-2 · Confirming Yes/No (〜かどうか)',
                lines: [
                    { speaker: 'A', jp: 'そのニュース、本当ですか。', reading: 'そのにゅーす、ほんとうですか。', en: 'Is that news true?' },
                    { speaker: 'B', jp: 'まだ本当かどうかわからないんです。', reading: 'まだほんとうかどうかわからないんです。', en: 'I don’t know yet whether it’s true or not.' }
                ]
            },
            {
                title: 'C-3 · Trying On Clothes (〜てみます)',
                lines: [
                    { speaker: 'A', jp: 'このズボン、いいですね。', reading: 'このずぼん、いいですね。', en: 'These pants are nice!' },
                    { speaker: 'B', jp: 'よかったら、サイズが合うかどうかはいてみてください。', reading: 'よかったら、さいずがあうかどうかはいてみてください。', en: 'If you like, please try them on to see if the size fits.' }
                ]
            },
            {
                title: 'C-4 · Topic Shift with ところで',
                lines: [
                    { speaker: 'A', jp: 'おつりは大丈夫でした。', reading: 'おつりはだいじょうぶでした。', en: 'The change was all right.' },
                    { speaker: 'B', jp: 'よかったです。ところで、忘年会の返事は出しましたか。', reading: 'よかったです。ところで、ぼうねんかいのへんじはだしましたか。', en: 'Glad to hear. By the way, did you send your reply for the year-end party?' }
                ]
            },
            {
                title: 'C-5 · Polite Wondering (〜でしょうか)',
                lines: [
                    { speaker: 'A', jp: 'もうすぐ試験ですね。', reading: 'もうすぐしけんですね。', en: 'The exam is coming up soon.' },
                    { speaker: 'B', jp: 'ええ、どんな問題が出るでしょうか。少し緊張しますね。', reading: 'ええ、どんなもんだいがでるでしょうか。すこしきんちょうしますね。', en: 'Yes, I wonder what kind of questions will appear? I’m a little nervous.' }
                ]
            }
        ],
        culture: {
            title: 'Reference: L40 Patterns & 3 はかります Kanji',
            items: [
                { icon: '❓', jp: 'Q-word + Plain + か', reading: 'いつおわるか', en: 'Embedded WH-question (DROP だ for N/な-adj!).' },
                { icon: '⚖️', jp: 'Plain + かどうか', reading: 'ほんとうかどうか', en: 'Embedded Yes/No question (“whether or not”).' },
                { icon: '🧪', jp: 'Vてみます', reading: 'はいてみます', en: 'Try doing something to check/experience it.' },
                { icon: '📏', jp: '長さ・重さ・高さ・大きさ', reading: 'ながさ・おもさ・たかさ・おおきさ', en: 'い-adj stem + さ = measurement noun.' },
                { icon: '📐', jp: '測る / 量る / 計る', reading: 'はかります', en: '測(length/size), 量(weight), 計(time/temp).' },
                { icon: '🔢', jp: '〜以上 / 〜以下', reading: 'いじょう・いか', en: '以上 = ≥ (or more); 以下 = ≤ (or less).' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 18 Particle & Grammar Fill-ins
        particles: [
            { kind: 'grammar', before: '会議がいつ終わる', beforeR: 'かいぎがいつおわる', after: '、わかりません。', afterR: '、わかりません。', answer: 'か', options: ['か', 'かどうか', 'のに', 'ほど'], en: 'I don’t know when the meeting ends.', explain: 'With a question word (いつ), use 〜か (NOT かどうか)!' },
            { kind: 'grammar', before: 'その話が本当', beforeR: 'そのはなしがほんとう', after: '、確かめます。', afterR: '、たしかめます。', answer: 'かどうか', options: ['かどうか', 'だかどうか', 'か', 'なので'], en: 'I’ll check whether that story is true or not.', explain: 'Yes/No embedded question → 〜かどうか (DROP だ!).' },
            { kind: 'grammar', before: 'サイズが合うかどうか、ズボンを', beforeR: 'さいずがあうかどうか、ずぼんを', after: 'みます。', afterR: 'みます。', answer: 'はいて', options: ['はいて', 'はいって', 'はく', 'はいた'], en: 'I’ll try on the pants to see if they fit.', explain: 'Vて-form + みます = try doing ~!' },
            { kind: 'grammar', before: 'この山の', beforeR: 'このやまの', after: 'はどのくらいですか。', afterR: 'はどのくらいですか。', answer: '高さ', options: ['高さ', '高い', '高く', '高くて'], en: 'What is the height of this mountain?', explain: 'い-adj stem + さ → 高さ (height)!' },
            { kind: 'grammar', before: 'この荷物の', beforeR: 'このにもつの', after: 'を量ってください。', afterR: 'をはかってください。', answer: '重さ', options: ['重さ', '重い', '重く', '重くて'], en: 'Please weigh this piece of luggage.', explain: '重い → 重さ (weight)!' },
            { kind: 'grammar', before: '飛行機の到着は何時ごろ', beforeR: 'ひこうきのとうちゃくはなんじごろ', after: '。', afterR: '。', answer: 'でしょうか', options: ['でしょうか', 'だでしょうか', 'でか', 'でしょうが'], en: 'Around what time might the flight arrive?', explain: 'Polite softer question: Noun + でしょうか (NO だ!).' },
            { kind: 'grammar', before: '犯人がだれ', beforeR: 'はんにんがだれ', after: '、まだわかりません。', afterR: '、まだわかりません。', answer: 'か', options: ['か', 'だか', 'かどうか', 'でか'], en: 'We still don’t know who the culprit is.', explain: 'Drop だ before か! だれか (NOT だれだか).' },
            { kind: 'grammar', before: '二十キロ', beforeR: 'にじゅっきろ', after: 'の荷物なら無料です。', afterR: 'のにもつならむりょうです。', answer: '以下', options: ['以下', '以上', '製', '中'], en: 'Luggage 20 kg or less is free.', explain: '以下 (いか) = ~ or less (inclusive!).' },
            { kind: 'grammar', before: '二十キロ', beforeR: 'にじゅっきろ', after: 'は特別料金が必要です。', afterR: 'はとくべつりょうきんがひつようです。', answer: '以上', options: ['以上', '以下', '冊', '便'], en: '20 kg or more requires a special fee.', explain: '以上 (いじょう) = ~ or more (inclusive!).' },
            { kind: 'particle', before: 'このズボンは私にサイズ', beforeR: 'このずぼんはわたしにさいず', after: '合います。', afterR: 'あいます。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'These pants fit my size.', explain: 'Fixed pattern: サイズが合います!' },
            { kind: 'particle', before: '昨日、お酒', beforeR: 'きのう、おさけ', after: '酔ってしまいました。', afterR: 'よってしまいました。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'I got drunk on sake yesterday.', explain: 'Always use に with 酔います (お酒に酔う)!' },
            { kind: 'particle', before: '次の試験にどんな問題', beforeR: 'つぎのしけんにどんなもんだい', after: '出るか気になります。', afterR: 'でるかきになります。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'I wonder what questions will appear on the next test.', explain: '問題が出ます = a question appears (intransitive → が!).' },
            { kind: 'particle', before: 'おつりに間違い', beforeR: 'おつりにまちがい', after: 'ないか数えます。', afterR: 'ないかかぞえます。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'I count to check if there’s no mistake in the change.', explain: '間違いがない = there is no mistake.' },
            { kind: 'particle', before: '消しゴムを二', beforeR: 'けしごむをに', after: '買いました。', afterR: 'かいました。', answer: '個', options: ['個', '本', '杯', '冊'], en: 'I bought two erasers.', explain: 'Small items like erasers take 〜個 (にこ)!' },
            { kind: 'particle', before: '鉛筆を三', beforeR: 'えんぴつをさん', after: '借りてもいいですか。', afterR: 'かりてもいいですか。', answer: '本', options: ['本', '個', '杯', '冊'], en: 'May I borrow three pencils?', explain: 'Long cylindrical objects take 〜本 (さんぼん)!' },
            { kind: 'particle', before: 'ビールを二', beforeR: 'びーるをに', after: '飲みました。', afterR: 'のみました。', answer: '杯', options: ['杯', '個', '本', '冊'], en: 'I drank two glasses of beer.', explain: 'Drinks in cups/glasses take 〜杯 (にはい)!' },
            { kind: 'particle', before: '紙の表', beforeR: 'かみのおもて', after: '名前を書いてください。', afterR: 'なまえをかいてください。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'Please write your name on the front of the paper.', explain: 'Surface where you write takes に!' },
            { kind: 'grammar', before: '＿＿＿＿、明日の予定を確かめましたか。', beforeR: 'ところで、あしたのよていをたしかめましたか。', after: '', afterR: '', answer: 'ところで', options: ['ところで', 'ですから', 'しかし', 'それから'], en: 'By the way, did you confirm tomorrow’s schedule?', explain: 'ところで smoothly changes the topic!' }
        ],

        // 22 BIG Interactive Renshuu (れんしゅう) Practice Questions!
        renshuu: [
            { tag: '練習A · 〜か vs 〜かどうか', prompt: '「電車が ＿＿ 到着するか、調べてください。」', reading: 'でんしゃがなんじにとうちゃくするか、しらべてください。', en: 'Pick the word matching 〜か (WH-question).', options: ['何時に (なんじに)', '来るかどうか', '本当かどうか', 'はい'], answer: 0, explain: 'WH-question word (いつ・どこ・何時に・だれ) pairs with 〜か!' },
            { tag: '練習A · 〜か vs 〜かどうか', prompt: '「この話が ＿＿＿＿ わかりません。」', reading: 'このはなしがほんとうかどうかわかりません。', en: 'No question word! “I don’t know whether it’s true.”', options: ['本当かどうか', '本当だかどうか', '本当か', '本当だから'], answer: 0, explain: 'Yes/No embedded question → 本当かどうか (NO だ!)!' },
            { tag: '練習A · The だ Trap!', prompt: 'Which sentence is CORRECT Japanese?', reading: 'だれがはんにんかわかりません。', en: '“I don’t know who the culprit is.”', options: ['だれが犯人か、わかりません。', 'だれが犯人だか、わかりません。', 'だれが犯人かどうか、わかりません。', 'だれは犯人のか、わかりません。'], answer: 0, explain: 'NEVER put だ before か (and never combine だれ with かどうか)!' },
            { tag: '練習A · 〜てみます', prompt: '「おいしいかどうかわからないので、少し ＿＿＿＿。」', reading: 'すこしたべてみます。', en: '“I’ll try eating a little to find out!”', options: ['食べてみます', '食べるみます', '食べたみます', '食べられます'], answer: 0, explain: 'Vて-form + みます = try doing ~!' },
            { tag: '練習A · 〜さ Nouns', prompt: '長い (long) → noun “length”?', reading: 'ながさ', en: 'Convert い-adjective to measurement noun.', options: ['長さ (ながさ)', '長み (ながみ)', '長だ (ながだ)', '長く (ながく)'], answer: 0, explain: 'Drop い + さ → 長さ (ながさ)!' },
            { tag: '練習A · 〜さ Nouns', prompt: '大きい (big) → noun “size”?', reading: 'おおきさ', en: 'e.g. 箱の＿＿＿＿を測ります。', options: ['大きさ (おおきさ)', '大いさ (おおいさ)', '大き (おおき)', '大きな (おおきな)'], answer: 0, explain: '大きい → 大きさ (おおきさ)!' },
            { tag: '練習A · 3 はかります Kanji', prompt: '「荷物の重さを ＿＿＿＿。」 — Which kanji?', reading: 'にもつのおもさをはかります。', en: 'Weighing weight / amount:', options: ['量ります (weight)', '測ります (length/size)', '計ります (time/temp)', '数えます (count)'], answer: 0, explain: '量 = weight/volume! 測 = length/height/size! 計 = time/temp!' },
            { tag: '練習A · 3 はかります Kanji', prompt: '「ズボンの長さを ＿＿＿＿。」 — Which kanji?', reading: 'ずぼんのながさをはかります。', en: 'Measuring length/height/size:', options: ['測ります (length/size)', '量ります (weight)', '計ります (time/temp)', '確かめます (confirm)'], answer: 0, explain: '測ります measures physical dimensions (length, height, depth, size)!' },
            { tag: '練習A · 3 はかります Kanji', prompt: '「マラソンの時間を ＿＿＿＿。」 — Which kanji?', reading: 'まらそんのじかんをはかります。', en: 'Measuring time / temperature:', options: ['計ります (time/temp)', '測ります (length/size)', '量ります (weight)', '合います (fits)'], answer: 0, explain: '計ります (clock/count radical) measures time and temperature!' },
            { tag: '練習A · Polite 〜でしょうか', prompt: 'Which is the MOST polite way to ask a stranger “Is this flight on time?”', reading: 'このびんは時間どおりでしょうか。', en: 'Soft, tentative polite inquiry:', options: ['時間どおりでしょうか。', '時間どおりか。', '時間どおりだか。', '時間どおりだろう。'], answer: 0, explain: '〜でしょうか is polite and gentle (drop だ for nouns/な-adj!).' },
            { tag: '練習B · Opposites', prompt: '出発します (depart) ↔ ＿＿＿＿?', reading: 'とうちゃくします', en: 'Opposite of departing?', options: ['到着します (arrive)', '確かめます (confirm)', '数えます (count)', '酔います (get drunk)'], answer: 0, explain: '出発 (departure) ↔ 到着 (arrival)!' },
            { tag: '練習B · Opposites', prompt: '表 (おもて, front side) ↔ ＿＿＿＿?', reading: 'うら', en: 'Opposite side of paper/coin?', options: ['裏 (うら, back)', '傷 (きず, scratch)', '返事 (へんじ)', '宇宙 (うちゅう)'], answer: 0, explain: '表 (front/obverse) ↔ 裏 (back/reverse)!' },
            { tag: '練習B · Opposites', prompt: '〜以上 (or more) ↔ ＿＿＿＿?', reading: 'いか', en: '“or less” (inclusive limit):', options: ['〜以下 (いか)', '〜以内 (いない)', '〜以外 (いがい)', '〜中 (じゅう)'], answer: 0, explain: '以上 (≥) ↔ 以下 (≤)!' },
            { tag: '練習B · Party Sequence', prompt: 'What is the party held AFTER a 忘年会 (year-end party)?', reading: 'にじかい', en: 'After-party / second round:', options: ['二次会 (にじかい)', '新年会 (しんねんかい)', '大会 (たいかい)', 'コンテスト'], answer: 0, explain: '二次会 = second party / after-party!' },
            { tag: '練習B · Counter Sound Trap', prompt: 'How do you read 「1本・3本」 (long items)?', reading: 'いっぽん・さんぼん', en: 'Pick the correct Japanese readings:', options: ['いっぽん・さんぼん', 'いちほん・さんほん', 'いっほん・さんぽん', 'いっぽん・さんぽん'], answer: 0, explain: '1本(いっぽん), 3本(さんぼん), 6本(ろっぽん), 8本(はっぽん), 10本(じゅっぽん)!' },
            { tag: '練習B · Counter Sound Trap', prompt: 'How do you read 「1杯・3杯」 (cups/glasses)?', reading: 'いっぱい・さんばい', en: 'Pick the correct Japanese readings:', options: ['いっぱい・さんばい', 'いちはい・さんはい', 'いっはい・さんぱい', 'いっぱい・さんぱい'], answer: 0, explain: '1杯(いっぱい), 3杯(さんばい), 6杯(ろっぱい), 8杯(はっぱい), 10杯(じゅっぱい)!' },
            { tag: '練習B · Idiomatic Verb', prompt: '「テストが ＿＿＿＿ いきます。」 (“go well”)', reading: 'うまくいきます', en: 'Common L40 expression:', options: ['うまく (successfully)', 'おおきく', 'ながく', 'おもく'], answer: 0, explain: 'うまくいきます = go well / turn out smoothly!' },
            { tag: '練習B · Collocation', prompt: '「サイズが ＿＿＿＿。」 (“The size fits.”)', reading: 'さいずがあいます', en: 'Pick the right verb:', options: ['合います (あいます)', '酔います (よいます)', '出ます (でます)', '計ります (はかります)'], answer: 0, explain: 'サイズが合います = the size fits!' },
            { tag: '練習B · News Vocabulary', prompt: '「事件の ＿＿＿＿ をつかまえました。」 (“caught the culprit of the case”)', reading: 'はんにん', en: 'Who commits a crime/incident?', options: ['犯人 (はんにん)', '運転手 (うんてんしゅ)', '建築家 (けんちくか)', '科学者 (かがくしゃ)'], answer: 0, explain: '犯人 = criminal / culprit; 事件 = incident / case!' },
            { tag: '練習B · Topic Shift', prompt: 'Which word smoothly changes the topic to something new?', reading: 'ところで', en: '“By the way…”', options: ['ところで', 'それで', 'ですから', 'しかし'], answer: 0, explain: 'ところで = “By the way…” (changes conversation topic)!' },
            { tag: '練習C · Fitting Room Reply', prompt: 'A: 「このズボン、はいてみてもいいですか。」', reading: 'このずぼん、はいてみてもいいですか。', en: 'Best shop-staff reply?', options: ['はい、どうぞ。サイズが合うかどうか確かめてみてください。', 'はい、お酒に酔いました。', 'いいえ、犯人です。', '二十キロ以上です。'], answer: 0, explain: 'Polite store reply combining 〜かどうか and 〜てみてください!' },
            { tag: '練習C · Checking Before Leaving', prompt: 'A: 「おつり、合っていますか。」', reading: 'おつり、あっていますか。', en: 'Best natural reply?', options: ['ちょっと間違いがないか、数えてみますね。', '宇宙へ行きます。', 'マラソンに出ます。', '新年会です。'], answer: 0, explain: 'Count to check if there’s no mistake: 間違いがないか数えてみます!' }
        ],

        // 14 Sentence Builder prompts
        sentences: [
            { en: 'I don’t know when the meeting ends.', tokens: ['会議が', 'いつ', '終わるか、', 'わかりません'], readings: ['かいぎが', 'いつ', 'おわるか、', 'わかりません'], full: '会議がいつ終わるか、わかりません。', fullR: 'かいぎがいつおわるか、わかりません。' },
            { en: 'I’ll check whether it is true.', tokens: ['本当か', 'どうか、', '確かめて', 'みます'], readings: ['ほんとうか', 'どうか、', 'たしかめて', 'みます'], full: '本当かどうか、確かめてみます。', fullR: 'ほんとうかどうか、たしかめてみます。' },
            { en: 'I’ll try on these pants.', tokens: ['この', 'ズボンを', 'はいて', 'みます'], readings: ['この', 'ずぼんを', 'はいて', 'みます'], full: 'このズボンをはいてみます。', fullR: 'このずぼんをはいてみます。' },
            { en: 'Please weigh this luggage.', tokens: ['この荷物の', '重さを', '量って', 'ください'], readings: ['このにもつの', 'おもさを', 'はかって', 'ください'], full: 'この荷物の重さを量ってください。', fullR: 'このにもつのおもさをはかってください。' },
            { en: 'Please measure the length of the pants.', tokens: ['ズボンの', '長さを', '測って', 'ください'], readings: ['ずぼんの', 'ながさを', 'はかって', 'ください'], full: 'ズボンの長さを測ってください。', fullR: 'ずぼんのながさをはかってください。' },
            { en: 'We don’t know who the culprit is.', tokens: ['犯人が', 'だれか、', 'まだ', 'わかりません'], readings: ['はんにんが', 'だれか、', 'まだ', 'わかりません'], full: '犯人がだれか、まだわかりません。', fullR: 'はんにんがだれか、まだわかりません。' },
            { en: 'I’ll count if the change is right.', tokens: ['おつりに', '間違いが', 'ないか', '数えます'], readings: ['おつりに', 'まちがいが', 'ないか', 'かぞえます'], full: 'おつりに間違いがないか数えます。', fullR: 'おつりにまちがいがないかかぞえます。' },
            { en: 'I haven’t replied about the party yet.', tokens: ['忘年会の', '返事を', 'まだ', 'していません'], readings: ['ぼうねんかいの', 'へんじを', 'まだ', 'していません'], full: '忘年会の返事をまだしていません。', fullR: 'ぼうねんかいのへんじをまだしていません。' },
            { en: 'I wonder if it will go well.', tokens: ['うまく', 'いく', 'でしょう', 'か'], readings: ['うまく', 'いく', 'でしょう', 'か'], full: 'うまくいくでしょうか。', fullR: 'うまくいくでしょうか。' },
            { en: 'Write your name on the front.', tokens: ['紙の', '表に', '名前を', '書いてください'], readings: ['かみの', 'おもてに', 'なまえを', 'かいてください'], full: '紙の表に名前を書いてください。', fullR: 'かみのおもてになまえをかいてください。' },
            { en: 'Luggage 20 kg or less is free.', tokens: ['二十キロ', '以下の', '荷物は', '無料です'], readings: ['にじゅっきろ', 'いかの', 'にもつは', 'むりょうです'], full: '二十キロ以下の荷物は無料です。', fullR: 'にじゅっきろいかのにもつはむりょうです。' },
            { en: 'Check if there are any scratches.', tokens: ['傷が', 'ないか', 'どうか、', '見てください'], readings: ['きずが', 'ないか', 'どうか、', 'みてください'], full: '傷がないかどうか、見てください。', fullR: 'きずがないかどうか、みてください。' },
            { en: 'I drank two glasses of beer.', tokens: ['ビールを', '二杯', '飲み', 'ました'], readings: ['びーるを', 'にはい', 'のみ', 'ました'], full: 'ビールを二杯飲みました。', fullR: 'びーるをにはいのみました。' },
            { en: 'When does the flight depart?', tokens: ['便が', '何時に', '出発するか', '確かめます'], readings: ['びんが', 'なんじに', 'しゅっぱつするか', 'たしかめます'], full: '便が何時に出発するか確かめます。', fullR: 'びんがなんじにしゅっぱつするかたしかめます。' }
        ],

        // 12 Roleplay Reply prompts (with optReadings & optEn!)
        roleplay: [
            { speaker: 'このズボン、はいてみてもいいですか。', reading: 'このずぼん、はいてみてもいいですか。', options: ['はい、どうぞ。サイズが合うかどうか確かめてみてください。', 'いいえ、犯人です。', '二十キロです。', '宇宙です。'], optReadings: ['はい、どうぞ。さいずがあうかどうかたしかめてみてください。', 'いいえ、はんにんです。', 'にじゅっきろです。', 'うちゅうです。'], optEn: ['Yes, please. Try checking if the size fits.', 'No, culprit.', '20 kg.', 'Space.'], answer: 0, en: 'May I try on these pants?' },
            { speaker: '飛行機の便は何時に出発しますか。', reading: 'ひこうきのびんはなんじにしゅっぱつしますか。', options: ['ちょっと今、確かめてみますね。', 'お酒に酔いました。', '傷があります。', '二杯飲みました。'], optReadings: ['ちょっといま、たしかめてみますね。', 'おさけによいました。', 'きずがあります。', 'にはいのみました。'], optEn: ['Let me confirm right now.', 'Got drunk.', 'Has a scratch.', 'Drank 2 glasses.'], answer: 0, en: 'What time does the flight depart?' },
            { speaker: 'その話、本当ですか。', reading: 'そのはなし、ほんとうですか。', options: ['まだ本当かどうかわからないんです。', '長さは十センチです。', '忘年会です。', 'マラソンです。'], optReadings: ['まだほんとうかどうかわからないんです。', 'ながさはじゅっせんちです。', 'ぼうねんかいです。', 'まらそんです。'], optEn: ['I don’t know yet whether it’s true or not.', 'Length is 10 cm.', 'Year-end party.', 'Marathon.'], answer: 0, en: 'Is that story true?' },
            { speaker: '忘年会の二次会にも来ますか。', reading: 'ぼうねんかいのにじかいにもきますか。', options: ['行くかどうか、今日中に返事しますね。', '紙の裏です。', '運転手です。', '地球です。'], optReadings: ['いくかどうか、きょうじゅうにへんじしますね。', 'かみのうらです。', 'うんてんしゅです。', 'ちきゅうです。'], optEn: ['I’ll reply today about whether I’m going.', 'Back of paper.', 'Driver.', 'Earth.'], answer: 0, en: 'Are you coming to the after-party too?' },
            { speaker: 'この箱、重さはどのくらいですか。', reading: 'このはこ、おもさはどのくらいですか。', options: ['量ってみますね。たぶん二十キロ以下です。', '三本あります。', '危険な道です。', 'コンテストです。'], optReadings: ['はかってみますね。たぶんにじゅっきろいかです。', 'さんぼんあります。', 'きけんなみちです。', 'こんてすとです。'], optEn: ['I’ll weigh it. Probably 20 kg or less.', 'Three long items.', 'Dangerous road.', 'Contest.'], answer: 0, en: 'How heavy is this box?' },
            { speaker: 'あ、おつりが合っているか心配ですね。', reading: 'あ、おつりがあっているかしんぱいですね。', options: ['念のため、もう一度数えてみます。', 'はい、到着しました。', '成績がいいです。', '新年会です。'], optReadings: ['ねんのため、もういちどかぞえてみます。', 'はい、とうちゃくしました。', 'せいせきがいいです。', 'しんねんかいです。'], optEn: ['I’ll count it once more just in case.', 'Yes, arrived.', 'Good grades.', 'New Year’s party.'], answer: 0, en: 'I wonder if the change is right.' },
            { speaker: '明日の大会、うまくいくでしょうか。', reading: 'あしたのたいかい、うまくいくでしょうか。', options: ['たくさん練習したから、きっと大丈夫ですよ！', 'オートバイです。', '傷です。', '二個です。'], optReadings: ['たくさんれんしゅうしたから、きっとだいじょうぶですよ！', 'おーとばいです。', 'きずです。', 'にこです。'], optEn: ['You practiced a lot, so I’m sure it’ll be fine!', 'Motorcycle.', 'Scratch.', 'Two small items.'], answer: 0, en: 'I wonder if tomorrow’s tournament will go well?' },
            { speaker: '事件の犯人はもうわかりましたか。', reading: 'じけんのはんにんはもうわかりましたか。', options: ['いいえ、だれが犯人かまだ調べています。', 'はい、はいてみます。', '高さです。', 'おいしかったです。'], optReadings: ['いいえ、だれがはんにんかまだしらべています。', 'はい、はいてみます。', 'たかさです。', 'おいしかったです。'], optEn: ['No, they’re still investigating who the culprit is.', 'Yes, I’ll try them on.', 'Height.', 'It was delicious.'], answer: 0, en: 'Do they know who the culprit is yet?' },
            { speaker: 'ところで、新年会の申し込みはしましたか。', reading: 'ところで、しんねんかいのもうしこみはしましたか。', options: ['あ、まだです！いつまでか確かめますね。', 'お酒に酔いました。', '紙の表です。', '地球です。'], optReadings: ['あ、まだです！いつまでかたしかめますね。', 'おさけによいました。', 'かみのおもてです。', 'ちきゅうです。'], optEn: ['Oh, not yet! I’ll check when the deadline is.', 'Got drunk.', 'Front of paper.', 'Earth.'], answer: 0, en: 'By the way, did you apply for the New Year’s party?' },
            { speaker: 'この料理、辛いでしょうか。', reading: 'このりょうり、からいでしょうか。', options: ['どうでしょうか。少し食べてみますね！', 'はい、出発します。', '鉛筆二本です。', '運転手です。'], optReadings: ['どうでしょうか。すこしたべてみますね！', 'はい、しゅっぱつします。', 'えんぴつにほんです。', 'うんてんしゅです。'], optEn: ['I wonder? I’ll try tasting a little!', 'Yes, departing.', 'Two pencils.', 'Driver.'], answer: 0, en: 'I wonder if this dish is spicy?' },
            { speaker: '表と裏、両方に名前を書くんですか。', reading: 'おもてとうら、りょうほうになまえをかくんですか。', options: ['いいえ、表だけで大丈夫ですよ。', 'ビールを三杯です。', '宇宙です。', '大会です。'], optReadings: ['いいえ、おもてだけでだいじょうぶですよ。', 'びーるをさんばいです。', 'うちゅうです。', 'たいかいです。'], optEn: ['No, just the front is fine.', 'Three beers.', 'Space.', 'Tournament.'], answer: 0, en: 'Do we write our name on both front and back?' },
            { speaker: 'よかったら、一杯飲みませんか。', reading: 'よかったら、いっぱいのみませんか。', options: ['いいですね！でもすぐ酔うので一杯だけにします。', 'いいえ、長さです。', '事件です。', '傷です。'], optReadings: ['いいですね！でもすぐようのでいっぱいだけにします。', 'いいえ、ながさです。', 'じけんです。', 'きずです。'], optEn: ['Sounds great! I get drunk easily, so I’ll have just one.', 'No, length.', 'Incident.', 'Scratch.'], answer: 0, en: 'If you like, want to grab a drink?' }
        ],

        // 12 Audio-only Listening (聴解) rounds
        listening: [
            { role: 'A', jp: 'この荷物の重さを量ったら、二十キロ以上ありました。', reading: 'このにもつのおもさをはかったら、にじゅっきろいじょうありました。', en: 'When I weighed this luggage, it was over 20 kg.', question: 'How heavy was the luggage?', options: ['20 kg or more', 'Under 5 kg', '10 kg', '15 kg'], answer: 0, explain: '二十キロ以上 = 20 kg or more.' },
            { role: 'B', jp: 'サイズが合うかどうか、このズボンをはいてみます。', reading: 'さいずがあうかどうか、このずぼんをはいてみます。', en: 'I’ll try on these pants to see if the size fits.', question: 'Why is the speaker trying on the pants?', options: ['To check if the size fits', 'To measure weight', 'To count scratches', 'For a marathon'], answer: 0, explain: 'サイズが合うかどうか = whether the size fits.' },
            { role: 'A', jp: '明日の飛行機の便が何時に出発するか、確かめます。', reading: 'あしたのひこうきのびんがなんじにしゅっぱつするか、たしかめます。', en: 'I’ll confirm what time tomorrow’s flight departs.', question: 'What is the speaker confirming?', options: ['Flight departure time', 'Luggage weight', 'Party date', 'Test grades'], answer: 0, explain: '便が何時に出発するか = what time the flight departs.' },
            { role: 'B', jp: '忘年会の二次会に行くかどうか、まだ決めていません。', reading: 'ぼうねんかいのにじかいにいくかどうか、まだきめていません。', en: 'I haven’t decided yet whether I’m going to the year-end after-party.', question: 'What hasn’t the speaker decided?', options: ['Whether to attend the after-party', 'What pants to buy', 'Which flight to take', 'Where to run'], answer: 0, explain: '二次会に行くかどうか.' },
            { role: 'A', jp: '紙の表に名前を書いて、裏に住所を書いてください。', reading: 'かみのおもてになまえをかいて、うらにじゅうしょをかいてください。', en: 'Please write your name on the front and your address on the back.', question: 'What goes on the BACK (裏)?', options: ['Your address', 'Your name', 'Your height', 'Your flight number'], answer: 0, explain: '裏に住所を書いてください.' },
            { role: 'B', jp: 'この事件の犯人がだれか、警察がまだ調べています。', reading: 'このじけんのはんにんがだれか、けいさつがまだしらべています。', en: 'The police are still investigating who the culprit of this case is.', question: 'Who is investigating the culprit?', options: ['The police', 'The driver', 'The teacher', 'The shop staff'], answer: 0, explain: '警察がまだ調べています.' },
            { role: 'A', jp: 'おつりに間違いがないか、もう一度数えてみてください。', reading: 'おつりにまちがいがないか、もういちどかぞえてみてください。', en: 'Please try counting once more to see if there’s a mistake in the change.', question: 'What should you count?', options: ['The change (おつり)', 'Erasers', 'Pencils', 'Glasses'], answer: 0, explain: 'おつりに間違いがないか.' },
            { role: 'B', jp: '机の上に消しゴムが二個と、ペンが三本あります。', reading: 'つくえのうえにけしごむがにこと、ぺんがさんぼんあります。', en: 'On the desk there are two erasers and three pens.', question: 'How many pens are on the desk?', options: ['3 pens', '2 pens', '1 pen', '5 pens'], answer: 0, explain: 'ペンが三本 = 3 pens.' },
            { role: 'A', jp: 'この山は高さが三千メートル以上あって、登るのは危険です。', reading: 'このやまはたかさがさんぜんめーとるいじょうあって、のぼるのはきけんです。', en: 'This mountain is over 3,000 meters high, so climbing it is dangerous.', question: 'How tall is the mountain?', options: ['Over 3,000 meters', '1,000 meters', '500 meters', '2,000 meters'], answer: 0, explain: '高さが三千メートル以上.' },
            { role: 'B', jp: 'お酒に酔いやすいので、ビールは一杯だけにします。', reading: 'おさけによいやすいので、びーるはいっぱいだけにします。', en: 'I get drunk easily, so I’ll only have one glass of beer.', question: 'How many beers will the speaker drink?', options: ['Just 1 glass', '2 glasses', '3 glasses', 'None'], answer: 0, explain: '一杯だけ = just one glass.' },
            { role: 'A', jp: '写真コンテストの申し込みは来週の金曜日までです。', reading: 'しゃしんこんてすとのもうしこみはらいしゅうのきんようびまでです。', en: 'The application deadline for the photo contest is next Friday.', question: 'When is the deadline?', options: ['Next Friday', 'This Monday', 'Tomorrow', 'Next month'], answer: 0, explain: '来週の金曜日まで.' },
            { role: 'B', jp: '宇宙から見た地球は、とても青くてきれいだそうです。', reading: 'うちゅうからみたちきゅうは、とてもあおくてきれいだそうです。', en: 'They say Earth viewed from space is very blue and pretty.', question: 'Where is Earth being viewed from?', options: ['Space (宇宙)', 'A mountain', 'A plane', 'A boat'], answer: 0, explain: '宇宙から見た地球.' }
        ],

        // 14 Kanji -> Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
        writing: [
            { mode: 'draw', level: 'n4', jp: '数', reading: 'かぞえる', en: 'count (数えます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['かぞえる', 'たしかめる', 'かえる', 'おぼえる'] },
            { mode: 'draw', level: 'n4', jp: '測', reading: 'はかる', en: 'measure length/size (測ります)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['はかる', 'わかる', 'かかる', 'さがる'] },
            { mode: 'draw', level: 'n4', jp: '酔', reading: 'よう', en: 'get drunk (酔います)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['よう', 'あう', 'かう', 'いう'] },
            { mode: 'draw', level: 'n4', jp: '表', reading: 'おもて', en: 'front side (表)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['おもて', 'うら', 'よこ', 'なか'] },
            { mode: 'draw', level: 'n4', jp: '裏', reading: 'うら', en: 'back side (裏)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['うら', 'おもて', 'そと', 'まえ'] },
            { mode: 'draw', level: 'n4', jp: '傷', reading: 'きず', en: 'scratch / flaw (傷)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['きず', 'みず', 'ちず', 'かず'] },
            { mode: 'draw', level: 'n4', jp: '長', reading: 'ながさ', en: 'length (長さ)', hint: 'Measurement noun!', hiraganaOptions: ['ながさ', 'おもさ', 'たかさ', 'おおきさ'] },
            { mode: 'draw', level: 'n4', jp: '重', reading: 'おもさ', en: 'weight (重さ)', hint: 'Measurement noun!', hiraganaOptions: ['おもさ', 'ながさ', 'ふかさ', 'ひろさ'] },
            { mode: 'type', jp: '出発', reading: 'しゅっぱつ', en: 'departure', hint: 'Choose hiragana or type!', hiraganaOptions: ['しゅっぱつ', 'とうちゃく', 'はんにん', 'よてい'], accept: ['出発', 'しゅっぱつ', 'shuppatsu'] },
            { mode: 'type', jp: '到着', reading: 'とうちゃく', en: 'arrival', hint: 'Choose hiragana or type!', hiraganaOptions: ['とうちゃく', 'しゅっぱつ', 'せいせき', 'じけん'], accept: ['到着', 'とうちゃく', 'touchaku', 'tochaku'] },
            { mode: 'type', jp: '忘年会', reading: 'ぼうねんかい', en: 'year-end party', hint: 'Choose hiragana or type!', hiraganaOptions: ['ぼうねんかい', 'しんねんかい', 'にじかい', 'たいかい'], accept: ['忘年会', 'ぼうねんかい', 'bounenkai', 'bonenkai'] },
            { mode: 'type', jp: '返事', reading: 'へんじ', en: 'reply / answer', hint: 'Choose hiragana or type!', hiraganaOptions: ['へんじ', 'きず', 'よてい', 'いじょう'], accept: ['返事', 'へんじ', 'henji'] },
            { mode: 'type', jp: '危険', reading: 'きけん', en: 'dangerous', hint: 'Choose hiragana or type!', hiraganaOptions: ['きけん', 'ひつよう', 'じけん', 'あんぜん'], accept: ['危険', 'きけん', 'kiken'] },
            { mode: 'type', jp: '宇宙', reading: 'うちゅう', en: 'space / universe', hint: 'Choose hiragana or type!', hiraganaOptions: ['うちゅう', 'ちきゅう', 'せかい', 'かいがい'], accept: ['宇宙', 'うちゅう', 'uchuu', 'uchu'] }
        ]
    }
};
