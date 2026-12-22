/**
 * JLPT N4 Structured Lesson — Lesson 33 (第33課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 50 Kotoba (ALL Minna no Nihongo II Lesson 33 verbs with ます + dict + group, signs/rules, safety/emergency, messages & expressions)
 *  - 6 Grammar Patterns (Imperative 命令形 G1/G2/G3 table, Prohibitive 禁止形 Vる+な, 〜という意味です / 〜と書いてあります / 〜と読みます, 〜と言っていました, 〜と伝えていただけませんか, Politeness scale & signs)
 *  - 8 Example Sentences (Reibun)
 *  - Full Kaiwa (Dialogue — 伝えていただけませんか / Phone message & safety rules)
 *  - Full Renshuu A / B / C + Japanese Signs & Meanings Reference Card
 *  - Rich Game Pack: Particles, Sentence Builder, Roleplay (with optEn!), Listening (with English!), and STRICT N5/N4 Kanji Writing + Typing!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[33] = {
    id: 33,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Commands, Signs & Messages',
    titleJp: '命令形・禁止形・意味',
    summary: 'Complete Lesson 33: Imperative (命令形), Prohibitive (禁止形 〜な), meanings & signs (〜という意味です), reporting (〜と言っていました), passing messages (〜と伝えていただけませんか), all kotoba, Renshuu A/B/C, listening & N5/N4 kanji writing.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '逃げます', reading: 'にげます', en: 'run away / escape', pos: 'verb', polite: '逃げます', dict: '逃げる (にげる) · G2 int.' },
        { cat: 'Verbs', jp: '騒ぎます', reading: 'さわぎます', en: 'make a noise / fuss', pos: 'verb', polite: '騒ぎます', dict: '騒ぐ (さわぐ) · G1 int.' },
        { cat: 'Verbs', jp: 'あきらめます', reading: 'あきらめます', en: 'give up', pos: 'verb', polite: 'あきらめます', dict: 'あきらめる · G2 tr.' },
        { cat: 'Verbs', jp: '投げます', reading: 'なげます', en: 'throw', pos: 'verb', polite: '投げます', dict: '投げる (なげる) · G2 tr.' },
        { cat: 'Verbs', jp: '守ります', reading: 'まもります', en: 'obey / follow (rules) / protect', pos: 'verb', polite: '守ります', dict: '守る (まもる) · G1 tr.' },
        { cat: 'Verbs', jp: '上げます', reading: 'あげます', en: 'raise / lift up', pos: 'verb', polite: '上げます', dict: '上げる (あげる) · G2 tr.' },
        { cat: 'Verbs', jp: '下げます', reading: 'さげます', en: 'lower / turn down', pos: 'verb', polite: '下げます', dict: '下げる (さげる) · G2 tr.' },
        { cat: 'Verbs', jp: '伝えます', reading: 'つたえます', en: 'pass on (a message) / convey', pos: 'verb', polite: '伝えます', dict: '伝える (つたえる) · G2 tr.' },
        { cat: 'Verbs', jp: '注意します', reading: 'ちゅういします', en: 'be careful / watch out for', pos: 'verb', polite: '注意します', dict: '注意する · G3' },
        { cat: 'Verbs', jp: '外します', reading: 'はずします', en: 'step away (from one’s desk)', pos: 'verb', polite: '外します', dict: '外す (はずす) · G1 tr.' },
        { cat: 'Verbs', jp: 'リサイクルします', reading: 'りさいくるします', en: 'recycle', pos: 'verb', polite: 'リサイクルします', dict: 'リサイクルする · G3' },
        { cat: 'Verbs', jp: '駐車します', reading: 'ちゅうしゃします', en: 'park (a car)', pos: 'verb', polite: '駐車します', dict: '駐車する · G3' },
        { cat: 'Verbs', jp: '触ります', reading: 'さわります', en: 'touch', pos: 'verb', polite: '触ります', dict: '触る (さわる) · G1' },
        { cat: 'Verbs', jp: '歩きます', reading: 'あるきます', en: 'walk', pos: 'verb', polite: '歩きます', dict: '歩く (あるく) · G1' },

        // ===== Signs, Rules & Prohibitions =====
        { cat: 'Signs & Rules', jp: '立入禁止', reading: 'たちいりきんし', en: 'Keep Out / No Entry', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '使用禁止', reading: 'しようきんし', en: 'Do Not Use / Out of Service', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '駐車禁止', reading: 'ちゅうしゃきんし', en: 'No Parking', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '非常口', reading: 'ひじょうぐち', en: 'emergency exit', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '入口', reading: 'いりぐち', en: 'entrance', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '出口', reading: 'でぐち', en: 'exit', pos: 'noun' },
        { cat: 'Signs & Rules', jp: 'マーク', reading: 'まーく', en: 'mark / symbol', pos: 'noun' },
        { cat: 'Signs & Rules', jp: 'ボール', reading: 'ぼーる', en: 'ball', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '洗濯機', reading: 'せんたくき', en: 'washing machine', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '規則', reading: 'きそく', en: 'rule / regulation', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '意味', reading: 'いみ', en: 'meaning', pos: 'noun' },
        { cat: 'Signs & Rules', jp: '止まれ', reading: 'とまれ', en: 'STOP (road sign imperative)', pos: 'phrase' },
        { cat: 'Signs & Rules', jp: '入るな', reading: 'はいるな', en: 'Do not enter! (prohibitive)', pos: 'phrase' },
        { cat: 'Signs & Rules', jp: 'だめ', reading: 'だめ', en: 'no good / not allowed', pos: 'な-adj' },

        // ===== Workplace, Safety & Messages =====
        { cat: 'Safety & Office', jp: '席', reading: 'せき', en: 'seat', pos: 'noun' },
        { cat: 'Safety & Office', jp: 'ファイト', reading: 'ふぁいと', en: 'Go for it! / Fight!', pos: 'noun' },
        { cat: 'Safety & Office', jp: '警察', reading: 'けいさつ', en: 'police', pos: 'noun' },
        { cat: 'Safety & Office', jp: '罰金', reading: 'ばっきん', en: 'fine / penalty', pos: 'noun' },
        { cat: 'Safety & Office', jp: '電報', reading: 'でんぽう', en: 'telegram', pos: 'noun' },
        { cat: 'Safety & Office', jp: '人々', reading: 'ひとびと', en: 'people', pos: 'noun' },
        { cat: 'Safety & Office', jp: '急用', reading: 'きゅうよう', en: 'urgent business', pos: 'noun' },
        { cat: 'Safety & Office', jp: '打ち合わせ', reading: 'うちあわせ', en: 'preliminary meeting', pos: 'noun' },
        { cat: 'Safety & Office', jp: '連絡先', reading: 'れんらくさき', en: 'contact info', pos: 'noun' },
        { cat: 'Safety & Office', jp: '伝言', reading: 'でんごん', en: 'message', pos: 'noun' },
        { cat: 'Safety & Office', jp: '運転注意', reading: 'うんてんちゅうい', en: 'Drive carefully', pos: 'phrase' },
        { cat: 'Safety & Office', jp: '地震注意', reading: 'じしんちゅうい', en: 'Earthquake caution', pos: 'phrase' },

        // ===== Expressions & Phrases =====
        { cat: 'Expressions', jp: '同じ', reading: 'おなじ', en: 'same / identical', pos: 'noun/mod' },
        { cat: 'Expressions', jp: '〜と言っていました', reading: '〜といっていました', en: '(someone) said that ~', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜という意味です', reading: '〜といういみです', en: 'it means ~', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜と書いてあります', reading: '〜とかいてあります', en: 'it says ~ (written)', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜と読みます', reading: '〜とよみます', en: 'it is read as ~', pos: 'grammar' },
        { cat: 'Expressions', jp: '席を外しています', reading: 'せきをはずしています', en: 'has stepped away from the desk', pos: 'phrase' },
        { cat: 'Expressions', jp: 'すぐ戻ります', reading: 'すぐもどります', en: 'will be right back', pos: 'phrase' },
        { cat: 'Expressions', jp: 'あとで', reading: 'あとで', en: 'later / afterwards', pos: 'adverb' },
        { cat: 'Expressions', jp: '頑張れ', reading: 'がんばれ', en: 'Do your best! (cheering)', pos: 'phrase' },
        { cat: 'Expressions', jp: 'お先に', reading: 'おさきに', en: 'excuse me for leaving first', pos: 'phrase' }
    ],

    grammar: [
        {
            pattern: 'Imperative Form (命令形 — Commands)',
            meaning: 'Strong direct command: "Do ~!"',
            formula: 'G1: う-row → え-row   ｜   G2: る → ろ   ｜   G3: しろ / 来い (こい)',
            note: 'Too blunt for everyday polite requests! Mainly used in emergencies (逃げろ！), traffic signs (止まれ), sports cheering (頑張れ！), quoting rules, or between close male friends.',
            table: [
                { type: 'Group 1', plain: '書く→書け · 止まる→止まれ · 走る→走れ', form: 'え-row' },
                { type: 'Group 2', plain: '食べる→食べろ · 逃げる→逃げろ · 見る→見ろ', form: '〜ろ' },
                { type: 'Group 3', plain: 'する→しろ · 来る→来い (こい)', form: 'irregular' }
            ],
            examples: [
                { jp: '早く逃げろ！', reading: 'はやくにげろ！', en: 'Run away quickly! (emergency)' },
                { jp: '頑張れ！あきらめるな！', reading: 'がんばれ！あきらめるな！', en: 'Go for it! Don’t give up! (cheering)' }
            ]
        },
        {
            pattern: 'Prohibitive Form (禁止形 — Bans)',
            meaning: 'Strong prohibition: "Do NOT ~!"',
            formula: '[Dictionary Form] + な   (ALL verb groups!)',
            note: 'Simply attach な to the dictionary form of ANY verb (e.g. 入るな, 触るな, 投げるな, するな, 来るな). Never drop る for Group 2!',
            examples: [
                { jp: 'ここに入るな！', reading: 'ここにはいるな！', en: 'Do not enter here!' },
                { jp: 'この機械に触るな。', reading: 'このきかいにさわるな。', en: 'Don’t touch this machine.' },
                { jp: '夜、ここで騒ぐな。', reading: 'よる、ここでさわぐな。', en: 'Don’t make noise here at night.' }
            ]
        },
        {
            pattern: '〜と 書いてあります / 〜と 読みます / 〜という意味です',
            meaning: 'Ask or explain signs, kanji readings, and meanings',
            formula: '「X」は 「Y」と 読みます   ｜   「Y」と いう 意味です',
            note: 'Essential for reading signs in Japan! Quote the sign text with 「…」 + と before 書いてあります / 読みます / いう意味です.',
            examples: [
                { jp: 'あのマークは「立入禁止」と読みます。', reading: 'あのまーくは「たちいりきんし」とよみます。', en: 'That sign is read as “tachiiri kinshi”.' },
                { jp: '「立入禁止」は「入るな」という意味です。', reading: '「たちいりきんし」は「はいるな」といういみです。', en: '“Keep Out” means “do not enter”.' },
                { jp: 'ここに「駐車禁止」と書いてあります。', reading: 'ここに「ちゅうしゃきんし」とかいてあります。', en: 'It says “No Parking” here.' }
            ]
        },
        {
            pattern: '〜と 言っていました (Reporting Speech)',
            meaning: 'Report what someone said earlier',
            formula: '[Person] は [Plain quote] と 言っていました',
            note: 'Used to relay a message or statement someone told you earlier! (e.g. 田中さんは明日休むと言っていました).',
            examples: [
                { jp: '田中さんは少し遅れると言っていました。', reading: 'たなかさんはすこしおくれるといっていました。', en: 'Mr. Tanaka said he will be a little late.' },
                { jp: '先生は規則を守れと言っていました。', reading: 'せんせいはきそくをまもれといっていました。', en: 'The teacher said to obey the rules.' }
            ]
        },
        {
            pattern: '〜と 伝えていただけませんか (Passing a Message)',
            meaning: 'Politely ask someone to pass on a message',
            formula: '[Person] に [Plain quote] と 伝えていただけませんか',
            note: 'Super common on phone calls at Japanese offices! Use に for the recipient of the message.',
            examples: [
                { jp: '課長に、明日九時に来ると伝えていただけませんか。', reading: 'かちょうに、あしたくじにくるとつたえていただけませんか。', en: 'Could you please tell the section manager I’ll come at 9 tomorrow?' },
                { jp: '「すぐ戻ります」と伝えてください。', reading: '「すぐもどります」とつたえてください。', en: 'Please tell them “I’ll be right back.”' }
            ]
        },
        {
            pattern: 'Politeness Scale & Key L33 Particles',
            meaning: 'Command vs polite request · に注意する / を守る / を外す',
            formula: 'するな (ban) < しないで (casual) < しないでください (polite)',
            note: 'Use 〜てください / 〜ないでください in daily life! Watch L33 particles: 車に注意する (watch out for), 規則を守る (follow rules), 席を外す (step away from desk).',
            examples: [
                { jp: '車に注意して歩いてください。', reading: 'くるまにちゅういしてあるいてください。', en: 'Please walk carefully watching out for cars.' },
                { jp: '山田さんは今、席を外しています。', reading: 'やまださんはいま、せきをはずしています。', en: 'Ms. Yamada has stepped away from her desk right now.' }
            ]
        }
    ],

    sentences: [
        { jp: 'あのマークは「駐車禁止」という意味です。', reading: 'あのまーくは「ちゅうしゃきんし」といういみです。', en: 'That symbol means “No Parking”.' },
        { jp: '「使用禁止」は「使うな」という意味です。', reading: '「しようきんし」は「つかうな」といういみです。', en: '“Do Not Use” means “don’t use it”.' },
        { jp: '規則を守らないと、罰金を取られます。', reading: 'きそくをまもらないと、ばっきんをとられます。', en: 'If you don’t obey the rules, you’ll be fined.' },
        { jp: '高橋さんはすぐ戻ると言っていました。', reading: 'たかはしさんはすぐもどるといっていました。', en: 'Mr. Takahashi said he’ll be right back.' },
        { jp: '課長に、明日の打ち合わせは三時からだと伝えていただけませんか。', reading: 'かちょうに、あしたのうちあわせはさんじからだとつたえていただけませんか。', en: 'Could you tell the manager tomorrow’s meeting is from 3 o’clock?' },
        { jp: '非常口の近くには物を置かないでください。', reading: 'ひじょうぐちのちかくにはものをおかないでください。', en: 'Please don’t put things near the emergency exit.' },
        { jp: 'あきらめるな！最後まで頑張れ！', reading: 'あきらめるな！さいごまでがんばれ！', en: 'Don’t give up! Do your best until the end!' },
        { jp: 'ここは立入禁止と書いてありますよ。', reading: 'ここはたちいりきんしとかいてありますよ。', en: 'It says “Keep Out” here!' }
    ],

    dialogue: {
        title: 'Kaiwa: Passing a Phone Message (伝えていただけませんか)',
        lines: [
            { speaker: 'A', jp: 'もしもし、佐藤です。鈴木さんをお願いします。', reading: 'もしもし、さとうです。すずきさんをおねがいします。', en: 'Hello, this is Sato. May I speak with Ms. Suzuki?' },
            { speaker: 'B', jp: '申し訳ありません。鈴木は今、席を外しています。', reading: 'もうしわけありません。すずきはいま、せきをはずしています。', en: 'I’m very sorry. Suzuki has stepped away from her desk right now.' },
            { speaker: 'A', jp: 'そうですか。いつごろ戻りますか。', reading: 'そうですか。いつごろもどりますか。', en: 'I see. About when will she be back?' },
            { speaker: 'B', jp: '三十分ほどで戻ると言っていました。', reading: 'さんじゅっぷんほどでもどるといっていました。', en: 'She said she’ll be back in about 30 minutes.' },
            { speaker: 'A', jp: 'わかりました。じゃあ、伝言をお願いできますか。', reading: 'わかりました。じゃあ、でんごんをおねがいできますか。', en: 'Understood. Then could I leave a message?' },
            { speaker: 'B', jp: 'はい、どうぞ。', reading: 'はい、どうぞ。', en: 'Yes, go ahead.' },
            { speaker: 'A', jp: '明日の打ち合わせの入口が変わりました。東の出口から入ってくださいと伝えていただけませんか。', reading: 'あしたのうちあわせのいりぐちがかわりました。ひがしのでぐちからはいってくださいとつたえていただけませんか。', en: 'The entrance for tomorrow’s meeting changed. Could you tell her to enter from the east exit?' },
            { speaker: 'B', jp: 'はい、東の出口から入ることですね。承知しました。', reading: 'はい、ひがしのでぐちからはいることですね。しょうちしました。', en: 'Yes, entering from the east exit. Understood.' },
            { speaker: 'A', jp: 'あ、それと駐車場の近くは駐車禁止なので、注意してくださいと伝えてください。', reading: 'あ、それとちゅうしゃじょうのちかくはちゅうしゃきんしなので、ちゅういしてくださいとつたえてください。', en: 'Oh, and please also tell her to be careful since near the parking lot is No Parking.' },
            { speaker: 'B', jp: 'はい、必ず伝えます。お電話ありがとうございました。', reading: 'はい、かならずつたえます。おでんわありがとうございました。', en: 'Yes, I’ll be sure to pass that on. Thank you for calling!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · Imperative (命令形) & Prohibitive (禁止形)', items: [
                { jp: '急げ！ / 急ぐな！', reading: 'いそげ！ / いそぐな！', en: 'Hurry! / Don’t hurry!' },
                { jp: '食べろ！ / 食べるな！', reading: 'たべろ！ / たべるな！', en: 'Eat! / Don’t eat!' },
                { jp: 'しろ！ / するな！', reading: 'しろ！ / するな！', en: 'Do it! / Don’t do it!' },
                { jp: '来い！ / 来るな！', reading: 'こい！ / くるな！', en: 'Come! / Don’t come!' }
            ]},
            { title: 'A-2 · Signs & Meanings (〜という意味です)', items: [
                { jp: '「立入禁止」は「入るな」という意味です。', reading: '「たちいりきんし」は「はいるな」といういみです。', en: '“Keep Out” means “do not enter”.' },
                { jp: '「使用禁止」は「使うな」という意味です。', reading: '「しようきんし」は「つかうな」といういみです。', en: '“Do Not Use” means “don’t use”.' },
                { jp: '「止まれ」は「止まってください」という意味です。', reading: '「とまれ」は「とまってください」といういみです。', en: '“STOP” means “please stop”.' }
            ]},
            { title: 'A-3 · Reporting & Passing Messages', items: [
                { jp: '田中さんは明日来ないと言っていました。', reading: 'たなかさんはあしたこないといっていました。', en: 'Mr. Tanaka said he isn’t coming tomorrow.' },
                { jp: '課長に、すぐ電話すると伝えていただけませんか。', reading: 'かちょうに、すぐでんわするとつたえていただけませんか。', en: 'Could you tell the manager I’ll call right away?' }
            ]}
        ],
        b: [
            { jp: 'あの漢字は何と読みますか。— 「非常口」と読みます。', reading: 'あのかんじはなんとよみますか。— 「ひじょうぐち」とよみます。', en: 'How do you read that kanji? — It’s read “hijōguchi” (emergency exit).' },
            { jp: 'このマークはどういう意味ですか。— リサイクルできるという意味です。', reading: 'このまーくはどういういみですか。— りさいくるできるといういみです。', en: 'What does this mark mean? — It means it can be recycled.' },
            { jp: 'ここにごみを投げると、罰金を取られますよ。', reading: 'ここにごみをなげると、ばっきんをとられますよ。', en: 'If you throw trash here, you’ll be fined!' },
            { jp: '夜、部屋で騒がないでください。', reading: 'よる、へやでさわがないでください。', en: 'Please don’t make noise in the room at night.' },
            { jp: '警察が「車に注意しろ」と言っていました。', reading: 'けいさつが「くるまにちゅういしろ」といっていました。', en: 'The police told us “Watch out for cars!”' },
            { jp: '山田さんは急用で早く帰ると言っていました。', reading: 'やまださんはきゅうようではやくかえるといっていました。', en: 'Ms. Yamada said she’s going home early on urgent business.' },
            { jp: 'ボールを壁に投げないでください。', reading: 'ぼーるをかべになげないでください。', en: 'Please don’t throw the ball at the wall.' },
            { jp: '洗濯機の使い方の規則を守ってください。', reading: 'せんたくきのつかいかたのきそくをまもってください。', en: 'Please follow the rules for using the washing machine.' }
        ],
        c: [
            {
                title: 'C-1 · Asking About a Sign',
                lines: [
                    { speaker: 'A', jp: 'すみません、あそこに何と書いてありますか。', reading: 'すみません、あそこになんとかいてありますか。', en: 'Excuse me, what does it say over there?' },
                    { speaker: 'B', jp: '「駐車禁止」と書いてあります。車を止めるなという意味です。', reading: '「ちゅうしゃきんし」とかいてあります。くるまをとめるなといういみです。', en: 'It says “No Parking”. It means don’t park cars.' }
                ]
            },
            {
                title: 'C-2 · Office Message',
                lines: [
                    { speaker: 'A', jp: '鈴木さんは今、席を外しています。', reading: 'すずきさんはいま、せきをはずしています。', en: 'Ms. Suzuki is away from her desk right now.' },
                    { speaker: 'B', jp: 'じゃあ、「あとでまた電話します」と伝えていただけませんか。', reading: 'じゃあ、「あとでまたでんわします」とつたえていただけませんか。', en: 'Then could you tell her “I’ll call again later”?' }
                ]
            },
            {
                title: 'C-3 · Cheering at Sports',
                lines: [
                    { speaker: 'A', jp: 'もうダメかもしれません…。', reading: 'もうだめかもしれません…。', en: 'It might be hopeless…' },
                    { speaker: 'B', jp: 'あきらめるな！最後まで頑張れ！', reading: 'あきらめるな！さいごまでがんばれ！', en: 'Don’t give up! Do your best to the end!' }
                ]
            }
        ],
        culture: {
            title: 'Reference: Common Japanese Signs',
            items: [
                { icon: '⛔', jp: '立入禁止', reading: 'たちいりきんし', en: 'Keep Out / No Entry (入るな)' },
                { icon: '🚫', jp: '駐車禁止', reading: 'ちゅうしゃきんし', en: 'No Parking (止めるな)' },
                { icon: '⚠️', jp: '使用禁止', reading: 'しようきんし', en: 'Out of Service / Do Not Use (使うな)' },
                { icon: '🏃', jp: '非常口', reading: 'ひじょうぐち', en: 'Emergency Exit (green running figure)' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 14 Particle & Grammar Form Catcher prompts
        particles: [
            { before: 'ここ', beforeR: 'ここ', after: '入るな！', afterR: 'はいるな！', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Do not enter here!', explain: '入る takes に for the destination entered.' },
            { before: 'この漢字は何', beforeR: 'このかんじはなん', after: '読みますか。', afterR: 'よみますか。', answer: 'と', options: ['と', 'を', 'に', 'で'], en: 'How do you read this kanji?', explain: 'Quote readings with と before 読みます!' },
            { before: 'そこに「駐車禁止」', beforeR: 'そこに「ちゅうしゃきんし」', after: '書いてあります。', afterR: 'かいてあります。', answer: 'と', options: ['と', 'が', 'を', 'に'], en: 'It says “No Parking” there.', explain: 'Quote written text with と before 書いてあります.' },
            { before: '田中さんは明日休む', beforeR: 'たなかさんはあしたやすむ', after: '言っていました。', afterR: 'いっていました。', answer: 'と', options: ['と', 'を', 'が', 'に'], en: 'Mr. Tanaka said he’s off tomorrow.', explain: 'Indirect speech uses と before 言っていました.' },
            { before: '課長', beforeR: 'かちょう', after: 'すぐ戻ると伝えてください。', afterR: 'すぐもどるとつたえてください。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please tell the manager I’ll be right back.', explain: '伝える takes に for the recipient of the message.' },
            { before: '車', beforeR: 'くるま', after: '注意してください。', afterR: 'ちゅういしてください。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please watch out for cars.', explain: '注意する takes に for what to watch out for.' },
            { before: '規則', beforeR: 'きそく', after: '守ってください。', afterR: 'まもってください。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'Please obey the rules.', explain: '守る takes を for the rule obeyed.' },
            { before: '鈴木さんは席', beforeR: 'すずきさんはせき', after: '外しています。', afterR: 'はずしています。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'Ms. Suzuki stepped away from her desk.', explain: 'Fixed phrase: 席を外しています.' },
            { before: '「立入禁止」は入る', beforeR: '「たちいりきんし」ははいる', after: 'という意味です。', afterR: 'といういみです。', answer: 'な', options: ['な', 'ね', 'よ', 'か'], en: '“Keep Out” means “do not enter”.', explain: 'Dictionary form + な = prohibitive “don’t!”' },
            { before: 'この機械', beforeR: 'このきかい', after: '触るな！', afterR: 'さわるな！', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Don’t touch this machine!', explain: '触る takes に for the object touched.' },
            { before: 'ボールを壁', beforeR: 'ぼーるをかべ', after: '投げないでください。', afterR: 'なげないでください。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please don’t throw the ball at the wall.', explain: 'に marks the target of throwing.' },
            { before: '東の出口', beforeR: 'ひがしのでぐち', after: '入ってください。', afterR: 'はいってください。', answer: 'から', options: ['から', 'を', 'が', 'に'], en: 'Please enter from the east exit.', explain: 'から marks the doorway you pass through.' },
            { before: '夜ここで騒ぐ', beforeR: 'よるここでさわぐ', after: '！', afterR: '！', answer: 'な', options: ['な', 'ろ', 'よ', 'か'], en: 'Don’t make noise here at night!', explain: '騒ぐ (dictionary form) + な.' },
            { before: '「頑張れ」', beforeR: '「がんばれ」', after: '「頑張って」という意味です。', afterR: '「がんばって」といういみです。', answer: 'は', options: ['は', 'を', 'に', 'で'], en: '“Ganbare” means “Do your best”.', explain: 'は marks the word being defined.' }
        ],

        // 14 Sentence Builder prompts (English shown after answer!)
        sentences: [
            { en: '“Keep Out” means “do not enter”.', tokens: ['「立入禁止」は', '「入るな」', 'という', '意味です'], readings: ['「たちいりきんし」は', '「はいるな」', 'という', 'いみです'], full: '「立入禁止」は「入るな」という意味です。', fullR: '「たちいりきんし」は「はいるな」といういみです。' },
            { en: 'It says “No Parking” here.', tokens: ['ここに', '「駐車禁止」と', '書いて', 'あります'], readings: ['ここに', '「ちゅうしゃきんし」と', 'かいて', 'あります'], full: 'ここに「駐車禁止」と書いてあります。', fullR: 'ここに「ちゅうしゃきんし」とかいてあります。' },
            { en: 'Mr. Tanaka said he’ll be right back.', tokens: ['田中さんは', 'すぐ戻ると', '言って', 'いました'], readings: ['たなかさんは', 'すぐもどると', 'いって', 'いました'], full: '田中さんはすぐ戻ると言っていました。', fullR: 'たなかさんはすぐもどるといっていました。' },
            { en: 'Please tell him I’ll call later.', tokens: ['あとで', '電話すると', '伝えて', 'ください'], readings: ['あとで', 'でんわすると', 'つたえて', 'ください'], full: 'あとで電話すると伝えてください。', fullR: 'あとででんわするとつたえてください。' },
            { en: 'Please obey the rules.', tokens: ['規則を', '守って', 'ください'], readings: ['きそくを', 'まもって', 'ください'], full: '規則を守ってください。', fullR: 'きそくをまもってください。' },
            { en: 'Watch out for cars!', tokens: ['車に', '注意して', 'ください'], readings: ['くるまに', 'ちゅういして', 'ください'], full: '車に注意してください。', fullR: 'くるまにちゅういしてください。' },
            { en: 'Don’t give up!', tokens: ['あきらめる', 'な'], readings: ['あきらめる', 'な'], full: 'あきらめるな。', fullR: 'あきらめるな。' },
            { en: 'Do your best until the end!', tokens: ['最後まで', '頑張れ'], readings: ['さいごまで', 'がんばれ'], full: '最後まで頑張れ。', fullR: 'さいごまでがんばれ。' },
            { en: 'She is away from her desk right now.', tokens: ['今、', '席を', '外して', 'います'], readings: ['いま、', 'せきを', 'はずして', 'います'], full: '今、席を外しています。', fullR: 'いま、せきをはずしています。' },
            { en: 'How do you read that kanji?', tokens: ['あの漢字は', '何と', '読みますか'], readings: ['あのかんじは', 'なんと', 'よみますか'], full: 'あの漢字は何と読みますか。', fullR: 'あのかんじはなんとよみますか。' },
            { en: 'Don’t make noise here.', tokens: ['ここで', '騒ぐ', 'な'], readings: ['ここで', 'さわぐ', 'な'], full: 'ここで騒ぐな。', fullR: 'ここでさわぐな。' },
            { en: 'It means you can recycle it.', tokens: ['リサイクル', 'できるという', '意味です'], readings: ['りさいくる', 'できるという', 'いみです'], full: 'リサイクルできるという意味です。', fullR: 'りさいくるできるといういみです。' },
            { en: 'Run away quickly!', tokens: ['早く', '逃げろ'], readings: ['はやく', 'にげろ'], full: '早く逃げろ。', fullR: 'はやくにげろ。' },
            { en: 'What does this mark mean?', tokens: ['このマークは', 'どういう', '意味ですか'], readings: ['このまーくは', 'どういう', 'いみですか'], full: 'このマークはどういう意味ですか。', fullR: 'このまーくはどういういみですか。' }
        ],

        // 10 Roleplay Reply prompts (with optEn!)
        roleplay: [
            {
                speaker: 'あの「立入禁止」はどういう意味ですか。',
                reading: 'あの「たちいりきんし」はどういういみですか。',
                options: ['「入るな」という意味ですよ。', 'すぐ戻ります。', '罰金です。', '洗濯機です。'],
                optReadings: ['「はいるな」といういみですよ。', 'すぐもどります。', 'ばっきんです。', 'せんたくきです。'],
                optEn: ['It means “do not enter”.', 'I’ll be right back.', 'It’s a fine.', 'It’s a washing machine.'],
                answer: 0,
                en: 'What does that “Keep Out” sign mean?'
            },
            {
                speaker: '鈴木さんをお願いします。',
                reading: 'すずきさんをおねがいします。',
                options: ['すみません、今席を外しています。', 'あきらめるな！', '駐車禁止です。', '非常口です。'],
                optReadings: ['すみません、いませきをはずしています。', 'あきらめるな！', 'ちゅうしゃきんしです。', 'ひじょうぐちです。'],
                optEn: ['Sorry, she has stepped away from her desk right now.', 'Don’t give up!', 'No parking.', 'Emergency exit.'],
                answer: 0,
                en: 'May I speak with Ms. Suzuki?'
            },
            {
                speaker: 'じゃあ、「すぐ電話します」と伝えていただけませんか。',
                reading: 'じゃあ、「すぐでんわします」とつたえていただけませんか。',
                options: ['はい、必ず伝えます。', '車で来ました。', '騒ぐな！', '同じです。'],
                optReadings: ['はい、かならずつたえます。', 'くるまできました。', 'さわぐな！', 'おなじです。'],
                optEn: ['Yes, I’ll be sure to pass that on.', 'I came by car.', 'Don’t make noise!', 'It’s the same.'],
                answer: 0,
                en: 'Then could you tell her “I’ll call right away”?'
            },
            {
                speaker: 'あのマークは何と読みますか。',
                reading: 'あのまーくはなんとよみますか。',
                options: ['「非常口」と読みます。', 'いいえ、違います。', 'すぐ逃げろ！', '入口です。'],
                optReadings: ['「ひじょうぐち」とよみます。', 'いいえ、ちがいます。', 'すぐにげろ！', 'いりぐちです。'],
                optEn: ['It is read as “hijōguchi” (emergency exit).', 'No, that’s wrong.', 'Run away quickly!', 'It’s the entrance.'],
                answer: 0,
                en: 'How do you read that sign?'
            },
            {
                speaker: 'ここに車を止めてもいいですか。',
                reading: 'ここにくるまをとめてもいいですか。',
                options: ['いいえ、駐車禁止ですよ。罰金を取られます。', 'はい、頑張れ！', '伝言があります。', '急用です。'],
                optReadings: ['いいえ、ちゅうしゃきんしですよ。ばっきんをとられます。', 'はい、がんばれ！', 'でんごんがあります。', 'きゅうようです。'],
                optEn: ['No, it’s No Parking. You’ll be fined!', 'Yes, do your best!', 'There is a message.', 'It’s urgent business.'],
                answer: 0,
                en: 'May I park my car here?'
            },
            {
                speaker: '田中さんは何と言っていましたか。',
                reading: 'たなかさんはなんといっていましたか。',
                options: ['三十分ほどで戻ると言っていました。', 'ここに入るな！', '出口です。', 'だめです。'],
                optReadings: ['さんじゅっぷんほどでもどるといっていました。', 'ここにはいるな！', 'でぐちです。', 'だめです。'],
                optEn: ['He said he’ll be back in about 30 minutes.', 'Don’t enter here!', 'It’s the exit.', 'No good.'],
                answer: 0,
                en: 'What did Mr. Tanaka say?'
            },
            {
                speaker: 'もうあきらめようかな…。',
                reading: 'もうあきらめようかな…。',
                options: ['あきらめるな！最後まで頑張れ！', '席を外しています。', '規則です。', '警察です。'],
                optReadings: ['あきらめるな！さいごまでがんばれ！', 'せきをはずしています。', 'きそくです。', 'けいさつです。'],
                optEn: ['Don’t give up! Do your best to the end!', 'Away from the desk.', 'It’s a rule.', 'It’s the police.'],
                answer: 0,
                en: 'Maybe I’ll give up already…'
            },
            {
                speaker: 'あそこに何と書いてありますか。',
                reading: 'あそこになんとかいてありますか。',
                options: ['「使用禁止」と書いてあります。', 'はい、歩きます。', '電報です。', '連絡先です。'],
                optReadings: ['「しようきんし」とかいてあります。', 'はい、あるきます。', 'でんぽうです。', 'れんらくさきです。'],
                optEn: ['It says “Do Not Use”.', 'Yes, I’ll walk.', 'It’s a telegram.', 'It’s contact info.'],
                answer: 0,
                en: 'What does it say over there?'
            },
            {
                speaker: 'このごみのマークはどういう意味ですか。',
                reading: 'このごみのまーくはどういういみですか。',
                options: ['リサイクルできるという意味です。', '駐車禁止です。', '触るな！', '急用です。'],
                optReadings: ['りさいくるできるといういみです。', 'ちゅうしゃきんしです。', 'さわるな！', 'きゅうようです。'],
                optEn: ['It means it can be recycled.', 'No parking.', 'Don’t touch!', 'Urgent business.'],
                answer: 0,
                en: 'What does this trash mark mean?'
            },
            {
                speaker: '明日の打ち合わせ、何時からですか。',
                reading: 'あしたのうちあわせ、なんじからですか。',
                options: ['東の出口に九時に集合すると言っていました。', 'ここに入るな！', '警察です。', 'だめです。'],
                optReadings: ['ひがしのでぐちにきゅうじにしゅうごうするといっていました。', 'ここにはいるな！', 'けいさつです。', 'だめです。'],
                optEn: ['They said to meet at the east exit at 9 o’clock.', 'Don’t enter here!', 'It’s the police.', 'No good.'],
                answer: 0,
                en: 'What time is tomorrow’s meeting?'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '鈴木は今、席を外しています。三十分ほどで戻ると言っていました。',
                reading: 'すずきはいま、せきをはずしています。さんじゅっぷんほどでもどるといっていました。',
                en: 'Suzuki is away from her desk right now. She said she’ll be back in about 30 minutes.',
                question: 'When will Ms. Suzuki be back?',
                options: ['In about 30 minutes', 'Tomorrow morning', 'In 2 hours', 'Next week'],
                answer: 0,
                explain: '三十分ほどで戻る = back in about 30 minutes.'
            },
            {
                role: 'B',
                jp: 'あそこに「立入禁止」と書いてあります。入るなという意味です。',
                reading: 'あそこに「たちいりきんし」とかいてあります。はいるなといういみです。',
                en: 'It says “Keep Out” over there. It means do not enter.',
                question: 'What does the sign mean?',
                options: ['Do not enter', 'Free parking', 'Emergency exit', 'Quiet zone'],
                answer: 0,
                explain: '立入禁止 = 入るな (do not enter).'
            },
            {
                role: 'A',
                jp: '課長に、明日の打ち合わせは三時からだと伝えていただけませんか。',
                reading: 'かちょうに、あしたのうちあわせはさんじからだとつたえていただけませんか。',
                en: 'Could you please tell the manager tomorrow’s meeting is from 3 o’clock?',
                question: 'What time is tomorrow’s meeting?',
                options: ['From 3 o’clock', 'From 9 o’clock', 'From 1 o’clock', 'From 5 o’clock'],
                answer: 0,
                explain: '三時からだと伝えて = tell them it’s from 3 o’clock.'
            },
            {
                role: 'B',
                jp: '駐車場の近くは駐車禁止なので、止めたら罰金を取られます。',
                reading: 'ちゅうしゃじょうのちかくはちゅうしゃきんしなので、とめたらばっきんをとられます。',
                en: 'Near the parking lot is No Parking, so if you stop there you’ll be fined.',
                question: 'What happens if you park near the lot?',
                options: ['You will be fined', 'It is free for 1 hour', 'Staff will wash it', 'You get a coupon'],
                answer: 0,
                explain: '罰金を取られます = you will be charged a fine.'
            },
            {
                role: 'A',
                jp: '山田さんは急用で早く帰ると言っていました。',
                reading: 'やまださんはきゅうようではやくかえるといっていました。',
                en: 'Ms. Yamada said she is going home early because of urgent business.',
                question: 'Why did Ms. Yamada say she is leaving early?',
                options: ['Urgent business', 'She caught a cold', 'She won a prize', 'She missed lunch'],
                answer: 0,
                explain: '急用で = because of urgent business.'
            },
            {
                role: 'B',
                jp: '非常口は東の出口の隣にあります。',
                reading: 'ひじょうぐちはひがしのでぐちのとなりにあります。',
                en: 'The emergency exit is next to the east exit.',
                question: 'Where is the emergency exit?',
                options: ['Next to the east exit', 'Beside the west entrance', 'Behind the elevator', 'On the roof'],
                answer: 0,
                explain: '東の出口の隣 = next to the east exit.'
            },
            {
                role: 'A',
                jp: '夜の九時以降はここで騒がないでください。',
                reading: 'よるのくじいこうはここでさわがないでください。',
                en: 'Please don’t make noise here after 9 PM.',
                question: 'What should you not do after 9 PM?',
                options: ['Make noise here', 'Walk outside', 'Use the exit', 'Throw away cans'],
                answer: 0,
                explain: '騒がないでください = please don’t make noise.'
            },
            {
                role: 'B',
                jp: 'このマークはリサイクルできるという意味です。',
                reading: 'このまーくはりさいくるできるといういみです。',
                en: 'This mark means it can be recycled.',
                question: 'What does the mark indicate?',
                options: ['It can be recycled', 'It is broken', 'It is dangerous', 'Do not touch'],
                answer: 0,
                explain: 'リサイクルできるという意味 = means recyclable.'
            },
            {
                role: 'A',
                jp: '車に注意して、右の道を歩いてください。',
                reading: 'くるまにちゅういして、みぎのみちをあるいてください。',
                en: 'Watch out for cars and walk on the right road.',
                question: 'What advice does the speaker give?',
                options: ['Watch for cars; walk on the right', 'Run across quickly', 'Park on the left', 'Use the washing machine'],
                answer: 0,
                explain: '車に注意して = watching out for cars.'
            },
            {
                role: 'B',
                jp: '「使用禁止」は「壊れているから使うな」という意味です。',
                reading: '「しようきんし」は「こわれているからつかうな」といういみです。',
                en: '“Do Not Use” means “don’t use it because it’s broken”.',
                question: 'Why shouldn’t you use it?',
                options: ['It is broken', 'It is too expensive', 'It is reserved', 'It is noisy'],
                answer: 0,
                explain: '壊れているから使うな = don’t use because broken.'
            }
        ],

        // 12 Writing rounds interleaved (6 STRICT N5/N4 Canvas Kanji + 6 Active-Recall Type)
        writing: [
            { mode: 'draw', level: 'n5', jp: '立', reading: 'た・つ / りつ', en: 'stand (立入禁止)', hint: 'N5 kanji — 5 strokes!' },
            { mode: 'type', jp: 'という意味です', reading: 'といういみです', en: 'it means (~)', hint: 'Definition pattern', accept: ['という意味です', 'といういみです', 'toiuimidesu'] },
            { mode: 'draw', level: 'n5', jp: '入', reading: 'はい・る / にゅう', en: 'enter (入口・立入禁止)', hint: 'N5 kanji — 2 strokes!' },
            { mode: 'type', jp: '言っていました', reading: 'いっていました', en: '(someone) said that (~)', hint: 'Reporting speech', accept: ['言っていました', 'いっていました', 'itteimashita'] },
            { mode: 'draw', level: 'n5', jp: '出', reading: 'で・る / しゅつ', en: 'exit / go out (出口)', hint: 'N5 kanji — 5 strokes!' },
            { mode: 'type', jp: '伝えます', reading: 'つたえます', en: 'pass on a message / convey', hint: 'Hiragana or romaji', accept: ['伝えます', '伝える', 'つたえます', 'つたえる', 'tsutaemasu', 'tsutaeru'] },
            { mode: 'draw', level: 'n5', jp: '口', reading: 'くち / こう', en: 'mouth / opening (入口・出口)', hint: 'N5 kanji — 3 strokes!' },
            { mode: 'type', jp: '守ります', reading: 'まもります', en: 'obey / follow (rules)', hint: 'Hiragana or romaji', accept: ['守ります', '守る', 'まもります', 'まもる', 'mamorimasu', 'mamoru'] },
            { mode: 'draw', level: 'n5', jp: '止', reading: 'と・まる / し', en: 'stop (止まれ)', hint: 'N5 kanji — road sign!' },
            { mode: 'type', jp: '注意します', reading: 'ちゅういします', en: 'be careful / watch out', hint: 'Hiragana or romaji', accept: ['注意します', '注意する', 'ちゅういします', 'ちゅういする', 'chuuishimasu', 'chuishimasu'] },
            { mode: 'draw', level: 'n4', jp: '歩', reading: 'ある・く / ほ', en: 'walk (歩きます)', hint: 'N4 kanji — 止 + 少' },
            { mode: 'type', jp: 'だめ', reading: 'だめ', en: 'no good / not allowed', hint: 'Common refusal word', accept: ['だめ', 'dame', 'ダメ'] }
        ]
    }
};
