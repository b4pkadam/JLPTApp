/**
 * JLPT N4 Structured Lesson — Lesson 35 (第35課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 56 Kotoba (ALL Minna no Nihongo II Lesson 35 verbs with ます + dict + group, adjectives, places/nature, objects/systems & expressions)
 *  - 7 Grammar Patterns (Conditional 〜ば formation table, Vば/Aければ/Nなら, topic-based 〜なら, 〜ば〜ほど, 〜ばいいですか/〜たらいいですか, 〜ば vs 〜たら vs 〜と vs 〜なら, key L35 collocations)
 *  - 8 Example Sentences (Reibun)
 *  - Full 12-line Kaiwa (Dialogue — 旅行社で相談 / Planning a mountain hike & hot-spring trip)
 *  - BIG Renshuu A (6 groups) / B (16 sentences) / C (5 dialogues) + Conditional Quick Reference Card
 *  - Rich Game Pack:
 *      · 16 Particle & Grammar Fill-in prompts (tagged kind: 'particle' | 'grammar')
 *      · 18 BIG Interactive Renshuu (れんしゅう) Practice questions (conjugations, nuances, 〜ば〜ほど, 〜なら, advice)
 *      · 14 Sentence Builder prompts
 *      · 10 Roleplay Reply prompts (with optReadings & optEn)
 *      · 10 Listening (聴解) audio-only comprehension prompts
 *      · 14 Kanji → Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[35] = {
    id: 35,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Conditionals & Advice',
    titleJp: '〜ば・〜なら・〜ば〜ほど',
    summary: 'Complete Lesson 35: conditional form 〜ば / 〜ければ / 〜なら, 〜ば〜ほど (the more… the more…), 〜ばいいですか (asking advice), all kotoba, BIG Renshuu practice, listening & kanji-to-hiragana choice quiz.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '咲きます', reading: 'さきます', en: 'bloom (flowers)', pos: 'verb', polite: '咲きます', dict: '咲く (さく) · G1 int.' },
        { cat: 'Verbs', jp: '変わります', reading: 'かわります', en: 'change / turn into', pos: 'verb', polite: '変わります', dict: '変わる (かわる) · G1 int.' },
        { cat: 'Verbs', jp: '困ります', reading: 'こまります', en: 'be in trouble / have a problem', pos: 'verb', polite: '困ります', dict: '困る (こまる) · G1 int.' },
        { cat: 'Verbs', jp: '付けます', reading: 'つけます', en: 'mark / put a circle (丸を〜)', pos: 'verb', polite: '付けます', dict: '付ける (つける) · G2 tr.' },
        { cat: 'Verbs', jp: '拾います', reading: 'ひろいます', en: 'pick up', pos: 'verb', polite: '拾います', dict: '拾う (ひろう) · G1 tr.' },
        { cat: 'Verbs', jp: 'かかります', reading: 'かかります', en: 'be locked (かぎが〜) / take (time)', pos: 'verb', polite: 'かかります', dict: 'かかる · G1 int.' },
        { cat: 'Verbs', jp: '連絡します', reading: 'れんらくします', en: 'contact / get in touch', pos: 'verb', polite: '連絡します', dict: '連絡する · G3' },
        { cat: 'Verbs', jp: '治ります', reading: 'なおります', en: 'recover (from illness / cold)', pos: 'verb', polite: '治ります', dict: '治る (なおる) · G1 int.' },
        { cat: 'Verbs', jp: '直ります', reading: 'なおります', en: 'be repaired / fixed (machine)', pos: 'verb', polite: '直ります', dict: '直る (なおる) · G1 int.' },
        { cat: 'Verbs', jp: 'クリックします', reading: 'くりっくします', en: 'click (a button / link)', pos: 'verb', polite: 'クリックします', dict: 'クリックする · G3' },
        { cat: 'Verbs', jp: '入力します', reading: 'にゅうりょくします', en: 'input / enter (data)', pos: 'verb', polite: '入力します', dict: '入力する · G3' },
        { cat: 'Verbs', jp: '調べます', reading: 'しらべます', en: 'check / look up', pos: 'verb', polite: '調べます', dict: '調べる (しらべる) · G2 tr.' },
        { cat: 'Verbs', jp: '相談します', reading: 'そうだんします', en: 'consult / ask advice', pos: 'verb', polite: '相談します', dict: '相談する · G3' },
        { cat: 'Verbs', jp: '歩きます', reading: 'あるきます', en: 'walk', pos: 'verb', polite: '歩きます', dict: '歩く (あるく) · G1 int.' },
        { cat: 'Verbs', jp: '仲良くします', reading: 'なかよくします', en: 'get along well (with)', pos: 'verb', polite: '仲良くします', dict: '仲良くする · G3' },
        { cat: 'Verbs', jp: '交わります', reading: 'まじわります', en: 'mingle / interact / intersect', pos: 'verb', polite: '交わります', dict: '交わる (まじわる) · G1 int.' },

        // ===== Adjectives & States =====
        { cat: 'Adjectives & States', jp: '楽', reading: 'らく', en: 'comfortable / easy', pos: 'な-adj' },
        { cat: 'Adjectives & States', jp: '正しい', reading: 'ただしい', en: 'correct / right', pos: 'い-adj' },
        { cat: 'Adjectives & States', jp: '珍しい', reading: 'めずらしい', en: 'rare / unusual', pos: 'い-adj' },
        { cat: 'Adjectives & States', jp: '詳しい', reading: 'くわしい', en: 'detailed / well-informed', pos: 'い-adj' },
        { cat: 'Adjectives & States', jp: '必要', reading: 'ひつよう', en: 'necessary / needed', pos: 'な-adj' },
        { cat: 'Adjectives & States', jp: '安い', reading: 'やすい', en: 'cheap / inexpensive', pos: 'い-adj' },
        { cat: 'Adjectives & States', jp: '近い', reading: 'ちかい', en: 'near / close', pos: 'い-adj' },
        { cat: 'Adjectives & States', jp: '暇', reading: 'ひま', en: 'free (not busy)', pos: 'な-adj' },
        { cat: 'Adjectives & States', jp: '元気', reading: 'げんき', en: 'healthy / energetic', pos: 'な-adj' },

        // ===== Places, Nature & Travel =====
        { cat: 'Places & Nature', jp: '向こう', reading: 'むこう', en: 'over there / opposite side', pos: 'noun' },
        { cat: 'Places & Nature', jp: '島', reading: 'しま', en: 'island', pos: 'noun' },
        { cat: 'Places & Nature', jp: '村', reading: 'むら', en: 'village', pos: 'noun' },
        { cat: 'Places & Nature', jp: '港', reading: 'みなと', en: 'port / harbor', pos: 'noun' },
        { cat: 'Places & Nature', jp: '近所', reading: 'きんじょ', en: 'neighborhood', pos: 'noun' },
        { cat: 'Places & Nature', jp: '屋上', reading: 'おくじょう', en: 'rooftop', pos: 'noun' },
        { cat: 'Places & Nature', jp: '海外', reading: 'かいがい', en: 'overseas / abroad', pos: 'noun' },
        { cat: 'Places & Nature', jp: '山登り', reading: 'やまのぼり', en: 'mountain climbing', pos: 'noun' },
        { cat: 'Places & Nature', jp: 'ハイキング', reading: 'はいきんぐ', en: 'hiking', pos: 'noun' },
        { cat: 'Places & Nature', jp: '温泉', reading: 'おんせん', en: 'hot spring', pos: 'noun' },
        { cat: 'Places & Nature', jp: 'スキー場', reading: 'すきーじょう', en: 'ski resort', pos: 'noun' },

        // ===== Objects, Actions & Systems =====
        { cat: 'Objects & Systems', jp: '機会', reading: 'きかい', en: 'chance / opportunity', pos: 'noun' },
        { cat: 'Objects & Systems', jp: '許可', reading: 'きょか', en: 'permission', pos: 'noun' },
        { cat: 'Objects & Systems', jp: '丸', reading: 'まる', en: 'circle (mark ○)', pos: 'noun' },
        { cat: 'Objects & Systems', jp: '操作', reading: 'そうさ', en: 'operation (of a machine)', pos: 'noun' },
        { cat: 'Objects & Systems', jp: '方法', reading: 'ほうほう', en: 'method / way', pos: 'noun' },
        { cat: 'Objects & Systems', jp: '設備', reading: 'せつび', en: 'equipment / facilities', pos: 'noun' },
        { cat: 'Objects & Systems', jp: 'カーテン', reading: 'かーてん', en: 'curtain', pos: 'noun' },
        { cat: 'Objects & Systems', jp: 'ひも', reading: 'ひも', en: 'string / cord', pos: 'noun' },
        { cat: 'Objects & Systems', jp: 'ふた', reading: 'ふた', en: 'lid / cover', pos: 'noun' },
        { cat: 'Objects & Systems', jp: '葉', reading: 'は', en: 'leaf / leaves', pos: 'noun' },

        // ===== Expressions & Extra Words =====
        { cat: 'Expressions', jp: '曲', reading: 'きょく', en: 'piece of music / tune', pos: 'noun' },
        { cat: 'Expressions', jp: '楽しみ', reading: 'たのしみ', en: 'pleasure / looking forward to', pos: 'noun' },
        { cat: 'Expressions', jp: '旅行社', reading: 'りょこうしゃ', en: 'travel agency', pos: 'noun' },
        { cat: 'Expressions', jp: '方', reading: 'かた', en: 'person (polite)', pos: 'noun' },
        { cat: 'Expressions', jp: '関係', reading: 'かんけい', en: 'relationship / connection', pos: 'noun' },
        { cat: 'Expressions', jp: '昔', reading: 'むかし', en: 'old times / long ago', pos: 'noun' },
        { cat: 'Expressions', jp: 'もっと', reading: 'もっと', en: 'more', pos: 'adverb' },
        { cat: 'Expressions', jp: 'はじめに', reading: 'はじめに', en: 'first / to begin with', pos: 'adverb' },
        { cat: 'Expressions', jp: '〜なら', reading: '〜なら', en: 'if (regarding topic) ~', pos: 'grammar' },
        { cat: 'Expressions', jp: 'これで終わります', reading: 'これでおわります', en: 'we’ll finish with this', pos: 'phrase' }
    ],

    grammar: [
        {
            pattern: '条件形 (Conditional Form): 〜ば / 〜ければ / 〜なら',
            meaning: 'How to conjugate verbs, adjectives, and nouns into the conditional form',
            formula: 'G1: i→e+ば ｜ G2: ます→れば ｜ G3: 来れば・すれば ｜ い-adj: ければ ｜ な-adj/N: なら',
            note: 'Watch the two irregular forms: いい → よければ (NOT いければ!) and 来ます → 来れば (くれば). Negative for ALL verbs & adjectives: 〜ない → 〜なければ!',
            table: [
                { type: 'G1 (u-verb)', plain: '行く / 読む / 咲く', form: '行けば / 読めば / 咲けば' },
                { type: 'G2 (ru-verb)', plain: '食べる / 見る / 調べる', form: '食べれば / 見れば / 調べれば' },
                { type: 'G3 (irreg.)', plain: 'する / 来る (くる)', form: 'すれば / 来れば (くれば)' },
                { type: 'い-adj / いい', plain: '安い / 近い / いい', form: '安ければ / 近ければ / よければ' },
                { type: 'な-adj / Noun', plain: '暇 / 楽 / 雨', form: '暇なら / 楽なら / 雨なら' },
                { type: 'Negative', plain: '行かない / 安くない / 暇じゃない', form: '行かなければ / 安くなければ / 暇じゃなければ' }
            ],
            examples: [
                { jp: 'このボタンを押せば、ふたが開きます。', reading: 'このぼたんをおせば、ふたがあきます。', en: 'If you press this button, the lid opens.' },
                { jp: '天気がよければ、山登りに行きます。', reading: 'てんきがよければ、やまのぼりにいきます。', en: 'If the weather is good, I’ll go mountain climbing.' }
            ]
        },
        {
            pattern: 'Vば / い-adj ければ / N・な-adj なら、〜',
            meaning: 'General condition — “If A is satisfied, then B happens / is true”',
            formula: '[Condition: 〜ば / 〜ければ / 〜なら]、[Result / Logic]',
            note: 'Use 〜ば for general truths, rules, and logical results. If the first clause is a state (天気・時間・お金) or different subject, you can freely put requests or wishes in clause 2!',
            examples: [
                { jp: '春になれば、きれいな桜が咲きます。', reading: 'はるになれば、きれいなさくらがさきます。', en: 'When spring comes, pretty cherry blossoms bloom.' },
                { jp: 'ひもを引けば、カーテンが開きます。', reading: 'ひもをひけば、かーてんがあきます。', en: 'If you pull the cord, the curtain opens.' },
                { jp: 'お金が足りなければ、カードで払ってください。', reading: 'おかねがたりなければ、かーどではらってください。', en: 'If you don’t have enough money, please pay by card.' }
            ]
        },
        {
            pattern: '[Sentence / N] + なら、〜 (Topic-based “If…”)',
            meaning: 'Respond to what someone just mentioned — “If it’s ~ (that you mean), then…”',
            formula: '[Vる / Vた / Vない / い-adj / な-adj / N] + なら、〜',
            note: '〜なら is the BEST choice for giving recommendations and advice about a topic the listener just brought up! Notice: NO だ before なら.',
            examples: [
                { jp: '温泉なら、箱根がいいですよ。', reading: 'おんせんなら、はこねがいいですよ。', en: 'If it’s hot springs you want, Hakone is great.' },
                { jp: '北海道へ行くなら、六月がおすすめです。', reading: 'ほっかいどうへいくなら、ろくがつがおすすめです。', en: 'If you’re going to Hokkaido, June is recommended.' },
                { jp: '新しいパソコンを買うなら、この店が安いです。', reading: 'あたらしいぱそこんをかうなら、このみせがやすいです。', en: 'If you’re buying a new PC, this shop is cheap.' }
            ]
        },
        {
            pattern: '〜ば [same word] ほど、〜 (The more…, the more…)',
            meaning: 'Express proportional change — the greater X becomes, the greater Y becomes',
            formula: 'Vば + Vdict + ほど ｜ い-adjければ + い-adj + ほど ｜ な-adjなら + な-adjな + ほど',
            note: 'Repeat the SAME verb or adjective right before ほど! For な-adjectives remember な before ほど (静かなら静かなほど).',
            examples: [
                { jp: '日本語は勉強すればするほど、おもしろくなります。', reading: 'にほんごはべんきょうすればするほど、おもしろくなります。', en: 'The more you study Japanese, the more interesting it becomes.' },
                { jp: 'アパートは駅から近ければ近いほど、家賃が高いです。', reading: 'あぱーとはえきからちかければちかいほど、やちんがたかいです。', en: 'The closer an apartment is to the station, the higher the rent.' },
                { jp: '車は操作が簡単なら簡単なほど、楽です。', reading: 'くるまはそうさがかんたんならかんたんなほど、らくです。', en: 'With a car, the simpler the controls, the easier it is.' }
            ]
        },
        {
            pattern: 'どうすればいいですか / [Q-word] Vば いいですか',
            meaning: 'Ask for advice or instructions — “What / Where / When should I do?”',
            formula: '[どう / どこ / いつ / 何を] + Vば いいですか (also 〜たら いいですか)',
            note: 'Very common in daily conversation and JLPT N4! Reply with Vばいいですよ or 〜たらどうですか.',
            examples: [
                { jp: '使い方がわからないんですが、どうすればいいですか。', reading: 'つかいかたがわからないんですが、どうすればいいですか。', en: 'I don’t know how to use it — what should I do?' },
                { jp: '旅行社にいつ連絡すればいいですか。', reading: 'りょこうしゃにいつれんらくすればいいですか。', en: 'When should I contact the travel agency?' }
            ]
        },
        {
            pattern: '〜ば vs 〜たら vs 〜と vs 〜なら (Complete Contrast)',
            meaning: 'How to pick the right Japanese conditional every time',
            formula: 'Logic (〜ば) ｜ Timing/1-time (〜たら) ｜ Automatic (〜と) ｜ Topic advice (〜なら)',
            note: 'BIG N4 TRAP: You CANNOT use 〜ば with a request/command/desire when clause 1 is an action verb (✕ 行けば買ってください → ○ 行ったら買ってください)!',
            table: [
                { type: '〜ば', plain: '春になれば暖かくなります', form: 'If/when (condition & logic)' },
                { type: '〜たら', plain: '駅に着いたら電話してください', form: 'Once/when (1-time, ok w/ ください)' },
                { type: '〜と', plain: 'ここを押すと水が出ます', form: 'Whenever (automatic, NO ください)' },
                { type: '〜なら', plain: '温泉なら箱根がいいです', form: 'If you mean… (topic & advice)' }
            ],
            examples: [
                { jp: '東京へ行ったら、連絡してください。', reading: 'とうきょうへいったら、れんらくしてください。', en: 'When you arrive in Tokyo, please contact me. (use たら, NOT ば!)' }
            ]
        },
        {
            pattern: 'Key L35 Collocations & Kanji Pairs',
            meaning: '直る vs 治る · 咲く · 変わる · 丸を付ける · かぎがかかる · に詳しい',
            formula: '直ります (machines) vs 治ります (illness) — BOTH read なおります!',
            note: 'Two huge JLPT N4 pairs: 治る (illness/cold recovers) vs 直る (machine/error gets fixed). Also remember に for に連絡します・に相談します・に詳しい!',
            examples: [
                { jp: '正しい答えに丸を付けてください。', reading: 'ただしいこたえにまるをつけてください。', en: 'Please put a circle next to the correct answer.' },
                { jp: 'この方は日本の歴史にとても詳しいです。', reading: 'このかたはにほんのれきしにとてもくわしいです。', en: 'This person knows a lot about Japanese history.' }
            ]
        }
    ],

    sentences: [
        { jp: '春になれば、公園の桜が咲きます。', reading: 'はるになれば、こうえんのさくらがさきます。', en: 'When spring comes, the cherry blossoms in the park bloom.' },
        { jp: '薬を飲めば、すぐ熱が治りますよ。', reading: 'くすりをのめば、すぐねつがなおりますよ。', en: 'If you take medicine, your fever will go away soon.' },
        { jp: 'この方法を使えば、操作がもっと楽になります。', reading: 'このほうほうをつかえば、そうさがもっとらくになります。', en: 'If you use this method, operation becomes much easier.' },
        { jp: '安いホテルなら、港の近くにありますよ。', reading: 'やすいほてるなら、みなとのちかくにありますよ。', en: 'If it’s a cheap hotel you want, there’s one near the port.' },
        { jp: '練習すればするほど、この曲が上手になります。', reading: 'れんしゅうすればするほど、このきょくがじょうずになります。', en: 'The more you practice, the better you get at this song.' },
        { jp: '屋上へ行けば、向こうの島が見えます。', reading: 'おくじょうへいけば、むこうのしまがみえます。', en: 'If you go to the rooftop, you can see the island over there.' },
        { jp: 'わからないことがあれば、いつでも連絡してください。', reading: 'わからないことがあれば、いつでもれんらくしてください。', en: 'If there is anything you don’t understand, please contact me anytime.' },
        { jp: 'このドアは閉めれば、自然にかぎがかかります。', reading: 'このどあはしめれば、しぜんにかぎがかかります。', en: 'If you close this door, it locks automatically.' }
    ],

    dialogue: {
        title: 'Kaiwa: Planning a Trip at the Travel Agency (旅行社で相談)',
        lines: [
            { speaker: 'A', jp: 'すみません、今度の休みに旅行へ行きたいんですが、相談してもいいですか。', reading: 'すみません、こんどのやすみにりょこうへいきたいんですが、そうだんしてもいいですか。', en: 'Excuse me, I’d like to take a trip next holiday — may I ask your advice?' },
            { speaker: 'B', jp: 'はい、どうぞ。山登りや温泉はいかがですか。', reading: 'はい、どうぞ。やまのぼりやおんせんはいかがですか。', en: 'Yes, please go ahead. How about mountain climbing or a hot spring?' },
            { speaker: 'A', jp: 'いいですね！ハイキングなら、どこがおすすめですか。', reading: 'いいですね！はいきんぐなら、どこがおすすめですか。', en: 'Sounds great! If it’s hiking, where do you recommend?' },
            { speaker: 'B', jp: '春なら、山の向こうの村がいいですよ。桜が咲いてとてもきれいです。', reading: 'はるなら、やまのむこうのむらがいいですよ。さくらがさいてとてもきれいです。', en: 'If it’s spring, the village beyond the mountain is lovely. Cherry blossoms bloom there.' },
            { speaker: 'A', jp: 'へえ、楽しみです。でも、駅からは近いですか。', reading: 'へえ、たのしみです。でも、えきからはちかいですか。', en: 'Ooh, I’m looking forward to it! Still, is it close to the station?' },
            { speaker: 'B', jp: 'バスを使えば、三十分ぐらいで着きます。歩けば少し大変ですが。', reading: 'ばすをつかえば、さんじゅっぷんぐらいでつきます。あるけばすこしたいへんですが。', en: 'If you take the bus, you arrive in about 30 minutes. Walking is a bit tough though.' },
            { speaker: 'A', jp: 'もし雨が降ったら、どうすればいいですか。', reading: 'もしあめがふったら、どうすればいいですか。', en: 'What should I do if it happens to rain?' },
            { speaker: 'B', jp: '天気が悪ければ、港の近くの設備が新しい温泉に行けばいいですよ。', reading: 'てんきがわるければ、みなとのちかくのせつびがあたらしいおんせんにいけばいいですよ。', en: 'If the weather is bad, you can go to the hot spring near the port with modern facilities.' },
            { speaker: 'A', jp: 'それは楽ですね！予約はどうすればいいですか。', reading: 'それはらくですね！よやくはどうすればいいですか。', en: 'That’s convenient! How should I make a reservation?' },
            { speaker: 'B', jp: 'このサイトをクリックして、名前を入力すればできますよ。', reading: 'このさいとをくりっくして、なまえをにゅうりょくすればできますよ。', en: 'Just click this site and enter your name and you’re set.' },
            { speaker: 'A', jp: '詳しい方を教えてもらって、助かりました。', reading: 'くわしいかたをおしえてもらって、たすかりました。', en: 'It was a huge help getting advice from someone so knowledgeable.' },
            { speaker: 'B', jp: '何か困ったことがあれば、また連絡してくださいね。これで終わります。', reading: 'なにかこまったことがあれば、またれんらくしてくださいね。これでおわります。', en: 'If you run into any trouble, please contact us again. We’ll finish with this!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · G1 Verbs (i-line → e-line + ば)', items: [
                { jp: '行きます → 行けば（いけば）', reading: 'いきます → いけば', en: 'go → if you go' },
                { jp: '咲きます → 咲けば（さけば）', reading: 'さきます → さけば', en: 'bloom → if it blooms' },
                { jp: '拾います → 拾えば（ひろえば）', reading: 'ひろいます → ひろえば', en: 'pick up → if you pick up' },
                { jp: '変わります → 変われば（かわれば）', reading: 'かわります → かわれば', en: 'change → if it changes' }
            ]},
            { title: 'A-2 · G2 & G3 Verbs (ます→れば / すれば / 来れば)', items: [
                { jp: '調べます → 調べれば（しらべれば）', reading: 'しらべます → しらべれば', en: 'check → if you check' },
                { jp: '付けます → 付ければ（つければ）', reading: 'つけます → つければ', en: 'mark/attach → if you mark' },
                { jp: '連絡します → 連絡すれば', reading: 'れんらくします → れんらくすれば', en: 'contact → if you contact' },
                { jp: '来ます → 来れば（くれば）', reading: 'きます → くれば', en: 'come → if you come (irregular!)' }
            ]},
            { title: 'A-3 · い-Adjectives & いい (い → ければ)', items: [
                { jp: '安い → 安ければ', reading: 'やすい → やすければ', en: 'cheap → if it is cheap' },
                { jp: '正しい → 正しければ', reading: 'ただしい → ただしければ', en: 'correct → if it is correct' },
                { jp: '珍しい → 珍しければ', reading: 'めずらしい → めずらしければ', en: 'rare → if it is rare' },
                { jp: 'いい → よければ', reading: 'いい → よければ', en: 'good → if it is good (irregular!)' }
            ]},
            { title: 'A-4 · な-Adjectives & Nouns (〜なら)', items: [
                { jp: '暇だ → 暇なら', reading: 'ひまだ → ひまなら', en: 'free → if you’re free' },
                { jp: '楽だ → 楽なら', reading: 'らくだ → らくなら', en: 'easy/comfortable → if it’s easy' },
                { jp: '雨だ → 雨なら', reading: 'あめだ → あめなら', en: 'rain → if it rains' },
                { jp: '温泉だ → 温泉なら', reading: 'おんせんだ → おんせんなら', en: 'hot spring → if it’s hot springs' }
            ]},
            { title: 'A-5 · Negative Conditionals (ない → なければ)', items: [
                { jp: '行かない → 行かなければ', reading: 'いかない → いかなければ', en: 'if you don’t go' },
                { jp: 'わからない → わからなければ', reading: 'わからない → わからなければ', en: 'if you don’t understand' },
                { jp: '安くない → 安くなければ', reading: 'やすくない → やすくなければ', en: 'if it isn’t cheap' },
                { jp: '暇じゃない → 暇じゃなければ', reading: 'ひまじゃない → ひまじゃなければ', en: 'if you aren’t free' }
            ]},
            { title: 'A-6 · 〜ば〜ほど & 〜ばいいですか', items: [
                { jp: '読めば読むほど、わかります。', reading: 'よめばよむほど、わかります。', en: 'The more you read, the more you understand.' },
                { jp: '近ければ近いほど、便利です。', reading: 'ちかければちかいほど、べんりです。', en: 'The closer it is, the more convenient it is.' },
                { jp: '静かなら静かなほど、いいです。', reading: 'しずかならしずかなほど、いいです。', en: 'The quieter it is, the better.' },
                { jp: 'どこへ連絡すればいいですか。', reading: 'どこへれんらくすればいいですか。', en: 'Who/where should I contact?' }
            ]}
        ],
        b: [
            { jp: 'このボタンをクリックすれば、次のページが出ます。', reading: 'このぼたんをくりっくすれば、つぎのぺーじがでます。', en: 'If you click this button, the next page appears.' },
            { jp: 'ここに名前を入力すれば、登録が終わります。', reading: 'ここになまえをにゅうりょくすれば、とうろくがおわります。', en: 'If you enter your name here, registration finishes.' },
            { jp: '秋になれば、山の葉の色が赤く変わります。', reading: 'あきになれば、やまのはのいろがあかくかわります。', en: 'When autumn comes, the mountain leaves turn red.' },
            { jp: '薬を飲めば、かぜはすぐ治ります。', reading: 'くすりをのめば、かぜはすぐなおります。', en: 'If you take medicine, the cold will recover soon.' },
            { jp: '電源を一度切れば、故障が直るかもしれません。', reading: 'でんげんをいちどきれば、こしょうがなおるかもしれません。', en: 'If you turn off the power once, the malfunction might get fixed.' },
            { jp: '正しい答えに丸を付けてください。', reading: 'ただしいこたえにまるをつけてください。', en: 'Please put a circle on the correct answer.' },
            { jp: '許可をもらわなければ、屋上に入れません。', reading: 'きょかをもらわなければ、おくじょうにはいれません。', en: 'If you don’t get permission, you cannot enter the rooftop.' },
            { jp: 'このひもを引けば、カーテンが閉まります。', reading: 'このひもをひけば、かーてんがしまります。', en: 'If you pull this cord, the curtain closes.' },
            { jp: '天気がよければ、週末にハイキングへ行きます。', reading: 'てんきがよければ、しゅうまつにはいきんぐへいきます。', en: 'If the weather is nice, I’ll go hiking this weekend.' },
            { jp: '海外旅行なら、パスポートが必要です。', reading: 'かいがいりょこうなら、ぱすぽーとがひつようです。', en: 'If it’s overseas travel, a passport is necessary.' },
            { jp: 'スキー場なら、長野がいいですよ。', reading: 'すきーじょうなら、ながのがいいですよ。', en: 'If you want a ski resort, Nagano is great.' },
            { jp: '操作が簡単なパソコンほど、人気があります。', reading: 'そうさがかんたんなぱそこんほど、にんきがあります。', en: 'The simpler a PC’s controls are, the more popular it is.' },
            { jp: '練習すればするほど、ピアノの曲が楽しくなります。', reading: 'れんしゅうすればするほど、ぴあののきょくがたのしくなります。', en: 'The more you practice, the more fun piano pieces become.' },
            { jp: '困ったことがあれば、先生に相談すればいいです。', reading: 'こまったことがあれば、せんせいにそうだんすればいいです。', en: 'If you have trouble, you can just consult the teacher.' },
            { jp: 'このドアを閉めれば、かぎがかかります。', reading: 'このどあをしめれば、かぎがかかります。', en: 'If you close this door, it locks automatically.' },
            { jp: 'ごみが落ちていたら、拾ってごみ箱に入れてください。', reading: 'ごみがおちていたら、ひろってごみばこにいれてください。', en: 'If litter has fallen, please pick it up and put it in the trash.' }
        ],
        c: [
            {
                title: 'C-1 · Asking for Advice (どうすればいいですか)',
                lines: [
                    { speaker: 'A', jp: 'この機械の操作がよくわからないんですが、どうすればいいですか。', reading: 'このきかいのそうさがよくわからないんですが、どうすればいいですか。', en: 'I don’t really understand how to operate this machine — what should I do?' },
                    { speaker: 'B', jp: 'はじめにこの説明書を読んで、青いボタンを押せばいいですよ。', reading: 'はじめにこのせつめいしょをよんで、あおいぼたんをおせばいいですよ。', en: 'First read this manual, then just press the blue button.' }
                ]
            },
            {
                title: 'C-2 · Topic Recommendation (〜なら)',
                lines: [
                    { speaker: 'A', jp: '珍しいお土産を買いたいんですが、どこがいいですか。', reading: 'めずらしいおみやげをかいたいんですが、どこがいいですか。', en: 'I want to buy a rare souvenir — where is good?' },
                    { speaker: 'B', jp: '珍しいお土産なら、港の近くの古い村の店がいいですよ。', reading: 'めずらしいおみやげなら、みなとのちかくのふるいむらのみせがいいですよ。', en: 'If it’s rare souvenirs you want, the shop in the old village near the port is great!' }
                ]
            },
            {
                title: 'C-3 · Checking Facilities & Conditions',
                lines: [
                    { speaker: 'A', jp: '屋上に行きたいんですが、誰でも入れますか。', reading: 'おくじょうにいきたいんですが、だれでもはいれますか。', en: 'I want to go to the rooftop — can anyone go in?' },
                    { speaker: 'B', jp: 'いいえ、許可がなければ入れません。受付で聞いてください。', reading: 'いいえ、きょかがなければはいれません。うけつけできいてください。', en: 'No, you can’t enter without permission. Please ask at reception.' }
                ]
            },
            {
                title: 'C-4 · Proportional Change (〜ば〜ほど)',
                lines: [
                    { speaker: 'A', jp: '漢字の勉強は難しいですね。', reading: 'かんじのべんきょうはむずかしいですね。', en: 'Studying kanji is difficult, isn’t it?' },
                    { speaker: 'B', jp: 'そうですね。でも、毎日少しずつ覚えれば覚えるほど、楽になりますよ。', reading: 'そうですね。でも、まいにちすこしずつおぼえればおぼえるほど、らくになりますよ。', en: 'True, but the more you learn a little every day, the easier it gets!' }
                ]
            },
            {
                title: 'C-5 · Weekend Nature Plans',
                lines: [
                    { speaker: 'A', jp: '日曜日は暇なら、一緒にハイキングへ行きませんか。', reading: 'にちようびはひまなら、いっしょにはいきんぐへいきませんか。', en: 'If you’re free on Sunday, want to go hiking together?' },
                    { speaker: 'B', jp: 'いいですね！天気がよければ、ぜひ行きたいです。楽しみです。', reading: 'いいですね！てんきがよければ、ぜひいきたいです。たのしみです。', en: 'Sounds great! If the weather is nice, I’d love to go. I’m looking forward to it!' }
                ]
            }
        ],
        culture: {
            title: 'Reference: 4 Conditionals Compared (L35)',
            items: [
                { icon: '⚙️', jp: '〜ば (春になれば咲く)', reading: 'はるになればさく', en: 'Logical / general condition. Negative: 〜なければ.' },
                { icon: '💡', jp: '〜なら (温泉なら箱根)', reading: 'おんせんならはこね', en: 'Topic-based condition — best for advice & recommendations!' },
                { icon: '⏱️', jp: '〜たら (着いたら連絡して)', reading: 'ついたられんらくして', en: 'One-time future/past sequence. Safe with 〜ください!' },
                { icon: '🔄', jp: '〜と (押すと開く)', reading: 'おすとひらく', en: 'Automatic/inevitable machine or nature result (no requests).' },
                { icon: '📈', jp: '〜ば〜ほど (読めば読むほど)', reading: 'よめばよむほど', en: 'The more X, the more Y (repeat the same word!).' },
                { icon: '🩺', jp: '治る vs 直る', reading: 'なおる', en: '治る = illness/cold recovers; 直る = machine/mistake fixed.' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 16 Particle & Grammar Form Fill-ins (clearly tagged so UI shows accurate badge!)
        particles: [
            { kind: 'grammar', before: '春になれ', beforeR: 'はるになれ', after: '、桜が咲きます。', afterR: '、さくらがさきます。', answer: 'ば', options: ['ば', 'なら', 'を', 'に'], en: 'When spring comes, cherry blossoms bloom.', explain: 'G1 なる → なれ + ば (conditional form).' },
            { kind: 'grammar', before: '天気がよ', beforeR: 'てんきがよ', after: '、山登りに行きます。', afterR: '、やまのぼりにいきます。', answer: 'ければ', options: ['ければ', 'いなら', 'くて', 'く'], en: 'If the weather is good, I’ll go climbing.', explain: 'Irregular adjective: いい → よければ!' },
            { kind: 'grammar', before: '温泉', beforeR: 'おんせん', after: '、箱根がいいですよ。', afterR: '、はこねがいいですよ。', answer: 'なら', options: ['なら', 'ば', 'で', 'を'], en: 'If it’s hot springs you want, Hakone is great.', explain: 'Noun + なら for topic-based recommendations!' },
            { kind: 'grammar', before: '勉強すればする', beforeR: 'べんきょうすればする', after: '、上手になります。', afterR: '、じょうずになります。', answer: 'ほど', options: ['ほど', 'から', 'まで', 'より'], en: 'The more you study, the better you get.', explain: 'Pattern: Vば + Vdict + ほど = the more…, the more….' },
            { kind: 'grammar', before: '許可が', beforeR: 'きょかが', after: '、屋上に入れません。', afterR: '、おくじょうにはいれません。', answer: 'なければ', options: ['なければ', 'ないば', 'なくても', 'なくて'], en: 'If you don’t have permission, you can’t go up.', explain: 'Negative conditional: ない → なければ.' },
            { kind: 'grammar', before: '駅に', beforeR: 'えきに', after: '、電話してください。', afterR: '、でんわしてください。', answer: '着いたら', options: ['着いたら', '着けば', '着くなら', '着くほど'], en: 'When you arrive at the station, please call me.', explain: 'Use 〜たら (NOT 〜ば) before requests like ください!' },
            { kind: 'particle', before: '公園の桜', beforeR: 'こうえんのさくら', after: '咲きます。', afterR: 'さきます。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'The park’s cherry blossoms bloom.', explain: '咲きます is intransitive — mark the flower with が!' },
            { kind: 'particle', before: '正しい答えに丸', beforeR: 'ただしいこたえにまる', after: '付けてください。', afterR: 'つけてください。', answer: 'を', options: ['を', 'が', 'に', 'で'], en: 'Please put a circle on the correct answer.', explain: 'Fixed collocation: 丸を付けます.' },
            { kind: 'particle', before: 'このドアは自然にかぎ', beforeR: 'このどあはしぜんにかぎ', after: 'かかります。', afterR: 'かかります。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'This door locks automatically.', explain: 'Fixed intransitive expression: かぎがかかります.' },
            { kind: 'particle', before: 'この方は日本の歴史', beforeR: 'このかたはにほんのれきし', after: '詳しいです。', afterR: 'くわしいです。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'This person is well-informed about Japanese history.', explain: 'Always use に with 詳しい (〜に詳しい).' },
            { kind: 'particle', before: '困ったら、先生', beforeR: 'こまったら、せんせい', after: '相談してください。', afterR: 'そうだんしてください。', answer: 'に', options: ['に', 'を', 'が', 'で'], en: 'If you’re in trouble, please consult the teacher.', explain: '相談します takes に for the person you consult.' },
            { kind: 'particle', before: '駅に着いたら、私', beforeR: 'えきについたら、わたし', after: '連絡してください。', afterR: 'れんらくしてください。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please contact me when you arrive.', explain: '連絡します takes に for the person contacted.' },
            { kind: 'grammar', before: 'ここを', beforeR: 'ここを', after: '、次の画面が出ます。', afterR: '、つぎのがめんがでます。', answer: 'クリックすれば', options: ['クリックすれば', 'クリックなら', 'クリックして', 'クリックするほど'], en: 'If you click here, the next screen appears.', explain: 'G3 する → すれば.' },
            { kind: 'grammar', before: 'どう', beforeR: 'どう', after: 'いいですか。', afterR: 'いいですか。', answer: 'すれば', options: ['すれば', 'なら', 'ほど', 'で'], en: 'What should I do?', explain: 'Fixed advice question: どうすればいいですか.' },
            { kind: 'grammar', before: '駅に近い', beforeR: 'えきにちかい', after: '家賃が高いです。', afterR: 'やちんがたかいです。', answer: 'ほど', options: ['ほど', 'なら', 'あとで', 'とおりに'], en: 'The closer to the station, the higher the rent.', explain: 'Short form + ほど = the more ~.' },
            { kind: 'grammar', before: '静かなら静か', beforeR: 'しずかならしずか', after: 'ほど、よく眠れます。', afterR: 'ほど、よくねむれます。', answer: 'な', options: ['な', 'の', 'に', 'だ'], en: 'The quieter it is, the better you sleep.', explain: 'な-adjective needs な before ほど!' }
        ],

        // 18 BIG Interactive Renshuu (れんしゅう) Practice Questions!
        renshuu: [
            {
                tag: '練習A · G1 ば-form',
                prompt: '行く (いく) → conditional 〜ば form?',
                reading: 'いく',
                en: 'Turn Group 1 verb 行く into conditional form.',
                options: ['行けば (いけば)', '行くれば (いくれば)', '行かば (いかば)', '行きたら (いきたら)'],
                answer: 0,
                explain: 'G1 rule: change final u-sound (く) to e-sound (け) + ば → 行けば!'
            },
            {
                tag: '練習A · G1 ば-form',
                prompt: '拾う (ひろう) → conditional 〜ば form?',
                reading: 'ひろう',
                en: 'Turn Group 1 verb 拾う (pick up) into 〜ば form.',
                options: ['拾えば (ひろえば)', '拾わば (ひろわば)', '拾うれば (ひろうれば)', '拾いば (ひろいば)'],
                answer: 0,
                explain: 'G1 う → え + ば → 拾えば (ひろえば)!'
            },
            {
                tag: '練習A · G2 ば-form',
                prompt: '調べる (しらべる) → conditional 〜ば form?',
                reading: 'しらべる',
                en: 'Turn Group 2 verb 調べる (check) into 〜ば form.',
                options: ['調べれば (しらべれば)', '調べば (しらべば)', '調べたら (しらべたら)', '調べらば (しらべらば)'],
                answer: 0,
                explain: 'G2 rule: replace る with れば → 調べれば!'
            },
            {
                tag: '練習A · G3 Irregular',
                prompt: '来る (くる) → conditional 〜ば form?',
                reading: 'くる',
                en: 'Watch out for the Group 3 irregular reading!',
                options: ['来れば (くれば)', '来れば (きれば)', '来らば (くらば)', '来れば (これば)'],
                answer: 0,
                explain: 'Irregular G3 verb: 来る (くる) → 来れば (くれば)!'
            },
            {
                tag: '練習A · い-adj Irregular',
                prompt: '天気が いい → conditional form?',
                reading: 'てんきがいい',
                en: 'How do you say “if the weather is good”?',
                options: ['よければ', 'いければ', 'いなら', 'よくば'],
                answer: 0,
                explain: 'いい always conjugates from よい: いい → よければ!'
            },
            {
                tag: '練習A · Negative ば',
                prompt: 'わからない → negative conditional form?',
                reading: 'わからない',
                en: '“If you don’t understand…”',
                options: ['わからなければ', 'わからないば', 'わからなくば', 'わからじゃなければ'],
                answer: 0,
                explain: 'Replace final い in 〜ない with ければ → わからなければ!'
            },
            {
                tag: '練習A · な-adj Conditional',
                prompt: '日曜日は 暇だ → conditional form?',
                reading: 'にちようびはひまだ',
                en: '“If Sunday is free…”',
                options: ['暇なら', '暇ければ', '暇だなら', '暇なば'],
                answer: 0,
                explain: 'な-adj & Nouns drop だ and add なら → 暇なら!'
            },
            {
                tag: '練習A · Negative Noun',
                prompt: '明日 雨じゃない → negative conditional?',
                reading: 'あしたあめじゃない',
                en: '“If it doesn’t rain tomorrow…”',
                options: ['雨じゃなければ', '雨じゃないば', '雨でなけば', '雨ないなら'],
                answer: 0,
                explain: 'じゃない → じゃなければ (also ではなければ in formal speech).'
            },
            {
                tag: '練習B · Choose the Best Conditional',
                prompt: '「東京へ＿＿＿＿、おいしいラーメン屋を教えてください。」',
                reading: 'とうきょうへ、おいしいらーめんやをおしえてください。',
                en: '“If I go to Tokyo, please tell me a good ramen shop.” (request!)',
                options: ['行くなら', '行けば', '行くと', '行くほど'],
                answer: 0,
                explain: 'Never use 〜ば or 〜と with a request/advice about the same trip — 〜なら (or 〜たら) works cleanly!'
            },
            {
                tag: '練習B · 〜ば〜ほど',
                prompt: 'この本は ＿＿＿＿ おもしろいです。',
                reading: 'このほんはおもしろいです。',
                en: '“The more you read this book, the more interesting it is.”',
                options: ['読めば読むほど', '読むほど読めば', '読んだら読むほど', '読まなければほど'],
                answer: 0,
                explain: 'Repeat the same verb: Vば + Vdict + ほど → 読めば読むほど!'
            },
            {
                tag: '練習B · 〜ば〜ほど (い-adj)',
                prompt: 'かばんは ＿＿＿＿ 楽です。',
                reading: 'かばんはらくです。',
                en: '“The lighter the bag, the more comfortable it is.”',
                options: ['軽ければ軽いほど', '軽いなら軽いほど', '軽くて軽いほど', '軽くほど'],
                answer: 0,
                explain: 'い-adj pattern: 〜ければ + 〜い + ほど → 軽ければ軽いほど!'
            },
            {
                tag: '練習B · 〜ば〜ほど (な-adj)',
                prompt: '操作は ＿＿＿＿ いいです。',
                reading: 'そうさはいいです。',
                en: '“The simpler the operation, the better.”',
                options: ['簡単なら簡単なほど', '簡単なら簡単ほど', '簡単ければ簡単ほど', '簡単なば簡単なほど'],
                answer: 0,
                explain: 'な-adj pattern: な-adjなら + な-adjな + ほど!'
            },
            {
                tag: '練習B · Asking for Advice',
                prompt: '駅で切符を買いたいんですが、＿＿＿＿？',
                reading: 'えきできっぷをかいたいんですが',
                en: '“I want to buy a ticket at the station — what should I do?”',
                options: ['どうすればいいですか', 'どうしたらほどですか', 'どこならいいですか', 'どうなるばいいですか'],
                answer: 0,
                explain: 'Standard advice question: どうすればいいですか / どうしたらいいですか.'
            },
            {
                tag: '練習B · N4 Contrast Trap!',
                prompt: 'Which sentence is NATURAL Japanese?',
                reading: 'うちへかえったら、てをあらってください。',
                en: 'Pick the grammatically correct “When you get home, please wash your hands.”',
                options: ['うちへ帰ったら、手を洗ってください。', 'うちへ帰れば、手を洗ってください。', 'うちへ帰ると、手を洗ってください。', 'うちへ帰るほど、手を洗ってください。'],
                answer: 0,
                explain: 'For a one-time action followed by a request (〜てください), ALWAYS use 〜たら (NOT 〜ば or 〜と)!'
            },
            {
                tag: '練習B · Kanji Pair (治る vs 直る)',
                prompt: '「ゆっくり休めば、かぜはすぐ＿＿ますよ。」',
                reading: 'ゆっくりやすめば、かぜはすぐなおりますよ。',
                en: 'Which kanji means “recover from a cold/illness”?',
                options: ['治り (illness recovers)', '直り (machine fixed)', '変わり (changes)', '困り (troubled)'],
                answer: 0,
                explain: '治る (water radical 氵) = illness/injury heals! 直る = broken machine/typo gets fixed.'
            },
            {
                tag: '練習B · Kanji Pair (直る vs 治る)',
                prompt: '「再起動すれば、パソコンは＿＿ますか。」',
                reading: 'さいきどうすれば、ぱそこんはなおりますか。',
                en: 'Which kanji means “computer gets fixed/repaired”?',
                options: ['直り (repaired)', '治り (healed)', '拾い (picked up)', '咲き (blooms)'],
                answer: 0,
                explain: '直る = machine, PC, or mistake gets fixed!'
            },
            {
                tag: '練習C · Choosing a Natural Reply',
                prompt: 'A: 「安いホテルを探しています。」 → Best B reply?',
                reading: 'やすいほてるをさがしています。',
                en: 'A says: “I’m looking for a cheap hotel.” Give advice with 〜なら!',
                options: ['安いホテルなら、港の近くがいいですよ。', '安いホテルを咲けばいいですよ。', '安いホテルの許可がなければ。', '安いホテルを拾いました。'],
                answer: 0,
                explain: 'Echo the listener’s topic + なら to give natural recommendations!'
            },
            {
                tag: '練習C · Logic & Condition',
                prompt: 'A: 「屋上へ入ってもいいですか。」 → Best B reply?',
                reading: 'おくじょうへはいってもいいですか。',
                en: 'A asks: “May I enter the rooftop?” (Requires permission!)',
                options: ['いいえ、許可がなければ入れません。', 'いいえ、春になれば咲きます。', 'はい、歩けば安いです。', 'はい、ひもを引けば開きます。'],
                answer: 0,
                explain: '許可がなければ入れません = “Without permission, you cannot enter.”'
            }
        ],

        // 14 Sentence Builder prompts
        sentences: [
            { en: 'When spring comes, cherry blossoms bloom.', tokens: ['春に', 'なれば、', '桜が', '咲きます'], readings: ['はるに', 'なれば、', 'さくらが', 'さきます'], full: '春になれば、桜が咲きます。', fullR: 'はるになれば、さくらがさきます。' },
            { en: 'If the weather is good, let’s go hiking.', tokens: ['天気が', 'よければ、', 'ハイキングへ', '行きましょう'], readings: ['てんきが', 'よければ、', 'はいきんぐへ', 'いきましょう'], full: '天気がよければ、ハイキングへ行きましょう。', fullR: 'てんきがよければ、はいきんぐへいきましょう。' },
            { en: 'If it’s hot springs, Hakone is great.', tokens: ['温泉なら、', '箱根が', 'いいですよ'], readings: ['おんせんなら、', 'はこねが', 'いいですよ'], full: '温泉なら、箱根がいいですよ。', fullR: 'おんせんなら、はこねがいいですよ。' },
            { en: 'The more you study, the better you get.', tokens: ['勉強すれば', 'するほど、', '上手に', 'なります'], readings: ['べんきょうすれば', 'するほど、', 'じょうずに', 'なります'], full: '勉強すればするほど、上手になります。', fullR: 'べんきょうすればするほど、じょうずになります。' },
            { en: 'What should I do?', tokens: ['どう', 'すれば', 'いい', 'ですか'], readings: ['どう', 'すれば', 'いい', 'ですか'], full: 'どうすればいいですか。', fullR: 'どうすればいいですか。' },
            { en: 'If you pull this cord, the curtain opens.', tokens: ['ひもを', '引けば、', 'カーテンが', '開きます'], readings: ['ひもを', 'ひけば、', 'かーてんが', 'あきます'], full: 'ひもを引けば、カーテンが開きます。', fullR: 'ひもをひけば、かーてんがあきます。' },
            { en: 'If you don’t have permission, you can’t enter.', tokens: ['許可が', 'なければ、', '入れ', 'ません'], readings: ['きょかが', 'なければ、', 'はいれ', 'ません'], full: '許可がなければ、入れません。', fullR: 'きょかがなければ、はいれません。' },
            { en: 'Please circle the correct answer.', tokens: ['正しい', '答えに', '丸を', '付けてください'], readings: ['ただしい', 'こたえに', 'まるを', 'つけてください'], full: '正しい答えに丸を付けてください。', fullR: 'ただしいこたえにまるをつけてください。' },
            { en: 'The closer to the station, the higher the rent.', tokens: ['駅に', '近ければ', '近いほど、', '高いです'], readings: ['えきに', 'ちかければ', 'ちかいほど、', 'たかいです'], full: '駅に近ければ近いほど、高いです。', fullR: 'えきにちかければちかいほど、たかいです。' },
            { en: 'If you take medicine, you’ll recover soon.', tokens: ['薬を', '飲めば、', 'すぐ', '治ります'], readings: ['くすりを', 'のめば、', 'すぐ', 'なおります'], full: '薬を飲めば、すぐ治ります。', fullR: 'くすりをのめば、すぐなおります。' },
            { en: 'If you click here, the page opens.', tokens: ['ここを', 'クリックすれば、', 'ページが', '開きます'], readings: ['ここを', 'くりっくすれば、', 'ぺーじが', 'あきます'], full: 'ここをクリックすれば、ページが開きます。', fullR: 'ここをくりっくすれば、ぺーじがあきます。' },
            { en: 'If you have trouble, please contact me.', tokens: ['困ったら、', 'いつでも', '連絡して', 'ください'], readings: ['こまったら、', 'いつでも', 'れんらくして', 'ください'], full: '困ったら、いつでも連絡してください。', fullR: 'こまったら、いつでもれんらくしてください。' },
            { en: 'From the rooftop, you can see the island.', tokens: ['屋上から、', '向こうの', '島が', '見えます'], readings: ['おくじょうから、', 'むこうの', 'しまが', 'みえます'], full: '屋上から、向こうの島が見えます。', fullR: 'おくじょうから、むこうのしまがみえます。' },
            { en: 'This person knows history very well.', tokens: ['この方は', '歴史に', 'とても', '詳しいです'], readings: ['このかたは', 'れきしに', 'とても', 'くわしいです'], full: 'この方は歴史にとても詳しいです。', fullR: 'このかたはれきしにとてもくわしいです。' }
        ],

        // 10 Roleplay Reply prompts (with optReadings & optEn!)
        roleplay: [
            {
                speaker: 'ハイキングなら、どこがおすすめですか。',
                reading: 'はいきんぐなら、どこがおすすめですか。',
                options: ['山の向こうの村がいいですよ。桜がきれいです。', 'かぎがかかります。', '丸を付けました。', 'これで終わります。'],
                optReadings: ['やまのむこうのむらがいいですよ。さくらがきれいです。', 'かぎがかかります。', 'まるをつけました。', 'これでおわります。'],
                optEn: ['The village beyond the mountain is great. The cherry blossoms are pretty.', 'It locks automatically.', 'I put a circle on it.', 'We’ll finish with this.'],
                answer: 0,
                en: 'If it’s hiking, where do you recommend?'
            },
            {
                speaker: '操作がよくわからないんですが、どうすればいいですか。',
                reading: 'そうさがよくわからないんですが、どうすればいいですか。',
                options: ['はじめにここをクリックすればいいですよ。', '春になれば咲きます。', '珍しい島です。', 'はい、歩きました。'],
                optReadings: ['はじめにここをくりっくすればいいですよ。', 'はるになればさきます。', 'めずらしいしまです。', 'はい、あるきました。'],
                optEn: ['First, just click here.', 'It blooms in spring.', 'It’s a rare island.', 'Yes, I walked.'],
                answer: 0,
                en: 'I don’t understand how to operate it — what should I do?'
            },
            {
                speaker: '今度の日曜日は暇ですか。',
                reading: 'こんどのにちようびはひまですか。',
                options: ['ええ、天気がよければ山登りに行きませんか。', 'いいえ、許可です。', 'ひもを引きます。', '港の近くです。'],
                optReadings: ['ええ、てんきがよければやまのぼりにいきませんか。', 'いいえ、きょかです。', 'ひもをひきます。', 'みなとのちかくです。'],
                optEn: ['Yes! If the weather is nice, want to go mountain climbing?', 'No, it’s permission.', 'Pull the string.', 'Near the port.'],
                answer: 0,
                en: 'Are you free this coming Sunday?'
            },
            {
                speaker: 'スキー場なら、どこがいいですか。',
                reading: 'すきーじょうなら、どこがいいですか。',
                options: ['設備が新しい長野がいいですよ。', '薬を飲めば治ります。', 'ごみを拾ってください。', 'カーテンが閉まります。'],
                optReadings: ['せつびがあたらしいながのがいいですよ。', 'くすりをのめばなおります。', 'ごみをひろってください。', 'かーてんがしまります。'],
                optEn: ['Nagano is great — the facilities are new.', 'Take medicine and it’ll heal.', 'Please pick up the trash.', 'The curtain closes.'],
                answer: 0,
                en: 'If it’s a ski resort, where is good?'
            },
            {
                speaker: 'この問題、難しくて困りました。',
                reading: 'このもんだい、むずかしくてこまりました。',
                options: ['詳しい先生に相談すればいいですよ。', 'いいえ、昔です。', '楽しみですね。', '海外へ行きました。'],
                optReadings: ['くわしいせんせいにそうだんすればいいですよ。', 'いいえ、むかしです。', 'たのしみですね。', 'かいがいへいきました。'],
                optEn: ['You should consult a knowledgeable teacher.', 'No, long ago.', 'I look forward to it.', 'I went overseas.'],
                answer: 0,
                en: 'This problem is difficult and I’m stuck.'
            },
            {
                speaker: '屋上に行きたいんですが、いいですか。',
                reading: 'おくじょうにいきたいんですが、いいですか。',
                options: ['すみません、許可がなければ入れません。', 'ええ、温泉です。', 'はい、葉が赤くなります。', '名前を入力しました。'],
                optReadings: ['すみません、きょかがなければはいれません。', 'ええ、おんせんです。', 'はい、はがあかくなります。', 'なまえをにゅうりょくしました。'],
                optEn: ['Sorry, you can’t enter without permission.', 'Yes, it’s a hot spring.', 'Yes, leaves turn red.', 'I entered my name.'],
                answer: 0,
                en: 'I’d like to go to the rooftop — is that okay?'
            },
            {
                speaker: 'ギターの曲、上手になりましたね！',
                reading: 'ぎたーのきょく、じょうずになりましたね！',
                options: ['ありがとう！練習すればするほど楽しくなります。', 'いいえ、ふたが開きます。', '正しい方法です。', '近所の村です。'],
                optReadings: ['ありがとう！れんしゅうすればするほどたのしくなります。', 'いいえ、ふたがあきます。', 'ただしいほうほうです。', 'きんじょのむらです。'],
                optEn: ['Thanks! The more I practice, the more fun it gets.', 'No, the lid opens.', 'It’s the right method.', 'A nearby village.'],
                answer: 0,
                en: 'You’ve gotten really good at that guitar piece!'
            },
            {
                speaker: '雨が降ったらどうしますか。',
                reading: 'あめがふったらどうしますか。',
                options: ['雨なら、駅前の温泉でゆっくりします。', '春に桜が咲きます。', 'この方です。', 'はい、治りました。'],
                optReadings: ['あめなら、えきまえのおんせんでゆっくりします。', 'はるにさくらがさきます。', 'このかたです。', 'はい、なおりました。'],
                optEn: ['If it rains, I’ll relax at the hot spring in front of the station.', 'Cherry blossoms bloom in spring.', 'This person.', 'Yes, it healed.'],
                answer: 0,
                en: 'What will you do if it rains?'
            },
            {
                speaker: '困ったことがあったら、どうしましょうか。',
                reading: 'こまったことがあったら、どうしましょうか。',
                options: ['いつでも旅行社に連絡してくださいね。', 'ひもが長いです。', '珍しい色ですね。', '仲良くします。'],
                optReadings: ['いつでもりょこうしゃにれんらくしてくださいね。', 'ひもがながいです。', 'めずらしいいろですね。', 'なかよくします。'],
                optEn: ['Please contact the travel agency anytime.', 'The cord is long.', 'What a rare color.', 'We get along well.'],
                answer: 0,
                en: 'What should I do if I run into trouble?'
            },
            {
                speaker: '今日の会議はここまでですか。',
                reading: 'きょうのかいぎはここまでですか。',
                options: ['はい、これで終わります。お疲れさまでした。', 'はい、山登りです。', 'もしもし、島です。', 'いいえ、安いです。'],
                optReadings: ['はい、これでおわります。おつかれさまでした。', 'はい、やまのぼりです。', 'もしもし、しまです。', 'いいえ、やすいです。'],
                optEn: ['Yes, we’ll finish with this. Good work today!', 'Yes, it’s mountain climbing.', 'Hello, it’s an island.', 'No, it’s cheap.'],
                answer: 0,
                en: 'Is that all for today’s meeting?'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '春になれば、山の向こうの村にきれいな桜が咲きます。',
                reading: 'はるになれば、やまのむこうのむらにきれいなさくらがさきます。',
                en: 'When spring comes, pretty cherry blossoms bloom in the village beyond the mountain.',
                question: 'When do the cherry blossoms bloom?',
                options: ['In spring', 'In autumn', 'In winter', 'All year round'],
                answer: 0,
                explain: '春になれば = when spring comes.'
            },
            {
                role: 'B',
                jp: 'このボタンをクリックして名前を入力すれば、予約が終わります。',
                reading: 'このぼたんをくりっくしてなまえをにゅうりょくすれば、よやくがおわります。',
                en: 'If you click this button and enter your name, the reservation finishes.',
                question: 'What do you need to enter to finish the reservation?',
                options: ['Your name', 'Your passport number', 'Your phone number', 'Your height'],
                answer: 0,
                explain: '名前を入力すれば = if you enter your name.'
            },
            {
                role: 'A',
                jp: 'ハイキングなら、バスで三十分の静かな島がおすすめです。',
                reading: 'はいきんぐなら、ばすでさんじゅっぷんのしずかなしまがおすすめです。',
                en: 'If it’s hiking, the quiet island 30 minutes away by bus is recommended.',
                question: 'How long does it take to get there by bus?',
                options: ['30 minutes', '10 minutes', '1 hour', '2 hours'],
                answer: 0,
                explain: 'バスで三十分 = 30 minutes by bus.'
            },
            {
                role: 'B',
                jp: '日本語は毎日使えば使うほど、話すのが楽になります。',
                reading: 'にほんごはまいにちつかえばつかうほど、はなすのがらくになります。',
                en: 'The more you use Japanese every day, the easier speaking becomes.',
                question: 'What happens the more you use Japanese every day?',
                options: ['Speaking becomes easier', 'It gets harder', 'You forget kanji', 'Nothing changes'],
                answer: 0,
                explain: '使えば使うほど = the more you use it; 楽になります = becomes easier.'
            },
            {
                role: 'A',
                jp: 'このドアは閉めると自然にかぎがかかりますから、気を付けてください。',
                reading: 'このどあはしめるとしぜんにかぎがかかりますから、きをつけてください。',
                en: 'Please be careful because this door locks automatically when closed.',
                question: 'What happens when you close the door?',
                options: ['It locks automatically', 'An alarm rings', 'A curtain opens', 'The lights turn on'],
                answer: 0,
                explain: '自然にかぎがかかります = locks automatically.'
            },
            {
                role: 'B',
                jp: '天気が悪ければ、港の近くの新しい温泉へ行く予定です。',
                reading: 'てんきがわるければ、みなとのちかくのあたらしいおんせんへいくよていです。',
                en: 'If the weather is bad, we plan to go to the new hot spring near the port.',
                question: 'Where will they go if the weather is bad?',
                options: ['A hot spring near the port', 'A ski resort', 'The rooftop', 'Overseas'],
                answer: 0,
                explain: '港の近くの新しい温泉 = new hot spring near the port.'
            },
            {
                role: 'A',
                jp: '許可をもらわなければ、この屋上に入ることはできません。',
                reading: 'きょかをもらわなければ、このおくじょうにはいることはできません。',
                en: 'Without getting permission, you cannot enter this rooftop.',
                question: 'What is required to enter the rooftop?',
                options: ['Permission', 'A hiking bag', 'A warm coat', 'A bus ticket'],
                answer: 0,
                explain: '許可をもらわなければ = if you don’t get permission.'
            },
            {
                role: 'B',
                jp: '電源を切って少し待てば、パソコンはすぐ直りますよ。',
                reading: 'でんげんをきってすこしまてば、ぱそこんはすぐなおりますよ。',
                en: 'If you turn off the power and wait a moment, the PC will be fixed right away.',
                question: 'How can the computer be fixed?',
                options: ['Turn off power and wait', 'Click the icon ten times', 'Put a circle on it', 'Take it to the harbor'],
                answer: 0,
                explain: '電源を切って少し待てば = turn off power and wait briefly.'
            },
            {
                role: 'A',
                jp: '正しい答えには丸を付けて、間違った答えには線を引いてください。',
                reading: 'ただしいこたえにはまるをつけて、まちがったこたえにはせんをひいてください。',
                en: 'Put a circle next to the correct answer and draw a line through the wrong answer.',
                question: 'What do you put next to the correct answer?',
                options: ['A circle (丸)', 'A line (線)', 'An arrow (矢印)', 'A photo'],
                answer: 0,
                explain: '正しい答えには丸を付けて = mark the correct answer with a circle.'
            },
            {
                role: 'B',
                jp: '困ったことがあれば、旅行社の詳しい方に相談すればいいですよ。',
                reading: 'こまったことがあれば、りょこうしゃのくわしいかたにそうだんすればいいですよ。',
                en: 'If you run into trouble, you can consult a knowledgeable staff member at the travel agency.',
                question: 'Who should you consult if you have trouble?',
                options: ['Knowledgeable staff at the travel agency', 'A doctor at the hospital', 'A neighbor in the village', 'A police officer'],
                answer: 0,
                explain: '旅行社の詳しい方に相談すればいい = consult a knowledgeable person at the travel agency.'
            }
        ],

        // 14 Kanji -> Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
        writing: [
            { mode: 'draw', level: 'n4', jp: '咲', reading: 'さく', en: 'bloom (咲きます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['さく', 'かく', 'なく', 'ひく'] },
            { mode: 'draw', level: 'n4', jp: '拾', reading: 'ひろう', en: 'pick up (拾います)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['ひろう', 'あらう', 'おもう', 'うたう'] },
            { mode: 'draw', level: 'n4', jp: '困', reading: 'こまる', en: 'be in trouble (困ります)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['こまる', 'きまる', 'とまる', 'おわる'] },
            { mode: 'draw', level: 'n4', jp: '島', reading: 'しま', en: 'island (島)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['しま', 'むら', 'みなと', 'やま'] },
            { mode: 'draw', level: 'n4', jp: '村', reading: 'むら', en: 'village (村)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['むら', 'しま', 'まち', 'はし'] },
            { mode: 'draw', level: 'n4', jp: '港', reading: 'みなと', en: 'port / harbor (港)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['みなと', 'いけ', 'うみ', 'かわ'] },
            { mode: 'draw', level: 'n4', jp: '正', reading: 'ただしい', en: 'correct / right (正しい)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['ただしい', 'めずらしい', 'くわしい', 'やさしい'] },
            { mode: 'draw', level: 'n4', jp: '葉', reading: 'は', en: 'leaf / leaves (葉)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['は', 'き', 'え', 'くさ'] },
            { mode: 'type', jp: '連絡します', reading: 'れんらくします', en: 'contact / get in touch', hint: 'Choose hiragana or type!', hiraganaOptions: ['れんらくします', 'そうだんします', 'にゅうりょくします', 'しつもんします'], accept: ['連絡します', '連絡する', 'れんらくします', 'れんらくする', 'renrakushimasu', 'renrakusuru'] },
            { mode: 'type', jp: '相談します', reading: 'そうだんします', en: 'consult / ask advice', hint: 'Choose hiragana or type!', hiraganaOptions: ['そうだんします', 'れんらくします', 'しょうかいします', 'よやくします'], accept: ['相談します', '相談する', 'そうだんします', 'そうだんする', 'soudanshimasu', 'sodanshimasu'] },
            { mode: 'type', jp: '詳しい', reading: 'くわしい', en: 'detailed / well-informed', hint: 'Choose hiragana or type!', hiraganaOptions: ['くわしい', 'めずらしい', 'ただしい', 'たのしい'], accept: ['詳しい', 'くわしい', 'kuwashii'] },
            { mode: 'type', jp: '珍しい', reading: 'めずらしい', en: 'rare / unusual', hint: 'Choose hiragana or type!', hiraganaOptions: ['めずらしい', 'くわしい', 'あたらしい', 'すばらしい'], accept: ['珍しい', 'めずらしい', 'mezurashii'] },
            { mode: 'type', jp: '屋上', reading: 'おくじょう', en: 'rooftop', hint: 'Choose hiragana or type!', hiraganaOptions: ['おくじょう', 'かいがい', 'きんじょ', 'むこう'], accept: ['屋上', 'おくじょう', 'okujou', 'okujo'] },
            { mode: 'type', jp: '方法', reading: 'ほうほう', en: 'method / way', hint: 'Choose hiragana or type!', hiraganaOptions: ['ほうほう', 'そうさ', 'きょか', 'きかい'], accept: ['方法', 'ほうほう', 'houhou', 'hoho'] }
        ]
    }
};
