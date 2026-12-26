/**
 * JLPT N4 Structured Lesson — Lesson 36 (第36課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 56 Kotoba (ALL Minna no Nihongo II Lesson 36 verbs with ます + dict + group, adjectives/adverbs, health/sports/daily nouns & expressions)
 *  - 7 Grammar Patterns (Vdict/Vない ように, 〜ようになります / 〜なくなります, 〜ようにしています, 〜ようにしてください, 〜ように vs 〜ために, 〜ようになる vs 〜ようにする vs 〜ようにしている, key collocations & adverbs)
 *  - 8 Example Sentences (Reibun)
 *  - Full 12-line Kaiwa (Dialogue — 健康と毎日の習慣 / Getting used to life, health & daily habits)
 *  - BIG Renshuu A (6 groups) / B (16 sentences) / C (5 dialogues) + Quick Reference Card
 *  - Rich Game Pack:
 *      · 16 Particle & Grammar Fill-in prompts (tagged kind: 'particle' | 'grammar')
 *      · 18 BIG Interactive Renshuu (れんしゅう) Practice questions
 *      · 14 Sentence Builder prompts
 *      · 10 Roleplay Reply prompts (with optReadings & optEn)
 *      · 10 Listening (聴解) audio-only comprehension prompts
 *      · 14 Kanji → Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[36] = {
    id: 36,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'So That, Becoming & Habits',
    titleJp: '〜ように・〜ようになる・〜ようにしている',
    summary: 'Complete Lesson 36: 〜ように (so that / in order to), 〜ようになります / 〜なくなります (come to be able / no longer), 〜ようにしています (daily habits), 〜ようにしてください, all kotoba, BIG Renshuu practice, listening & kanji-to-hiragana choice quiz.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '届きます', reading: 'とどきます', en: 'be delivered / reach', pos: 'verb', polite: '届きます', dict: '届く (とどく) · G1 int.' },
        { cat: 'Verbs', jp: '出ます', reading: 'でます', en: 'participate in (a match / race)', pos: 'verb', polite: '出ます', dict: '出る (でる) · G2 int.' },
        { cat: 'Verbs', jp: '打ちます', reading: 'うちます', en: 'type / strike (パソコンを〜)', pos: 'verb', polite: '打ちます', dict: '打つ (うつ) · G1 tr.' },
        { cat: 'Verbs', jp: '貯金します', reading: 'ちょきんします', en: 'save money', pos: 'verb', polite: '貯金します', dict: '貯金する · G3' },
        { cat: 'Verbs', jp: '太ります', reading: 'ふとります', en: 'gain weight / get fat', pos: 'verb', polite: '太ります', dict: '太る (ふとる) · G1 int.' },
        { cat: 'Verbs', jp: 'やせます', reading: 'やせます', en: 'lose weight / get slim', pos: 'verb', polite: 'やせます', dict: 'やせる · G2 int.' },
        { cat: 'Verbs', jp: '過ぎます', reading: 'すぎます', en: 'pass (7時を〜 / time limit)', pos: 'verb', polite: '過ぎます', dict: '過ぎる (すぎる) · G2 int.' },
        { cat: 'Verbs', jp: '慣れます', reading: 'なれます', en: 'get used to (生活に〜)', pos: 'verb', polite: '慣れます', dict: '慣れる (なれる) · G2 int.' },
        { cat: 'Verbs', jp: '食べられます', reading: 'たべられます', en: 'can eat (potential)', pos: 'verb', polite: '食べられます', dict: '食べられる · G2 pot.' },
        { cat: 'Verbs', jp: '泳げます', reading: 'およげます', en: 'can swim (potential)', pos: 'verb', polite: '泳げます', dict: '泳げる (およげる) · G1 pot.' },
        { cat: 'Verbs', jp: '話せます', reading: 'はなせます', en: 'can speak (potential)', pos: 'verb', polite: '話せます', dict: '話せる (はなせる) · G1 pot.' },
        { cat: 'Verbs', jp: '聞こえます', reading: 'きこえます', en: 'can hear / be audible', pos: 'verb', polite: '聞こえます', dict: '聞こえる · G2 int.' },
        { cat: 'Verbs', jp: '見えます', reading: 'みえます', en: 'can see / be visible', pos: 'verb', polite: '見えます', dict: '見える · G2 int.' },
        { cat: 'Verbs', jp: '遅れます', reading: 'おくれます', en: 'be late (for time/train)', pos: 'verb', polite: '遅れます', dict: '遅れる (おくれる) · G2 int.' },
        { cat: 'Verbs', jp: '忘れます', reading: 'わすれます', en: 'forget', pos: 'verb', polite: '忘れます', dict: '忘れる (わすれる) · G2 tr.' },
        { cat: 'Verbs', jp: '守ります', reading: 'まもります', en: 'keep / obey (promise / rule)', pos: 'verb', polite: '守ります', dict: '守る (まもる) · G1 tr.' },
        { cat: 'Verbs', jp: '壊れます', reading: 'こわれます', en: 'break / break down (int.)', pos: 'verb', polite: '壊れます', dict: '壊れる (こわれる) · G2 int.' },
        { cat: 'Verbs', jp: '気を付けます', reading: 'きをつけます', en: 'be careful / take care', pos: 'verb', polite: '気を付けます', dict: '気を付ける · G2' },

        // ===== Adjectives & Adverbs =====
        { cat: 'Adjectives & Adverbs', jp: '硬い', reading: 'かたい', en: 'hard / tough', pos: 'い-adj' },
        { cat: 'Adjectives & Adverbs', jp: '軟らかい', reading: 'やわらかい', en: 'soft / tender', pos: 'い-adj' },
        { cat: 'Adjectives & Adverbs', jp: '電子', reading: 'でんし', en: 'electronic', pos: 'noun-prefix' },
        { cat: 'Adjectives & Adverbs', jp: '携帯', reading: 'けいたい', en: 'portable / mobile', pos: 'noun-prefix' },
        { cat: 'Adjectives & Adverbs', jp: 'やっと', reading: 'やっと', en: 'finally / at last', pos: 'adverb' },
        { cat: 'Adjectives & Adverbs', jp: 'かなり', reading: 'かなり', en: 'fairly / considerably', pos: 'adverb' },
        { cat: 'Adjectives & Adverbs', jp: '必ず', reading: 'かならず', en: 'without fail / certainly', pos: 'adverb' },
        { cat: 'Adjectives & Adverbs', jp: '絶対に', reading: 'ぜったいに', en: 'definitely / never (with neg.)', pos: 'adverb' },
        { cat: 'Adjectives & Adverbs', jp: '上手に', reading: 'じょうずに', en: 'well / skillfully', pos: 'adverb' },
        { cat: 'Adjectives & Adverbs', jp: 'できるだけ', reading: 'できるだけ', en: 'as much as possible', pos: 'adverb' },

        // ===== Health, Sports & Daily Life =====
        { cat: 'Health & Daily Life', jp: '工場', reading: 'こうじょう', en: 'factory / plant', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '健康', reading: 'けんこう', en: 'health', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '剣道', reading: 'けんどう', en: 'kendo (Japanese fencing)', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '水泳', reading: 'すいえい', en: 'swimming', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '運動', reading: 'うんどう', en: 'exercise / sports', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '試合', reading: 'しあい', en: 'match / game / tournament', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '約束', reading: 'やくそく', en: 'promise / appointment', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '規則', reading: 'きそく', en: 'rule / regulation', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '習慣', reading: 'しゅうかん', en: 'habit / custom', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '荷物', reading: 'にもつ', en: 'luggage / parcel', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '野菜', reading: 'やさい', en: 'vegetables', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '日記', reading: 'にっき', en: 'diary / journal', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '階段', reading: 'かいだん', en: 'stairs', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: 'エレベーター', reading: 'えれべーたー', en: 'elevator', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '貯金', reading: 'ちょきん', en: 'savings', pos: 'noun' },
        { cat: 'Health & Daily Life', jp: '生活', reading: 'せいかつ', en: 'daily life', pos: 'noun' },

        // ===== Time & Expressions =====
        { cat: 'Time & Expressions', jp: 'このごろ', reading: 'このごろ', en: 'these days / recently', pos: 'noun' },
        { cat: 'Time & Expressions', jp: '毎週', reading: 'まいしゅう', en: 'every week', pos: 'adverb' },
        { cat: 'Time & Expressions', jp: '毎月', reading: 'まいつき', en: 'every month', pos: 'adverb' },
        { cat: 'Time & Expressions', jp: '毎年', reading: 'まいとし', en: 'every year', pos: 'adverb' },
        { cat: 'Time & Expressions', jp: 'お客様', reading: 'おきゃくさま', en: 'guest / customer (polite)', pos: 'noun' },
        { cat: 'Time & Expressions', jp: '特別', reading: 'とくべつ', en: 'special', pos: 'な-adj' },
        { cat: 'Time & Expressions', jp: '電子レンジ', reading: 'でんしれんじ', en: 'microwave oven', pos: 'noun' },
        { cat: 'Time & Expressions', jp: '携帯電話', reading: 'けいたいでんわ', en: 'mobile phone', pos: 'noun' },
        { cat: 'Time & Expressions', jp: '〜ように', reading: '〜ように', en: 'so that / in order to', pos: 'grammar' },
        { cat: 'Time & Expressions', jp: '〜ようになります', reading: '〜ようになります', en: 'come to be able to / change to', pos: 'grammar' },
        { cat: 'Time & Expressions', jp: '〜なくなります', reading: '〜なくなります', en: 'no longer / stop being able to', pos: 'grammar' },
        { cat: 'Time & Expressions', jp: '〜ようにしています', reading: '〜ようにしています', en: 'try to / make a habit of ~', pos: 'grammar' }
    ],

    grammar: [
        {
            pattern: 'V(dict / potential) / V(ない) + ように、V2',
            meaning: 'Purpose — “So that / in order that (non-volitional result or negative prevention)”',
            formula: '[Non-volitional Vる / Potential / Vない] + ように、[Effort / Action V2]',
            note: 'Use 〜ように before results you CANNOT directly force (話せる, わかる, 聞こえる, 見える, 届く, 治る) or any negative goal (遅れないように, 忘れないように, 太らないように)!',
            examples: [
                { jp: '日本語が話せるように、毎日練習しています。', reading: 'にほんごがはなせるように、まいにちれんしゅうしています。', en: 'I practice every day so that I can speak Japanese.' },
                { jp: '遅れないように、早く家を出ます。', reading: 'おくれないように、はやくいえをでます。', en: 'I leave home early so that I won’t be late.' },
                { jp: '後ろの方にも聞こえるように、大きい声で話します。', reading: 'うしろのかたにもきこえるように、おおきいこえではなします。', en: 'I speak loudly so that even people in the back can hear.' }
            ]
        },
        {
            pattern: 'V(dict / potential) + ようになります / V〜なくなります',
            meaning: 'Gradual change in ability, state, or habit — “Come to be able to / No longer…”',
            formula: '[Vる / Potential] + ようになる   ｜   Negative: [Vない → 〜なく] + なる',
            note: 'Describes a change that happened over time! Negative form uses 〜なくなる (NOT 〜ないようになる): 聞こえなくなりました, 食べられなくなりました.',
            examples: [
                { jp: 'やっと自転車に乗れるようになりました。', reading: 'やっとじてんしゃにのれるようになりました。', en: 'I finally became able to ride a bicycle!' },
                { jp: '日本の生活に慣れて、納豆が食べられるようになりました。', reading: 'にほんのせいかつになれて、なっとうがたべられるようになりました。', en: 'After getting used to life in Japan, I came to be able to eat natto.' },
                { jp: '目が悪くなって、小さい字が見えなくなりました。', reading: 'めがわるくなって、ちいさいじがみえなくなりました。', en: 'My eyesight got worse, and I can no longer see small letters.' }
            ]
        },
        {
            pattern: 'V(dict) / V(ない) + ようにしています',
            meaning: 'Ongoing conscious effort or daily habit — “I make a point of ~ / I try to ~”',
            formula: '[Vる / Vない] + ように しています',
            note: 'Shows continuous personal effort — great for talking about health, studying, saving money, and daily routines!',
            examples: [
                { jp: '健康のために、毎日野菜を食べるようにしています。', reading: 'けんこうのために、まいにちやさいをたべるようにしています。', en: 'For my health, I try to eat vegetables every day.' },
                { jp: '夜九時を過ぎたら、何も食べないようにしています。', reading: 'よるくじをすぎたら、なにもたべないようにしています。', en: 'I try not to eat anything after 9 p.m.' },
                { jp: 'できるだけ階段を使うようにしています。', reading: 'できるだけかいだんをつかうようにしています。', en: 'I try to use the stairs as much as possible.' }
            ]
        },
        {
            pattern: 'V(dict) / V(ない) + ようにしてください',
            meaning: 'Polite request to keep up an effort or avoid a mistake — “Please make sure to…”',
            formula: '[Vる / Vない] + ように してください',
            note: 'Softer and more habitual/ongoing than 〜てください! Ideal for rules, health advice, reminders, and workplace instructions.',
            examples: [
                { jp: '約束の時間を必ず守るようにしてください。', reading: 'やくそくのじかんをかならずまもるようにしてください。', en: 'Please make sure to keep the promised time without fail.' },
                { jp: 'かぎを絶対に忘れないようにしてください。', reading: 'かぎをぜったいにわすれないようにしてください。', en: 'Please make sure never to forget your key.' }
            ]
        },
        {
            pattern: '〜ように vs 〜ために (BIG JLPT N4 Trap!)',
            meaning: 'Two ways to say “in order to / so that” — learn the exact difference!',
            formula: '〜ために (volitional goal / noun の)  ｜  〜ように (potential / non-volitional / negative / diff. subject)',
            note: 'Classic N4 exam question: If the verb before it is potential (話せる), non-volitional (わかる・聞こえる・届く), or negative (遅れない), ALWAYS pick 〜ように!',
            table: [
                { type: '〜ために', plain: '車を買うために貯金します', form: 'Volitional action verb (same subject)' },
                { type: '〜ために', plain: '健康のために運動します', form: 'Takes Noun + の + ために' },
                { type: '〜ように', plain: '話せるように練習します', form: 'Potential / non-volitional verb' },
                { type: '〜ように', plain: '忘れないようにメモします', form: 'Negative goal (prevent mistake)' }
            ],
            examples: [
                { jp: '海外へ行くために、毎月貯金しています。', reading: 'かいがいへいくために、まいつきちょきんしています。', en: 'I save money every month in order to go overseas. (volitional → ために!)' }
            ]
        },
        {
            pattern: '〜ようになる vs 〜ようにする vs 〜ようにしている',
            meaning: 'Compare natural change, decision, and ongoing habit',
            formula: 'なる = change happened ｜ する = conscious effort ｜ している = continuous habit',
            note: 'Listen for the ending: 〜ようになりました = progress/milestone achieved; 〜ようにしています = routine you keep doing right now.',
            table: [
                { type: '〜ようになる', plain: '泳げるようになりました', form: 'Came to be able to (change)' },
                { type: '〜なくなる', plain: '食べられなくなりました', form: 'No longer able to (neg. change)' },
                { type: '〜ようにする', plain: '毎日歩くようにします', form: 'Decide / make effort to do' },
                { type: '〜ようにしている', plain: '毎日歩くようにしています', form: 'Ongoing daily habit' }
            ],
            examples: [
                { jp: '最近、毎朝六時に起きるようにしています。', reading: 'さいきん、まいあさろくじにおきるようにしています。', en: 'Recently, I make a habit of waking up at 6 a.m. every morning.' }
            ]
        },
        {
            pattern: 'Key L36 Collocations & Power Adverbs',
            meaning: '必ず · 絶対に (+ ない) · できるだけ · かなり · やっと',
            formula: 'に慣れます · に出ます · を過ぎます · を守ります · が届きます',
            note: 'Remember: 絶対に pairs with NEGATIVE verbs (絶対に遅れないでください / 絶対に忘れません)! And particles: 生活に慣れる, 試合に出る, 7時を過ぎる!',
            examples: [
                { jp: '日本に来て半年、やっと生活に慣れました。', reading: 'にほんにきてはんとし、やっとせいかつになれました。', en: 'After half a year in Japan, I finally got used to daily life.' },
                { jp: '来月の剣道の試合に出るつもりです。', reading: 'らいげつのけんどうのしあいにでるつもりです。', en: 'I plan to participate in next month’s kendo match.' }
            ]
        }
    ],

    sentences: [
        { jp: '早く日本語が話せるように、毎日勉強しています。', reading: 'はやくにほんごがはなせるように、まいにちべんきょうしています。', en: 'I study every day so that I can speak Japanese soon.' },
        { jp: '荷物がすぐ届くように、朝一番に送りました。', reading: 'にもつがすぐとどくように、あさいちばんにおくりました。', en: 'I sent the parcel first thing in the morning so it arrives quickly.' },
        { jp: 'このごろ、パソコンを速く打てるようになりました。', reading: 'このごろ、ぱそこんをはやくうてるようになりました。', en: 'These days, I’ve become able to type quickly on the computer.' },
        { jp: '硬いものが食べられなくなりました。', reading: 'かたいものがたべられなくなりました。', en: 'I can no longer eat hard foods.' },
        { jp: '健康のために、毎日野菜を食べるようにしています。', reading: 'けんこうのために、まいにちやさいをたべるようにしています。', en: 'For my health, I try to eat vegetables every day.' },
        { jp: '絶対に遅れないようにしてくださいね。', reading: 'ぜったいにおくれないようにしてくださいね。', en: 'Please make sure never to be late, okay?' },
        { jp: 'やっと日本の生活に慣れてきました。', reading: 'やっとにほんのせいかつになれてきました。', en: 'I’ve finally started getting used to life in Japan.' },
        { jp: 'できるだけ階段を使って運動するようにしています。', reading: 'できるだけかいだんをつかってうんどうするようにしています。', en: 'I try to exercise by using the stairs as much as possible.' }
    ],

    dialogue: {
        title: 'Kaiwa: Health, Life & Daily Habits (健康と毎日の習慣)',
        lines: [
            { speaker: 'A', jp: 'このごろ、かなりやせましたね！何か特別な運動をしているんですか。', reading: 'このごろ、かなりやせましたね！なにかとくべつなうんどうをしているんですか。', en: 'You’ve lost quite a bit of weight lately! Are you doing some special exercise?' },
            { speaker: 'B', jp: 'ええ、実は来月の水泳の試合に出ることにしたんです。', reading: 'ええ、じつはらいげつのすいえいのしあいにでることにしたんです。', en: 'Yes, actually I decided to participate in next month’s swimming match.' },
            { speaker: 'A', jp: 'すごいですね！前はあまり泳げませんでしたよね。', reading: 'すごいですね！まえはあまりおよげませんでしたよね。', en: 'That’s amazing! You couldn’t swim very well before, right?' },
            { speaker: 'B', jp: 'はい。でも毎週練習して、やっと長く泳げるようになりました。', reading: 'はい。でもまいしゅうれんしゅうして、やっとながくおよげるようになりました。', en: 'Right. But by practicing every week, I finally became able to swim long distances.' },
            { speaker: 'A', jp: '食事にも気を付けていますか。', reading: 'しょくじにもきをつけていますか。', en: 'Are you also being careful about your meals?' },
            { speaker: 'B', jp: '太らないように、夜七時を過ぎたら甘い物を食べないようにしています。', reading: 'ふとらないように、よるしちじをすぎたらあまいものをたべないようにしています。', en: 'So that I don’t gain weight, I try not to eat sweets after 7 p.m.' },
            { speaker: 'A', jp: 'えらいですね！エレベーターも使わないんですか。', reading: 'えらいですね！えれべーたーもつかわないんですか。', en: 'Impressive! Do you avoid using the elevator too?' },
            { speaker: 'B', jp: 'できるだけ階段を使うようにしています。最初は大変でしたが、もう慣れましたよ。', reading: 'できるだけかいだんをつかうようにしています。さいしょはたいへんでしたが、もうなれましたよ。', en: 'I try to use the stairs as much as possible. It was hard at first, but I’m used to it now.' },
            { speaker: 'A', jp: '私も健康のために、何か始めようと思います。', reading: 'わたしもけんこうのために、なにかはじめようとおもいます。', en: 'I think I’ll start something for my health too.' },
            { speaker: 'B', jp: 'いいですね。無理をしないで、毎日続けられるようにしてくださいね。', reading: 'いいですね。むりをしないで、まいにちつづけられるようにしてくださいね。', en: 'Great! Don’t overdo it, and make sure it’s something you can keep up every day.' },
            { speaker: 'A', jp: 'ありがとう！ところで、昨日頼んだ荷物は届きましたか。', reading: 'ありがとう！ところで、きのうたのんだにもつはとどきましたか。', en: 'Thanks! By the way, did the parcel you ordered yesterday arrive?' },
            { speaker: 'B', jp: 'ええ、今朝やっと届きました。壊れないように丁寧に運んでくれましたよ。', reading: 'ええ、けさやっととどきました。こわれないようにていねいにはこんでくれましたよ。', en: 'Yes, it finally arrived this morning. They carried it carefully so it wouldn’t break.' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · 〜ように (Purpose: Potential / Non-volitional)', items: [
                { jp: '日本語が話せるように、勉強します。', reading: 'にほんごがはなせるように、べんきょうします。', en: 'I study so that I can speak Japanese.' },
                { jp: '後ろにも聞こえるように、大きい声で話します。', reading: 'うしろにもきこえるように、おおきいこえではなします。', en: 'I speak loudly so people in the back can hear too.' },
                { jp: '漢字がわかるように、辞書を使います。', reading: 'かんじがわかるように、じしょをつかいます。', en: 'I use a dictionary so I can understand kanji.' }
            ]},
            { title: 'A-2 · 〜ないように (Negative Purpose)', items: [
                { jp: '忘れないように、メモします。', reading: 'わすれないように、めもします。', en: 'I take notes so I don’t forget.' },
                { jp: '遅れないように、早く出かけます。', reading: 'おくれないように、はやくでかけます。', en: 'I leave early so I won’t be late.' },
                { jp: '太らないように、運動しています。', reading: 'ふとらないように、うんどうしています。', en: 'I exercise so I don’t gain weight.' }
            ]},
            { title: 'A-3 · 〜ようになります (Change in Ability / State)', items: [
                { jp: 'やっと泳げるようになりました。', reading: 'やっとおよげるようになりました。', en: 'I finally became able to swim.' },
                { jp: 'パソコンを速く打てるようになりました。', reading: 'ぱそこんをはやくうてるようになりました。', en: 'I became able to type quickly on a PC.' },
                { jp: '日本の新聞が読めるようになりました。', reading: 'にほんのしんぶんがよめるようになりました。', en: 'I came to be able to read Japanese newspapers.' }
            ]},
            { title: 'A-4 · 〜なくなります (Negative Change)', items: [
                { jp: '硬い物が食べられなくなりました。', reading: 'かたいものがたべられなくなりました。', en: 'I can no longer eat hard foods.' },
                { jp: '小さい字が見えなくなりました。', reading: 'ちいさいじがみえなくなりました。', en: 'I can no longer see small print.' },
                { jp: '忙しくて、運動できなくなりました。', reading: 'いそがしくて、うんどうできなくなりました。', en: 'I got busy and can no longer exercise.' }
            ]},
            { title: 'A-5 · 〜ようにしています (Daily Habit / Effort)', items: [
                { jp: '毎日野菜を食べるようにしています。', reading: 'まいにちやさいをたべるようにしています。', en: 'I try to eat vegetables every day.' },
                { jp: '毎月少しずつ貯金するようにしています。', reading: 'まいつきすこしずつちょきんするようにしています。', en: 'I try to save a little money every month.' },
                { jp: '夜遅く携帯電話を見ないようにしています。', reading: 'よるおそくけいたいでんわをみないようにしています。', en: 'I try not to look at my phone late at night.' }
            ]},
            { title: 'A-6 · 〜ようにしてください (Polite Habit Request)', items: [
                { jp: '必ず約束を守るようにしてください。', reading: 'かならずやくそくをまもるようにしてください。', en: 'Please make sure to always keep promises.' },
                { jp: '絶対に規則を忘れないようにしてください。', reading: 'ぜったいにきそくをわすれないようにしてください。', en: 'Please make sure never to forget the rules.' },
                { jp: '健康に気を付けるようにしてください。', reading: 'けんこうにきをつけるようにしてください。', en: 'Please take care of your health.' }
            ]}
        ],
        b: [
            { jp: 'みんなに見えるように、大きい字で書いてください。', reading: 'みんなにみえるように、おおきいじでかいてください。', en: 'Please write in large letters so everyone can see.' },
            { jp: '荷物が壊れないように、箱に紙を入れました。', reading: 'にもつがこわれないように、はこにかみをいれました。', en: 'I put paper in the box so the parcel wouldn’t break.' },
            { jp: '会議に遅れないように、十五分前に着きました。', reading: 'かいぎにおくれないように、じゅうごふんまえにつきました。', en: 'I arrived 15 minutes early so I wouldn’t be late to the meeting.' },
            { jp: '毎日日記を書いたら、日本語が上手に書けるようになりました。', reading: 'まいにちにっきをかいたら、にほんごがじょうずにかけるようになりました。', en: 'Writing a diary every day made me able to write Japanese well.' },
            { jp: '軟らかいパンなら食べられますが、硬いパンは食べられなくなりました。', reading: 'やわらかいぱんならたべられますが、かたいぱんはたべられなくなりました。', en: 'I can eat soft bread, but I can no longer eat hard bread.' },
            { jp: 'このごろ、かなり早く起きられるようになりました。', reading: 'このごろ、かなりはやくおきられるようになりました。', en: 'Recently, I’ve become able to wake up quite early.' },
            { jp: '工場の規則を必ず守るようにしてください。', reading: 'こうじょうのきそくをかならずまもるようにしてください。', en: 'Please make sure to always obey the factory rules.' },
            { jp: 'できるだけエレベーターを使わないで、階段で上がるようにしています。', reading: 'できるだけえれべーたーをつかわないで、かいだんであがるようにしています。', en: 'As much as possible, I try not to use the elevator and go up by stairs.' },
            { jp: '健康のために、毎年一度病院で調べてもらいます。', reading: 'けんこうのために、まいとしいちどびょういんでしらべてもらいます。', en: 'For my health, I get checked at the hospital once a year.' },
            { jp: '剣道の試合に出るために、毎日一時間練習しています。', reading: 'けんどうのしあいにでるために、まいにちいちじかんれんしゅうしています。', en: 'I practice one hour every day in order to enter the kendo match.' },
            { jp: '海外旅行に行くために、毎月二万円貯金するようにしています。', reading: 'かいがいりょこうにいくために、まいつきにまんえんちょきんするようにしています。', en: 'To go overseas, I try to save 20,000 yen every month.' },
            { jp: 'お客様が使いやすいように、簡単な電子レンジを選びました。', reading: 'おきゃくさまがつかいやすいように、かんたんなでんしれんじをえらびました。', en: 'I chose a simple microwave so guests can use it easily.' },
            { jp: 'もう七時を過ぎましたから、帰るようにします。', reading: 'もうしちじをすぎましたから、かえるようにします。', en: 'It’s already past 7 o’clock, so I’ll make sure to head home.' },
            { jp: '日本へ来て三か月で、やっと生活に慣れました。', reading: 'にほんへきてさんかげつで、やっとせいかつになれました。', en: 'After three months in Japan, I finally got used to life here.' },
            { jp: '約束の時間に絶対に遅れないように、目覚ましを二つかけます。', reading: 'やくそくのじかんにぜったいにおくれないように、めざましをふたつかけます。', en: 'I set two alarms so I will definitely not be late for the appointment.' },
            { jp: 'このごろ少し太りましたから、毎日散歩するようにしています。', reading: 'このごろすこしふとりましたから、まいにちさんぽするようにしています。', en: 'I gained a little weight lately, so I try to take a walk every day.' }
        ],
        c: [
            {
                title: 'C-1 · Tracking Progress (〜ようになりました)',
                lines: [
                    { speaker: 'A', jp: '日本語がかなり上手になりましたね！', reading: 'にほんごがかなりじょうずになりましたね！', en: 'Your Japanese has gotten quite good!' },
                    { speaker: 'B', jp: 'ありがとうございます。やっと日本のニュースがわかるようになりました。', reading: 'ありがとうございます。やっとにほんのにゅーすがわかるようになりました。', en: 'Thank you! I finally became able to understand Japanese news.' }
                ]
            },
            {
                title: 'C-2 · Sharing Daily Habits (〜ようにしています)',
                lines: [
                    { speaker: 'A', jp: '健康のために何か気を付けていますか。', reading: 'けんこうのためになにかきをつけていますか。', en: 'Are you careful about anything for your health?' },
                    { speaker: 'B', jp: 'はい、できるだけ野菜を食べて、夜遅く食べないようにしています。', reading: 'はい、できるだけやさいをたべて、よるおそくたべないようにしています。', en: 'Yes, I try to eat vegetables as much as possible and not eat late at night.' }
                ]
            },
            {
                title: 'C-3 · Workplace Reminder (〜ようにしてください)',
                lines: [
                    { speaker: 'A', jp: '工場に入るとき、何か気を付けることがありますか。', reading: 'こうじょうにはいるとき、なにかきをつけることがありますか。', en: 'Is there anything to watch out for when entering the factory?' },
                    { speaker: 'B', jp: '必ず規則を守って、携帯電話を使わないようにしてください。', reading: 'かならずきそくをまもって、けいたいでんわをつかわないようにしてください。', en: 'Please always follow the rules and make sure not to use your mobile phone.' }
                ]
            },
            {
                title: 'C-4 · Purpose Check (〜ために vs 〜ように)',
                lines: [
                    { speaker: 'A', jp: 'どうして毎月貯金しているんですか。', reading: 'どうしてまいつきちょきんしているんですか。', en: 'Why are you saving money every month?' },
                    { speaker: 'B', jp: '来年、新しい家を買うために貯金しています。', reading: 'らいねん、あたらしいいえをかうためにちょきんしています。', en: 'I’m saving money in order to buy a new house next year.' }
                ]
            },
            {
                title: 'C-5 · Negative Change (〜なくなりました)',
                lines: [
                    { speaker: 'A', jp: '最近、水泳に行っていますか。', reading: 'さいきん、すいえいにいっていますか。', en: 'Have you been going swimming lately?' },
                    { speaker: 'B', jp: 'いいえ、忙しくなって、全然行けなくなりました。', reading: 'いいえ、いそがしくなって、ぜんぜんいけなくなりました。', en: 'No, I got busy and can no longer go at all.' }
                ]
            }
        ],
        culture: {
            title: 'Reference: L36 Core Patterns & Power Adverbs',
            items: [
                { icon: '🎯', jp: '〜ように (話せるように)', reading: 'はなせるように', en: 'So that — potential, non-volitional, or negative!' },
                { icon: '🏁', jp: '〜ために (買うために / 健康のために)', reading: 'かうために', en: 'In order to — volitional action verb or Noun + の!' },
                { icon: '📈', jp: '〜ようになります', reading: '〜ようになります', en: 'Come to be able to (gradual positive change).' },
                { icon: '📉', jp: '〜なくなります', reading: '〜なくなります', en: 'No longer able to (Vない → 〜なく + なる).' },
                { icon: '💪', jp: '〜ようにしています', reading: '〜ようにしています', en: 'Make a daily habit / ongoing effort.' },
                { icon: '🚫', jp: '絶対に + ない', reading: 'ぜったいに', en: 'Definitely NOT / never (always pairs with negative!).' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 16 Particle & Grammar Fill-ins (tagged accurately!)
        particles: [
            { kind: 'grammar', before: '日本語が話せる', beforeR: 'にほんごがはなせる', after: '、毎日練習しています。', afterR: '、まいにちれんしゅうしています。', answer: 'ように', options: ['ように', 'ために', 'あとで', 'とおりに'], en: 'I practice every day so I can speak Japanese.', explain: 'Potential verb (話せる) takes 〜ように (NOT ために)!' },
            { kind: 'grammar', before: '新しい車を買う', beforeR: 'あたらしいくるまをかう', after: '、貯金しています。', afterR: '、ちょきんしています。', answer: 'ために', options: ['ために', 'ように', 'ほど', 'なら'], en: 'I’m saving money in order to buy a new car.', explain: 'Volitional action verb (買う) with same subject → 〜ために!' },
            { kind: 'grammar', before: '遅れ', beforeR: 'おくれ', after: '、早く家を出ます。', afterR: '、はやくいえをでます。', answer: 'ないように', options: ['ないように', 'ないために', 'なくて', 'なくな'], en: 'I leave home early so I won’t be late.', explain: 'Negative goal (prevent mistake) → 〜ないように!' },
            { kind: 'grammar', before: '健康', beforeR: 'けんこう', after: 'ために、野菜を食べます。', afterR: 'ために、やさいをたべます。', answer: 'の', options: ['の', 'に', 'を', 'で'], en: 'I eat vegetables for my health.', explain: 'Noun + の + ために!' },
            { kind: 'grammar', before: 'やっと泳げる', beforeR: 'やっとおよげる', after: 'なりました。', afterR: 'なりました。', answer: 'ように', options: ['ように', 'そうに', 'ために', 'みたいに'], en: 'I finally became able to swim.', explain: 'Gradual change in ability: V potential + ようになりました.' },
            { kind: 'grammar', before: '目が悪くなって、見え', beforeR: 'めがわるくなって、みえ', after: 'なりました。', afterR: 'なりました。', answer: 'なく', options: ['なく', 'ないように', 'ないで', 'なくて'], en: 'My eyesight got worse and I can no longer see.', explain: 'Negative change uses 〜なくなりました (NOT ないようになりました)!' },
            { kind: 'grammar', before: '毎日運動する', beforeR: 'まいにちうんどうする', after: 'しています。', afterR: 'しています。', answer: 'ように', options: ['ように', 'ために', 'とおりに', 'ことに'], en: 'I try to exercise every day.', explain: 'Continuous personal habit: Vる/Vない + ようにしています.' },
            { kind: 'grammar', before: '絶対に忘れ', beforeR: 'ぜったいにわすれ', after: 'ください。', afterR: 'ください。', answer: 'ないようにして', options: ['ないようにして', 'ないでして', 'なくてして', 'なくして'], en: 'Please make sure never to forget.', explain: 'Polite habit reminder: 〜ないようにしてください.' },
            { kind: 'particle', before: '日本の生活', beforeR: 'にほんのせいかつ', after: '慣れました。', afterR: 'なれました。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'I got used to life in Japan.', explain: 'Always use に with 慣れます (〜に慣れる).' },
            { kind: 'particle', before: '来月の剣道の試合', beforeR: 'らいげつのけんどうのしあい', after: '出ます。', afterR: 'でます。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'I will participate in next month’s kendo match.', explain: '試合に出ます = participate in a match (uses に!).' },
            { kind: 'particle', before: 'もう七時', beforeR: 'もうしちじ', after: '過ぎました。', afterR: 'すぎました。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'It is already past 7 o’clock.', explain: '過ぎます takes を for the time passed (7時を過ぎる)!' },
            { kind: 'particle', before: '昨日送った荷物', beforeR: 'きのうおくったにもつ', after: '届きました。', afterR: 'とどきました。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'The parcel I sent yesterday arrived.', explain: '届きます is intransitive — mark the parcel with が!' },
            { kind: 'particle', before: '約束', beforeR: 'やくそく', after: '必ず守ってください。', afterR: 'かならずまもってください。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'Please be sure to keep the promise.', explain: 'Collocation: 約束を守ります (keep a promise).' },
            { kind: 'particle', before: '後ろの方', beforeR: 'うしろのかた', after: 'も聞こえるように話します。', afterR: 'もきこえるようにはなします。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'I speak so people in the back can hear too.', explain: '聞こえる takes に for the listener who can hear.' },
            { kind: 'grammar', before: 'お客様', beforeR: 'おきゃくさま', after: '遅れないでください。', afterR: 'おくれないでください。', answer: 'のために', options: ['のために', 'のように', 'のほど', 'のなら'], en: 'Please don’t be late for the customer’s sake.', explain: 'Noun + のために = for the sake of ~.' },
            { kind: 'grammar', before: '健康のために、', beforeR: 'けんこうのために、', after: '階段を使います。', afterR: 'かいだんをつかいます。', answer: 'できるだけ', options: ['できるだけ', '絶対に', 'やっと', 'かなり'], en: 'For my health, I use the stairs as much as possible.', explain: 'できるだけ = as much as possible (pairs with positive effort).' }
        ],

        // 18 BIG Interactive Renshuu (れんしゅう) Practice Questions!
        renshuu: [
            {
                tag: '練習A · 〜ように vs 〜ために',
                prompt: '「漢字が ＿＿＿＿、毎日十個ずつ覚えます。」',
                reading: 'かんじが、まいにちじゅっこずつおぼえます。',
                en: '“So that I can read kanji, I memorize 10 every day.”',
                options: ['読めるように', '読めるために', '読むほど', '読めば'],
                answer: 0,
                explain: '読める is a potential (non-volitional) verb → ALWAYS use 〜ように!'
            },
            {
                tag: '練習A · 〜ように vs 〜ために',
                prompt: '「海外へ ＿＿＿＿、お金を貯金しています。」',
                reading: 'かいがいへ、おかねをちょきんしています。',
                en: '“In order to go overseas, I am saving money.”',
                options: ['行くために', '行くように', '行かないように', '行けば'],
                answer: 0,
                explain: '行く is a volitional action verb with the same subject → 〜ために!'
            },
            {
                tag: '練習A · Negative Purpose',
                prompt: '「財布を ＿＿＿＿、かばんに入れました。」',
                reading: 'さいふを、かばんにいれました。',
                en: '“I put my wallet in my bag so I wouldn’t forget it.”',
                options: ['忘れないように', '忘れないために', '忘れなくなって', '忘れたら'],
                answer: 0,
                explain: 'Preventing a negative event (〜ない) ALWAYS takes 〜ように → 忘れないように!'
            },
            {
                tag: '練習A · Negative Change',
                prompt: '「歯が痛くて、硬い物が ＿＿＿＿。」',
                reading: 'はがいたくて、かたいものが。',
                en: '“My tooth hurts, so I can no longer eat hard things.”',
                options: ['食べられなくなりました', '食べられないようになりました', '食べないようにしました', '食べなければなりました'],
                answer: 0,
                explain: 'Negative form of 〜ようになる is 〜なくなる (replace ない with なく + なる)!'
            },
            {
                tag: '練習A · Ability Change',
                prompt: '「練習して、やっとピアノが ＿＿＿＿。」',
                reading: 'れんしゅうして、やっとぴあのが。',
                en: '“By practicing, I finally became able to play the piano.”',
                options: ['弾けるようになりました', '弾けるためにしました', '弾けなくなりました', '弾くようにします'],
                answer: 0,
                explain: 'やっと + potential + ようになりました expresses a positive milestone!'
            },
            {
                tag: '練習A · Habit vs Change',
                prompt: '「健康のために、毎日野菜を ＿＿＿＿。」',
                reading: 'けんこうのために、まいにちやさいを。',
                en: '“For my health, I make a habit of eating vegetables every day.”',
                options: ['食べるようにしています', '食べるようになりました', '食べなくなりました', '食べればいいです'],
                answer: 0,
                explain: 'An ongoing conscious daily routine uses 〜ようにしています!'
            },
            {
                tag: '練習A · Negative Habit',
                prompt: '「夜九時を過ぎたら、甘い物を ＿＿＿＿。」',
                reading: 'よるくじをすぎたら、あまいものを。',
                en: '“I try not to eat sweets after 9 p.m.”',
                options: ['食べないようにしています', '食べなくなっています', '食べられないようにします', '食べないためにします'],
                answer: 0,
                explain: 'Ongoing effort NOT to do something: Vない + ようにしています!'
            },
            {
                tag: '練習A · Polite Habit Request',
                prompt: '「工場の規則を必ず ＿＿＿＿。」',
                reading: 'こうじょうのきそくをかならず。',
                en: '“Please make sure to always follow the factory rules.”',
                options: ['守るようにしてください', '守るようになってください', '守るためにしてください', '守らないようにしてください'],
                answer: 0,
                explain: 'Polite reminder to keep doing something: Vる + ようにしてください!'
            },
            {
                tag: '練習B · Power Adverb Trap',
                prompt: 'Which adverb pairs with a NEGATIVE verb (〜ないでください)?',
                reading: 'ぜったいにおくれないでください。',
                en: '“Please definitely never be late!”',
                options: ['絶対に (ぜったいに)', '必ず (かならず)', 'かなり', 'やっと'],
                answer: 0,
                explain: '絶対に pairs naturally with negative forms (絶対に遅れない / 絶対に忘れません)!'
            },
            {
                tag: '練習B · Adjective Pair',
                prompt: '反対語: 硬い (かたい, hard) ↔ ＿＿＿＿?',
                reading: 'やわらかい',
                en: 'What is the opposite of 硬い (hard)?',
                options: ['軟らかい (やわらかい)', '珍しい (めずらしい)', '詳しい (くわしい)', '正しい (ただしい)'],
                answer: 0,
                explain: '硬い (hard/tough) ↔ 軟らかい (soft/tender).'
            },
            {
                tag: '練習B · Particle Collocation',
                prompt: '「日本に来て半年、やっと生活＿＿慣れました。」',
                reading: 'にほんにきてはんとし、やっとせいかつになれました。',
                en: 'Which particle goes with 慣れます (get used to)?',
                options: ['に (生活に慣れる)', 'を (生活を慣れる)', 'が (生活が慣れる)', 'で (生活で慣れる)'],
                answer: 0,
                explain: '慣れる always marks what you get used to with に!'
            },
            {
                tag: '練習B · Particle Collocation',
                prompt: '「もう十時＿＿過ぎましたよ。」',
                reading: 'もうじゅうじをすぎましたよ。',
                en: 'Which particle goes with 過ぎます (past 10 o’clock)?',
                options: ['を (十時を過ぎる)', 'に (十時に過ぎる)', 'が (十時が過ぎる)', 'へ (十時へ過ぎる)'],
                answer: 0,
                explain: 'Time expressions before 過ぎる take を (十時を過ぎる)!'
            },
            {
                tag: '練習B · Particle Collocation',
                prompt: '「来月の水泳の試合＿＿出ることにしました。」',
                reading: 'らいげつのすいえいのしあいにでることにしました。',
                en: '“I decided to enter next month’s swimming match.”',
                options: ['に (試合に出る)', 'を (試合を出る)', 'が (試合が出る)', 'から (試合から出る)'],
                answer: 0,
                explain: 'Participate in an event/match = 〜に出る (uses に)!'
            },
            {
                tag: '練習B · 〜ために with Noun',
                prompt: '「＿＿＿＿、できるだけ階段を使います。」',
                reading: 'けんこうのために、できるだけかいだんをつかいます。',
                en: '“For my health, I use the stairs as much as possible.”',
                options: ['健康のために', '健康のように', '健康だからに', '健康なら'],
                answer: 0,
                explain: 'Noun + の + ために = for the sake of (health)!'
            },
            {
                tag: '練習B · Intransitive vs Transitive',
                prompt: '「待っていた荷物がやっと ＿＿＿＿。」',
                reading: 'まっていたにもつがやっととどきました。',
                en: '“The parcel I was waiting for finally arrived.”',
                options: ['届きました (とどきました)', '打ちました (うちました)', '守りました (まもりました)', '貯金しました'],
                answer: 0,
                explain: '荷物が届きました = the parcel was delivered / arrived!'
            },
            {
                tag: '練習B · Subtle Meaning Check',
                prompt: 'Which sentence means “I am able to swim now (unlike before)”? ',
                reading: 'およげるようになりました。',
                en: 'Pick the sentence showing a CHANGE in ability.',
                options: ['泳げるようになりました。', '泳ぐようにしています。', '泳ぐために練習します。', '泳がないでください。'],
                answer: 0,
                explain: '〜ようになりました = change over time (couldn’t before, can now!).'
            },
            {
                tag: '練習C · Choosing a Natural Reply',
                prompt: 'A: 「かなりやせましたね！」 → Best B reply?',
                reading: 'かなりやせましたね！',
                en: 'A says: “You’ve lost quite a bit of weight!”',
                options: ['ええ、毎日歩くようにしているんです。', 'いいえ、届きません。', '約束を過ぎました。', '硬いパソコンです。'],
                answer: 0,
                explain: 'Use 〜ようにしているんです to explain the daily habit behind the change!'
            },
            {
                tag: '練習C · Giving a Polite Reminder',
                prompt: 'A: 「大事な会議に遅れそうです！」 → Best advice?',
                reading: 'だいじなかいぎにおくれそうです！',
                en: 'A says: “I’m about to be late for an important meeting!”',
                options: ['次からは絶対に遅れないようにしてくださいね。', '次から太るようにしてください。', '荷物が壊れました。', '毎朝野菜を食べました。'],
                answer: 0,
                explain: '絶対に遅れないようにしてください = please make sure never to be late!'
            }
        ],

        // 14 Sentence Builder prompts
        sentences: [
            { en: 'I study so I can speak Japanese.', tokens: ['話せる', 'ように、', '毎日', '勉強します'], readings: ['はなせる', 'ように、', 'まいにち', 'べんきょうします'], full: '話せるように、毎日勉強します。', fullR: 'はなせるように、まいにちべんきょうします。' },
            { en: 'I leave early so I won’t be late.', tokens: ['遅れない', 'ように、', '早く', '出ます'], readings: ['おくれない', 'ように、', 'はやく', 'でます'], full: '遅れないように、早く出ます。', fullR: 'おくれないように、はやくでます。' },
            { en: 'I finally became able to swim.', tokens: ['やっと', '泳げる', 'ように', 'なりました'], readings: ['やっと', 'およげる', 'ように', 'なりました'], full: 'やっと泳げるようになりました。', fullR: 'やっとおよげるようになりました。' },
            { en: 'I can no longer eat hard things.', tokens: ['硬い', '物が', '食べられなく', 'なりました'], readings: ['かたい', 'ものが', 'たべられなく', 'なりました'], full: '硬い物が食べられなくなりました。', fullR: 'かたいものがたべられなくなりました。' },
            { en: 'I try to eat vegetables every day.', tokens: ['毎日', '野菜を', '食べる', 'ようにしています'], readings: ['まいにち', 'やさいを', 'たべる', 'ようにしています'], full: '毎日野菜を食べるようにしています。', fullR: 'まいにちやさいをたべるようにしています。' },
            { en: 'I try not to eat late at night.', tokens: ['夜遅く', '食べない', 'ように', 'しています'], readings: ['よるおそく', 'たべない', 'ように', 'しています'], full: '夜遅く食べないようにしています。', fullR: 'よるおそくたべないようにしています。' },
            { en: 'Please make sure never to forget.', tokens: ['絶対に', '忘れない', 'ように', 'してください'], readings: ['ぜったいに', 'わすれない', 'ように', 'してください'], full: '絶対に忘れないようにしてください。', fullR: 'ぜったいにわすれないようにしてください。' },
            { en: 'I save money to buy a car.', tokens: ['車を', '買うために、', '毎月', '貯金します'], readings: ['くるまを', 'かうために、', 'まいつき', 'ちょきんします'], full: '車を買うために、毎月貯金します。', fullR: 'くるまをかうために、まいつきちょきんします。' },
            { en: 'I finally got used to life in Japan.', tokens: ['やっと', '日本の', '生活に', '慣れました'], readings: ['やっと', 'にほんの', 'せいかつに', 'なれました'], full: 'やっと日本の生活に慣れました。', fullR: 'やっとにほんのせいかつになれました。' },
            { en: 'I will enter next month’s match.', tokens: ['来月の', '試合に', '出るつもり', 'です'], readings: ['らいげつの', 'しあいに', 'でるつもり', 'です'], full: '来月の試合に出るつもりです。', fullR: 'らいげつのしあいにでるつもりです。' },
            { en: 'I use the stairs as much as possible.', tokens: ['できるだけ', '階段を', '使うように', 'しています'], readings: ['できるだけ', 'かいだんを', 'つかうように', 'しています'], full: 'できるだけ階段を使うようにしています。', fullR: 'できるだけかいだんをつかうようにしています。' },
            { en: 'It is already past seven o’clock.', tokens: ['もう', '七時を', '過ぎ', 'ました'], readings: ['もう', 'しちじを', 'すぎ', 'ました'], full: 'もう七時を過ぎました。', fullR: 'もうしちじをすぎました。' },
            { en: 'The parcel finally arrived.', tokens: ['荷物が', 'やっと', '届き', 'ました'], readings: ['にもつが', 'やっと', 'とどき', 'ました'], full: '荷物がやっと届きました。', fullR: 'にもつがやっととどきました。' },
            { en: 'Please always keep the rules.', tokens: ['必ず', '規則を', '守るように', 'してください'], readings: ['かならず', 'きそくを', 'まもるように', 'してください'], full: '必ず規則を守るようにしてください。', fullR: 'かならずきそくをまもるようにしてください。' }
        ],

        // 10 Roleplay Reply prompts (with optReadings & optEn!)
        roleplay: [
            {
                speaker: 'このごろ、かなりやせましたね！',
                reading: 'このごろ、かなりやせましたね！',
                options: ['ええ、毎日運動するようにしているんです。', 'いいえ、届きました。', '規則です。', '硬いです。'],
                optReadings: ['ええ、まいにちうんどうするようにしているんです。', 'いいえ、とどきました。', 'きそくです。', 'かたいです。'],
                optEn: ['Yes, I make a habit of exercising every day.', 'No, it arrived.', 'It’s a rule.', 'It’s hard.'],
                answer: 0,
                en: 'You’ve lost quite a bit of weight lately!'
            },
            {
                speaker: 'もう日本の生活に慣れましたか。',
                reading: 'もうにほんのせいかつになれましたか。',
                options: ['はい、やっと慣れて、毎日楽しいです。', 'いいえ、試合です。', '階段です。', '貯金しました。'],
                optReadings: ['はい、やっとなれて、まいにちたのしいです。', 'いいえ、しあいです。', 'かいだんです。', 'ちょきんしました。'],
                optEn: ['Yes, I finally got used to it and enjoy every day.', 'No, it’s a match.', 'It’s stairs.', 'I saved money.'],
                answer: 0,
                en: 'Have you gotten used to life in Japan yet?'
            },
            {
                speaker: 'どうしてそんなに大きい声で話しているんですか。',
                reading: 'どうしてそんなにおおきいこえではなしているんですか。',
                options: ['後ろの方にも聞こえるように話しているんです。', '七時を過ぎました。', '荷物が壊れました。', '電子レンジです。'],
                optReadings: ['うしろのかたにもきこえるようにはなしているんです。', 'しちじをすぎました。', 'にもつがこわれました。', 'でんしれんじです。'],
                optEn: ['I’m speaking so that people in the back can hear too.', 'It’s past 7 o’clock.', 'The parcel broke.', 'It’s a microwave.'],
                answer: 0,
                en: 'Why are you speaking in such a loud voice?'
            },
            {
                speaker: '昨日頼んだ荷物は届きましたか。',
                reading: 'きのうたのんだにもつはとどきましたか。',
                options: ['はい、今朝やっと届きましたよ。', 'はい、剣道の試合です。', '泳げるようになりました。', 'やせました。'],
                optReadings: ['はい、けさやっととどきましたよ。', 'はい、けんどうのしあいです。', 'およげるようになりました。', 'やせました。'],
                optEn: ['Yes, it finally arrived this morning.', 'Yes, it’s a kendo match.', 'I became able to swim.', 'I lost weight.'],
                answer: 0,
                en: 'Did the parcel you ordered yesterday arrive?'
            },
            {
                speaker: '健康のために何か気を付けていますか。',
                reading: 'けんこうのためになにかきをつけていますか。',
                options: ['できるだけ野菜を食べるようにしています。', '工場へ行きました。', '携帯電話です。', 'このごろです。'],
                optReadings: ['できるだけやさいをたべるようにしています。', 'こうじょうへいきました。', 'けいたいでんわです。', 'このごろです。'],
                optEn: ['I try to eat vegetables as much as possible.', 'I went to the factory.', 'It’s a mobile phone.', 'These days.'],
                answer: 0,
                en: 'Are you doing anything for your health?'
            },
            {
                speaker: 'どうして毎月貯金しているんですか。',
                reading: 'どうしてまいつきちょきんしているんですか。',
                options: ['海外旅行に行くために貯金しています。', '忘れないようにです。', '音が聞こえます。', '軟らかいです。'],
                optReadings: ['かいがいりょこうにいくためにちょきんしています。', 'わすれないようにです。', 'おとがきこえます。', 'やわらかいです。'],
                optEn: ['I’m saving in order to travel overseas.', 'So I won’t forget.', 'I can hear a sound.', 'It’s soft.'],
                answer: 0,
                en: 'Why are you saving money every month?'
            },
            {
                speaker: '最近、泳げるようになりましたか。',
                reading: 'さいきん、およげるようになりましたか。',
                options: ['はい、毎週練習してやっと泳げるようになりました。', 'いいえ、日記です。', '約束を守ります。', '七時です。'],
                optReadings: ['はい、まいしゅうれんしゅうしてやっとおよげるようになりました。', 'いいえ、にっきです。', 'やくそくをまもります。', 'しちじです。'],
                optEn: ['Yes, after practicing every week I finally can swim.', 'No, it’s a diary.', 'I keep promises.', 'It’s 7 o’clock.'],
                answer: 0,
                en: 'Have you become able to swim recently?'
            },
            {
                speaker: '工場に入るとき、何に気を付ければいいですか。',
                reading: 'こうじょうにはいるとき、なににきをつければいいですか。',
                options: ['規則を守って、携帯を使わないようにしてください。', '階段が長いです。', 'お客様が来ました。', '水泳が好きです。'],
                optReadings: ['きそくをまもって、けいたいをつかわないようにしてください。', 'かいだんがながいです。', 'おきゃくさまがきました。', 'すいえいがすきです。'],
                optEn: ['Follow the rules and make sure not to use your mobile phone.', 'The stairs are long.', 'A customer arrived.', 'I like swimming.'],
                answer: 0,
                en: 'What should I be careful about when entering the factory?'
            },
            {
                speaker: '夜遅くまで仕事、大変ですね。',
                reading: 'よるおそくまでしごと、たいへんですね。',
                options: ['ええ、でも七時を過ぎたら帰るようにしています。', 'ええ、壊れました。', '硬い物です。', '特別です。'],
                optReadings: ['ええ、でもしちじをすぎたらかえるようにしています。', 'ええ、こわれました。', 'かたいものです。', 'とくべつです。'],
                optEn: ['Yes, but I try to go home once it’s past 7 o’clock.', 'Yes, it broke.', 'It’s something hard.', 'It’s special.'],
                answer: 0,
                en: 'Working late at night must be tough.'
            },
            {
                speaker: '約束、絶対に忘れないでくださいね。',
                reading: 'やくそく、ぜったいにわすれないでくださいね。',
                options: ['はい、忘れないように今すぐメモします。', 'いいえ、やせました。', '毎朝歩きました。', 'かなり近いです。'],
                optReadings: ['はい、わすれないようにいますぐめもします。', 'いいえ、やせました。', 'まいあさあるきました。', 'かなりちかいです。'],
                optEn: ['Okay, I’ll jot it down right now so I won’t forget.', 'No, I lost weight.', 'I walked every morning.', 'It’s fairly close.'],
                answer: 0,
                en: 'Please definitely don’t forget our promise.'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '日本語がもっと話せるように、毎日日本の友達と話すようにしています。',
                reading: 'にほんごがもっとはなせるように、まいにちにほんのともだちとはなすようにしています。',
                en: 'So that I can speak more Japanese, I try to talk with Japanese friends every day.',
                question: 'What does the speaker try to do every day?',
                options: ['Talk with Japanese friends', 'Write a diary in English', 'Swim in the pool', 'Save money'],
                answer: 0,
                explain: '日本の友達と話すようにしています = try to talk with Japanese friends.'
            },
            {
                role: 'B',
                jp: '毎週練習して、やっと五十メートル泳げるようになりました。',
                reading: 'まいしゅうれんしゅうして、やっとごじゅうめーとるおよげるようになりました。',
                en: 'By practicing every week, I finally became able to swim 50 meters.',
                question: 'How far can the speaker swim now?',
                options: ['50 meters', '10 meters', '100 meters', '25 meters'],
                answer: 0,
                explain: 'やっと五十メートル泳げるようになりました.'
            },
            {
                role: 'A',
                jp: '太らないように、夜七時を過ぎたら甘い物を食べないようにしています。',
                reading: 'ふとらないように、よるしちじをすぎたらあまいものをたべないようにしています。',
                en: 'So I don’t gain weight, I try not to eat sweets after 7 p.m.',
                question: 'After what time does the speaker avoid sweets?',
                options: ['7 p.m.', '5 p.m.', '9 p.m.', '10 p.m.'],
                answer: 0,
                explain: '夜七時を過ぎたら = after 7 p.m.'
            },
            {
                role: 'B',
                jp: '歯が痛くて、硬い物が食べられなくなりました。',
                reading: 'はがいたくて、かたいものがたべられなくなりました。',
                en: 'My tooth hurts, and I can no longer eat hard things.',
                question: 'What can the speaker no longer eat?',
                options: ['Hard foods', 'Soft bread', 'Vegetables', 'Sweet soup'],
                answer: 0,
                explain: '硬い物が食べられなくなりました.'
            },
            {
                role: 'A',
                jp: '工場の中では規則を守って、絶対に携帯電話を使わないようにしてください。',
                reading: 'こうじょうのなかではきそくをまもって、ぜったいにけいたいでんわをつかわないようにしてください。',
                en: 'Inside the factory, please follow the rules and never use a mobile phone.',
                question: 'What must you NOT use inside the factory?',
                options: ['A mobile phone', 'The stairs', 'A pencil', 'An umbrella'],
                answer: 0,
                explain: '絶対に携帯電話を使わないようにしてください.'
            },
            {
                role: 'B',
                jp: '健康のために、エレベーターを使わないで階段を使うようにしています。',
                reading: 'けんこうのために、えれべーたーをつかわないでかいだんをつかうようにしています。',
                en: 'For my health, I try to use the stairs instead of the elevator.',
                question: 'Why does the speaker use the stairs?',
                options: ['For their health', 'The elevator is broken', 'To save money', 'Because it’s faster'],
                answer: 0,
                explain: '健康のために = for my health.'
            },
            {
                role: 'A',
                jp: '海外へ行くために、毎月三万円貯金しています。',
                reading: 'かいがいへいくために、まいつきさんまんえんちょきんしています。',
                en: 'I save 30,000 yen every month in order to go overseas.',
                question: 'How much does the speaker save each month?',
                options: ['30,000 yen', '10,000 yen', '20,000 yen', '50,000 yen'],
                answer: 0,
                explain: '毎月三万円 = 30,000 yen every month.'
            },
            {
                role: 'B',
                jp: '荷物が壊れないように、箱の中にたくさん紙を入れました。',
                reading: 'にもつがこわれないように、はこのなかにたくさんかみをいれました。',
                en: 'I put lots of paper inside the box so the parcel wouldn’t break.',
                question: 'Why did the speaker put paper inside the box?',
                options: ['So the parcel wouldn’t break', 'To make it heavier', 'To hide the label', 'As a gift card'],
                answer: 0,
                explain: '荷物が壊れないように = so the parcel won’t break.'
            },
            {
                role: 'A',
                jp: '来月、剣道の試合に出るので毎日練習しています。',
                reading: 'らいげつ、けんどうのしあいにでるのでまいにちれんしゅうしています。',
                en: 'I’m practicing every day because I’m entering a kendo match next month.',
                question: 'What event is the speaker entering next month?',
                options: ['A kendo match', 'A swimming race', 'A cooking contest', 'A speech contest'],
                answer: 0,
                explain: '剣道の試合に出る = enter a kendo match.'
            },
            {
                role: 'B',
                jp: '日本に来て半年で、やっと日本の生活に慣れました。',
                reading: 'にほんにきてはんとしで、やっとにほんのせいかつになれました。',
                en: 'After half a year in Japan, I finally got used to life here.',
                question: 'How long did it take to get used to life in Japan?',
                options: ['Half a year', 'One month', 'Two years', 'One week'],
                answer: 0,
                explain: '半年 = half a year (6 months).'
            }
        ],

        // 14 Kanji -> Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
        writing: [
            { mode: 'draw', level: 'n4', jp: '届', reading: 'とどく', en: 'be delivered (届きます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['とどく', 'うごく', 'ひらく', 'あるく'] },
            { mode: 'draw', level: 'n4', jp: '慣', reading: 'なれる', en: 'get used to (慣れます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['なれる', 'おくれる', 'こわれる', 'わすれる'] },
            { mode: 'draw', level: 'n4', jp: '守', reading: 'まもる', en: 'keep / obey (守ります)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['まもる', 'のこる', 'おわる', 'もどる'] },
            { mode: 'draw', level: 'n4', jp: '過', reading: 'すぎる', en: 'pass time (過ぎます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['すぎる', 'おきる', 'おりる', 'できる'] },
            { mode: 'draw', level: 'n4', jp: '太', reading: 'ふとる', en: 'gain weight (太ります)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['ふとる', 'やせる', 'なおる', 'かわる'] },
            { mode: 'draw', level: 'n4', jp: '硬', reading: 'かたい', en: 'hard / tough (硬い)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['かたい', 'やわらかい', 'たかい', 'やすい'] },
            { mode: 'draw', level: 'n4', jp: '打', reading: 'うつ', en: 'type / strike (打ちます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['うつ', 'まつ', 'もつ', 'たつ'] },
            { mode: 'draw', level: 'n4', jp: '泳', reading: 'およぐ', en: 'swim (泳げます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['およぐ', 'いそぐ', 'ぬぐ', 'はこぶ'] },
            { mode: 'type', jp: '健康', reading: 'けんこう', en: 'health', hint: 'Choose hiragana or type!', hiraganaOptions: ['けんこう', 'けんどう', 'せいかつ', 'うんどう'], accept: ['健康', 'けんこう', 'kenkou', 'kenko'] },
            { mode: 'type', jp: '習慣', reading: 'しゅうかん', en: 'habit / custom', hint: 'Choose hiragana or type!', hiraganaOptions: ['しゅうかん', 'やくそく', 'きそく', 'せいかつ'], accept: ['習慣', 'しゅうかん', 'shuukan', 'shukan'] },
            { mode: 'type', jp: '貯金', reading: 'ちょきん', en: 'savings', hint: 'Choose hiragana or type!', hiraganaOptions: ['ちょきん', 'やきん', 'しゃっきん', 'りょうきん'], accept: ['貯金', 'ちょきん', 'chokin'] },
            { mode: 'type', jp: '試合', reading: 'しあい', en: 'match / game', hint: 'Choose hiragana or type!', hiraganaOptions: ['しあい', 'あいさつ', 'しゅうかん', 'けっこん'], accept: ['試合', 'しあい', 'shiai'] },
            { mode: 'type', jp: '規則', reading: 'きそく', en: 'rule / regulation', hint: 'Choose hiragana or type!', hiraganaOptions: ['きそく', 'やくそく', 'けいかく', 'れきし'], accept: ['規則', 'きそく', 'kisoku'] },
            { mode: 'type', jp: '軟らかい', reading: 'やわらかい', en: 'soft / tender', hint: 'Choose hiragana or type!', hiraganaOptions: ['やわらかい', 'かたい', 'あたたかい', 'めずらしい'], accept: ['軟らかい', 'やわらかい', 'yawarakai'] }
        ]
    }
};
