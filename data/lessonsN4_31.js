/**
 * JLPT N4 Structured Lesson — Lesson 31 (第31課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 50 Kotoba (ALL Minna no Nihongo II Lesson 31 verbs with ます + dict + group, events, offices/places, nature/reading words & expressions)
 *  - 6 Grammar Patterns (Volitional form 意向形 G1/G2/G3 table, Vようと思っています, Vる/Vない つもりです, Vる/Nの 予定です, まだ〜ています vs もう〜ました, Volitional casual invitation)
 *  - 8 Example Sentences (Reibun)
 *  - Full Kaiwa (Dialogue — 都会の生活 / Life in the City vs Village & Weekend Plans)
 *  - Full Renshuu A / B / C + Volitional vs つもり vs 予定 Comparison Card
 *  - Rich Game Pack: Particles, Sentence Builder, Roleplay (with optEn!), Listening (with English!), and STRICT N4/N5 Kanji Writing + Typing!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[31] = {
    id: 31,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Intentions & Future Plans',
    titleJp: '〜ようと思っています・つもり',
    summary: 'Complete Lesson 31: Volitional form (意向形), 〜ようと思っています, 〜つもりです, 〜予定です, all kotoba, Renshuu A/B/C, listening & N4 kanji writing.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '始まります', reading: 'はじまります', en: 'begin / start (intransitive)', pos: 'verb', polite: '始まります', dict: '始まる (はじまる) · G1 int.' },
        { cat: 'Verbs', jp: '続けます', reading: 'つづけます', en: 'continue', pos: 'verb', polite: '続けます', dict: '続ける (つづける) · G2 tr.' },
        { cat: 'Verbs', jp: '見つけます', reading: 'みつけます', en: 'find / discover', pos: 'verb', polite: '見つけます', dict: '見つける (みつける) · G2 tr.' },
        { cat: 'Verbs', jp: '受けます', reading: 'うけます', en: 'take (an exam)', pos: 'verb', polite: '受けます', dict: '受ける (うける) · G2 tr.' },
        { cat: 'Verbs', jp: '入学します', reading: 'にゅうがくします', en: 'enter (a school / university)', pos: 'verb', polite: '入学します', dict: '入学する · G3' },
        { cat: 'Verbs', jp: '卒業します', reading: 'そつぎょうします', en: 'graduate (from school)', pos: 'verb', polite: '卒業します', dict: '卒業する · G3' },
        { cat: 'Verbs', jp: '出席します', reading: 'しゅっせきします', en: 'attend (a meeting / ceremony)', pos: 'verb', polite: '出席します', dict: '出席する · G3' },
        { cat: 'Verbs', jp: '休憩します', reading: 'きゅうけいします', en: 'take a break / rest', pos: 'verb', polite: '休憩します', dict: '休憩する · G3' },
        { cat: 'Verbs', jp: '残ります', reading: 'のこります', en: 'remain / be left over', pos: 'verb', polite: '残ります', dict: '残る (のこる) · G1 int.' },
        { cat: 'Verbs', jp: '閉じます', reading: 'とじます', en: 'close / shut (eyes, book)', pos: 'verb', polite: '閉じます', dict: '閉じる (とじる) · G2 tr.' },
        { cat: 'Verbs', jp: '集まります', reading: 'あつまります', en: 'gather / assemble', pos: 'verb', polite: '集まります', dict: '集まる (あつまる) · G1 int.' },
        { cat: 'Verbs', jp: '気が付きます', reading: 'きがつきます', en: 'notice / become aware of', pos: 'verb', polite: '気が付きます', dict: '気が付く · G1' },
        { cat: 'Verbs', jp: '出張します', reading: 'しゅっちょうします', en: 'go on a business trip', pos: 'verb', polite: '出張します', dict: '出張する · G3' },
        { cat: 'Verbs', jp: '調べます', reading: 'しらべます', en: 'investigate / look up', pos: 'verb', polite: '調べます', dict: '調べる (しらべる) · G2 tr.' },

        // ===== Events & Documents =====
        { cat: 'Events & Study', jp: '連休', reading: 'れんきゅう', en: 'consecutive holidays / long weekend', pos: 'noun' },
        { cat: 'Events & Study', jp: '作文', reading: 'さくぶん', en: 'essay / composition', pos: 'noun' },
        { cat: 'Events & Study', jp: '展覧会', reading: 'てんらんかい', en: 'exhibition', pos: 'noun' },
        { cat: 'Events & Study', jp: '結婚式', reading: 'けっこんしき', en: 'wedding ceremony', pos: 'noun' },
        { cat: 'Events & Study', jp: 'お葬式', reading: 'おそうしき', en: 'funeral', pos: 'noun' },
        { cat: 'Events & Study', jp: '式', reading: 'しき', en: 'ceremony', pos: 'noun' },
        { cat: 'Events & Study', jp: '試験', reading: 'しけん', en: 'exam / test', pos: 'noun' },
        { cat: 'Events & Study', jp: '予定', reading: 'よてい', en: 'schedule / plan', pos: 'noun' },
        { cat: 'Events & Study', jp: '計画', reading: 'けいかく', en: 'plan / project', pos: 'noun' },
        { cat: 'Events & Study', jp: '旅行', reading: 'りょこう', en: 'trip / travel', pos: 'noun' },
        { cat: 'Events & Study', jp: 'インターネット', reading: 'いんたーねっと', en: 'internet', pos: 'noun' },

        // ===== Places & People =====
        { cat: 'Places & People', jp: '本社', reading: 'ほんしゃ', en: 'head office', pos: 'noun' },
        { cat: 'Places & People', jp: '支店', reading: 'してん', en: 'branch office', pos: 'noun' },
        { cat: 'Places & People', jp: '教会', reading: 'きょうかい', en: 'church', pos: 'noun' },
        { cat: 'Places & People', jp: '大学院', reading: 'だいがくいん', en: 'graduate school', pos: 'noun' },
        { cat: 'Places & People', jp: '動物園', reading: 'どうぶつえん', en: 'zoo', pos: 'noun' },
        { cat: 'Places & People', jp: '温泉', reading: 'おんせん', en: 'hot spring', pos: 'noun' },
        { cat: 'Places & People', jp: '映画館', reading: 'えいがかん', en: 'movie theater / cinema', pos: 'noun' },
        { cat: 'Places & People', jp: '村', reading: 'むら', en: 'village', pos: 'noun' },
        { cat: 'Places & People', jp: '都会', reading: 'とかい', en: 'big city / urban area', pos: 'noun' },
        { cat: 'Places & People', jp: '世界中', reading: 'せかいじゅう', en: 'all over the world', pos: 'noun' },
        { cat: 'Places & People', jp: 'お客さん', reading: 'おきゃくさん', en: 'guest / visitor / customer', pos: 'noun' },
        { cat: 'Places & People', jp: 'だれか', reading: 'だれか', en: 'someone / somebody', pos: 'pronoun' },

        // ===== Nature, Adjectives & Expressions =====
        { cat: 'Adverbs & Reading', jp: '自然', reading: 'しぜん', en: 'nature', pos: 'noun' },
        { cat: 'Adverbs & Reading', jp: '美しい', reading: 'うつくしい', en: 'beautiful', pos: 'い-adj' },
        { cat: 'Adverbs & Reading', jp: '自由', reading: 'じゆう', en: 'free / liberty', pos: 'な-adj' },
        { cat: 'Adverbs & Reading', jp: 'すばらしさ', reading: 'すばらしさ', en: 'wonder / excellence', pos: 'noun' },
        { cat: 'Adverbs & Reading', jp: '〜の方', reading: '〜のほう', en: 'direction / area toward ~', pos: 'phrase' },
        { cat: 'Adverbs & Reading', jp: 'ずっと', reading: 'ずっと', en: 'all the time / continuously', pos: 'adverb' },
        { cat: 'Adverbs & Reading', jp: '月に', reading: 'つきに', en: 'per month', pos: 'phrase' },
        { cat: 'Adverbs & Reading', jp: '週末', reading: 'しゅうまつ', en: 'weekend', pos: 'noun' },
        { cat: 'Adverbs & Reading', jp: '今度の週末', reading: 'こんどのしゅうまつ', en: 'this coming weekend', pos: 'phrase' },
        { cat: 'Adverbs & Reading', jp: '〜の終わり', reading: '〜のおわり', en: 'the end of ~', pos: 'phrase' },
        { cat: 'Adverbs & Reading', jp: '考え', reading: 'かんがえ', en: 'thought / idea', pos: 'noun' },
        { cat: 'Adverbs & Reading', jp: '将来', reading: 'しょうらい', en: 'future', pos: 'noun' },
        { cat: 'Adverbs & Reading', jp: '楽しみ', reading: 'たのしみ', en: 'looking forward to / pleasure', pos: 'な-adj' }
    ],

    grammar: [
        {
            pattern: 'Volitional Form (意向形 — plain 〜ましょう)',
            meaning: 'Express casual "let’s ~" or the base of "thinking of doing ~"',
            formula: 'G1: う-row → お-row + う   ｜   G2: る → よう   ｜   G3: しよう / 来よう',
            note: 'The volitional form is the plain equivalent of 〜ましょう! Used on its own with friends ("行こう！"= Let’s go!) and before 〜と思っています.',
            table: [
                { type: 'Group 1', plain: '書く→書こう · 飲む→飲もう · 行く→行こう', form: 'お + う' },
                { type: 'Group 2', plain: '食べる→食べよう · 受ける→受けよう · 始める→始めよう', form: '+ よう' },
                { type: 'Group 3', plain: 'する→しよう · 来る→来よう (こよう)', form: 'irregular' }
            ],
            examples: [
                { jp: '少し休憩しよう！', reading: 'すこしきゅうけいしよう！', en: 'Let’s take a short break!' },
                { jp: '明日、動物園へ行こうか。', reading: 'あした、どうぶつえんへいこうか。', en: 'Shall we go to the zoo tomorrow?' }
            ]
        },
        {
            pattern: 'V(volitional) + と思っています',
            meaning: 'Thinking of doing / planning to do (ongoing intention)',
            formula: '[Volitional form] + と思っています   (first thought: 〜と思いました)',
            note: 'Shows an intention you have been thinking about for a while. It sounds softer and more natural than stating a blunt decision. For someone else’s intention, always use 〜と思っています (NOT 〜と思います).',
            examples: [
                { jp: '週末は温泉へ行こうと思っています。', reading: 'しゅうまつはおんせんへいこうとおもっています。', en: 'I’m thinking of going to a hot spring this weekend.' },
                { jp: '大学を卒業したら、大学院で研究しようと思っています。', reading: 'だいがくをそつぎょうしたら、だいがくいんでけんきゅうしようとおもっています。', en: 'After graduating from university, I’m thinking of doing research in grad school.' }
            ]
        },
        {
            pattern: 'V(dict) / V(ない) + つもりです',
            meaning: 'Firm intention: "I intend to (not) do ~"',
            formula: '[Vる / Vない] + つもりです',
            note: 'Stronger and more decided than 〜ようと思っています! Use Vない + つもりです for "I intend NOT to do ~" (e.g. 明日からおかしを食べないつもりです).',
            examples: [
                { jp: '国へ帰っても、日本語を続けるつもりです。', reading: 'くにへかえっても、にほんごをつづけるつもりです。', en: 'Even after I return home, I intend to continue Japanese.' },
                { jp: '明日はどこへも行かないつもりです。', reading: 'あしたはどこへもいかないつもりです。', en: 'I don’t intend to go anywhere tomorrow.' }
            ]
        },
        {
            pattern: 'V(dict) / N の + 予定です',
            meaning: 'Fixed schedule / official plan: "It is scheduled to ~"',
            formula: '[Vる] + 予定です   ｜   [Noun] + の + 予定です',
            note: 'Used for set schedules, business trips, flights, weddings, and calendars — NOT just personal wishes!',
            examples: [
                { jp: '七月の終わりに大阪へ出張する予定です。', reading: 'しちがつのおわりにおおさかへしゅっちょうするよていです。', en: 'I’m scheduled to go on a business trip to Osaka at the end of July.' },
                { jp: '会議は十時の予定です。', reading: 'かいぎはじゅうじのよていです。', en: 'The meeting is scheduled for 10 o’clock.' }
            ]
        },
        {
            pattern: 'Key L31 Particles & Time Expressions',
            meaning: '入学に / 卒業を / 出席に / 試験を受ける / 月に',
            formula: '大学に入学する · 大学を卒業する · 結婚式に出席する · 月に一回',
            note: 'Watch those particles! 入学する and 出席する take に; 卒業する takes を (departing from school!); 受ける (exam) takes を; 月に一回 = once a month.',
            examples: [
                { jp: '来月、日本語の試験を受けます。', reading: 'らいげつ、にほんごのしけんをうけます。', en: 'Next month I will take a Japanese exam.' },
                { jp: '月に二回、展覧会へ行っています。', reading: 'つきににかい、てんらんかいへいっています。', en: 'I go to an exhibition twice a month.' }
            ]
        },
        {
            pattern: 'まだ〜ています vs まだ〜ていません / 〜の方',
            meaning: 'Still continuing vs not yet · "in the direction of ~"',
            formula: 'まだ 残っています (still left)  ｜  東京の方 (toward Tokyo)',
            note: '〜の方 (のほう) here means "the area/direction of ~" (e.g. 本社の方へ行く). 気が付きます means "notice / realize".',
            examples: [
                { jp: '仕事がまだ少し残っています。', reading: 'しごとがまだすこしのこっています。', en: 'There is still a little work left.' },
                { jp: '自然の美しさに気が付きました。', reading: 'しぜんのうつくしさにきがつきました。', en: 'I noticed the beauty of nature.' }
            ]
        }
    ],

    sentences: [
        { jp: '連休は家族と温泉へ行こうと思っています。', reading: 'れんきゅうはかぞくとおんせんへいこうとおもっています。', en: 'I’m thinking of going to a hot spring with my family during the long weekend.' },
        { jp: '卒業しても、ずっとこの仕事を続けるつもりです。', reading: 'そつぎょうしても、ずっとこのしごとをつづけるつもりです。', en: 'Even after graduating, I intend to keep doing this job.' },
        { jp: '来週、本社のミーティングに出席する予定です。', reading: 'らいしゅう、ほんしゃのみーてぃんぐにしゅっせきするよていです。', en: 'Next week I’m scheduled to attend a meeting at the head office.' },
        { jp: 'まだ試験の日が決まっていないので、予定が立てられません。', reading: 'まだしけんのひがきまっていないので、よていがたてられません。', en: 'Because the exam date isn’t decided yet, I can’t make a plan.' },
        { jp: 'この作文を書いたら、少し休憩しようと思っています。', reading: 'このさくぶんをかいたら、すこしきゅうけいしようとおもっています。', en: 'Once I write this essay, I’m thinking of taking a short break.' },
        { jp: '都会より、自然が多い村に住むつもりです。', reading: 'とかいより、しぜんがおおいむらにすむつもりです。', en: 'Rather than a big city, I intend to live in a village with lots of nature.' },
        { jp: '週末は友達の結婚式に出席します。', reading: 'しゅうまつはともだちのけっこんしきにしゅっせきします。', en: 'This weekend I’m attending a friend’s wedding ceremony.' },
        { jp: '世界中から観光客が集まっています。', reading: 'せかいじゅうからかんこうきゃくがあつまっています。', en: 'Tourists are gathering from all over the world.' }
    ],

    dialogue: {
        title: 'Kaiwa: Long Weekend & Future Plans (連休の予定)',
        lines: [
            { speaker: 'A', jp: 'もうすぐ連休ですね。どこかへ行く予定がありますか。', reading: 'もうすぐれんきゅうですね。どこかへいくよていがありますか。', en: 'The long weekend is almost here! Do you have plans to go somewhere?' },
            { speaker: 'B', jp: 'ええ、友達と山の温泉へ行こうと思っています。', reading: 'ええ、ともだちとやまのおんせんへいこうとおもっています。', en: 'Yes, I’m thinking of going to a mountain hot spring with a friend.' },
            { speaker: 'A', jp: 'いいですね！私も自然が多い村へ行きたいです。', reading: 'いいですね！わたしもしぜんがおおいむらへいきたいです。', en: 'Sounds nice! I want to go to a village with lots of nature too.' },
            { speaker: 'B', jp: 'あ、日曜日は動物園の近くで展覧会も始まりますよ。', reading: 'あ、にちようびはどうぶつえんのちかくでてんらんかいもはじまりますよ。', en: 'Oh, an exhibition also starts near the zoo on Sunday.' },
            { speaker: 'A', jp: '本当ですか。私は土曜日に作文を書いて、日曜日は休むつもりです。', reading: 'ほんとうですか。わたしはどようびにさくぶんをかいて、にちようびはやすむつもりです。', en: 'Really? I intend to write my essay on Saturday and rest on Sunday.' },
            { speaker: 'B', jp: '卒業したら、都会の本社で働くんですか。', reading: 'そつぎょうしたら、とかいのほんしゃではたらくんですか。', en: 'After you graduate, will you work at the head office in the city?' },
            { speaker: 'A', jp: 'いいえ、大学院へ入学して、もう少し研究を続けるつもりです。', reading: 'いいえ、だいがくいんへにゅうがくして、もうすこしけんきゅうをつづけるつもりです。', en: 'No, I intend to enter grad school and continue my research a little longer.' },
            { speaker: 'B', jp: 'すばらしいですね！試験はいつですか。', reading: 'すばらしいですね！しけんはいつですか。', en: 'That’s wonderful! When is the exam?' },
            { speaker: 'A', jp: '来月の終わりです。合格できるように、一生懸命勉強しようと思っています。', reading: 'らいげつのおわりです。ごうかくできるように、いっしょうけんめいべんきょうしようとおもっています。', en: 'At the end of next month. I’m thinking of studying really hard so I can pass!' },
            { speaker: 'B', jp: '応援していますよ。頑張ってくださいね！', reading: 'おうえんしていますよ。がんばってくださいね！', en: 'I’m cheering for you! Do your best!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · Volitional Form (〜よう)', items: [
                { jp: '行きます → 行こう / 食べます → 食べよう', reading: 'いきます → いこう / たべます → たべよう', en: 'let’s go / let’s eat' },
                { jp: '休みます → 休もう / 続けます → 続けよう', reading: 'やすみます → やすもう / つづけます → つづけよう', en: 'let’s rest / let’s continue' },
                { jp: '勉強します → 勉強しよう / 来ます → 来よう', reading: 'べんきょうします → べんきょうしよう / きます → こよう', en: 'let’s study / let’s come' }
            ]},
            { title: 'A-2 · 〜ようと思っています (Intention)', items: [
                { jp: '今晩、映画を見ようと思っています。', reading: 'こんばん、えいがをみようとおもっています。', en: 'I’m thinking of watching a movie tonight.' },
                { jp: 'いい仕事を見つけようと思っています。', reading: 'いいしごとをみつけようとおもっています。', en: 'I’m thinking of finding a good job.' },
                { jp: '月に二回、温泉へ行こうと思っています。', reading: 'つきににかい、おんせんへいこうとおもっています。', en: 'I’m thinking of going to a hot spring twice a month.' }
            ]},
            { title: 'A-3 · 〜つもりです (Firm Plan)', items: [
                { jp: '国へ帰っても、日本語を続けるつもりです。', reading: 'くにへかえっても、にほんごをつづけるつもりです。', en: 'I intend to keep studying Japanese even back home.' },
                { jp: '今日は残業しないつもりです。', reading: 'きょうはざんぎょうしないつもりです。', en: 'I don’t intend to work overtime today.' },
                { jp: '大学院の試験を受けるつもりです。', reading: 'だいがくいんのしけんをうけるつもりです。', en: 'I intend to take the grad school exam.' }
            ]},
            { title: 'A-4 · 〜予定です (Fixed Schedule)', items: [
                { jp: '来月、大阪の支店へ出張する予定です。', reading: 'らいげつ、おおさかのしてんへしゅっちょうするよていです。', en: 'I’m scheduled for a business trip to the Osaka branch next month.' },
                { jp: '結婚式は十月の予定です。', reading: 'けっこんしきはじゅうがつのよていです。', en: 'The wedding is scheduled for October.' }
            ]}
        ],
        b: [
            { jp: '映画館へ行く前に、インターネットで時間を調べようと思っています。', reading: 'えいがかんへいくまえに、いんたーねっとでじかんをしらべようとおもっています。', en: 'I’m thinking of checking the showtimes online before going to the cinema.' },
            { jp: '夏休みに家族と動物園へ行く予定です。', reading: 'なつやすみにかぞくとどうぶつえんへいくよていです。', en: 'I’m scheduled to go to the zoo with my family during summer vacation.' },
            { jp: 'この展覧会は今週の日曜日に始まります。', reading: 'このてんらんかいはこんしゅうのにちようびにはじまります。', en: 'This exhibition starts this Sunday.' },
            { jp: '教会でお客様がずっと待っています。', reading: 'きょうかいでおきゃくさんがずっとまっています。', en: 'A guest has been waiting at the church the whole time.' },
            { jp: '少し目が疲れたので、目を閉じて休憩しよう。', reading: 'すこしめがつかれたので、めをとじてきゅうけいしよう。', en: 'My eyes are a bit tired, so let’s close them and take a break.' },
            { jp: '来年の春、大学を卒業する予定です。', reading: 'らいねんのはる、だいがくをそつぎょうするよていです。', en: 'I’m scheduled to graduate from university next spring.' },
            { jp: 'だれか手伝ってくれる人を見つけようと思っています。', reading: 'だれかてつだってくれるひとをみつけようとおもっています。', en: 'I’m thinking of finding someone who will help me.' },
            { jp: '忙しいときほど、自然の美しさに気が付きます。', reading: 'いそがしいときほど、しぜんのうつくしさにきがつきます。', en: 'Especially when busy, we notice the beauty of nature.' }
        ],
        c: [
            {
                title: 'C-1 · Weekend Plans',
                lines: [
                    { speaker: 'A', jp: '今度の週末はどうするんですか。', reading: 'こんどのしゅうまつはどうするんですか。', en: 'What are you doing this weekend?' },
                    { speaker: 'B', jp: '展覧会へ行こうと思っています。', reading: 'てんらんかいへいこうとおもっています。', en: 'I’m thinking of going to an exhibition.' }
                ]
            },
            {
                title: 'C-2 · Future After Graduation',
                lines: [
                    { speaker: 'A', jp: '大学を卒業したら、どうするつもりですか。', reading: 'だいがくをそつぎょうしたら、どうするつもりですか。', en: 'What do you intend to do after graduating?' },
                    { speaker: 'B', jp: '大学院に入学して研究を続けるつもりです。', reading: 'だいがくいんににゅうがくしてけんきゅうをつづけるつもりです。', en: 'I intend to enter grad school and continue research.' }
                ]
            },
            {
                title: 'C-3 · Checking a Schedule',
                lines: [
                    { speaker: 'A', jp: 'いつ本社へ出張する予定ですか。', reading: 'いつほんしゃへしゅっちょうするよていですか。', en: 'When are you scheduled to visit the head office?' },
                    { speaker: 'B', jp: '来月の終わりの予定です。', reading: 'らいげつのおわりのよていです。', en: 'It’s scheduled for the end of next month.' }
                ]
            }
        ],
        culture: {
            title: 'Strength Scale: Plans & Intentions (L31)',
            items: [
                { icon: '💭', jp: 'Vようと思っています', reading: 'Vようとおもっています', en: 'Thinking of doing (soft, ongoing intention)' },
                { icon: '🎯', jp: 'Vる / Vない つもりです', reading: 'Vる / Vない つもりです', en: 'Intend (not) to do (firm personal decision)' },
                { icon: '📅', jp: 'Vる / N の 予定です', reading: 'Vる / N の よていです', en: 'Scheduled to (fixed calendar/official plan)' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 14 Particle & Form Catcher prompts
        particles: [
            { before: '週末は温泉', beforeR: 'しゅうまつはおんせん', after: '行こうと思っています。', afterR: 'いこうとおもっています。', answer: 'へ', options: ['へ', 'を', 'で', 'が'], en: 'I’m thinking of going to a hot spring this weekend.', explain: 'へ (or に) marks the destination with 行く.' },
            { before: '来月、大学', beforeR: 'らいげつ、だいがく', after: '卒業します。', afterR: 'そつぎょうします。', answer: 'を', options: ['を', 'に', 'で', 'へ'], en: 'I will graduate from university next month.', explain: '卒業する always uses を for the school you graduate from!' },
            { before: '四月に大学院', beforeR: 'しがつにだいがくいん', after: '入学します。', afterR: 'にゅうがくします。', answer: 'に', options: ['に', 'を', 'で', 'から'], en: 'I will enter graduate school in April.', explain: '入学する takes に for the school you enter!' },
            { before: '友達の結婚式', beforeR: 'ともだちのけっこんしき', after: '出席します。', afterR: 'しゅっせきします。', answer: 'に', options: ['に', 'を', 'で', 'へ'], en: 'I’m attending a friend’s wedding.', explain: '出席する uses に for the event you attend.' },
            { before: '日本語の試験', beforeR: 'にほんごのしけん', after: '受けます。', afterR: 'うけます。', answer: 'を', options: ['を', 'に', 'で', 'が'], en: 'I’ll take the Japanese exam.', explain: '受ける (take an exam) takes を!' },
            { before: '月', beforeR: 'つき', after: '二回、展覧会へ行きます。', afterR: 'にかい、てんらんかいへいきます。', answer: 'に', options: ['に', 'を', 'で', 'から'], en: 'I go to an exhibition twice a month.', explain: '月に二回 = twice per month.' },
            { before: '会議は十時', beforeR: 'かいぎはじゅうじ', after: '予定です。', afterR: 'よていです。', answer: 'の', options: ['の', 'に', 'を', 'で'], en: 'The meeting is scheduled for 10 o’clock.', explain: 'Noun + の + 予定です.' },
            { before: '明日からお酒を飲まないつもり', beforeR: 'あしたからおさけをのまないつもり', after: '。', afterR: '', answer: 'です', options: ['です', 'ます', 'だ', 'に'], en: 'I intend not to drink alcohol starting tomorrow.', explain: 'Vない + つもりです.' },
            { before: '行こう', beforeR: 'いこう', after: '思っています。', afterR: 'おもっています。', answer: 'と', options: ['と', 'を', 'に', 'で'], en: 'I’m thinking of going.', explain: 'Volitional form + と思っています.' },
            { before: '自然の美しさ', beforeR: 'しぜんのうつくしさ', after: '気が付きました。', afterR: 'きがつきました。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'I noticed the beauty of nature.', explain: '気が付く takes に for what you notice!' },
            { before: '大阪の支店', beforeR: 'おおさかのしてん', after: '出張する予定です。', afterR: 'しゅっちょうするよていです。', answer: 'へ', options: ['へ', 'を', 'が', 'と'], en: 'I’m scheduled for a business trip to the Osaka branch.', explain: 'へ (or に) marks the destination of 出張.' },
            { before: '仕事がまだ少し残って', beforeR: 'しごとがまだすこしのこって', after: '。', afterR: '', answer: 'います', options: ['います', 'あります', 'おきます', 'しまいます'], en: 'A little work is still left.', explain: '残る is intransitive → 残っています.' },
            { before: '世界中', beforeR: 'せかいじゅう', after: '人が集まります。', afterR: 'ひとがあつまります。', answer: 'から', options: ['から', 'を', 'で', 'に'], en: 'People gather from all over the world.', explain: 'から means "from" all over the world.' },
            { before: '東京', beforeR: 'とうきょう', after: '方へ行こうと思っています。', afterR: 'ほうへいこうとおもっています。', answer: 'の', options: ['の', 'に', 'を', 'で'], en: 'I’m thinking of heading toward Tokyo.', explain: '［場所］の方 = the direction/area of ~.' }
        ],

        // 14 Sentence Builder prompts (English shown after answer!)
        sentences: [
            { en: 'I’m thinking of going to a hot spring.', tokens: ['温泉へ', '行こうと', '思って', 'います'], readings: ['おんせんへ', 'いこうと', 'おもって', 'います'], full: '温泉へ行こうと思っています。', fullR: 'おんせんへいこうとおもっています。' },
            { en: 'I intend to continue Japanese.', tokens: ['日本語を', '続ける', 'つもりです'], readings: ['にほんごを', 'つづける', 'つもりです'], full: '日本語を続けるつもりです。', fullR: 'にほんごをつづけるつもりです。' },
            { en: 'I’m scheduled to go on a business trip.', tokens: ['出張', 'する', '予定です'], readings: ['しゅっちょう', 'する', 'よていです'], full: '出張する予定です。', fullR: 'しゅっちょうするよていです。' },
            { en: 'Let’s take a short break!', tokens: ['少し', '休憩', 'しよう'], readings: ['すこし', 'きゅうけい', 'しよう'], full: '少し休憩しよう。', fullR: 'すこしきゅうけいしよう。' },
            { en: 'I don’t intend to go anywhere tomorrow.', tokens: ['明日は', 'どこへも', '行かない', 'つもりです'], readings: ['あしたは', 'どこへも', 'いかない', 'つもりです'], full: '明日はどこへも行かないつもりです。', fullR: 'あしたはどこへもいかないつもりです。' },
            { en: 'I will take the exam next month.', tokens: ['来月、', '試験を', '受けます'], readings: ['らいげつ、', 'しけんを', 'うけます'], full: '来月、試験を受けます。', fullR: 'らいげつ、しけんをうけます。' },
            { en: 'I will enter graduate school.', tokens: ['大学院に', '入学', 'します'], readings: ['だいがくいんに', 'にゅうがく', 'します'], full: '大学院に入学します。', fullR: 'だいがくいんににゅうがくします。' },
            { en: 'The exhibition starts on Sunday.', tokens: ['展覧会は', '日曜日に', '始まります'], readings: ['てんらんかいは', 'にちようびに', 'はじまります'], full: '展覧会は日曜日に始まります。', fullR: 'てんらんかいはにちようびにはじまります。' },
            { en: 'I intend to attend the wedding.', tokens: ['結婚式に', '出席する', 'つもりです'], readings: ['けっこんしきに', 'しゅっせきする', 'つもりです'], full: '結婚式に出席するつもりです。', fullR: 'けっこんしきにしゅっせきするつもりです。' },
            { en: 'I’m thinking of finding a good job.', tokens: ['いい仕事を', '見つけようと', '思って', 'います'], readings: ['いいしごとを', 'みつけようと', 'おもって', 'います'], full: 'いい仕事を見つけようと思っています。', fullR: 'いいしごとをみつけようとおもっています。' },
            { en: 'The meeting is scheduled for 10 o’clock.', tokens: ['会議は', '十時の', '予定です'], readings: ['かいぎは', 'じゅうじの', 'よていです'], full: '会議は十時の予定です。', fullR: 'かいぎはじゅうじのよていです。' },
            { en: 'People gather from all over the world.', tokens: ['世界中から', '人が', '集まります'], readings: ['せかいじゅうから', 'ひとが', 'あつまります'], full: '世界中から人が集まります。', fullR: 'せかいじゅうからひとがあつまります。' },
            { en: 'There is still a little work left.', tokens: ['仕事が', 'まだ', '残って', 'います'], readings: ['しごとが', 'まだ', 'のこって', 'います'], full: '仕事がまだ残っています。', fullR: 'しごとがまだのこっています。' },
            { en: 'I noticed the beauty of nature.', tokens: ['自然の', '美しさに', '気が', '付きました'], readings: ['しぜんの', 'うつくしさに', 'きが', 'つきました'], full: '自然の美しさに気が付きました。', fullR: 'しぜんのうつくしさにきがつきました。' }
        ],

        // 10 Roleplay Reply prompts (with optEn!)
        roleplay: [
            {
                speaker: '連休はどうする予定ですか。',
                reading: 'れんきゅうはどうするよていですか。',
                options: ['家族と温泉へ行こうと思っています。', 'もう始まりました。', '試験を受けました。', '本社です。'],
                optReadings: ['かぞくとおんせんへいこうとおもっています。', 'もうはじまりました。', 'しけんをうけました。', 'ほんしゃです。'],
                optEn: ['I’m thinking of going to a hot spring with family.', 'It already started.', 'I took the exam.', 'It’s the head office.'],
                answer: 0,
                en: 'What are your plans for the long weekend?'
            },
            {
                speaker: '大学を卒業したら、どうするつもりですか。',
                reading: 'だいがくをそつぎょうしたら、どうするつもりですか。',
                options: ['大学院で研究を続けるつもりです。', '温泉へ行きました。', '少し休憩しよう。', '教会です。'],
                optReadings: ['だいがくいんでけんきゅうをつづけるつもりです。', 'おんせんへいきました。', 'すこしきゅうけいしよう。', 'きょうかいです。'],
                optEn: ['I intend to continue research in graduate school.', 'I went to a hot spring.', 'Let’s take a short break.', 'It’s a church.'],
                answer: 0,
                en: 'What do you intend to do after graduating?'
            },
            {
                speaker: '少し疲れましたね。',
                reading: 'すこしつかれましたね。',
                options: ['じゃあ、十分ほど休憩しよう！', '卒業する予定です。', '支店です。', '美しい自然です。'],
                optReadings: ['じゃあ、じゅっぷんほどきゅうけいしよう！', 'そつぎょうするよていです。', 'してんです。', 'うつくしいしぜんです。'],
                optEn: ['Then let’s take a 10-minute break!', 'I’m scheduled to graduate.', 'It’s a branch office.', 'Beautiful nature.'],
                answer: 0,
                en: 'We’re a bit tired, aren’t we?'
            },
            {
                speaker: 'いつ大阪へ出張しますか。',
                reading: 'いつおおさかへしゅっちょうしますか。',
                options: ['来月の終わりに出張する予定です。', '動物園へ行こう。', '作文を書きました。', '目が疲れました。'],
                optReadings: ['らいげつのおわりにしゅっちょうするよていです。', 'どうぶつえんへいこう。', 'さくぶんをかきました。', 'めがつかれました。'],
                optEn: ['I’m scheduled to go at the end of next month.', 'Let’s go to the zoo.', 'I wrote an essay.', 'My eyes are tired.'],
                answer: 0,
                en: 'When are you going on a business trip to Osaka?'
            },
            {
                speaker: '週末の結婚式に出席しますか。',
                reading: 'しゅうまつのけっこんしきにしゅっせきしますか。',
                options: ['はい、出席するつもりです。', 'いいえ、残っていません。', '村へ行きます。', 'インターネットです。'],
                optReadings: ['はい、しゅっせきするつもりです。', 'いいえ、のこっていません。', 'むらへいきます。', 'いんたーねっとです。'],
                optEn: ['Yes, I intend to attend.', 'No, none is left.', 'I’m going to a village.', 'It’s the internet.'],
                answer: 0,
                en: 'Are you attending the wedding this weekend?'
            },
            {
                speaker: '国へ帰っても、日本語の勉強を続けますか。',
                reading: 'くにへかえっても、にほんごのべんきょうをつづけますか。',
                options: ['はい、ずっと続けるつもりです。', 'はい、お葬式です。', '展覧会が始まります。', 'お客さんが来ました。'],
                optReadings: ['はい、ずっとつづけるつもりです。', 'はい、おそうしきです。', 'てんらんかいがはじまります。', 'おきゃくさんがきました。'],
                optEn: ['Yes, I intend to keep continuing it.', 'Yes, it’s a funeral.', 'The exhibition starts.', 'A guest arrived.'],
                answer: 0,
                en: 'Will you keep studying Japanese after going home?'
            },
            {
                speaker: '映画の時間は調べましたか。',
                reading: 'えいがのじかんはしらべましたか。',
                options: ['今からインターネットで調べようと思っています。', 'いいえ、卒業しました。', '頭痛がします。', '月に二回です。'],
                optReadings: ['いまからいんたーねっとでしらべようとおもっています。', 'いいえ、そつぎょうしました。', 'ずつうがします。', 'つきににかいです。'],
                optEn: ['I’m thinking of checking online right now.', 'No, I graduated.', 'I have a headache.', 'Twice a month.'],
                answer: 0,
                en: 'Did you check the movie times?'
            },
            {
                speaker: 'お仕事、もう終わりましたか。',
                reading: 'おしごと、もうおわりましたか。',
                options: ['いいえ、まだ少し残っています。', 'はい、動物園です。', '行こうと思います。', '自由です。'],
                optReadings: ['いいえ、まだすこしのこっています。', 'はい、どうぶつえんです。', 'いこうとおもいます。', 'じゆうです。'],
                optEn: ['No, there’s still a little left.', 'Yes, it’s a zoo.', 'I think I’ll go.', 'It’s free.'],
                answer: 0,
                en: 'Have you finished work yet?'
            },
            {
                speaker: 'どちらに住みたいですか。都会ですか、村ですか。',
                reading: 'どちらにすみたいですか。とかいですか、むらですか。',
                options: ['自然が美しい村に住もうと思っています。', '試験を受けます。', '結婚式です。', '本社です。'],
                optReadings: ['しぜんがうつくしいむらにすもうとおもっています。', 'しけんをうけます。', 'けっこんしきです。', 'ほんしゃです。'],
                optEn: ['I’m thinking of living in a village with beautiful nature.', 'I’ll take the exam.', 'It’s a wedding.', 'It’s the head office.'],
                answer: 0,
                en: 'Where would you like to live — a big city or a village?'
            },
            {
                speaker: '来月、試験を受けるんですね。頑張ってください！',
                reading: 'らいげつ、しけんをうけるんですね。がんばってください！',
                options: ['ありがとうございます！毎日勉強するつもりです。', '温泉へ行きました。', 'お先にどうぞ。', '残っています。'],
                optReadings: ['ありがとうございます！まいにちべんきょうするつもりです。', 'おんせんへいきました。', 'おさきにどうぞ。', 'のこっています。'],
                optEn: ['Thank you! I intend to study every day.', 'I went to a hot spring.', 'Please go ahead.', 'It’s remaining.'],
                answer: 0,
                en: 'You’re taking the exam next month, right? Do your best!'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '連休は家族と山の温泉へ行こうと思っています。',
                reading: 'れんきゅうはかぞくとやまのおんせんへいこうとおもっています。',
                en: 'I’m thinking of going to a mountain hot spring with my family on the long weekend.',
                question: 'Where is the speaker thinking of going?',
                options: ['A mountain hot spring with family', 'A zoo with coworkers', 'The head office in Osaka', 'An exhibition at a church'],
                answer: 0,
                explain: '山の温泉へ行こうと思っています = thinking of going to mountain hot spring.'
            },
            {
                role: 'B',
                jp: '国へ帰っても、日本語をずっと続けるつもりです。',
                reading: 'くにへかえっても、にほんごをずっとつづけるつもりです。',
                en: 'Even after returning home, I intend to keep continuing Japanese.',
                question: 'What does the speaker intend to do?',
                options: ['Keep studying Japanese back home', 'Quit Japanese after graduating', 'Work at a movie theater', 'Move to Tokyo permanently'],
                answer: 0,
                explain: 'ずっと続けるつもりです = firmly intend to keep continuing.'
            },
            {
                role: 'A',
                jp: '七月の終わりに大阪の支店へ出張する予定です。',
                reading: 'しちがつのおわりにおおさかのしてんへしゅっちょうするよていです。',
                en: 'I’m scheduled to go on a business trip to the Osaka branch at the end of July.',
                question: 'When is the business trip scheduled?',
                options: ['At the end of July', 'Early April', 'Next weekend', 'Mid-October'],
                answer: 0,
                explain: '七月の終わり = end of July.'
            },
            {
                role: 'B',
                jp: '来年の春、大学を卒業して、大学院に入学するつもりです。',
                reading: 'らいねんのはる、だいがくをそつぎょうして、だいがくいんににゅうがくするつもりです。',
                en: 'Next spring, I intend to graduate from university and enter graduate school.',
                question: 'What will the speaker do after graduating?',
                options: ['Enter graduate school', 'Start a hot spring hotel', 'Return home immediately', 'Take a year off to travel'],
                answer: 0,
                explain: '大学院に入学するつもり = intend to enter grad school.'
            },
            {
                role: 'A',
                jp: 'この展覧会は今週の日曜日に始まりますよ。',
                reading: 'このてんらんかいはこんしゅうのにちようびにはじまりますよ。',
                en: 'This exhibition starts this Sunday!',
                question: 'When does the exhibition begin?',
                options: ['This Sunday', 'Next Friday', 'Yesterday morning', 'End of the month'],
                answer: 0,
                explain: '今週の日曜日に始まります = starts this Sunday.'
            },
            {
                role: 'B',
                jp: '月に二回ほど、近くの映画館へ行っています。',
                reading: 'つきににかいほど、ちかくのえいがかんへいっています。',
                en: 'About twice a month, I go to the nearby movie theater.',
                question: 'How often does the speaker go to the cinema?',
                options: ['About twice a month', 'Every single day', 'Once a year', 'Twice a week'],
                answer: 0,
                explain: '月に二回ほど = about twice per month.'
            },
            {
                role: 'A',
                jp: '明日は友達の結婚式に出席する予定です。',
                reading: 'あしたはともだちのけっこんしきにしゅっせきするよていです。',
                en: 'Tomorrow I’m scheduled to attend a friend’s wedding ceremony.',
                question: 'What event is the speaker attending tomorrow?',
                options: ['A friend’s wedding ceremony', 'A branch meeting', 'A Japanese exam', 'An art exhibition'],
                answer: 0,
                explain: '友達の結婚式 = friend’s wedding.'
            },
            {
                role: 'B',
                jp: 'まだ仕事が残っているので、あと十分ほど休憩してから続けます。',
                reading: 'まだしごとがのこっているので、あとじゅっぷんほどきゅうけいしてからつづけます。',
                en: 'Work is still left, so I’ll rest for about 10 minutes and then continue.',
                question: 'What will the speaker do for 10 minutes?',
                options: ['Take a break before continuing', 'Call the head office', 'Close the movie theater', 'Write a short essay'],
                answer: 0,
                explain: '十分ほど休憩してから = after resting ~10 minutes.'
            },
            {
                role: 'A',
                jp: '都会より自然が美しい村に住もうと思っています。',
                reading: 'とかいよりしぜんがうつくしいむらにすもうとおもっています。',
                en: 'Rather than a big city, I’m thinking of living in a village with beautiful nature.',
                question: 'Where would the speaker prefer to live?',
                options: ['A village with beautiful nature', 'A busy downtown city', 'Near the head office', 'Beside the airport'],
                answer: 0,
                explain: '自然が美しい村 = village with beautiful nature.'
            },
            {
                role: 'B',
                jp: '世界中からたくさんのお客さんが集まっています。',
                reading: 'せかいじゅうからたくさんのおきゃくさんがあつまっています。',
                en: 'Many guests are gathering from all over the world.',
                question: 'Where are the guests coming from?',
                options: ['All over the world', 'Only from the village', 'From the branch office', 'From graduate school'],
                answer: 0,
                explain: '世界中から = from all over the world.'
            }
        ],

        // 12 Writing rounds interleaved (6 STRICT N4 Kanji + 6 Active-Recall Type)
        writing: [
            { mode: 'draw', level: 'n4', jp: '始', reading: 'はじ・まる / し', en: 'begin / start (始まります)', hint: 'N4 kanji — 女 + 台' },
            { mode: 'type', jp: 'つもりです', reading: 'つもりです', en: 'intend to (~)', hint: 'Firm personal plan', accept: ['つもりです', 'tsumoridesu', 'つもり', 'tsumori'] },
            { mode: 'draw', level: 'n4', jp: '終', reading: 'お・わる / しゅう', en: 'end / finish (終わり)', hint: 'N4 kanji — 糸 + 冬' },
            { mode: 'type', jp: '予定です', reading: 'よていです', en: 'scheduled to (~)', hint: 'Fixed schedule grammar', accept: ['予定です', '予定', 'よていです', 'よてい', 'yoteidesu', 'yotei'] },
            { mode: 'draw', level: 'n4', jp: '院', reading: 'いん', en: 'institution (大学院・病院)', hint: 'N4 kanji — 阝 + 完' },
            { mode: 'type', jp: '続けます', reading: 'つづけます', en: 'continue (polite ます-form)', hint: 'Hiragana or romaji', accept: ['続けます', '続ける', 'つづけます', 'つづける', 'tsuzukemasu', 'tsuzukeru'] },
            { mode: 'draw', level: 'n4', jp: '旅', reading: 'たび / りょ', en: 'trip / travel (旅行)', hint: 'N4 kanji — 方 + 𠂉 + bottom' },
            { mode: 'type', jp: '受けます', reading: 'うけます', en: 'take an exam (polite ます-form)', hint: 'Hiragana or romaji', accept: ['受けます', '受ける', 'うけます', 'うける', 'ukemasu', 'ukeru'] },
            { mode: 'draw', level: 'n4', jp: '考', reading: 'かんが・える / こう', en: 'think / consider (考え)', hint: 'N4 kanji — 耂 + 丂' },
            { mode: 'type', jp: '温泉', reading: 'おんせん', en: 'hot spring', hint: 'Hiragana or romaji', accept: ['温泉', 'おんせん', 'onsen'] },
            { mode: 'draw', level: 'n4', jp: '動', reading: 'うご・く / どう', en: 'move (動物園)', hint: 'N4 kanji — 重 + 力' },
            { mode: 'type', jp: '連休', reading: 'れんきゅう', en: 'consecutive holidays / long weekend', hint: 'Hiragana or romaji', accept: ['連休', 'れんきゅう', 'renkyuu', 'renkyu'] }
        ]
    }
};
