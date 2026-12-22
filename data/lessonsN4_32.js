/**
 * JLPT N4 Structured Lesson — Lesson 32 (第32課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 52 Kotoba (ALL Minna no Nihongo II Lesson 32 verbs with ます + dict + group, health/injury/illness words, nature/weather/directions, adverbs & Kaiwa/reading expressions)
 *  - 6 Grammar Patterns (Vた/Vない ほうがいいです, 〜でしょう probability, 〜かもしれません possibility, Certainty adverbs きっと/たぶん/もしかしたら, Weather & Illness collocations, こんなに/そんなに/あんなに & それはいけませんね)
 *  - 8 Example Sentences (Reibun)
 *  - Full Kaiwa (Dialogue — 体の調子 / Health Advice & Weather Forecast)
 *  - Full Renshuu A / B / C + Certainty Scale Reference Card
 *  - Rich Game Pack: Particles, Sentence Builder, Roleplay (with optEn!), Listening (with English!), and STRICT N5/N4 Kanji Writing + Typing!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[32] = {
    id: 32,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Advice & Predictions',
    titleJp: '〜たほうがいい・でしょう',
    summary: 'Complete Lesson 32: Giving advice 〜た/ないほうがいいです, predictions 〜でしょう, possibilities 〜かもしれません, きっと/たぶん/もしかしたら, all kotoba, Renshuu A/B/C, listening & N5/N4 kanji writing.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '運動します', reading: 'うんどうします', en: 'exercise', pos: 'verb', polite: '運動します', dict: '運動する · G3' },
        { cat: 'Verbs', jp: '成功します', reading: 'せいこうします', en: 'succeed', pos: 'verb', polite: '成功します', dict: '成功する · G3' },
        { cat: 'Verbs', jp: '失敗します', reading: 'しっぱいします', en: 'fail (an exam, etc.)', pos: 'verb', polite: '失敗します', dict: '失敗する · G3' },
        { cat: 'Verbs', jp: '合格します', reading: 'ごうかくします', en: 'pass (an exam)', pos: 'verb', polite: '合格します', dict: '合格する · G3' },
        { cat: 'Verbs', jp: '戻ります', reading: 'もどります', en: 'return / go back (intransitive)', pos: 'verb', polite: '戻ります', dict: '戻る (もどる) · G1 int.' },
        { cat: 'Verbs', jp: 'やみます', reading: 'やみます', en: 'stop (rain stops)', pos: 'verb', polite: 'やみます', dict: 'やむ (やむ) · G1 int.' },
        { cat: 'Verbs', jp: '晴れます', reading: 'はれます', en: 'clear up / become sunny', pos: 'verb', polite: '晴れます', dict: '晴れる (はれる) · G2 int.' },
        { cat: 'Verbs', jp: '曇ります', reading: 'くもります', en: 'get cloudy', pos: 'verb', polite: '曇ります', dict: '曇る (くもる) · G1 int.' },
        { cat: 'Verbs', jp: '吹きます', reading: 'ふきます', en: 'blow (wind blows)', pos: 'verb', polite: '吹きます', dict: '吹く (ふく) · G1 int.' },
        { cat: 'Verbs', jp: '治ります', reading: 'なおります', en: 'recover (from illness)', pos: 'verb', polite: '治ります', dict: '治る (なおる) · G1 int.' },
        { cat: 'Verbs', jp: '直ります', reading: 'なおります', en: 'be repaired / fixed (machine)', pos: 'verb', polite: '直ります', dict: '直る (なおる) · G1 int.' },
        { cat: 'Verbs', jp: '続きます', reading: 'つづきます', en: 'continue (fever continues)', pos: 'verb', polite: '続きます', dict: '続く (つづく) · G1 int.' },
        { cat: 'Verbs', jp: '冷やします', reading: 'ひやします', en: 'cool / chill', pos: 'verb', polite: '冷やします', dict: '冷やす (ひやす) · G1 tr.' },
        { cat: 'Verbs', jp: '無理をします', reading: 'むりをします', en: 'push oneself too hard / overdo it', pos: 'verb', polite: '無理をします', dict: '無理をする · G3' },
        { cat: 'Verbs', jp: 'ゆっくりします', reading: 'ゆっくりします', en: 'relax / take it easy', pos: 'verb', polite: 'ゆっくりします', dict: 'ゆっくりする · G3' },
        { cat: 'Verbs', jp: '困ります', reading: 'こまります', en: 'be in trouble / at a loss', pos: 'verb', polite: '困ります', dict: '困る (こまる) · G1 int.' },
        { cat: 'Verbs', jp: '当たります', reading: 'あたります', en: 'win (a lottery)', pos: 'verb', polite: '当たります', dict: '当たる (あたる) · G1 int.' },

        // ===== Health, Symptoms & Feelings =====
        { cat: 'Health & Condition', jp: '心配', reading: 'しんぱい', en: 'worried / anxious', pos: 'な-adj' },
        { cat: 'Health & Condition', jp: '十分', reading: 'じゅうぶん', en: 'enough / sufficient', pos: 'な-adj' },
        { cat: 'Health & Condition', jp: 'おかしい', reading: 'おかしい', en: 'strange / funny', pos: 'い-adj' },
        { cat: 'Health & Condition', jp: 'うるさい', reading: 'うるさい', en: 'noisy / loud', pos: 'い-adj' },
        { cat: 'Health & Condition', jp: 'やけど', reading: 'やけど', en: 'burn (injury)', pos: 'noun' },
        { cat: 'Health & Condition', jp: 'けが', reading: 'けが', en: 'injury', pos: 'noun' },
        { cat: 'Health & Condition', jp: 'せき', reading: 'せき', en: 'cough', pos: 'noun' },
        { cat: 'Health & Condition', jp: 'インフルエンザ', reading: 'いんふるえんざ', en: 'influenza / flu', pos: 'noun' },
        { cat: 'Health & Condition', jp: '胃', reading: 'い', en: 'stomach', pos: 'noun' },
        { cat: 'Health & Condition', jp: '働きすぎ', reading: 'はたらきすぎ', en: 'overwork / working too much', pos: 'noun' },
        { cat: 'Health & Condition', jp: 'ストレス', reading: 'すとれす', en: 'stress', pos: 'noun' },
        { cat: 'Health & Condition', jp: '風邪', reading: 'かぜ', en: 'a cold (illness)', pos: 'noun' },
        { cat: 'Health & Condition', jp: '薬', reading: 'くすり', en: 'medicine', pos: 'noun' },
        { cat: 'Health & Condition', jp: '頭', reading: 'あたま', en: 'head', pos: 'noun' },

        // ===== Nature, Sky & Directions =====
        { cat: 'Weather & Directions', jp: '空', reading: 'そら', en: 'sky', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '太陽', reading: 'たいよう', en: 'sun', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '星', reading: 'ほし', en: 'star', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '月', reading: 'つき', en: 'moon', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '風', reading: 'かぜ', en: 'wind', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '北', reading: 'きた', en: 'north', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '南', reading: 'みなみ', en: 'south', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '西', reading: 'にし', en: 'west', pos: 'noun' },
        { cat: 'Weather & Directions', jp: '東', reading: 'ひがし', en: 'east', pos: 'noun' },

        // ===== Objects, Time & Expressions =====
        { cat: 'Expressions & More', jp: '水道', reading: 'すいどう', en: 'water supply / faucet / pipe', pos: 'noun' },
        { cat: 'Expressions & More', jp: 'エンジン', reading: 'えんじん', en: 'engine', pos: 'noun' },
        { cat: 'Expressions & More', jp: 'チーム', reading: 'ちーむ', en: 'team', pos: 'noun' },
        { cat: 'Expressions & More', jp: '今夜', reading: 'こんや', en: 'tonight', pos: 'noun' },
        { cat: 'Expressions & More', jp: '夕方', reading: 'ゆうがた', en: 'late afternoon / evening', pos: 'noun' },
        { cat: 'Expressions & More', jp: '遅く', reading: 'おそく', en: 'late (time-wise)', pos: 'adverb' },
        { cat: 'Expressions & More', jp: 'きっと', reading: 'きっと', en: 'surely / definitely', pos: 'adverb' },
        { cat: 'Expressions & More', jp: 'もしかしたら', reading: 'もしかしたら', en: 'perhaps / maybe (low chance)', pos: 'adverb' },
        { cat: 'Expressions & More', jp: 'こんなに', reading: 'こんなに', en: 'like this / this much', pos: 'adverb' },
        { cat: 'Expressions & More', jp: 'そんなに', reading: 'そんなに', en: 'like that / that much', pos: 'adverb' },
        { cat: 'Expressions & More', jp: 'それはいけませんね', reading: 'それはいけませんね', en: 'That’s too bad / That won’t do', pos: 'phrase' },
        { cat: 'Expressions & More', jp: '宝くじ', reading: 'たからくじ', en: 'lottery', pos: 'noun' }
    ],

    grammar: [
        {
            pattern: 'V(た) ほうがいいです / V(ない) ほうがいいです',
            meaning: 'Give advice / recommendation: "You should / shouldn’t ~"',
            formula: '[Vた-form] + ほうがいいです   ｜   [Vない-form] + ほうがいいです',
            note: 'Even though it uses the た-form, it gives advice for RIGHT NOW or the FUTURE! Be careful not to sound bossy to superiors — soften with かもしれません or 〜たらどうですか when needed.',
            examples: [
                { jp: '毎日運動したほうがいいですよ。', reading: 'まいにちうんどうしたほうがいいですよ。', en: 'You should exercise every day!' },
                { jp: '無理をしないほうがいいですよ。', reading: 'むりをしないほうがいいですよ。', en: 'You shouldn’t push yourself too hard.' },
                { jp: 'やけどは早く冷やしたほうがいいです。', reading: 'やけどははやくひやしたほうがいいです。', en: 'You should cool a burn right away.' }
            ]
        },
        {
            pattern: '[Plain] でしょう (Prediction / Probability)',
            meaning: 'Guess or predict something with moderate/high confidence',
            formula: 'V・い-adj (Plain) + でしょう   ｜   な-adj・N (drop だ!) + でしょう',
            note: 'Very common in weather forecasts and reasoned guesses! Remember: drop だ before でしょう for nouns and な-adjectives (e.g. 明日は晴れでしょう, 大丈夫でしょう).',
            table: [
                { type: 'Verb (V)', plain: '降る / 降らない / 晴れる', form: '〜でしょう' },
                { type: 'い-adj', plain: '寒い / 寒くない / いい', form: '〜でしょう' },
                { type: 'な-adj', plain: '大丈夫 / 十分 / 心配 (no だ!)', form: '〜でしょう' },
                { type: 'Noun (N)', plain: '晴れ / 雨 / 休み (no だ!)', form: '〜でしょう' }
            ],
            examples: [
                { jp: '明日はたぶん晴れるでしょう。', reading: 'あしたはたぶんはれるでしょう。', en: 'It will probably be sunny tomorrow.' },
                { jp: '今夜は星がきれいでしょう。', reading: 'こんやはほしがきれいでしょう。', en: 'The stars will probably be pretty tonight.' }
            ]
        },
        {
            pattern: '[Plain] かもしれません (Possibility)',
            meaning: 'Express uncertain possibility: "might / may (~50% or less)"',
            formula: 'V・い-adj (Plain) + かもしれません   ｜   な-adj・N (drop だ!) + かもしれません',
            note: 'Less certain than 〜でしょう! Great for cautious guesses about illness, schedules, or surprises (e.g. インフルエンザかもしれません = It might be the flu).',
            examples: [
                { jp: '夕方から雨が降るかもしれません。', reading: 'ゆうがたからあめがふるかもしれません。', en: 'It might rain starting in the evening.' },
                { jp: 'このせきは風邪かもしれません。', reading: 'このせきはかぜかもしれません。', en: 'This cough might be a cold.' },
                { jp: 'もしかしたら、遅れるかもしれません。', reading: 'もしかしたら、おくれるかもしれません。', en: 'Perhaps I might be late.' }
            ]
        },
        {
            pattern: 'きっと / たぶん / もしかしたら (Certainty Adverbs)',
            meaning: 'Match the adverb to the certainty level!',
            formula: 'きっと 〜でしょう (~90%)  ｜  たぶん 〜でしょう (~70%)  ｜  もしかしたら 〜かもしれません (~30%)',
            note: 'Pairing these adverbs with the right ending makes your Japanese sound super natural!',
            examples: [
                { jp: '一生懸命勉強したから、きっと合格するでしょう。', reading: 'いっしょうけんめいべんきょうしたから、きっとごうかくするでしょう。', en: 'Since you studied so hard, you’ll surely pass!' },
                { jp: 'もしかしたら、宝くじが当たるかもしれません！', reading: 'もしかしたら、たからくじがあたるかもしれません！', en: 'Maybe I might win the lottery!' }
            ]
        },
        {
            pattern: '治ります vs 直ります / Exam & Symptom Particles',
            meaning: 'Two kanji for なおります + key L32 collocations',
            formula: '病気が治る · 機械が直る · 試験に合格する / 失敗する · せきが出る',
            note: 'Both are read なおります! 治る = recover from sickness/injury; 直る = machine/thing gets fixed. Also watch に with 合格する (pass) and 失敗する (fail)!',
            examples: [
                { jp: '薬を飲んだら、すぐ治るでしょう。', reading: 'くすりをのんだら、すぐなおるでしょう。', en: 'If you take medicine, you’ll probably recover soon.' },
                { jp: '水道がやっと直りました。', reading: 'すいどうがやっとなおりました。', en: 'The water pipe was finally repaired.' }
            ]
        },
        {
            pattern: 'こんなに / そんなに / あんなに + それはいけませんね',
            meaning: '"this much / that much" + sympathetic response',
            formula: 'こんなに 寒い (this cold)   ｜   そんなに 心配しないで (don’t worry that much)',
            note: 'こんなに/そんなに/あんなに modify verbs and adjectives (compare L26 こんな/そんな/あんな which modify nouns!). Reply with それはいけませんね ("That’s too bad!") when someone shares bad news or sickness.',
            examples: [
                { jp: 'そんなに無理をしないほうがいいですよ。', reading: 'そんなにむりをしないほうがいいですよ。', en: 'You shouldn’t push yourself that hard.' },
                { jp: '熱が続いていて…。— それはいけませんね。', reading: 'ねつがつづいていて…。— それはいけませんね。', en: 'My fever has been continuing… — Oh, that’s too bad!' }
            ]
        }
    ],

    sentences: [
        { jp: '熱が続くときは、病院へ行ったほうがいいですよ。', reading: 'ねつがつづくときは、びょういんへいったほうがいいですよ。', en: 'When a fever continues, you should go to the hospital.' },
        { jp: '遅くまで仕事をしないほうがいいです。', reading: 'おそくまでしごとをしないほうがいいです。', en: 'You shouldn’t work until late.' },
        { jp: '明日はたぶん晴れて、暖かくなるでしょう。', reading: 'あしたはたぶんはれて、あたたかくなるでしょう。', en: 'Tomorrow will probably clear up and get warm.' },
        { jp: '夕方から雨がやむかもしれません。', reading: 'ゆうがたからあめがやむかもしれません。', en: 'The rain might stop from evening.' },
        { jp: '努力したから、きっと試験に合格するでしょう。', reading: 'どりょくしたから、きっとしけんにごうかくするでしょう。', en: 'Because you worked hard, you’ll surely pass the exam.' },
        { jp: '北から強い風が吹いています。', reading: 'きたからつよいかぜがふいています。', en: 'A strong wind is blowing from the north.' },
        { jp: 'やけどはすぐ冷たい水で冷やしたほうがいいです。', reading: 'やけどはすぐつめたいみずでひやしたほうがいいです。', en: 'You should cool a burn right away with cold water.' },
        { jp: '胃が痛いんですか。働きすぎかもしれませんね。', reading: 'いがいたいんですか。はたらきすぎかもしれませんね。', en: 'Your stomach hurts? It might be from overwork.' }
    ],

    dialogue: {
        title: 'Kaiwa: Take Care of Yourself! (それはいけませんね)',
        lines: [
            { speaker: 'A', jp: 'どうしたんですか。顔色が悪いですね。', reading: 'どうしたんですか。かおいろがわるいですね。', en: 'What happened? You look pale.' },
            { speaker: 'B', jp: '昨日の夜からせきが出て、熱も続いているんです。', reading: 'きのうのよるからせきがでて、ねつもつづいているんです。', en: 'Since last night I’ve had a cough and my fever is continuing too.' },
            { speaker: 'A', jp: 'それはいけませんね。インフルエンザかもしれませんよ。', reading: 'それはいけませんね。いんふるえんざかもしれませんよ。', en: 'Oh, that’s too bad! It might be the flu.' },
            { speaker: 'B', jp: '実は、最近毎日遅くまで残業していたんです。', reading: 'じつは、さいきんまいにちおそくまでざんぎょうしていたんです。', en: 'Actually, I’ve been working overtime until late every day lately.' },
            { speaker: 'A', jp: '働きすぎですよ！胃や体にも悪いですから、無理をしないほうがいいです。', reading: 'はたらきすぎですよ！いやからだにもわるいですから、むりをしないほうがいいです。', en: 'That’s overworking! It’s bad for your stomach and body, so you shouldn’t push yourself.' },
            { speaker: 'B', jp: 'そうですね。今日は早めに帰って、ゆっくりします。', reading: 'そうですね。きょうははやめにかえって、ゆっくりします。', en: 'You’re right. I’ll go home early today and take it easy.' },
            { speaker: 'A', jp: 'そのほうがいいですよ。薬を飲んで、十分寝たほうがいいです。', reading: 'そのほうがいいですよ。くすりをのんで、じゅうぶんねたほうがいいです。', en: 'That’s definitely better! Take medicine and get enough sleep.' },
            { speaker: 'B', jp: 'ありがとうございます。あ、外は曇っていますね。雨が降りますか。', reading: 'ありがとうございます。あ、そとはくもっていますね。あめがふりますか。', en: 'Thank you. Oh, it’s cloudy outside. Will it rain?' },
            { speaker: 'A', jp: '夕方から降るかもしれませんね。気をつけて帰ってください。', reading: 'ゆうがたからふるかもしれませんね。きをつけてかえってください。', en: 'It might rain from evening. Please take care heading home!' },
            { speaker: 'B', jp: 'はい、ありがとうございます。明日は元気に戻ります！', reading: 'はい、ありがとうございます。あしたはげんきにもどります！', en: 'Yes, thank you. I’ll be back feeling healthy tomorrow!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · Vた / Vない ほうがいいです (Advice)', items: [
                { jp: '毎日運動したほうがいいです。', reading: 'まいにちうんどうしたほうがいいです。', en: 'You should exercise every day.' },
                { jp: '病院へ行ったほうがいいです。', reading: 'びょういんへいったほうがいいです。', en: 'You should go to the hospital.' },
                { jp: '無理をしないほうがいいです。', reading: 'むりをしないほうがいいです。', en: 'You shouldn’t push yourself too hard.' },
                { jp: '遅くまで起きないほうがいいです。', reading: 'おそくまでおきないほうがいいです。', en: 'You shouldn’t stay up late.' }
            ]},
            { title: 'A-2 · 〜でしょう (Prediction)', items: [
                { jp: '明日は晴れるでしょう。', reading: 'あしたははれるでしょう。', en: 'It will probably be sunny tomorrow.' },
                { jp: '今夜は寒いでしょう。', reading: 'こんやはさむいでしょう。', en: 'It will probably be cold tonight.' },
                { jp: 'きっと合格するでしょう。', reading: 'きっとごうかくするでしょう。', en: 'You will surely pass.' },
                { jp: 'たぶん大丈夫でしょう。', reading: 'たぶんだいじょうぶでしょう。', en: 'It will probably be fine.' }
            ]},
            { title: 'A-3 · 〜かもしれません (Possibility)', items: [
                { jp: '風邪かもしれません。', reading: 'かぜかもしれません。', en: 'It might be a cold.' },
                { jp: '雨がやむかもしれません。', reading: 'あめがやむかもしれません。', en: 'The rain might stop.' },
                { jp: '試験に失敗するかもしれません。', reading: 'しけんにしっぱいするかもしれません。', en: 'I might fail the exam.' },
                { jp: 'もしかしたら、間に合わないかもしれません。', reading: 'もしかしたら、まにあわないかもしれません。', en: 'Perhaps I might not make it in time.' }
            ]}
        ],
        b: [
            { jp: 'エンジンの音がおかしいですよ。すぐ見てもらったほうがいいです。', reading: 'えんじんのおとがおかしいですよ。すぐみてもらったほうがいいです。', en: 'The engine sound is strange. You should have it checked right away.' },
            { jp: '西の空が曇っていますから、夕方から雨が降るでしょう。', reading: 'にしのそらがくもっていますから、ゆうがたからあめがふるでしょう。', en: 'Because the western sky is cloudy, it will probably rain from evening.' },
            { jp: 'ストレスがたまっているときは、ゆっくりしたほうがいいです。', reading: 'すとれすがたまっているときは、ゆっくりしたほうがいいです。', en: 'When stress builds up, you should take it easy.' },
            { jp: 'あのチームは強いので、きっと試合に成功するでしょう。', reading: 'あのちーむはつよいので、きっとしあいにせいこうするでしょう。', en: 'Because that team is strong, they will surely succeed.' },
            { jp: 'けがをしたので、今日は運動しないほうがいいですよ。', reading: 'けがをしたので、きょうはうんどうしないほうがいいですよ。', en: 'Since you got injured, you shouldn’t exercise today.' },
            { jp: '太陽が出てきたので、もうすぐ晴れるでしょう。', reading: 'たいようがでてきたので、もうすぐはれるでしょう。', en: 'The sun came out, so it will probably clear up soon.' },
            { jp: '今夜は月と星がよく見えるでしょう。', reading: 'こんやはつきとほしがよくみえるでしょう。', en: 'Tonight the moon and stars will probably be very visible.' },
            { jp: 'そんなに心配しなくても大丈夫ですよ。', reading: 'そんなにしんぱいしなくてもだいじょうぶですよ。', en: 'You don’t need to worry that much!' }
        ],
        c: [
            {
                title: 'C-1 · Giving Health Advice',
                lines: [
                    { speaker: 'A', jp: '頭が痛くて、せきも出るんです。', reading: 'あたまがいたくて、せきもでるんです。', en: 'My head hurts and I’m coughing too.' },
                    { speaker: 'B', jp: 'それはいけませんね。早く薬を飲んで寝たほうがいいですよ。', reading: 'それはいけませんね。はやくくすりをのんでねたほうがいいですよ。', en: 'Oh, that’s too bad! You should take medicine and sleep early.' }
                ]
            },
            {
                title: 'C-2 · Talking About Weather',
                lines: [
                    { speaker: 'A', jp: '雨はやみますか。', reading: 'あめはやみますか。', en: 'Will the rain stop?' },
                    { speaker: 'B', jp: 'はい、南から風が変わったので、もうすぐ晴れるでしょう。', reading: 'はい、みなみからかぜがかわったので、もうすぐはれるでしょう。', en: 'Yes, the wind shifted from the south, so it’ll probably clear up soon.' }
                ]
            },
            {
                title: 'C-3 · Encouraging a Friend',
                lines: [
                    { speaker: 'A', jp: '試験に失敗するかもしれません。', reading: 'しけんにしっぱいするかもしれません。', en: 'I might fail the exam.' },
                    { speaker: 'B', jp: 'そんなに心配しないで！きっと合格するでしょう。', reading: 'そんなにしんぱいしないで！きっとごうかくするでしょう。', en: 'Don’t worry that much! You’ll surely pass!' }
                ]
            }
        ],
        culture: {
            title: 'Certainty Scale: Conjectures (L32)',
            items: [
                { icon: '💯', jp: 'きっと 〜でしょう', reading: 'きっと 〜でしょう', en: 'Surely / definitely (~90% confidence)' },
                { icon: '🌤️', jp: 'たぶん 〜でしょう', reading: 'たぶん 〜でしょう', en: 'Probably (~70% confidence)' },
                { icon: '🤷', jp: 'もしかしたら 〜かもしれません', reading: 'もしかしたら 〜かもしれません', en: 'Perhaps / might (~30% or lower)' },
                { icon: '🔧', jp: '治ります vs 直ります', reading: 'なおります vs なおります', en: '治る = recover from illness · 直る = machine repaired' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 14 Particle & Grammar Form Catcher prompts
        particles: [
            { before: '毎日運動し', beforeR: 'まいにちうんどうし', after: 'ほうがいいです。', afterR: 'ほうがいいです。', answer: 'た', options: ['た', 'る', 'て', 'な'], en: 'You should exercise every day.', explain: 'Always use Vた-form + ほうがいいです for positive advice!' },
            { before: '無理をし', beforeR: 'むりをし', after: 'ほうがいいですよ。', afterR: 'ほうがいいですよ。', answer: 'ない', options: ['ない', 'なかった', 'て', 'た'], en: 'You shouldn’t push yourself too hard.', explain: 'Use Vない-form + ほうがいいです for negative advice.' },
            { before: '試験', beforeR: 'しけん', after: '合格するでしょう。', afterR: 'ごうかくするでしょう。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'You will probably pass the exam.', explain: '合格する (pass) always takes に!' },
            { before: '試験', beforeR: 'しけん', after: '失敗しました。', afterR: 'しっぱいしました。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'I failed the exam.', explain: '失敗する (fail) also takes に!' },
            { before: '北から強い風', beforeR: 'きたからつよいかぜ', after: '吹いています。', afterR: 'ふいています。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'A strong wind is blowing from the north.', explain: '風が吹きます takes が.' },
            { before: '雨', beforeR: 'あめ', after: 'やみましたよ。', afterR: 'やみましたよ。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'The rain has stopped!', explain: '雨がやみます takes が.' },
            { before: '宝くじ', beforeR: 'たからくじ', after: '当たるかもしれません。', afterR: 'あたるかもしれません。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'I might win the lottery.', explain: '宝くじが当たります takes が.' },
            { before: 'やけど', beforeR: 'やけど', after: '早く冷やしたほうがいいです。', afterR: 'はやくひやしたほうがいいです。', answer: 'は', options: ['は', 'を', 'に', 'で'], en: 'You should cool a burn right away.', explain: 'は highlights the topic "a burn".' },
            { before: 'せき', beforeR: 'せき', after: '出ているんです。', afterR: 'でているんです。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'I have a cough.', explain: 'せきが出ます takes が.' },
            { before: 'きっと合格する', beforeR: 'きっとごうかくする', after: '。', afterR: '', answer: 'でしょう', options: ['でしょう', 'かもしれません', 'ほうがいい', 'つもり'], en: 'You will surely pass!', explain: 'きっと pairs naturally with 〜でしょう.' },
            { before: 'もしかしたら、遅れる', beforeR: 'もしかしたら、おくれる', after: '。', afterR: '', answer: 'かもしれません', options: ['かもしれません', 'でしょう', 'ほうがいい', '予定です'], en: 'Perhaps I might be late.', explain: 'もしかしたら pairs naturally with 〜かもしれません!' },
            { before: 'そんなに心配', beforeR: 'そんなにしんぱい', after: 'しないでください。', afterR: 'しないでください。', answer: 'し', options: ['し', 'を', 'に', 'で'], en: 'Please don’t worry that much.', explain: '心配しないで = don’t worry.' },
            { before: '熱', beforeR: 'ねつ', after: '続いています。', afterR: 'つづいています。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'The fever is continuing.', explain: '熱が続きます takes が.' },
            { before: '遅く', beforeR: 'おそく', after: '働かないほうがいいです。', afterR: 'はたらかないほうがいいです。', answer: 'まで', options: ['まで', 'から', 'に', 'を'], en: 'You shouldn’t work until late.', explain: '遅くまで = until late.' }
        ],

        // 14 Sentence Builder prompts (English shown after answer!)
        sentences: [
            { en: 'You should exercise every day.', tokens: ['毎日', '運動した', 'ほうが', 'いいです'], readings: ['まいにち', 'うんどうした', 'ほうが', 'いいです'], full: '毎日運動したほうがいいです。', fullR: 'まいにちうんどうしたほうがいいです。' },
            { en: 'You shouldn’t push yourself too hard.', tokens: ['無理を', 'しない', 'ほうが', 'いいです'], readings: ['むりを', 'しない', 'ほうが', 'いいです'], full: '無理をしないほうがいいです。', fullR: 'むりをしないほうがいいです。' },
            { en: 'Tomorrow will probably be sunny.', tokens: ['明日は', 'たぶん', '晴れる', 'でしょう'], readings: ['あしたは', 'たぶん', 'はれる', 'でしょう'], full: '明日はたぶん晴れるでしょう。', fullR: 'あしたはたぶんはれるでしょう。' },
            { en: 'It might be a cold.', tokens: ['風邪', 'かも', 'しれません'], readings: ['かぜ', 'かも', 'しれません'], full: '風邪かもしれません。', fullR: 'かぜかもしれません。' },
            { en: 'It might rain from evening.', tokens: ['夕方から', '雨が', '降る', 'かもしれません'], readings: ['ゆうがたから', 'あめが', 'ふる', 'かもしれません'], full: '夕方から雨が降るかもしれません。', fullR: 'ゆうがたからあめがふるかもしれません。' },
            { en: 'You will surely pass the exam.', tokens: ['きっと', '試験に', '合格する', 'でしょう'], readings: ['きっと', 'しけんに', 'ごうかくする', 'でしょう'], full: 'きっと試験に合格するでしょう。', fullR: 'きっとしけんにごうかくするでしょう。' },
            { en: 'The rain has stopped.', tokens: ['雨が', 'やみ', 'ました'], readings: ['あめが', 'やみ', 'ました'], full: '雨がやみました。', fullR: 'あめがやみました。' },
            { en: 'A wind is blowing from the north.', tokens: ['北から', '風が', '吹いて', 'います'], readings: ['きたから', 'かぜが', 'ふいて', 'います'], full: '北から風が吹いています。', fullR: 'きたからかぜがふいています。' },
            { en: 'You should cool a burn right away.', tokens: ['やけどは', 'すぐ', '冷やした', 'ほうがいいです'], readings: ['やけどは', 'すぐ', 'ひやした', 'ほうがいいです'], full: 'やけどはすぐ冷やしたほうがいいです。', fullR: 'やけどはすぐひやしたほうがいいです。' },
            { en: 'The stars will be pretty tonight.', tokens: ['今夜は', '星が', 'きれい', 'でしょう'], readings: ['こんやは', 'ほしが', 'きれい', 'でしょう'], full: '今夜は星がきれいでしょう。', fullR: 'こんやはほしがきれいでしょう。' },
            { en: 'You shouldn’t work until late.', tokens: ['遅くまで', '働かない', 'ほうが', 'いいです'], readings: ['おそくまで', 'はたらかない', 'ほうが', 'いいです'], full: '遅くまで働かないほうがいいです。', fullR: 'おそくまではたらかないほうがいいです。' },
            { en: 'Please don’t worry that much.', tokens: ['そんなに', '心配', 'しないで', 'ください'], readings: ['そんなに', 'しんぱい', 'しないで', 'ください'], full: 'そんなに心配しないでください。', fullR: 'そんなにしんぱいしないでください。' },
            { en: 'Perhaps I might win the lottery.', tokens: ['もしかしたら', '宝くじが', '当たる', 'かもしれません'], readings: ['もしかしたら', 'たからくじが', 'あたる', 'かもしれません'], full: 'もしかしたら宝くじが当たるかもしれません。', fullR: 'もしかしたらたからくじがあたるかもしれません。' },
            { en: 'Oh, that’s too bad.', tokens: ['それは', 'いけません', 'ね'], readings: ['それは', 'いけません', 'ね'], full: 'それはいけませんね。', fullR: 'それはいけませんね。' }
        ],

        // 10 Roleplay Reply prompts (with optEn!)
        roleplay: [
            {
                speaker: '昨日の夜から熱が続いているんです。',
                reading: 'きのうのよるからねつがつづいているんです。',
                options: ['それはいけませんね。病院へ行ったほうがいいですよ。', 'きっと晴れるでしょう。', '宝くじです。', '水道が直りました。'],
                optReadings: ['それはいけませんね。びょういんへいったほうがいいですよ。', 'きっとはれるでしょう。', 'たからくじです。', 'すいどうがなおりました。'],
                optEn: ['Oh, that’s too bad! You should go to the hospital.', 'It will surely clear up.', 'It’s a lottery.', 'The water pipe was fixed.'],
                answer: 0,
                en: 'My fever has been continuing since last night.'
            },
            {
                speaker: '明日はいい天気になりますか。',
                reading: 'あしたはいいてんきになりますか。',
                options: ['ええ、たぶん晴れるでしょう。', '無理をしないほうがいいです。', 'せきが出ます。', '失敗しました。'],
                optReadings: ['ええ、たぶんはれるでしょう。', 'むりをしないほうがいいです。', 'せきがでます。', 'しっぱいしました。'],
                optEn: ['Yes, it will probably be sunny.', 'You shouldn’t push yourself.', 'I have a cough.', 'I failed.'],
                answer: 0,
                en: 'Will the weather be nice tomorrow?'
            },
            {
                speaker: '試験に失敗するかもしれません…。',
                reading: 'しけんにしっぱいするかもしれません…。',
                options: ['そんなに心配しないで！きっと合格するでしょう。', '北から風が吹いています。', '冷やしたほうがいいです。', '曇っています。'],
                optReadings: ['そんなにしんぱいしないで！きっとごうかくするでしょう。', 'きたからかぜがふいています。', 'ひやしたほうがいいです。', 'くもっています。'],
                optEn: ['Don’t worry that much! You’ll surely pass.', 'Wind is blowing from the north.', 'You should cool it.', 'It’s cloudy.'],
                answer: 0,
                en: 'I might fail the exam…'
            },
            {
                speaker: '最近、毎日遅くまで残業しています。',
                reading: 'さいきん、まいにちおそくまでざんぎょうしています。',
                options: ['働きすぎですよ。無理をしないほうがいいです。', '星がきれいでしょう。', '雨はやみました。', 'おめでとうございます。'],
                optReadings: ['はたらきすぎですよ。むりをしないほうがいいです。', 'ほしがきれいでしょう。', 'あめはやみました。', 'おめでとうございます。'],
                optEn: ['You’re overworking! You shouldn’t push yourself.', 'The stars will be pretty.', 'The rain stopped.', 'Congratulations.'],
                answer: 0,
                en: 'Lately I’ve been working overtime until late every day.'
            },
            {
                speaker: '料理で手をやけどしました！',
                reading: 'りょうりでてをやけどしました！',
                options: ['すぐ冷たい水で冷やしたほうがいいですよ。', 'ゆっくりしてください。', '合格するでしょう。', '東の空です。'],
                optReadings: ['すぐつめたいみずでひやしたほうがいいですよ。', 'ゆっくりしてください。', 'ごうかくするでしょう。', 'ひがしのそらです。'],
                optEn: ['You should cool it right away with cold water!', 'Please relax.', 'You’ll probably pass.', 'The eastern sky.'],
                answer: 0,
                en: 'I burned my hand while cooking!'
            },
            {
                speaker: '夕方、雨が降りますか。',
                reading: 'ゆうがた、あめがふりますか。',
                options: ['空が曇っているので、降るかもしれません。', 'いいえ、胃が痛いです。', 'エンジンがおかしいです。', '十分寝ました。'],
                optReadings: ['そらがくもっているので、ふるかもしれません。', 'いいえ、いがいたいです。', 'えんじんがおかしいです。', 'じゅうぶんねました。'],
                optEn: ['The sky is cloudy, so it might rain.', 'No, my stomach hurts.', 'The engine sounds strange.', 'I slept enough.'],
                answer: 0,
                en: 'Will it rain in the evening?'
            },
            {
                speaker: 'エンジンの音がおかしいんです。',
                reading: 'えんじんのおとがおかしいんです。',
                options: ['運転しないで、すぐ見てもらったほうがいいです。', '風邪かもしれません。', '月が見えますね。', 'とてもうるさいです。'],
                optReadings: ['うんてんしないで、すぐみてもらったほうがいいです。', 'かぜかもしれません。', 'つきがみえますね。', 'とてもうるさいです。'],
                optEn: ['Don’t drive — you should have it checked right away.', 'It might be a cold.', 'We can see the moon.', 'It’s very noisy.'],
                answer: 0,
                en: 'The engine sound is strange.'
            },
            {
                speaker: '健康のために、何かしたほうがいいですか。',
                reading: 'けんこうのために、なにかしたほうがいいですか。',
                options: ['毎日運動して、十分寝たほうがいいです。', '西の空が曇っています。', '宝くじが当たりました。', 'チームが負けました。'],
                optReadings: ['まいにちうんどうして、じゅうぶんねたほうがいいです。', 'にしのそらがくもっています。', 'たからくじがあたりました。', 'ちーむがまけました。'],
                optEn: ['You should exercise daily and sleep enough.', 'The western sky is cloudy.', 'I won the lottery.', 'The team lost.'],
                answer: 0,
                en: 'Should I do anything for my health?'
            },
            {
                speaker: '胃が痛いんです。ストレスかな…。',
                reading: 'いがいたいんです。すとれすかな…。',
                options: ['週末はゆっくりしたほうがいいですよ。', '北の風が強いです。', '試験に合格しました。', '南へ行きましょう。'],
                optReadings: ['しゅうまつはゆっくりしたほうがいいですよ。', 'きたのかぜがつよいです。', 'しけんにごうかくしました。', 'みなみへいきましょう。'],
                optEn: ['You should take it easy this weekend.', 'The north wind is strong.', 'I passed the exam.', 'Let’s go south.'],
                answer: 0,
                en: 'My stomach hurts. Maybe it’s stress…'
            },
            {
                speaker: '山田さん、風邪は治りましたか。',
                reading: 'やまださん、かぜはなおりましたか。',
                options: ['はい、薬を飲んだら元気になりました。', 'いいえ、雨が降るでしょう。', '水道が直りました。', '太陽が見えます。'],
                optReadings: ['はい、くすりをのんだらげんきになりました。', 'いいえ、あめがふるでしょう。', 'すいどうがなおりました。', 'たいようがみえます。'],
                optEn: ['Yes, after taking medicine I feel healthy again.', 'No, it will probably rain.', 'The water pipe was fixed.', 'I see the sun.'],
                answer: 0,
                en: 'Ms. Yamada, has your cold gotten better?'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '熱が続いていて、せきも出るんです。インフルエンザかもしれません。',
                reading: 'ねつがつづいていて、せきもでるんです。いんふるえんざかもしれません。',
                en: 'My fever continues and I’m coughing too. It might be the flu.',
                question: 'What illness does the speaker suspect?',
                options: ['The flu (influenza)', 'A burn', 'Stomach overwork', 'A toothache'],
                answer: 0,
                explain: 'インフルエンザかもしれません = might be the flu.'
            },
            {
                role: 'B',
                jp: '西の空が曇っていますから、夕方から雨が降るでしょう。',
                reading: 'にしのそらがくもっていますから、ゆうがたからあめがふるでしょう。',
                en: 'Because the western sky is cloudy, it will probably rain from evening.',
                question: 'When is rain expected?',
                options: ['From evening', 'Early morning', 'At midnight', 'Tomorrow noon'],
                answer: 0,
                explain: '夕方から = starting in the late afternoon / evening.'
            },
            {
                role: 'A',
                jp: 'やけどはすぐ冷たい水で冷やしたほうがいいですよ。',
                reading: 'やけどはすぐつめたいみずでひやしたほうがいいですよ。',
                en: 'You should cool a burn right away with cold water.',
                question: 'What advice is given for a burn?',
                options: ['Cool it right away with cold water', 'Go jogging outside', 'Drink hot tea', 'Wrap it with warm cloth'],
                answer: 0,
                explain: '冷たい水で冷やしたほうがいい = should cool with cold water.'
            },
            {
                role: 'B',
                jp: '毎日遅くまで残業しないで、ゆっくり休んだほうがいいです。',
                reading: 'まいにちおそくまでざんぎょうしないで、ゆっくりやすんだほうがいいです。',
                en: 'Don’t work overtime until late every day — you should rest well.',
                question: 'What does the speaker advise?',
                options: ['Don’t overwork; rest well', 'Work harder until midnight', 'Switch companies today', 'Exercise outside in rain'],
                answer: 0,
                explain: 'ゆっくり休んだほうがいい = should rest and take it easy.'
            },
            {
                role: 'A',
                jp: '一生懸命勉強しましたから、きっと試験に合格するでしょう。',
                reading: 'いっしょうけんめいべんきょうしましたから、きっとしけんにごうかくするでしょう。',
                en: 'Because you studied so hard, you will surely pass the exam.',
                question: 'How confident is the speaker about passing?',
                options: ['Very confident (surely pass)', 'Doubtful (might fail)', 'Completely unsure', 'Sure they will skip it'],
                answer: 0,
                explain: 'きっと合格するでしょう = surely pass (~90% certainty).'
            },
            {
                role: 'B',
                jp: '今日は北から強い風が吹いていますから、とても寒いです。',
                reading: 'きょうはきたからつよいかぜがふいていますから、とてもさむいです。',
                en: 'A strong wind is blowing from the north today, so it’s very cold.',
                question: 'Which direction is the wind blowing from?',
                options: ['North', 'South', 'East', 'West'],
                answer: 0,
                explain: '北から = from the north.'
            },
            {
                role: 'A',
                jp: '今夜は晴れるので、月や星がよく見えるでしょう。',
                reading: 'こんやははれるので、つきやほしがよくみえるでしょう。',
                en: 'Tonight will clear up, so the moon and stars will probably be clearly visible.',
                question: 'What will likely be visible tonight?',
                options: ['The moon and stars', 'Thick storm clouds', 'Heavy snow', 'Fireworks'],
                answer: 0,
                explain: '月や星 = the moon and stars.'
            },
            {
                role: 'B',
                jp: '車のエンジンがおかしいので、運転しないほうがいいです。',
                reading: 'くるまのえんじんがおかしいので、うんてんしないほうがいいです。',
                en: 'The car engine sounds strange, so you shouldn’t drive.',
                question: 'Why shouldn’t you drive?',
                options: ['The engine sounds strange', 'The road is flooded', 'You lost the key', 'It is raining heavily'],
                answer: 0,
                explain: 'エンジンがおかしい = engine is acting strange.'
            },
            {
                role: 'A',
                jp: 'もしかしたら、宝くじが当たるかもしれませんよ。',
                reading: 'もしかしたら、たからくじがあたるかもしれませんよ。',
                en: 'Perhaps I might win the lottery!',
                question: 'How likely does the speaker think winning is?',
                options: ['A small chance (perhaps / might)', '100% guaranteed', 'Already won yesterday', 'Impossible and canceled'],
                answer: 0,
                explain: 'もしかしたら〜かもしれません = low possibility.'
            },
            {
                role: 'B',
                jp: '薬を飲んで十分寝たら、もうすぐ治るでしょう。',
                reading: 'くすりをのんでじゅうぶんねたら、もうすぐなおるでしょう。',
                en: 'If you take medicine and sleep enough, you’ll probably recover soon.',
                question: 'What should you do to recover soon?',
                options: ['Take medicine and sleep enough', 'Run in the park', 'Skip lunch and work late', 'Drink cold water only'],
                answer: 0,
                explain: '薬を飲んで十分寝たら = take medicine & get enough sleep.'
            }
        ],

        // 12 Writing rounds interleaved (6 STRICT N5/N4 Canvas Kanji + 6 Active-Recall Type)
        writing: [
            { mode: 'draw', level: 'n4', jp: '風', reading: 'かぜ / ふう', en: 'wind / cold (風・風邪)', hint: 'N4 kanji — 几 + inside' },
            { mode: 'type', jp: 'ほうがいいです', reading: 'ほうがいいです', en: 'should / had better (~)', hint: 'Vた/Vない + 〜', accept: ['ほうがいいです', 'hougaiidesu', 'hogaiidesu'] },
            { mode: 'draw', level: 'n4', jp: '病', reading: 'やまい / びょう', en: 'illness / sick (病院・病気)', hint: 'N4 kanji — 疒 + 丙' },
            { mode: 'type', jp: 'でしょう', reading: 'でしょう', en: 'probably (~)', hint: 'Moderate/high prediction', accept: ['でしょう', 'deshou', 'desho'] },
            { mode: 'draw', level: 'n4', jp: '薬', reading: 'くすり / やく', en: 'medicine', hint: 'N4 kanji — 艹 + 楽' },
            { mode: 'type', jp: 'かもしれません', reading: 'かもしれません', en: 'might / may (~)', hint: 'Uncertain possibility', accept: ['かもしれません', 'kamoshiremasen'] },
            { mode: 'draw', level: 'n4', jp: '頭', reading: 'あたま / とう', en: 'head', hint: 'N4 kanji — 豆 + 頁' },
            { mode: 'type', jp: 'きっと', reading: 'きっと', en: 'surely / definitely', hint: 'High-certainty adverb', accept: ['きっと', 'kitto'] },
            { mode: 'draw', level: 'n5', jp: '元', reading: 'もと / げん', en: 'origin / well (元気)', hint: 'N5 kanji — 4 strokes!' },
            { mode: 'type', jp: '晴れます', reading: 'はれます', en: 'clear up / become sunny', hint: 'Hiragana or romaji', accept: ['晴れます', '晴れる', 'はれます', 'はれる', 'haremasu', 'hareru'] },
            { mode: 'draw', level: 'n5', jp: '体', reading: 'からだ / たい', en: 'body', hint: 'N5 kanji — 亻 + 本' },
            { mode: 'type', jp: '治ります', reading: 'なおります', en: 'recover / be repaired', hint: 'Hiragana or romaji', accept: ['治ります', '直ります', 'なおります', 'なおる', 'naorimasu', 'naoru'] }
        ]
    }
};
