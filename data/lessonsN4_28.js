/**
 * JLPT N4 Structured Lesson — Lesson 28 (第28課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - ALL Kotoba (Verbs with ます + dict + group, Adjectives, Qualities & Goods, Work & Media, People, Expressions & Adverbs, Notice/Event words)
 *  - ALL Grammar Patterns (Vながら, Vています for habits, Plain+し〜し (な-adj/N だし), それに/それで, key collocations, 大きな/小さな & polite favors)
 *  - ALL Example Sentences (Reibun)
 *  - Full Kaiwa (Dialogue — ちょっとお願いがあるんですが)
 *  - Full Renshuu A / B / C + Community Notice Reference (お知らせ)
 *  - Rich Game Pack: Particles, Sentence Builder, Roleplay (with optEn!), Listening (with English!), and STRICT N4/N5 Kanji Writing + Typing!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[28] = {
    id: 28,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Simultaneous Actions & Habits',
    titleJp: '〜ながら・〜し',
    summary: 'Complete Lesson 28: 〜ながら (while doing), 〜ています (habits), 〜し〜し (multiple reasons), それに / それで, all kotoba, Renshuu A/B/C, listening & N4 kanji writing.',
    vocab: [
        // ===== Verbs =====
        { cat: 'Verbs', jp: '売れます', reading: 'うれます', en: 'be sold (e.g. bread sells well)', pos: 'verb', polite: '売れます', dict: '売れる (うれる) · G2' },
        { cat: 'Verbs', jp: '踊ります', reading: 'おどります', en: 'dance', pos: 'verb', polite: '踊ります', dict: '踊る (おどる) · G1' },
        { cat: 'Verbs', jp: 'かみます', reading: 'かみます', en: 'chew / bite', pos: 'verb', polite: 'かみます', dict: 'かむ (かむ) · G1' },
        { cat: 'Verbs', jp: '選びます', reading: 'えらびます', en: 'choose / select', pos: 'verb', polite: '選びます', dict: '選ぶ (えらぶ) · G1' },
        { cat: 'Verbs', jp: '通います', reading: 'かよいます', en: 'commute / go to and from', pos: 'verb', polite: '通います', dict: '通う (かよう) · G1' },
        { cat: 'Verbs', jp: 'メモします', reading: 'めもします', en: 'take a memo / note', pos: 'verb', polite: 'メモします', dict: 'メモする (めもする) · G3' },
        { cat: 'Verbs', jp: 'おしゃべりします', reading: 'おしゃべりします', en: 'chat / talk casually', pos: 'verb', polite: 'おしゃべりします', dict: 'おしゃべりする · G3' },

        // ===== Adjectives & Character =====
        { cat: 'Adjectives & Traits', jp: 'まじめ', reading: 'まじめ', en: 'serious / earnest', pos: 'な-adj' },
        { cat: 'Adjectives & Traits', jp: '熱心', reading: 'ねっしん', en: 'eager / enthusiastic', pos: 'な-adj' },
        { cat: 'Adjectives & Traits', jp: '優しい', reading: 'やさしい', en: 'gentle / kind', pos: 'い-adj' },
        { cat: 'Adjectives & Traits', jp: '偉い', reading: 'えらい', en: 'great / admirable', pos: 'い-adj' },
        { cat: 'Adjectives & Traits', jp: 'ちょうどいい', reading: 'ちょうどいい', en: 'just right / proper', pos: 'phrase' },
        { cat: 'Adjectives & Traits', jp: '大きな', reading: 'おおきな', en: 'big / large (before noun)', pos: 'modifier' },
        { cat: 'Adjectives & Traits', jp: '小さな', reading: 'ちいさな', en: 'small / little (before noun)', pos: 'modifier' },
        { cat: 'Adjectives & Traits', jp: '普通', reading: 'ふつう', en: 'ordinary / usually', pos: 'noun/な-adj' },

        // ===== Qualities, Goods & Money =====
        { cat: 'Goods & Qualities', jp: '習慣', reading: 'しゅうかん', en: 'custom / habit', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '経験', reading: 'けいけん', en: 'experience', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '力', reading: 'ちから', en: 'power / strength', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '人気', reading: 'にんき', en: 'popularity', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '形', reading: 'かたち', en: 'shape / form', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '色', reading: 'いろ', en: 'color', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '味', reading: 'あじ', en: 'taste / flavor', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: 'ガム', reading: 'がむ', en: 'chewing gum', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '品物', reading: 'しなもの', en: 'goods / article', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '値段', reading: 'ねだん', en: 'price', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: '給料', reading: 'きゅうりょう', en: 'salary', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: 'ボーナス', reading: 'ぼーなす', en: 'bonus', pos: 'noun' },
        { cat: 'Goods & Qualities', jp: 'アルバイト', reading: 'あるばいと', en: 'part-time job', pos: 'noun' },

        // ===== Media, Hobbies & People =====
        { cat: 'Media & People', jp: '番組', reading: 'ばんぐみ', en: 'TV / radio program', pos: 'noun' },
        { cat: 'Media & People', jp: 'ドラマ', reading: 'どらま', en: 'drama (TV series)', pos: 'noun' },
        { cat: 'Media & People', jp: '小説', reading: 'しょうせつ', en: 'novel', pos: 'noun' },
        { cat: 'Media & People', jp: '小説家', reading: 'しょうせつか', en: 'novelist', pos: 'noun' },
        { cat: 'Media & People', jp: '歌手', reading: 'かしゅ', en: 'singer', pos: 'noun' },
        { cat: 'Media & People', jp: '管理人', reading: 'かんりにん', en: 'janitor / building manager', pos: 'noun' },
        { cat: 'Media & People', jp: '息子', reading: 'むすこ', en: '(my) son', pos: 'noun' },
        { cat: 'Media & People', jp: '息子さん', reading: 'むすこさん', en: '(someone else’s) son', pos: 'noun' },
        { cat: 'Media & People', jp: '娘', reading: 'むすめ', en: '(my) daughter', pos: 'noun' },
        { cat: 'Media & People', jp: '娘さん', reading: 'むすめさん', en: '(someone else’s) daughter', pos: 'noun' },
        { cat: 'Media & People', jp: '自分', reading: 'じぶん', en: 'oneself', pos: 'noun' },
        { cat: 'Media & People', jp: '将来', reading: 'しょうらい', en: 'future', pos: 'noun' },
        { cat: 'Media & People', jp: 'ホームステイ', reading: 'ほーむすてい', en: 'homestay', pos: 'noun' },
        { cat: 'Media & People', jp: '会話', reading: 'かいわ', en: 'conversation', pos: 'noun' },
        { cat: 'Media & People', jp: 'ジョギング', reading: 'じょぎんぐ', en: 'jogging', pos: 'noun' },

        // ===== Connectors, Adverbs & Notice Words =====
        { cat: 'Connectors & Notice', jp: 'しばらく', reading: 'しばらく', en: 'for a little while / some time', pos: 'adverb' },
        { cat: 'Connectors & Notice', jp: 'たいてい', reading: 'たいてい', en: 'usually / mostly', pos: 'adverb' },
        { cat: 'Connectors & Notice', jp: 'それに', reading: 'それに', en: 'besides / in addition', pos: 'conjunction' },
        { cat: 'Connectors & Notice', jp: 'それで', reading: 'それで', en: 'and so / therefore', pos: 'conjunction' },
        { cat: 'Connectors & Notice', jp: '一生懸命', reading: 'いっしょうけんめい', en: 'as hard as one can', pos: 'adverb' },
        { cat: 'Connectors & Notice', jp: 'たぶん', reading: 'たぶん', en: 'probably / maybe', pos: 'adverb' },
        { cat: 'Connectors & Notice', jp: 'もうすぐ', reading: 'もうすぐ', en: 'soon / very soon', pos: 'adverb' },
        { cat: 'Connectors & Notice', jp: 'ちょっとお願いがあるんですが', reading: 'ちょっとおねがいがあるんですが', en: 'I have a small favor to ask…', pos: 'phrase' },
        { cat: 'Connectors & Notice', jp: 'お知らせ', reading: 'おしらせ', en: 'notice / announcement', pos: 'noun' },
        { cat: 'Connectors & Notice', jp: '日にち', reading: 'ひにち', en: 'date (of an event)', pos: 'noun' },
        { cat: 'Connectors & Notice', jp: '体育館', reading: 'たいいくかん', en: 'gymnasium', pos: 'noun' },
        { cat: 'Connectors & Notice', jp: '無料', reading: 'むりょう', en: 'free of charge', pos: 'noun' }
    ],

    grammar: [
        {
            pattern: 'V1(ます stem) + ながら V2',
            meaning: 'Do two actions at the same time: "while doing V1, do V2"',
            formula: '[V1 stem] + ながら + [V2]   (V2 = main action!)',
            note: 'The SAME person must do both actions. V2 is the main action (e.g. 音楽を聞きながら食事します = eat while listening to music). It can also describe long-term parallel activities (e.g. 働きながら大学に通っています).',
            examples: [
                { jp: '音楽を聞きながら勉強します。', reading: 'おんがくをききながらべんきょうします。', en: 'I study while listening to music.' },
                { jp: 'ガムをかみながら走らないでください。', reading: 'がむをかみながらはしらないでください。', en: 'Please don’t run while chewing gum.' },
                { jp: 'アルバイトをしながら大学に通っています。', reading: 'あるばいとをしながらだいがくにかよっています。', en: 'I attend university while working part-time.' }
            ]
        },
        {
            pattern: 'V て-form + います (Habits & Routines)',
            meaning: 'Express a repeated action, routine, or custom',
            formula: '[Time word] + [Vて-form] + います   (past habit: Vていました)',
            note: 'Besides actions happening right now, 〜ています also expresses regular habits and routines! For past habits, use 〜ていました (e.g. 子どものとき、毎晩本を読んでいました).',
            examples: [
                { jp: '毎朝ジョギングをしています。', reading: 'まいあさじょぎんぐをしています。', en: 'I go jogging every morning.' },
                { jp: '日本語の学校に通っています。', reading: 'にほんごのがっこうにかよっています。', en: 'I commute to a Japanese language school.' },
                { jp: '寝る前に、いつも日記を書いています。', reading: 'ねるまえに、いつもにっきをかいています。', en: 'I always write in my diary before sleeping.' }
            ]
        },
        {
            pattern: 'Plain + し、Plain + し、〜',
            meaning: 'List multiple reasons or qualities: "and moreover / not only… but also…"',
            formula: 'V・い-adj (Plain) + し   ｜   な-adj・N + だし',
            note: 'Remember だ before し for な-adjectives and nouns! (Compare L26 〜なんです vs L28 〜だし!). Use も instead of が/を to emphasize "also": 値段も安いし、味もいいです.',
            table: [
                { type: 'Verb (V)', plain: '歌える / 踊れる / 通っている', form: '〜し' },
                { type: 'い-adj', plain: '安い / おいしい / 優しい', form: '〜し' },
                { type: 'な-adj', plain: 'まじめだ / 熱心だ / きれいだ', form: '〜だし (だ!)' },
                { type: 'Noun (N)', plain: '雨だ / 学生だ / 無料だ', form: '〜だし (だ!)' }
            ],
            examples: [
                { jp: 'この店は味もいいし、値段も安いです。', reading: 'このみせはあじもいいし、ねだんもやすいです。', en: 'At this shop, the taste is good and the price is cheap too.' },
                { jp: '彼はまじめだし、熱心だし、みんなに人気があります。', reading: 'かれはまじめだし、ねっしんだし、みんなににんきがあります。', en: 'He is serious and eager, and popular with everyone.' }
            ]
        },
        {
            pattern: 'それに / それで',
            meaning: 'Add another point (それに) vs state a result (それで)',
            formula: '〜し、〜し、それに〜。   ｜   〜し、〜し、それで〜。',
            note: 'それに ("besides / in addition") stacks another positive (or negative) point in the same direction. それで ("and so / therefore") connects reasons to the conclusion or outcome.',
            examples: [
                { jp: 'ここは駅に近いし、それに品物も多いです。', reading: 'ここはえきにちかいし、それにしなものもおおいです。', en: 'This place is close to the station, and besides, it has many goods.' },
                { jp: '給料も少ないし、休みも少ないし、それでやめました。', reading: 'きゅうりょうもすくないし、やすみもすくないし、それでやめました。', en: 'The salary is low and days off are few, so I quit.' }
            ]
        },
        {
            pattern: 'Key L28 Particle Collocations',
            meaning: '［場所］に通う / ［品物］が売れる / ［〜］が人気がある',
            formula: '学校に通う · パンがよく売れる · ドラマが人気がある · 色や形を選ぶ',
            note: '売れます is intransitive ("be sold / sell well"), so mark the item with が! (e.g. このケーキはよく売れます). 通います uses に for the destination you regularly commute to.',
            examples: [
                { jp: '週に三回、体育館に通っています。', reading: 'しゅうにさんかい、たいいくかんにかよっています。', en: 'I go to the gym three times a week.' },
                { jp: 'この番組はとても人気があります。', reading: 'このばんぐみはとてもにんきがあります。', en: 'This TV program is very popular.' }
            ]
        },
        {
            pattern: 'Polite Favor & Modifiers (L28 Nuances)',
            meaning: 'ちょっとお願いがあるんですが · 大きな/小さな · ちょうどいい',
            formula: 'ちょっとお願いがあるんですが、〜ていただけませんか。',
            note: '大きな and 小さな can ONLY appear directly before a noun (大きな家 ✓, 家が大きな ✗ — use 大きい at the end). ちょうどいい means "just right" (size, temperature, price, time).',
            examples: [
                { jp: 'ちょっとお願いがあるんですが、日本語の会話を教えていただけませんか。', reading: 'ちょっとおねがいがあるんですが、にほんごのかいわをおしえていただけませんか。', en: 'I have a small favor to ask — could you help me with Japanese conversation?' },
                { jp: 'この靴はサイズもちょうどいいし、色もきれいです。', reading: 'このくつはさいずもちょうどいいし、いろもきれいです。', en: 'These shoes are just the right size, and the color is pretty too.' }
            ]
        }
    ],

    sentences: [
        { jp: 'コーヒーを飲みながら、新聞を読んでいます。', reading: 'こーひーをのみながら、しんぶんをよんでいます。', en: 'I am reading the newspaper while drinking coffee.' },
        { jp: '働きながら日本語の学校に通っています。', reading: 'はたらきながらにほんごのがっこうにかよっています。', en: 'I attend Japanese language school while working.' },
        { jp: 'この店はおいしいし、値段も安いです。', reading: 'このみせはおいしいし、ねだんもやすいです。', en: 'This shop is delicious and the price is cheap too.' },
        { jp: 'あの先生は優しいし、熱心だし、とても人気があります。', reading: 'あのせんせいはやさしいし、ねっしんだし、とてもにんきがあります。', en: 'That teacher is kind and enthusiastic, and very popular.' },
        { jp: '形もちょうどいいし、それに色も好きです。', reading: 'かたちもちょうどいいし、それにいろもすきです。', en: 'The shape is just right, and besides, I like the color too.' },
        { jp: '雨が降っているし、寒いし、それで家にいます。', reading: 'あめがふっているし、さむいし、それでいえにいます。', en: 'It’s raining and cold, so I’m staying home.' },
        { jp: '大切なことはメモしながら聞いています。', reading: 'たいせつなことはめもしながらきいています。', en: 'I listen while taking notes on important things.' },
        { jp: 'あの歌手は歌も上手だし、ダンスも踊れます。', reading: 'あのかしゅはうたもじょうずだし、だんすもおどれます。', en: 'That singer is good at singing and can dance too.' }
    ],

    dialogue: {
        title: 'Kaiwa: A Small Favor (ちょっとお願いがあるんですが)',
        lines: [
            { speaker: 'B', jp: 'あの、ちょっとお願いがあるんですが、いいですか。', reading: 'あの、ちょっとおねがいがあるんですが、いいですか。', en: 'Um, I have a small favor to ask — is now okay?' },
            { speaker: 'A', jp: 'はい、何ですか。', reading: 'はい、なんですか。', en: 'Yes, what is it?' },
            { speaker: 'B', jp: '実は、来月からホームステイで外国へ行くんです。', reading: 'じつは、らいげつからほーむすていでがいこくへいくんです。', en: 'Actually, I’m going abroad for a homestay next month.' },
            { speaker: 'A', jp: 'わあ、いいですね！もうすぐですね。', reading: 'わあ、いいですね！もうすぐですね。', en: 'Oh, that’s wonderful! It’s very soon!' },
            { speaker: 'B', jp: 'ええ。でも、会話の力がまだ足りないので、毎週おしゃべりしていただけませんか。', reading: 'ええ。でも、かいわのちからがまだたりないので、まいしゅうおしゃべりしていただけませんか。', en: 'Yes. But my conversation skill isn’t strong enough yet, so could you chat with me every week?' },
            { speaker: 'A', jp: 'いいですよ。私も外国の習慣を知りたいし、楽しいし。', reading: 'いいですよ。わたしもがいこくのしゅうかんをしりたいし、たのしいし。', en: 'Sure! I want to learn about foreign customs too, and it’ll be fun.' },
            { speaker: 'B', jp: 'ありがとうございます！本当に優しいし、助かります。', reading: 'ありがとうございます！ほんとうにやさしいし、たすかります。', en: 'Thank you! You’re really kind, and it helps so much.' },
            { speaker: 'A', jp: 'アルバイトをしながら準備は大変ですね。', reading: 'あるばいとをしながらじゅんびはたいへんですね。', en: 'Preparing while working part-time must be tough.' },
            { speaker: 'B', jp: 'ええ、たいてい夜、音楽を聞きながら荷物をまとめています。', reading: 'ええ、たいていよる、おんがくをききながらにもつをまとめています。', en: 'Yes, I usually pack at night while listening to music.' },
            { speaker: 'A', jp: 'じゃあ、まずは今週の土曜日から始めましょうか。', reading: 'じゃあ、まずはこんしゅうのどようびからはじめましょうか。', en: 'Well then, shall we start from this Saturday?' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · Vながら (Simultaneous Actions)', items: [
                { jp: '音楽を聞きながらジョギングをします。', reading: 'おんがくをききながらじょぎんぐをします。', en: 'I jog while listening to music.' },
                { jp: 'メモしながら説明を聞きます。', reading: 'めもしながらせつめいをききます。', en: 'I listen to the explanation while taking notes.' },
                { jp: '働きながら大学に通っています。', reading: 'はたらきながらだいがくにかよっています。', en: 'I go to university while working.' }
            ]},
            { title: 'A-2 · Vています (Habits & Routines)', items: [
                { jp: '毎朝、牛乳を飲んでいます。', reading: 'まいあさ、ぎゅうにゅうをのんでいます。', en: 'I drink milk every morning.' },
                { jp: '毎週体育館で運動しています。', reading: 'まいしゅうたいいくかんでうんどうしています。', en: 'I exercise at the gym every week.' },
                { jp: 'たいてい夜、ドラマを見ています。', reading: 'たいていよる、どらまをみています。', en: 'I usually watch dramas at night.' }
            ]},
            { title: 'A-3 · 〜し、〜し (Reasons & Qualities)', items: [
                { jp: '味もいいし、値段も安いです。', reading: 'あじもいいし、ねだんもやすいです。', en: 'The taste is good and the price is cheap.' },
                { jp: '彼はまじめだし、経験もあります。', reading: 'かれはまじめだし、けいけんもあります。', en: 'He is serious and also has experience.' },
                { jp: 'この部屋は静かだし、ちょうどいいです。', reading: 'このへやはしずかだし、ちょうどいいです。', en: 'This room is quiet and just right.' }
            ]},
            { title: 'A-4 · それに / それで', items: [
                { jp: 'ここは品物もいいし、それに安いです。', reading: 'ここはしなものもいいし、それにやすいです。', en: 'The goods here are good, and besides, cheap.' },
                { jp: '給料もいいし、ボーナスもあるし、それでこの会社を選びました。', reading: 'きゅうりょうもいいし、ぼーなすもあるし、それでこのかいしゃをえらびました。', en: 'The salary is good and there’s a bonus, so I chose this company.' }
            ]}
        ],
        b: [
            { jp: 'テレビを見ながらご飯を食べないでください。', reading: 'てれびをみながらごはんをたべないでください。', en: 'Please don’t eat while watching TV.' },
            { jp: '娘さんは歌いながら踊れますよ。', reading: 'むすめさんはうたいながらおどれますよ。', en: 'Your daughter can dance while singing!' },
            { jp: 'どうしてこの小説家が好きなんですか。— 話も面白いし、優しいし。', reading: 'どうしてこのしょうせつかがすきなんですか。— はなしもおもしろいし、やさしいし。', en: 'Why do you like this novelist? — The stories are interesting and kind too.' },
            { jp: 'あのパン屋はいつもよく売れています。', reading: 'あのぱんやはいつもよくうれています。', en: 'That bakery is always selling really well.' },
            { jp: '色もちょうどいいし、形もきれいです。', reading: 'いろもちょうどいいし、かたちもきれいです。', en: 'The color is just right and the shape is pretty too.' },
            { jp: '仕事で日本に来ましたが、将来は自分の店を開きたいです。', reading: 'しごとでにほんにきましたが、しょうらいはじぶんのみせをひらきたいです。', en: 'I came to Japan for work, and in the future I want to open my own shop.' },
            { jp: '管理人さんは親切だし、熱心だし、みんなに好かれています。', reading: 'かんりにんさんはしんせつだし、ねっしんだし、みんなにすかれています。', en: 'The building manager is kind and eager, and liked by everyone.' },
            { jp: 'しばらく旅行に行けませんでした。', reading: 'しばらくりょこうにいけませんでした。', en: 'I haven’t been able to travel for a while.' }
        ],
        c: [
            {
                title: 'C-1 · Asking a Favor',
                lines: [
                    { speaker: 'A', jp: 'ちょっとお願いがあるんですが、このメモを見ていただけませんか。', reading: 'ちょっとおねがいがあるんですが、このめもをみていただけませんか。', en: 'I have a small favor — could you look at this memo?' },
                    { speaker: 'B', jp: 'ええ、いいですよ。', reading: 'ええ、いいですよ。', en: 'Sure, of course!' }
                ]
            },
            {
                title: 'C-2 · Describing Habits',
                lines: [
                    { speaker: 'A', jp: '休みの日は何をしていますか。', reading: 'やすみのひはなにをしていますか。', en: 'What do you usually do on days off?' },
                    { speaker: 'B', jp: 'たいてい音楽を聞きながらジョギングをしています。', reading: 'たいていおんがくをききながらじょぎんぐをしています。', en: 'I usually go jogging while listening to music.' }
                ]
            },
            {
                title: 'C-3 · Why Something Is Popular',
                lines: [
                    { speaker: 'A', jp: 'この番組、人気がありますね。', reading: 'このばんぐみ、にんきがありますね。', en: 'This TV program is popular, isn’t it?' },
                    { speaker: 'B', jp: 'ええ、ドラマも面白いし、歌手の歌もいいし。', reading: 'ええ、どらまもおもしろいし、かしゅのうたもいいし。', en: 'Yes, the drama is interesting and the singer’s song is great too!' }
                ]
            }
        ],
        culture: {
            title: 'Reference: Community Notice (お知らせ)',
            items: [
                { icon: '📅', jp: '日にち：今週の土曜日', reading: 'ひにち：こんしゅうのどようび', en: 'Date: This Saturday' },
                { icon: '🏟️', jp: '場所：市民体育館', reading: 'ばしょ：しみんたいいくかん', en: 'Venue: City Gymnasium' },
                { icon: '🆓', jp: '参加費：無料', reading: 'さんかひ：むりょう', en: 'Fee: Free of charge' },
                { icon: '💬', jp: '内容：外国の人と会話・おしゃべり', reading: 'ないよう：がいこくのひととかいわ・おしゃべり', en: 'Program: Conversation & chatting with international guests' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 14 Particle & Grammar Form Catcher prompts
        particles: [
            { before: '音楽を聞き', beforeR: 'おんがくをきき', after: '勉強します。', afterR: 'べんきょうします。', answer: 'ながら', options: ['ながら', 'し', 'て', 'から'], en: 'I study while listening to music.', explain: 'V1(ます stem) + ながら + V2 = do two actions simultaneously.' },
            { before: '毎日、日本語学校', beforeR: 'まいにち、にほんごがっこう', after: '通っています。', afterR: 'かよっています。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'I commute to Japanese school every day.', explain: '通います takes に for the place you regularly go to.' },
            { before: 'このケーキはよく売れ', beforeR: 'このけーきはよくうれ', after: '。', afterR: '', answer: 'ます', options: ['ます', 'て', 'ながら', 'だし'], en: 'This cake sells well.', explain: '売れます is intransitive — the product takes は/が + 売れます.' },
            { before: 'あの先生はまじめ', beforeR: 'あのせんせいはまじめ', after: 'し、優しいです。', afterR: 'し、やさしいです。', answer: 'だ', options: ['だ', 'な', 'の', 'で'], en: 'That teacher is serious and kind.', explain: 'な-adjectives and nouns use だし (NOT なし!).' },
            { before: '味もいいし、値段', beforeR: 'あじもいいし、ねだん', after: '安いです。', afterR: 'やすいです。', answer: 'も', options: ['も', 'を', 'に', 'で'], en: 'The taste is good and the price is cheap too.', explain: 'も emphasizes "also" when stacking qualities with 〜し.' },
            { before: 'あの歌手はみんな', beforeR: 'あのかしゅはみんな', after: '人気があります。', afterR: 'にんきがあります。', answer: 'に', options: ['に', 'を', 'で', 'から'], en: 'That singer is popular with everyone.', explain: '［人］に人気があります = be popular with (people).' },
            { before: '安い', beforeR: 'やすい', after: '、味もいいです。', afterR: '、あじもいいです。', answer: 'し', options: ['し', 'ながら', 'に', 'で'], en: 'It is cheap and tastes good too.', explain: 'い-adj plain form + し lists reasons/qualities.' },
            { before: 'メモし', beforeR: 'めもし', after: '聞いています。', afterR: 'きいています。', answer: 'ながら', options: ['ながら', 'し', 'まで', 'に'], en: 'I listen while taking notes.', explain: 'メモする stem (メモし) + ながら.' },
            { before: 'この店', beforeR: 'このみせ', after: '品物が多いです。', afterR: 'しなものがおおいです。', answer: 'は', options: ['は', 'を', 'へ', 'と'], en: 'This shop has many goods.', explain: 'は marks the topic "this shop".' },
            { before: '色や形', beforeR: 'いろやかたち', after: '選びます。', afterR: 'えらびます。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'I choose the color and shape.', explain: '選びます (choose) takes を for the selected item.' },
            { before: 'ここは静か', beforeR: 'ここはしずか', after: 'し、家賃も安いです。', afterR: 'し、やちんもやすいです。', answer: 'だ', options: ['だ', 'な', 'を', 'に'], en: 'Here is quiet and rent is cheap too.', explain: '静か is a な-adjective, so use だし.' },
            { before: 'ガム', beforeR: 'がむ', after: 'かみながら歩いています。', afterR: 'かみながらあるいています。', answer: 'を', options: ['を', 'に', 'で', 'へ'], en: 'Walking while chewing gum.', explain: 'かむ (chew) marks the gum with を.' },
            { before: 'ちょっとお願い', beforeR: 'ちょっとおねがい', after: 'あるんですが…', afterR: 'あるんですが…', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'I have a small favor to ask…', explain: 'お願いがある = have a favor to ask.' },
            { before: 'あのドラマは内容も面白いし、', beforeR: 'あのどらまはないようもおもしろいし、', after: '音楽もいいです。', afterR: 'おんがくもいいです。', answer: 'それに', options: ['それに', 'それで', 'しかし', 'だから'], en: 'That drama has an interesting story, and besides, great music.', explain: 'それに adds another point in the same direction.' }
        ],

        // 14 Sentence Builder prompts (English shown after answer!)
        sentences: [
            { en: 'I study while listening to music.', tokens: ['音楽を', '聞きながら', '勉強します'], readings: ['おんがくを', 'ききながら', 'べんきょうします'], full: '音楽を聞きながら勉強します。', fullR: 'おんがくをききながらべんきょうします。' },
            { en: 'I go jogging every morning.', tokens: ['毎朝', 'ジョギングを', 'しています'], readings: ['まいあさ', 'じょぎんぐを', 'しています'], full: '毎朝ジョギングをしています。', fullR: 'まいあさじょぎんぐをしています。' },
            { en: 'The taste is good and the price is cheap.', tokens: ['味も', 'いいし、', '値段も', '安いです'], readings: ['あじも', 'いいし、', 'ねだんも', 'やすいです'], full: '味もいいし、値段も安いです。', fullR: 'あじもいいし、ねだんもやすいです。' },
            { en: 'He is serious and eager.', tokens: ['彼は', 'まじめだし、', '熱心です'], readings: ['かれは', 'まじめだし、', 'ねっしんです'], full: '彼はまじめだし、熱心です。', fullR: 'かれはまじめだし、ねっしんです。' },
            { en: 'I commute to school while working.', tokens: ['働きながら', '学校に', '通っています'], readings: ['はたらきながら', 'がっこうに', 'かよっています'], full: '働きながら学校に通っています。', fullR: 'はたらきながらがっこうにかよっています。' },
            { en: 'I listen while taking notes.', tokens: ['メモ', 'しながら', '聞きます'], readings: ['めも', 'しながら', 'ききます'], full: 'メモしながら聞きます。', fullR: 'めもしながらききます。' },
            { en: 'That singer is very popular.', tokens: ['あの歌手は', 'とても', '人気が', 'あります'], readings: ['あのかしゅは', 'とても', 'にんきが', 'あります'], full: 'あの歌手はとても人気があります。', fullR: 'あのかしゅはとてもにんきがあります。' },
            { en: 'This color is just right.', tokens: ['この色は', 'ちょうど', 'いいです'], readings: ['このいろは', 'ちょうど', 'いいです'], full: 'この色はちょうどいいです。', fullR: 'このいろはちょうどいいです。' },
            { en: 'I have a small favor to ask.', tokens: ['ちょっと', 'お願いが', 'あるんですが'], readings: ['ちょっと', 'おねがいが', 'あるんですが'], full: 'ちょっとお願いがあるんですが。', fullR: 'ちょっとおねがいがあるんですが。' },
            { en: 'It is cold, and besides, raining.', tokens: ['寒いし、', 'それに', '雨です'], readings: ['さむいし、', 'それに', 'あめです'], full: '寒いし、それに雨です。', fullR: 'さむいし、それにあめです。' },
            { en: 'I chose this shop for the shape and price.', tokens: ['形も', '値段も', 'いいので', '選びました'], readings: ['かたちも', 'ねだんも', 'いいので', 'えらびました'], full: '形も値段もいいので選びました。', fullR: 'かたちもねだんもいいのでえらびました。' },
            { en: 'That bread always sells well.', tokens: ['あのパンは', 'いつも', 'よく', '売れます'], readings: ['あのぱんは', 'いつも', 'よく', 'うれます'], full: 'あのパンはいつもよく売れます。', fullR: 'あのぱんはいつもよくうれます。' },
            { en: 'I usually watch dramas at night.', tokens: ['たいてい', '夜、', 'ドラマを', '見ています'], readings: ['たいてい', 'よる、', 'どらまを', 'みています'], full: 'たいてい夜、ドラマを見ています。', fullR: 'たいていよる、どらまをみています。' },
            { en: 'The gym is free on Saturdays.', tokens: ['土曜日は', '体育館が', '無料です'], readings: ['どようびは', 'たいいくかんが', 'むりょうです'], full: '土曜日は体育館が無料です。', fullR: 'どようびはたいいくかんがむりょうです。' }
        ],

        // 10 Roleplay Reply prompts (with optEn!)
        roleplay: [
            {
                speaker: 'どうしてこの店を選んだんですか。',
                reading: 'どうしてこのみせをえらんだんですか。',
                options: ['味もいいし、値段も安いし。', '音楽を聞きながら食べます。', '体育館です。', 'メモしました。'],
                optReadings: ['あじもいいし、ねだんもやすいし。', 'おんがくをききながらたべます。', 'たいいくかんです。', 'めもしました。'],
                optEn: ['The taste is good and the price is cheap too.', 'I eat while listening to music.', 'It’s the gym.', 'I took a note.'],
                answer: 0,
                en: 'Why did you choose this shop?'
            },
            {
                speaker: 'ちょっとお願いがあるんですが、いいですか。',
                reading: 'ちょっとおねがいがあるんですが、いいですか。',
                options: ['はい、何ですか。どうぞ。', 'ガムをかんでいます。', '無料です。', '小説家です。'],
                optReadings: ['はい、なんですか。どうぞ。', 'がむをかんでいます。', 'むりょうです。', 'しょうせつかです。'],
                optEn: ['Yes, what is it? Go ahead.', 'I’m chewing gum.', 'It’s free.', 'I’m a novelist.'],
                answer: 0,
                en: 'I have a small favor to ask — is now okay?'
            },
            {
                speaker: '毎朝、何をしていますか。',
                reading: 'まいあさ、なにをしていますか。',
                options: ['音楽を聞きながらジョギングをしています。', '給料が少ないです。', 'あの歌手は人気があります。', 'ちょうどいいです。'],
                optReadings: ['おんがくをききながらじょぎんぐをしています。', 'きゅうりょうがすくないです。', 'あのかしゅはにんきがあります。', 'ちょうどいいです。'],
                optEn: ['I go jogging while listening to music.', 'The salary is low.', 'That singer is popular.', 'It’s just right.'],
                answer: 0,
                en: 'What do you do every morning?'
            },
            {
                speaker: '田中先生はどういう人ですか。',
                reading: 'たなかせんせいはどういうひとですか。',
                options: ['優しいし、熱心だし、いい先生です。', 'ホームステイへ行きます。', '品物が多いです。', 'しばらく休みます。'],
                optReadings: ['やさしいし、ねっしんだし、いいせんせいです。', 'ほーむすていへいきます。', 'しなものがおおいです。', 'しばらくやすみます。'],
                optEn: ['She’s kind and eager — a great teacher.', 'I’m going on a homestay.', 'There are many goods.', 'I’ll rest for a while.'],
                answer: 0,
                en: 'What kind of person is Ms. Tanaka?'
            },
            {
                speaker: 'このケーキ、売れていますか。',
                reading: 'このけーき、うれていますか。',
                options: ['ええ、形もかわいいし、よく売れています。', 'いいえ、踊っています。', '娘さんです。', '無料ではありません。'],
                optReadings: ['ええ、かたちもかわいいし、よくうれています。', 'いいえ、おどっています。', 'むすめさんです。', 'むりょうではありません。'],
                optEn: ['Yes, the shape is cute and it’s selling well.', 'No, I’m dancing.', 'It’s your daughter.', 'It’s not free.'],
                answer: 0,
                en: 'Is this cake selling well?'
            },
            {
                speaker: 'お仕事しながら勉強は大変ですか。',
                reading: 'おしごとしながらべんきょうはたいへんですか。',
                options: ['ええ、でも経験になるし、頑張っています。', 'ボーナスが出ました。', 'ガムです。', 'おしゃべりです。'],
                optReadings: ['ええ、でもけいけんになるし、がんばっています。', 'ぼーなすがでました。', 'がむです。', 'おしゃべりです。'],
                optEn: ['Yes, but it’s good experience, so I’m trying hard.', 'I got a bonus.', 'It’s chewing gum.', 'It’s chatting.'],
                answer: 0,
                en: 'Is studying while working tough?'
            },
            {
                speaker: 'そのシャツ、サイズはいかがですか。',
                reading: 'そのしゃつ、さいずはいかがですか。',
                options: ['ちょうどいいし、色も気に入りました。', '小説を読んでいます。', '給料日です。', '体育館です。'],
                optReadings: ['ちょうどいいし、いろもきにいりました。', 'しょうせつをよんでいます。', 'きゅうりょうびです。', 'たいいくかんです。'],
                optEn: ['It’s just right, and I like the color too.', 'I’m reading a novel.', 'It’s payday.', 'It’s the gym.'],
                answer: 0,
                en: 'How is the size of that shirt?'
            },
            {
                speaker: 'このドラマ、どうして人気があるんですか。',
                reading: 'このどらま、どうしてにんきがあるんですか。',
                options: ['話も面白いし、歌手の歌もいいからです。', '毎週通っています。', '値段が安いです。', 'メモしました。'],
                optReadings: ['はなしもおもしろいし、かしゅのうたもいいからです。', 'まいしゅうかよっています。', 'ねだんがやすいです。', 'めもしました。'],
                optEn: ['Because the story is interesting and the singer’s song is great.', 'I commute every week.', 'The price is cheap.', 'I took notes.'],
                answer: 0,
                en: 'Why is this drama popular?'
            },
            {
                speaker: '来月からホームステイですね！',
                reading: 'らいげつからほーむすていですね！',
                options: ['ええ、もうすぐなので一生懸命勉強しています。', 'いいえ、無料です。', '管理人さんです。', 'ガムをかんでいます。'],
                optReadings: ['ええ、もうすぐなのでいっしょうけんめいべんきょうしています。', 'いいえ、むりょうです。', 'かんりにんさんです。', 'がむをかんでいます。'],
                optEn: ['Yes, it’s soon, so I’m studying as hard as I can!', 'No, it’s free.', 'It’s the building manager.', 'I’m chewing gum.'],
                answer: 0,
                en: 'You’re starting a homestay next month, right!'
            },
            {
                speaker: '参加費はいくらですか。',
                reading: 'さんかひはいくらですか。',
                options: ['無料ですよ。いつでもどうぞ。', '味はちょうどいいです。', '息子さんは大学生です。', '踊っています。'],
                optReadings: ['むりょうですよ。いつでもどうぞ。', 'あじはちょうどいいです。', 'むすこさんはだいがくせいです。', 'おどっています。'],
                optEn: ['It’s free! Please come anytime.', 'The taste is just right.', 'Your son is a university student.', 'I’m dancing.'],
                answer: 0,
                en: 'How much is the participation fee?'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '毎朝、音楽を聞きながらジョギングをしています。',
                reading: 'まいあさ、おんがくをききながらじょぎんぐをしています。',
                en: 'Every morning I go jogging while listening to music.',
                question: 'What is the speaker’s morning habit?',
                options: ['Jogging while listening to music', 'Reading a novel on the train', 'Cooking while watching TV', 'Studying at a cafe'],
                answer: 0,
                explain: '聞きながらジョギング = jog while listening.'
            },
            {
                role: 'B',
                jp: 'このレストランは味もいいし、値段も安いです。',
                reading: 'このれすとらんはあじもいいし、ねだんもやすいです。',
                en: 'This restaurant tastes good and the price is cheap too.',
                question: 'What two good points does the restaurant have?',
                options: ['Good taste & cheap price', 'Big view & free parking', 'Close to gym & quiet', 'Fast service & big seats'],
                answer: 0,
                explain: '味 (taste) + 値段が安い (cheap price).'
            },
            {
                role: 'A',
                jp: 'アルバイトをしながら日本語学校に通っています。',
                reading: 'あるばいとをしながらにほんごがっこうにかよっています。',
                en: 'I commute to Japanese language school while working part-time.',
                question: 'What does the speaker do alongside school?',
                options: ['Works a part-time job', 'Lives in a homestay', 'Writes novels', 'Teaches dance'],
                answer: 0,
                explain: 'アルバイトをしながら = while doing a part-time job.'
            },
            {
                role: 'B',
                jp: '給料も少ないし、ボーナスもないし、それで会社をやめました。',
                reading: 'きゅうりょうもすくないし、ぼーなすもないし、それでかいしゃをやめました。',
                en: 'The salary is low and there’s no bonus, so I quit the company.',
                question: 'Why did the speaker quit?',
                options: ['Low salary and no bonus', 'Too far from the station', 'Unfriendly manager', 'Bad cafeteria food'],
                answer: 0,
                explain: 'それで introduces the result of the two reasons.'
            },
            {
                role: 'A',
                jp: 'あの管理人さんはまじめだし、それにとても優しいです。',
                reading: 'あのかんりにんさんはまじめだし、それにとてもやさしいです。',
                en: 'That building manager is serious, and besides, very kind.',
                question: 'How is the building manager described?',
                options: ['Serious and very kind', 'Strict and busy', 'Funny and loud', 'Young and shy'],
                answer: 0,
                explain: 'まじめだし (serious) + それに (besides) + 優しい (kind).'
            },
            {
                role: 'B',
                jp: '今週の土曜日、市民体育館で無料のおしゃべり会があります。',
                reading: 'こんしゅうのどようび、しみんたいいくかんでむりょうのおしゃべりかいがあります。',
                en: 'This Saturday, there is a free chatting event at the city gym.',
                question: 'How much does Saturday’s gym event cost?',
                options: ['Free of charge', '500 yen', '1,000 yen', '2,000 yen'],
                answer: 0,
                explain: '無料 (むりょう) = free of charge.'
            },
            {
                role: 'A',
                jp: '大切なことはメモしながら聞いてくださいね。',
                reading: 'たいせつなことはめもしながらきいてくださいね。',
                en: 'Please listen while taking notes on important things.',
                question: 'What does the speaker advise doing while listening?',
                options: ['Taking notes / memos', 'Standing up', 'Drinking water', 'Chewing gum'],
                answer: 0,
                explain: 'メモしながら = while taking memos.'
            },
            {
                role: 'B',
                jp: 'あのパン屋はいつもよく売れていますよ。',
                reading: 'あのぱんやはいつもよくうれていますよ。',
                en: 'That bakery is always selling really well!',
                question: 'What is true about the bakery?',
                options: ['Its items sell very well', 'It is closed on weekdays', 'It only sells cake', 'It is brand new today'],
                answer: 0,
                explain: 'よく売れています = selling really well.'
            },
            {
                role: 'A',
                jp: 'このシャツは色もちょうどいいし、形もきれいです。',
                reading: 'このしゃつはいろもちょうどいいし、かたちもきれいです。',
                en: 'This shirt’s color is just right and the shape is nice too.',
                question: 'What does the speaker like about the shirt?',
                options: ['Its color and shape', 'Its low price', 'Its warm fabric', 'Its pocket size'],
                answer: 0,
                explain: '色 (color) + 形 (shape).'
            },
            {
                role: 'B',
                jp: 'もうすぐホームステイなので、一生懸命会話の練習をしています。',
                reading: 'もうすぐほーむすていなので、いっしょうけんめいかいわのれんしゅうをしています。',
                en: 'My homestay is coming up soon, so I’m practicing conversation as hard as I can.',
                question: 'What is the speaker practicing hard for?',
                options: ['An upcoming homestay', 'A singing contest', 'A job interview', 'A driving test'],
                answer: 0,
                explain: 'もうすぐホームステイ = homestay is very soon.'
            }
        ],

        // 12 Writing rounds interleaved (6 STRICT N4 Kanji + 6 Active-Recall Type)
        writing: [
            { mode: 'draw', level: 'n4', jp: '売', reading: 'う・る / う・れる', en: 'sell / be sold (売れます)', hint: 'N4 kanji — 士 + 冖 + 儿' },
            { mode: 'type', jp: 'ながら', reading: 'ながら', en: 'while doing (~ながら)', hint: 'Simultaneous action grammar', accept: ['ながら', 'nagara'] },
            { mode: 'draw', level: 'n4', jp: '通', reading: 'かよ・う / つう', en: 'commute / pass (通います)', hint: 'N4 kanji — 甬 + 辶' },
            { mode: 'type', jp: '選びます', reading: 'えらびます', en: 'choose / select (polite ます-form)', hint: 'Hiragana or romaji', accept: ['選びます', '選ぶ', 'えらびます', 'えらぶ', 'erabimasu', 'erabu'] },
            { mode: 'draw', level: 'n4', jp: '色', reading: 'いろ / しょく', en: 'color', hint: 'N4 kanji — 𠂊 + 巴' },
            { mode: 'type', jp: '習慣', reading: 'しゅうかん', en: 'custom / habit', hint: 'Hiragana or romaji', accept: ['習慣', 'しゅうかん', 'shuukan', 'shukan'] },
            { mode: 'draw', level: 'n4', jp: '味', reading: 'あじ / み', en: 'taste / flavor', hint: 'N4 kanji — 口 + 未' },
            { mode: 'type', jp: 'それに', reading: 'それに', en: 'besides / in addition', hint: 'Connector word', accept: ['それに', 'soreni'] },
            { mode: 'draw', level: 'n4', jp: '力', reading: 'ちから / りょく', en: 'power / strength', hint: 'N4 kanji — 2 strokes!' },
            { mode: 'type', jp: 'それで', reading: 'それで', en: 'and so / therefore', hint: 'Result connector word', accept: ['それで', 'sorede'] },
            { mode: 'draw', level: 'n4', jp: '歌', reading: 'うた / か', en: 'song / sing (歌手)', hint: 'N4 kanji — 哥 + 欠' },
            { mode: 'type', jp: '通います', reading: 'かよいます', en: 'commute (polite ます-form)', hint: 'Hiragana or romaji', accept: ['通います', '通う', 'かよいます', 'かよう', 'kayoimasu', 'kayou'] }
        ]
    }
};
