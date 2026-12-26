/**
 * JLPT N5 Structured Lessons — Step 1 MVP (Lessons 1–5)
 * Mirrors the proven functional grammar progression of Elementary Japanese (L1–L5)
 * using 100% original vocabulary groupings, examples, dialogues, and quizzes.
 *
 * Conventions:
 *  - Verbs include BOTH `polite` (ます-form) and `dict` (dictionary form) side-by-side!
 *  - Every lesson includes 16 mixed quiz questions (`answer` is 0-indexed).
 */

window.JLPT_LESSONS_CATALOG = [
    { id: 1, level: 'n5', titleEn: 'Self-Introduction', titleJp: 'はじめまして', ready: true },
    { id: 2, level: 'n5', titleEn: 'Everyday Objects', titleJp: 'これは何ですか', ready: true },
    { id: 3, level: 'n5', titleEn: 'Places & Prices', titleJp: 'ここは受付です', ready: true },
    { id: 4, level: 'n5', titleEn: 'Time & Daily Schedule', titleJp: '何時ですか', ready: true },
    { id: 5, level: 'n5', titleEn: 'Going & Coming', titleJp: '京都へ行きます', ready: true },
    { id: 6, level: 'n5', titleEn: 'Eating, Drinking & Inviting', titleJp: '一緒に食べませんか', ready: false },
    { id: 7, level: 'n5', titleEn: 'Tools, Giving & Receiving', titleJp: 'あげます・もらいます', ready: false },
    { id: 8, level: 'n5', titleEn: 'Adjectives', titleJp: 'ハンサム・静か', ready: false },
    { id: 9, level: 'n5', titleEn: 'Likes, Skills & Reasons', titleJp: '好き・上手・から', ready: false },
    { id: 10, level: 'n5', titleEn: 'Existence & Positions', titleJp: 'あります・います', ready: false },
    { id: 11, level: 'n5', titleEn: 'Counters & Duration', titleJp: 'いくつ・どのくらい', ready: false },
    { id: 12, level: 'n5', titleEn: 'Past Adj & Comparisons', titleJp: 'どちらが〜', ready: false },
    { id: 13, level: 'n5', titleEn: 'Desires & Purpose', titleJp: 'たい・に行く', ready: false },
    { id: 14, level: 'n5', titleEn: 'Requests & て-Form', titleJp: 'てください・ています', ready: false },
    { id: 15, level: 'n5', titleEn: 'Permission & Rules', titleJp: 'てもいい・てはいけない', ready: false },
    { id: 16, level: 'n5', titleEn: 'Sequences & Features', titleJp: 'てから・〜て', ready: false },
    { id: 17, level: 'n5', titleEn: 'Negative Plain & Must', titleJp: 'ないで・なければ', ready: false },
    { id: 18, level: 'n5', titleEn: 'Dictionary Form & Abilities', titleJp: 'ことができます', ready: false },
    { id: 19, level: 'n5', titleEn: 'Past Plain & Experience', titleJp: 'たことがあります', ready: false },
    { id: 20, level: 'n5', titleEn: 'Casual / Plain Speech', titleJp: '普通形', ready: false },
    { id: 21, level: 'n5', titleEn: 'Opinions & Quotes', titleJp: 'と思います・と言います', ready: false },
    { id: 22, level: 'n5', titleEn: 'Noun Modification', titleJp: 'これは〜本です', ready: false },
    { id: 23, level: 'n5', titleEn: 'Time Clauses', titleJp: 'とき・と', ready: false },
    { id: 24, level: 'n5', titleEn: 'Favors & Perspective', titleJp: 'てあげる・もらう・くれる', ready: false },
    { id: 25, level: 'n5', titleEn: 'Conditionals', titleJp: 'たら・ても', ready: false },
    { id: 26, level: 'n4', titleEn: 'Explanations & Requests', titleJp: 'どうしたんですか', ready: true },
    { id: 27, level: 'n4', titleEn: 'Possibilities & Potential', titleJp: '何でもできます', ready: true },
    { id: 28, level: 'n4', titleEn: 'Simultaneous Actions & Habits', titleJp: '〜ながら・〜し', ready: true },
    { id: 29, level: 'n4', titleEn: 'States, Completion & Regret', titleJp: '〜ています・〜てしまいます', ready: true },
    { id: 30, level: 'n4', titleEn: 'Prepared States & Advance Actions', titleJp: '〜てあります・〜ておきます', ready: true },
    { id: 31, level: 'n4', titleEn: 'Intentions & Future Plans', titleJp: '〜ようと思っています・つもり', ready: true },
    { id: 32, level: 'n4', titleEn: 'Advice & Predictions', titleJp: '〜たほうがいい・でしょう', ready: true },
    { id: 33, level: 'n4', titleEn: 'Commands, Signs & Messages', titleJp: '命令形・禁止形・意味', ready: true },
    { id: 34, level: 'n4', titleEn: 'As Shown, After & Without', titleJp: '〜とおりに・〜あとで・〜ないで', ready: true },
    { id: 35, level: 'n4', titleEn: 'Conditionals & Advice', titleJp: '〜ば・〜なら・〜ば〜ほど', ready: true },
    { id: 36, level: 'n4', titleEn: 'So That, Becoming & Habits', titleJp: '〜ように・〜ようになる・〜ようにしている', ready: true },
    { id: 37, level: 'n4', titleEn: 'Passive Voice & World Facts', titleJp: '受身形（〜られる・〜によって）', ready: true },
    { id: 38, level: 'n4', titleEn: 'Nominalizing Actions with の', titleJp: '〜のは・〜のが・〜のを', ready: true },
    { id: 39, level: 'n4', titleEn: 'Reasons, Feelings & Disasters', titleJp: '〜て・〜で・〜ので', ready: true },
    { id: 40, level: 'n4', titleEn: 'Embedded Questions & Trying Out', titleJp: '〜か・〜かどうか・〜てみます', ready: true }
];

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

/* ============================================================================
 * LESSON 1 — Self-Introduction (はじめまして)
 * ============================================================================ */
window.JLPT_LESSONS_DATA[1] = {
    id: 1,
    level: 'n5',
    titleEn: 'Self-Introduction',
    titleJp: 'はじめまして',
    summary: 'Introduce yourself politely, state jobs/nationalities, ask yes/no questions, and use は・も・の・か.',
    vocab: [
        { jp: '私', reading: 'わたし', en: 'I / me', pos: 'pronoun' },
        { jp: 'あなた', reading: 'あなた', en: 'you', pos: 'pronoun' },
        { jp: 'あの人', reading: 'あのひと', en: 'that person', pos: 'pronoun' },
        { jp: '皆さん', reading: 'みなさん', en: 'everyone', pos: 'noun' },
        { jp: '〜さん', reading: '〜さん', en: 'Mr. / Ms. (polite suffix)', pos: 'suffix' },
        { jp: '〜ちゃん', reading: '〜ちゃん', en: 'affectionate suffix (child)', pos: 'suffix' },
        { jp: '〜人', reading: '〜じん', en: 'nationality suffix (e.g. 日本人)', pos: 'suffix' },
        { jp: '先生', reading: 'せんせい', en: 'teacher (not used for self)', pos: 'noun' },
        { jp: '教師', reading: 'きょうし', en: 'teacher (occupation)', pos: 'noun' },
        { jp: '学生', reading: 'がくせい', en: 'student', pos: 'noun' },
        { jp: '会社員', reading: 'かいしゃいん', en: 'company employee', pos: 'noun' },
        { jp: '銀行員', reading: 'ぎんこういん', en: 'bank employee', pos: 'noun' },
        { jp: '医者', reading: 'いしゃ', en: 'doctor', pos: 'noun' },
        { jp: '研究者', reading: 'けんきゅうしゃ', en: 'researcher', pos: 'noun' },
        { jp: 'エンジニア', reading: 'えんじにあ', en: 'engineer', pos: 'noun' },
        { jp: '大学', reading: 'だいがく', en: 'university', pos: 'noun' },
        { jp: '病院', reading: 'びょういん', en: 'hospital', pos: 'noun' },
        { jp: '電気', reading: 'でんき', en: 'electricity / light', pos: 'noun' },
        { jp: 'だれ', reading: 'だれ', en: 'who', pos: 'question' },
        { jp: 'どなた', reading: 'どなた', en: 'who (polite)', pos: 'question' },
        { jp: '〜歳', reading: '〜さい', en: 'years old', pos: 'counter' },
        { jp: 'おいくつ', reading: 'おいくつ', en: 'how old (polite)', pos: 'question' },
        { jp: '日本', reading: 'にほん', en: 'Japan', pos: 'noun' },
        { jp: 'インド', reading: 'いんど', en: 'India', pos: 'noun' }
    ],
    grammar: [
        {
            pattern: 'N1 は N2 です',
            meaning: 'N1 is N2 (polite affirmative)',
            formula: '[Topic] + は (wa) + [Noun] + です',
            note: 'The particle は is written "ha" but pronounced "wa" when marking the topic of a sentence.',
            examples: [
                { jp: '私はアキラです。', reading: 'わたしはあきらです。', en: 'I am Akira.' },
                { jp: 'ラヴィさんはエンジニアです。', reading: 'らゔぃさんはえんじにあです。', en: 'Ravi is an engineer.' }
            ]
        },
        {
            pattern: 'N1 は N2 じゃありません',
            meaning: 'N1 is not N2 (polite negative)',
            formula: '[Topic] + は + [Noun] + じゃありません / ではありません',
            note: 'じゃありません is common in conversation; ではありません is slightly more formal and used in writing.',
            examples: [
                { jp: '私は医者じゃありません。', reading: 'わたしはいしゃじゃありません。', en: 'I am not a doctor.' },
                { jp: 'さくらさんは学生ではありません。', reading: 'さくらさんはがくせいではありません。', en: 'Sakura is not a student.' }
            ]
        },
        {
            pattern: 'S か / N も',
            meaning: 'Question marker か / "also, too" も',
            formula: '[Statement] + か (rising tone)  /  [Noun] + も + [Noun] + です',
            note: 'も replaces は when the same statement applies to another person or thing.',
            examples: [
                { jp: 'ケンさんは学生ですか。', reading: 'けんさんはがくせいですか。', en: 'Is Ken a student?' },
                { jp: 'はい、学生です。ユナさんも学生です。', reading: 'はい、がくせいです。ゆなさんもがくせいです。', en: 'Yes, he is. Yuna is also a student.' }
            ]
        },
        {
            pattern: 'N1 の N2',
            meaning: 'Affiliation / link between nouns',
            formula: '[Organization/Group] + の + [Role/Person]',
            note: 'Use の to connect a school, company, or country to a person or title.',
            examples: [
                { jp: '私は東京大学の学生です。', reading: 'わたしはとうきょうだいがくのがくせいです。', en: 'I am a student at Tokyo University.' }
            ]
        }
    ],
    sentences: [
        { jp: 'お名前は？', reading: 'おなまえは？', en: 'What is your name?' },
        { jp: '私はミナです。韓国人です。', reading: 'わたしはみなです。かんこくじんです。', en: 'I am Mina. I am Korean.' },
        { jp: 'あの方はどなたですか。', reading: 'あのかたはどなたですか。', en: 'Who is that person over there? (polite)' },
        { jp: 'みどり病院の佐藤先生です。', reading: 'みどりびょういんのさとうせんせいです。', en: 'That is Dr. Sato from Midori Hospital.' },
        { jp: '失礼ですが、おいくつですか。', reading: 'しつれいですが、おいくつですか。', en: 'Excuse me, how old are you?' }
    ],
    dialogue: {
        title: 'First Day at an IT Office',
        lines: [
            { speaker: 'A', jp: 'はじめまして。アルジュンです。', reading: 'はじめまして。あるじゅんです。', en: 'Nice to meet you. I am Arjun.' },
            { speaker: 'B', jp: 'はじめまして。高橋です。エンジニアですか。', reading: 'はじめまして。たかはしです。えんじにあですか。', en: 'Nice to meet you. I am Takahashi. Are you an engineer?' },
            { speaker: 'A', jp: 'はい、そうです。インドから来ました。', reading: 'はい、そうです。いんどからきました。', en: 'Yes, that is right. I came from India.' },
            { speaker: 'B', jp: 'あの方もエンジニアですか。', reading: 'あのかたもえんじにあですか。', en: 'Is that person also an engineer?' },
            { speaker: 'A', jp: 'いいえ、あの方は研究者じゃありません。デザイナーです。', reading: 'いいえ、あのかたはけんきゅうしゃじゃありません。でざいなーです。', en: 'No, that person is not a researcher. They are a designer.' },
            { speaker: 'B', jp: 'どうぞよろしくお願いします。', reading: 'どうぞよろしくおねがいします。', en: 'Pleased to work with you!' }
        ]
    },
    quiz: [
        { type: 'mcq', prompt: '私＿＿学生です。', options: ['は', 'を', 'へ', 'で'], answer: 0, explain: 'は marks the topic of the sentence (pronounced "wa").' },
        { type: 'mcq', prompt: '私は医者＿＿。 (negative)', options: ['です', 'じゃありません', 'ですか', 'も'], answer: 1, explain: 'じゃありません is the polite negative ending for nouns.' },
        { type: 'mcq', prompt: 'ミナさんは学生です。ケンさん＿＿学生です。', options: ['は', 'の', 'も', 'か'], answer: 2, explain: 'も means "also / too" and replaces は.' },
        { type: 'mcq', prompt: '私はさくら病院＿＿医者です。', options: ['は', 'も', 'の', 'か'], answer: 2, explain: 'の links an organization (hospital) to a role (doctor).' },
        { type: 'mcq', prompt: 'What does 会社員 (かいしゃいん) mean?', options: ['student', 'company employee', 'doctor', 'teacher'], answer: 1, explain: '会社員 means company employee / office worker.' },
        { type: 'mcq', prompt: 'Which is the polite word for "who"?', options: ['だれ', 'どなた', 'おいくつ', 'みなさん'], answer: 1, explain: 'どなた is the polite equivalent of だれ.' },
        { type: 'mcq', prompt: 'When speaking about YOUR OWN job as a teacher, say:', options: ['先生です', '教師です', 'あなたです', 'どなたです'], answer: 1, explain: 'Use 教師 for your own occupation; 先生 is for addressing or referring to others.' },
        { type: 'mcq', prompt: 'あの方は＿＿ですか。 (asking who, politely)', options: ['なん', 'どなた', 'どこ', 'いつ'], answer: 1, explain: 'どなた asks "who" politely, matching あの方.' },
        { type: 'mcq', prompt: 'ケンさんは日本＿＿ですか。 (Japanese?)', options: ['さん', 'じん', 'さい', 'ちゃん'], answer: 1, explain: '〜人 (じん) attaches to a country name for nationality.' },
        { type: 'mcq', prompt: 'What does 銀行員 (ぎんこういん) mean?', options: ['bank employee', 'researcher', 'engineer', 'university'], answer: 0, explain: '銀行 is bank; 銀行員 is bank employee.' },
        { type: 'mcq', prompt: 'Complete politely: 田中さんは25＿＿です。', options: ['じん', 'さん', 'さい', 'かい'], answer: 2, explain: '〜歳 (さい) counts age in years.' },
        { type: 'mcq', prompt: 'What does 失礼ですが (しつれいですが) express?', options: ['Thank you', 'Excuse me, but…', 'Good night', 'See you later'], answer: 1, explain: 'It softens a polite personal question like asking someone’s name or age.' },
        { type: 'mcq', prompt: 'あの方は研究者ですか。— いいえ、研究者＿＿。', options: ['です', 'ではありません', 'ですか', 'の'], answer: 1, explain: 'ではありません is the formal negative answer matching いいえ.' },
        { type: 'mcq', prompt: 'Choose the correct natural meaning of 皆さん:', options: ['that person', 'I / me', 'everyone', 'Mr. / Ms.'], answer: 2, explain: '皆さん (みなさん) means everyone / ladies and gentlemen.' },
        { type: 'mcq', prompt: 'Which phrase replies warmly to はじめまして?', options: ['おいくつですか', 'よろしくお願いします', 'じゃありません', '病院です'], answer: 1, explain: 'よろしくお願いします completes a polite first-meeting introduction.' },
        { type: 'mcq', prompt: 'Which particle turns a statement into a question?', options: ['は', 'の', 'も', 'か'], answer: 3, explain: 'Adding か at the end of a polite sentence makes it a question.' }
    ]
};

/* ============================================================================
 * LESSON 2 — Everyday Objects (これは何ですか)
 * ============================================================================ */
window.JLPT_LESSONS_DATA[2] = {
    id: 2,
    level: 'n5',
    titleEn: 'Everyday Objects',
    titleJp: 'これは何ですか',
    summary: 'Point to nearby/far items with これ・それ・あれ and この・その・あの, ask "what", and show ownership with の.',
    vocab: [
        { jp: 'これ', reading: 'これ', en: 'this (near speaker)', pos: 'pronoun' },
        { jp: 'それ', reading: 'それ', en: 'that (near listener)', pos: 'pronoun' },
        { jp: 'あれ', reading: 'あれ', en: 'that over there', pos: 'pronoun' },
        { jp: 'この〜', reading: 'この〜', en: 'this [noun]', pos: 'modifier' },
        { jp: 'その〜', reading: 'その〜', en: 'that [noun]', pos: 'modifier' },
        { jp: 'あの〜', reading: 'あの〜', en: 'that [noun] over there', pos: 'modifier' },
        { jp: '本', reading: 'ほん', en: 'book', pos: 'noun' },
        { jp: '辞書', reading: 'じしょ', en: 'dictionary', pos: 'noun' },
        { jp: '雑誌', reading: 'ざっし', en: 'magazine', pos: 'noun' },
        { jp: '新聞', reading: 'しんぶん', en: 'newspaper', pos: 'noun' },
        { jp: 'ノート', reading: 'のーと', en: 'notebook', pos: 'noun' },
        { jp: '手帳', reading: 'てちょう', en: 'pocket planner', pos: 'noun' },
        { jp: '名刺', reading: 'めいし', en: 'business card', pos: 'noun' },
        { jp: '鉛筆', reading: 'えんぴつ', en: 'pencil', pos: 'noun' },
        { jp: 'ボールペン', reading: 'ぼーるぺん', en: 'ballpoint pen', pos: 'noun' },
        { jp: '鍵', reading: 'かぎ', en: 'key', pos: 'noun' },
        { jp: '時計', reading: 'とけい', en: 'watch / clock', pos: 'noun' },
        { jp: '傘', reading: 'かさ', en: 'umbrella', pos: 'noun' },
        { jp: '鞄', reading: 'かばん', en: 'bag', pos: 'noun' },
        { jp: '車', reading: 'くるま', en: 'car', pos: 'noun' },
        { jp: '机', reading: 'つくえ', en: 'desk', pos: 'noun' },
        { jp: 'いす', reading: 'いす', en: 'chair', pos: 'noun' },
        { jp: 'そうです', reading: 'そうです', en: 'That is right', pos: 'phrase' },
        { jp: '違います', reading: 'ちがいます', en: 'No, it is not / wrong', pos: 'phrase' }
    ],
    grammar: [
        {
            pattern: 'これ / それ / あれ は N です',
            meaning: 'This / that / that over there is a N',
            formula: '[これ/それ/あれ] + は + [Noun] + です',
            note: 'これ (near me), それ (near you), あれ (far from both of us). Never put a noun directly after これ/それ/あれ.',
            examples: [
                { jp: 'これは辞書です。', reading: 'これはじしょです。', en: 'This is a dictionary.' },
                { jp: 'それは鍵ですか。', reading: 'それはかぎですか。', en: 'Is that a key?' }
            ]
        },
        {
            pattern: 'この / その / あの + N',
            meaning: 'This N / That N / That N over there',
            formula: '[この/その/あの] + [Noun] + は + …',
            note: 'Always place a noun directly after この, その, or あの.',
            examples: [
                { jp: 'この傘は私のです。', reading: 'このかさはわたしのです。', en: 'This umbrella is mine.' },
                { jp: 'あの鞄はだれのですか。', reading: 'あのかばんはだれのですか。', en: 'Whose bag is that over there?' }
            ]
        },
        {
            pattern: 'N1 か N2',
            meaning: 'Alternative question: N1 or N2?',
            formula: 'S1 か、S2 か (answer with the noun, not はい/いいえ)',
            note: 'Do not answer choice questions with はい or いいえ — state the chosen option directly.',
            examples: [
                { jp: 'これはペンですか、鉛筆ですか。— 鉛筆です。', reading: 'これはぺんですか、えんぴつですか。— えんぴつです。', en: 'Is this a pen or a pencil? — It is a pencil.' }
            ]
        },
        {
            pattern: 'N1 の N2 (possession / topic)',
            meaning: 'Whose / what kind of object',
            formula: '[Owner] の [Item]   OR   [Topic] の [Book/Magazine]',
            note: 'You can drop the second noun when it is obvious: 私のです ("It is mine").',
            examples: [
                { jp: 'これは日本語の本です。', reading: 'これはにほんごのほんです。', en: 'This is a Japanese book.' },
                { jp: 'それは佐藤さんのです。', reading: 'それはさとうさんのです。', en: 'That is Sato’s.' }
            ]
        }
    ],
    sentences: [
        { jp: 'これは何ですか。', reading: 'これはなんですか。', en: 'What is this?' },
        { jp: 'それは車雑誌です。', reading: 'それはくるまざっしです。', en: 'That is a car magazine.' },
        { jp: 'この時計はあなたのですか。', reading: 'このとけいはあなたのですか。', en: 'Is this watch yours?' },
        { jp: 'いいえ、違います。ケンさんのです。', reading: 'いいえ、ちがいます。けんさんのです。', en: 'No, it is not. It is Ken’s.' },
        { jp: 'ありがとうございます。どうぞ。', reading: 'ありがとうございます。どうぞ。', en: 'Thank you very much. Here you go.' }
    ],
    dialogue: {
        title: 'Lost Keys on the Desk',
        lines: [
            { speaker: 'A', jp: 'すみません。それは私の鍵ですか。', reading: 'すみません。それはわたしのかぎですか。', en: 'Excuse me. Is that my key?' },
            { speaker: 'B', jp: 'この鍵ですか。いいえ、違います。これはユキさんのです。', reading: 'このかぎですか。いいえ、ちがいます。これはゆきさんのです。', en: 'This key? No, it is not. This is Yuki’s.' },
            { speaker: 'A', jp: 'そうですか。あの机の上の鍵は何ですか。', reading: 'そうですか。あのつくえのうえのかぎはなんですか。', en: 'I see. What is that key on the desk over there?' },
            { speaker: 'B', jp: 'あれは車の鍵です。あなたのですか。', reading: 'あれはくるまのかぎです。あなたのですか。', en: 'That is a car key. Is it yours?' },
            { speaker: 'A', jp: 'はい、そうです！ありがとうございます。', reading: 'はい、そうです！ありがとうございます。', en: 'Yes, it is! Thank you so much.' }
        ]
    },
    quiz: [
        { type: 'mcq', prompt: '＿＿は辞書です。 (near speaker)', options: ['これ', 'この', 'それ', 'あの'], answer: 0, explain: 'これ stands alone before は for an object near the speaker.' },
        { type: 'mcq', prompt: '＿＿本は私のです。 (near speaker)', options: ['これ', 'それ', 'この', 'あれ'], answer: 2, explain: 'この must be followed directly by a noun (本).' },
        { type: 'mcq', prompt: 'What does それ refer to?', options: ['Item near speaker', 'Item near listener', 'Far from both', 'A person'], answer: 1, explain: 'それ points to something close to the listener.' },
        { type: 'mcq', prompt: 'これは「6」ですか、「9」ですか。— ＿＿。', options: ['はい、そうです', 'いいえ、違います', '「6」です', 'これもです'], answer: 2, explain: 'Choice questions (〜か、〜か) are answered directly with one option.' },
        { type: 'mcq', prompt: 'それはだれ＿＿傘ですか。', options: ['は', 'の', 'も', 'か'], answer: 1, explain: 'だれの means "whose".' },
        { type: 'mcq', prompt: 'What does 手帳 (てちょう) mean?', options: ['newspaper', 'pocket planner', 'dictionary', 'business card'], answer: 1, explain: '手帳 is a small pocket notebook/planner.' },
        { type: 'mcq', prompt: 'What does 名刺 (めいし) mean?', options: ['magazine', 'umbrella', 'business card', 'chair'], answer: 2, explain: '名刺 is a name/business card.' },
        { type: 'mcq', prompt: 'これはボールペンですか。— いいえ、＿＿。', options: ['そうです', '違います', 'だれの', 'どうぞ'], answer: 1, explain: 'いいえ、違います means "No, that is wrong / it is not."' },
        { type: 'mcq', prompt: 'Choose the right word for "Japanese-language book":', options: ['日本語は本', '日本語の本', '日本語も本', '日本語か本'], answer: 1, explain: 'Use の to show the topic/content of a book.' },
        { type: 'mcq', prompt: '＿＿鞄は高木さんのです。 (far from both)', options: ['あれ', 'あの', 'その', 'それ'], answer: 1, explain: 'あの modifies a noun far from both speaker and listener.' },
        { type: 'mcq', prompt: 'What does 鍵 (かぎ) mean?', options: ['watch', 'bag', 'key', 'desk'], answer: 2, explain: '鍵 is a key.' },
        { type: 'mcq', prompt: 'Which object means "umbrella"?', options: ['かさ', 'くるま', 'つくえ', 'いす'], answer: 0, explain: '傘 (かさ) means umbrella.' },
        { type: 'mcq', prompt: 'これは何ですか。— ＿＿はノートです。', options: ['これ', 'それ', 'この', 'その'], answer: 1, explain: 'When someone asks about これ (near them), reply with それ (near them).' },
        { type: 'mcq', prompt: 'What does 雑誌 (ざっし) mean?', options: ['magazine', 'dictionary', 'newspaper', 'pencil'], answer: 0, explain: '雑誌 is a magazine; 新聞 is a newspaper.' },
        { type: 'mcq', prompt: 'Translate: "This is mine."', options: ['これは私です', 'これは私のです', 'この私です', 'これは私の本'], answer: 1, explain: '私のです drops the repeated noun and means "It is mine."' },
        { type: 'mcq', prompt: 'What does 机 (つくえ) mean?', options: ['chair', 'car', 'desk', 'clock'], answer: 2, explain: '机 means desk; いす means chair.' }
    ]
};

/* ============================================================================
 * LESSON 3 — Places & Prices (ここは受付です)
 * ============================================================================ */
window.JLPT_LESSONS_DATA[3] = {
    id: 3,
    level: 'n5',
    titleEn: 'Places & Prices',
    titleJp: 'ここは受付です',
    summary: 'Name locations with ここ・そこ・あそこ, ask where things are, state origin, and ask prices with いくら.',
    vocab: [
        { jp: 'ここ', reading: 'ここ', en: 'here (near speaker)', pos: 'pronoun' },
        { jp: 'そこ', reading: 'そこ', en: 'there (near listener)', pos: 'pronoun' },
        { jp: 'あそこ', reading: 'あそこ', en: 'over there', pos: 'pronoun' },
        { jp: 'どこ', reading: 'どこ', en: 'where', pos: 'question' },
        { jp: 'こちら', reading: 'こちら', en: 'this way / here (polite)', pos: 'pronoun' },
        { jp: 'どちら', reading: 'どちら', en: 'where / which way (polite)', pos: 'question' },
        { jp: '教室', reading: 'きょうしつ', en: 'classroom', pos: 'noun' },
        { jp: '食堂', reading: 'しょくどう', en: 'cafeteria / dining hall', pos: 'noun' },
        { jp: '事務所', reading: 'じむしょ', en: 'office', pos: 'noun' },
        { jp: '会議室', reading: 'かいぎしつ', en: 'meeting room', pos: 'noun' },
        { jp: '受付', reading: 'うけつけ', en: 'reception desk', pos: 'noun' },
        { jp: 'ロビー', reading: 'ろびー', en: 'lobby', pos: 'noun' },
        { jp: '部屋', reading: 'へや', en: 'room', pos: 'noun' },
        { jp: 'トイレ', reading: 'といれ', en: 'restroom', pos: 'noun' },
        { jp: '階段', reading: 'かいだん', en: 'stairs', pos: 'noun' },
        { jp: 'エレベーター', reading: 'えれべーたー', en: 'elevator', pos: 'noun' },
        { jp: '国', reading: 'くに', en: 'country (お国 politely)', pos: 'noun' },
        { jp: '会社', reading: 'かいしゃ', en: 'company', pos: 'noun' },
        { jp: '家', reading: 'うち', en: 'home / house', pos: 'noun' },
        { jp: '売り場', reading: 'うりば', en: 'sales counter / department', pos: 'noun' },
        { jp: '地下', reading: 'ちか', en: 'basement', pos: 'noun' },
        { jp: '〜階', reading: '〜かい / がい', en: 'floor counter (e.g. 3階)', pos: 'counter' },
        { jp: 'いくら', reading: 'いくら', en: 'how much (price)', pos: 'question' },
        { jp: '〜円', reading: '〜えん', en: 'yen (Japanese currency)', pos: 'counter' }
    ],
    grammar: [
        {
            pattern: 'ここ / そこ / あそこ は [place] です',
            meaning: 'Here / there / over there is [place]',
            formula: '[ここ/そこ/あそこ] + は + [Place] + です',
            note: 'こちら / そちら / あちら are polite versions used for directions and people.',
            examples: [
                { jp: 'ここは食堂です。', reading: 'ここはしょくどうです。', en: 'Here is the cafeteria.' },
                { jp: 'エレベーターはこちらです。', reading: 'えれべーたーはこちらです。', en: 'The elevator is this way (polite).' }
            ]
        },
        {
            pattern: '[Place / Person] は どこ / どちら ですか',
            meaning: 'Where is [place] / Which company/country?',
            formula: '[Noun] + は + どこ(plain) / どちら(polite) + ですか',
            note: 'Use どちら when politely asking someone’s country (お国), company (会社), or school.',
            examples: [
                { jp: 'トイレはどこですか。— あそこです。', reading: 'といれはどこですか。— あそこです。', en: 'Where is the restroom? — Over there.' },
                { jp: 'お国はどちらですか。— インドです。', reading: 'おくにはどちらですか。— いんどです。', en: 'Where are you from? — India.' }
            ]
        },
        {
            pattern: 'これは [Country/Brand] の [Item] です',
            meaning: 'Origin or maker of a product',
            formula: '[Country/Company] + の + [Item]',
            note: 'Use どこの to ask "from which country/brand?"',
            examples: [
                { jp: 'これはどこのカメラですか。— 日本のです。', reading: 'これはどこのかめらですか。— にほんのです。', en: 'What country is this camera from? — Japan.' }
            ]
        },
        {
            pattern: 'これは いくら ですか',
            meaning: 'How much is this?',
            formula: '[Item] + は + いくら + ですか  →  [Number] 円です',
            note: 'Remember 百 (100), 千 (1,000), 万 (10,000): 300 = さんびゃく, 3,000 = さんぜん.',
            examples: [
                { jp: 'この鞄はいくらですか。— 三千五百円です。', reading: 'このかばんはいくらですか。— さんぜんごひゃくえんです。', en: 'How much is this bag? — 3,500 yen.' }
            ]
        }
    ],
    sentences: [
        { jp: '受付は一階です。', reading: 'うけつけはいっかいです。', en: 'The reception desk is on the first floor.' },
        { jp: '靴売り場は地下です。', reading: 'くつうりばはちかです。', en: 'The shoe department is in the basement.' },
        { jp: 'すみません、その時計を見せてください。', reading: 'すみません、そのとけいをみせてください。', en: 'Excuse me, please show me that watch.' },
        { jp: 'このワインはフランスのワインです。', reading: 'このわいんはふらんすのわいんです。', en: 'This wine is from France.' },
        { jp: 'じゃあ、これをください。', reading: 'じゃあ、これをください。', en: 'Well then, I will take this one.' }
    ],
    dialogue: {
        title: 'Shopping in a Department Store',
        lines: [
            { speaker: 'A', jp: 'すみません。時計売り場はどこですか。', reading: 'すみません。とけいうりばはどこですか。', en: 'Excuse me. Where is the watch counter?' },
            { speaker: 'B', jp: '五階です。エレベーターはあちらです。', reading: 'ごかいです。えれべーたーはあちらです。', en: 'It is on the 5th floor. The elevator is that way.' },
            { speaker: 'A', jp: 'ありがとうございます。（五階で）これはどこの時計ですか。', reading: 'ありがとうございます。これはどこのとけいですか。', en: 'Thank you. (On 5F) What country is this watch from?' },
            { speaker: 'B', jp: '日本の時計です。', reading: 'にほんのとけいです。', en: 'It is a Japanese watch.' },
            { speaker: 'A', jp: 'いくらですか。', reading: 'いくらですか。', en: 'How much is it?' },
            { speaker: 'B', jp: '一万二千円です。', reading: 'いちまんにせんえんです。', en: 'It is 12,000 yen.' }
        ]
    },
    quiz: [
        { type: 'mcq', prompt: 'ここは＿＿です。 (cafeteria)', options: ['きょうしつ', 'しょくどう', 'かいぎしつ', 'うけつけ'], answer: 1, explain: '食堂 (しょくどう) means cafeteria / dining hall.' },
        { type: 'mcq', prompt: 'トイレは＿＿ですか。 (where)', options: ['なに', 'だれ', 'どこ', 'いくら'], answer: 2, explain: 'どこ asks for a location.' },
        { type: 'mcq', prompt: 'お国は＿＿ですか。 (polite where)', options: ['どれ', 'どちら', 'だれ', 'いくら'], answer: 1, explain: 'どちら is polite for asking someone’s country or company.' },
        { type: 'mcq', prompt: 'この鞄は＿＿ですか。— 五千円です。', options: ['どこ', 'だれ', 'いくら', 'なん'], answer: 2, explain: 'いくら asks for the price.' },
        { type: 'mcq', prompt: 'How do you read 300円?', options: ['さんひゃくえん', 'さんびゃくえん', 'さんぴゃくえん', 'みっつえん'], answer: 1, explain: '300 has a voiced b-sound: さんびゃく.' },
        { type: 'mcq', prompt: 'How do you read 3階 (3rd floor)?', options: ['さんかい', 'さんがい', 'みっかい', 'さんぴゃく'], answer: 1, explain: '3rd floor is pronounced さんがい.' },
        { type: 'mcq', prompt: 'What does 地下 (ちか) mean?', options: ['rooftop', 'stairs', 'basement', 'office'], answer: 2, explain: '地下 means basement / underground.' },
        { type: 'mcq', prompt: 'What does 受付 (うけつけ) mean?', options: ['lobby', 'reception desk', 'restroom', 'elevator'], answer: 1, explain: '受付 is the reception desk.' },
        { type: 'mcq', prompt: 'これは＿＿の車ですか。— ドイツのです。', options: ['だれ', 'どこ', 'いつ', 'いくら'], answer: 1, explain: 'どこの asks which country or company made an item.' },
        { type: 'mcq', prompt: 'What does 階段 (かいだん) mean?', options: ['stairs', 'floor', 'company', 'house'], answer: 0, explain: '階段 means stairs.' },
        { type: 'mcq', prompt: 'Which polite phrase means "I will take this"?', options: ['おいくつですか', 'これをください', 'ちがいます', 'お国は'], answer: 1, explain: '〜をください politely requests to buy/receive an item.' },
        { type: 'mcq', prompt: 'How do you read 10,000円?', options: ['じゅうせんえん', 'いちまんえん', 'ひゃくえん', 'せんまんえん'], answer: 1, explain: '10,000 is 一万 (いちまん).' },
        { type: 'mcq', prompt: '会議室 (かいぎしつ) is a:', options: ['classroom', 'meeting room', 'sales counter', 'bedroom'], answer: 1, explain: '会議 (meeting) + 室 (room) = meeting room.' },
        { type: 'mcq', prompt: 'What does 売り場 (うりば) mean?', options: ['sales counter', 'office', 'school', 'country'], answer: 0, explain: '売り場 is a store department / sales counter.' },
        { type: 'mcq', prompt: 'Which is the polite equivalent of ここ?', options: ['あそこ', 'こちら', 'どこ', 'これ'], answer: 1, explain: 'こちら is polite for "here / this way".' },
        { type: 'mcq', prompt: 'How do you say "1st floor"?', options: ['いちかい', 'いっかい', 'いちがい', 'ひとつかい'], answer: 1, explain: '1st floor contracts to いっかい (1階).' }
    ]
};

/* ============================================================================
 * LESSON 4 — Time & Daily Schedule (何時ですか)
 * Verbs show BOTH polite (ます-form) AND dictionary form side-by-side!
 * ============================================================================ */
window.JLPT_LESSONS_DATA[4] = {
    id: 4,
    level: 'n5',
    titleEn: 'Time & Daily Schedule',
    titleJp: '何時ですか',
    summary: 'Tell clock times and days of the week, use から・まで and に, and master polite verb tenses (with dictionary form side-by-side!).',
    vocab: [
        { jp: '起きます', reading: 'おきます', en: 'wake up / get up', pos: 'verb', polite: '起きます', dict: '起きる (おきる)' },
        { jp: '寝ます', reading: 'ねます', en: 'sleep / go to bed', pos: 'verb', polite: '寝ます', dict: '寝る (ねる)' },
        { jp: '働きます', reading: 'はたらきます', en: 'work', pos: 'verb', polite: '働きます', dict: '働く (はたらく)' },
        { jp: '休みます', reading: 'やすみます', en: 'rest / take a day off', pos: 'verb', polite: '休みます', dict: '休む (やすむ)' },
        { jp: '勉強します', reading: 'べんきょうします', en: 'study', pos: 'verb', polite: '勉強します', dict: '勉強する (する)' },
        { jp: '終わります', reading: 'おわります', en: 'finish / end', pos: 'verb', polite: '終わります', dict: '終わる (おわる)' },
        { jp: '今', reading: 'いま', en: 'now', pos: 'time' },
        { jp: '〜時', reading: '〜じ', en: "o'clock", pos: 'counter' },
        { jp: '〜分', reading: '〜ふん / ぷん', en: 'minutes', pos: 'counter' },
        { jp: '半', reading: 'はん', en: 'half past (30 min)', pos: 'time' },
        { jp: '朝', reading: 'あさ', en: 'morning', pos: 'time' },
        { jp: '昼', reading: 'ひる', en: 'noon / daytime', pos: 'time' },
        { jp: '晩・夜', reading: 'ばん / よる', en: 'evening / night', pos: 'time' },
        { jp: '毎日', reading: 'まいにち', en: 'every day', pos: 'time' },
        { jp: '昨日', reading: 'きのう', en: 'yesterday', pos: 'time' },
        { jp: '今日', reading: 'きょう', en: 'today', pos: 'time' },
        { jp: '明日', reading: 'あした', en: 'tomorrow', pos: 'time' },
        { jp: '今朝', reading: 'けさ', en: 'this morning', pos: 'time' },
        { jp: '今晩', reading: 'こんばん', en: 'tonight', pos: 'time' },
        { jp: '月曜日', reading: 'げつようび', en: 'Monday', pos: 'day' },
        { jp: '日曜日', reading: 'にちようび', en: 'Sunday', pos: 'day' },
        { jp: '図書館', reading: 'としょかん', en: 'library', pos: 'noun' },
        { jp: '銀行', reading: 'ぎんこう', en: 'bank', pos: 'noun' },
        { jp: '郵便局', reading: 'ゆうびんきょく', en: 'post office', pos: 'noun' }
    ],
    grammar: [
        {
            pattern: '今 〜時〜分です',
            meaning: 'Tell the current time',
            formula: '今 + [Hour] 時 + [Min] 分 + です',
            note: 'Watch irregular readings: 4時 (よじ), 7時 (しちじ), 9時 (くじ), 1分 (いっぷん), 6分 (ろっぷん), 10分 (じゅっぷん).',
            examples: [
                { jp: '今、七時半です。', reading: 'いま、しちじはんです。', en: 'It is 7:30 now.' },
                { jp: 'ニューヨークは今何時ですか。', reading: 'にゅーよーくはいまなんじですか。', en: 'What time is it in New York now?' }
            ]
        },
        {
            pattern: 'Vます / Vません / Vました / Vませんでした',
            meaning: '4 core polite verb tenses',
            formula: 'Present/Future: ます · Negative: ません · Past: ました · Past Neg: ませんでした',
            note: 'Japanese polite present (ます) covers both habitual actions ("every day") and future actions ("tomorrow").',
            examples: [
                { jp: '毎朝六時に起きます。', reading: 'まいあさろくじにおきます。', en: 'I wake up at 6:00 every morning.' },
                { jp: '昨日は勉強しませんでした。', reading: 'きのうはべんきょうしませんでした。', en: 'I did not study yesterday.' }
            ]
        },
        {
            pattern: '[Time] に Vます',
            meaning: 'Do an action at a specific time',
            formula: '[Clock time / Date / Day] + に + [Verb]',
            note: 'Do NOT use に with relative time words like 今日, 明日, 昨日, 毎日.',
            examples: [
                { jp: '十一時に寝ます。', reading: 'じゅういちじにねます。', en: 'I go to bed at 11:00.' },
                { jp: '日曜日に休みます。', reading: 'にちようびにやすみます。', en: 'I rest on Sunday.' }
            ]
        },
        {
            pattern: 'N1 から N2 まで',
            meaning: 'From [start] to [end]',
            formula: '[Start time] + から + [End time] + まで',
            note: 'Works for both time ranges (9時から5時まで) and distances.',
            examples: [
                { jp: '銀行は九時から三時までです。', reading: 'ぎんこうはくじからさんじまでです。', en: 'The bank is open from 9:00 to 3:00.' }
            ]
        }
    ],
    sentences: [
        { jp: '毎晩何時に寝ますか。', reading: 'まいばんなんじにねますか。', en: 'What time do you go to bed every night?' },
        { jp: '昨日は九時から六時まで働きました。', reading: 'きのうはくじからろくじまではたらきました。', en: 'Yesterday I worked from 9:00 to 6:00.' },
        { jp: '図書館の休みは何曜日ですか。', reading: 'としょかんのやすみはなんようびですか。', en: 'What day is the library closed?' },
        { jp: '今朝、七時に起きました。', reading: 'けさ、しちじにおきました。', en: 'I woke up at 7:00 this morning.' },
        { jp: '明日も勉強します。', reading: 'あしたもべんきょうします。', en: 'I will study tomorrow too.' }
    ],
    dialogue: {
        title: 'Checking Business Hours',
        lines: [
            { speaker: 'A', jp: 'すみません。図書館は何時から何時までですか。', reading: 'すみません。としょかんはなんじからなんじまでですか。', en: 'Excuse me. What are the library hours?' },
            { speaker: 'B', jp: '九時から八時までです。', reading: 'くじからはちじまでです。', en: 'From 9:00 to 8:00.' },
            { speaker: 'A', jp: '休みは何曜日ですか。', reading: 'やすみはなんようびですか。', en: 'What day is it closed?' },
            { speaker: 'B', jp: '月曜日です。', reading: 'げつようびです。', en: 'Monday.' },
            { speaker: 'A', jp: '今何時ですか。', reading: 'いまなんじですか。', en: 'What time is it now?' },
            { speaker: 'B', jp: '七時五十分です。もうすぐ終わります。', reading: 'しちじごじゅっぷんです。もうすぐおわります。', en: 'It is 7:50. It closes very soon.' }
        ]
    },
    quiz: [
        { type: 'mcq', prompt: '毎朝六時＿＿起きます。', options: ['に', 'で', 'を', 'から'], answer: 0, explain: 'Use に with specific clock times.' },
        { type: 'mcq', prompt: 'Which sentence should NOT use に?', options: ['六時に起きます', '日曜日に休みます', '明日＿＿勉強します', '十時に寝ます'], answer: 2, explain: 'Do not use に after relative words like 明日, 今日, 昨日, or 毎日.' },
        { type: 'mcq', prompt: 'How do you read 4:00 (4時)?', options: ['よんじ', 'しじ', 'よじ', 'よんとき'], answer: 2, explain: '4 o’clock is always read よじ.' },
        { type: 'mcq', prompt: 'What is the past negative of 勉強します?', options: ['勉強しません', '勉強しました', '勉強しませんでした', '勉強する'], answer: 2, explain: '〜ませんでした is polite past negative.' },
        { type: 'mcq', prompt: 'What is the dictionary form of 起きます?', options: ['起くる', '起きる', '起きた', '起きて'], answer: 1, explain: '起きます ↔ 起きる (Group 2 verb).' },
        { type: 'mcq', prompt: 'What is the dictionary form of 働きます?', options: ['働く', '働きる', '働いた', '働いて'], answer: 0, explain: '働きます ↔ 働く (Group 1 verb).' },
        { type: 'mcq', prompt: '銀行は九時＿＿三時＿＿です。', options: ['に / で', 'から / まで', 'は / も', 'と / や'], answer: 1, explain: 'から means "from", まで means "until / to".' },
        { type: 'mcq', prompt: 'How do you read 9:30 (9時半)?', options: ['きゅうじはん', 'くじはん', 'ここのじはん', 'くじぷん'], answer: 1, explain: '9 o’clock is くじ; 半 (はん) is half past.' },
        { type: 'mcq', prompt: 'What does 今朝 (けさ) mean?', options: ['tonight', 'tomorrow morning', 'this morning', 'yesterday night'], answer: 2, explain: '今朝 means this morning.' },
        { type: 'mcq', prompt: 'Yesterday I did NOT work: 昨日、＿＿。', options: ['働きます', '働きません', '働きました', '働きませんでした'], answer: 3, explain: '昨日 signals past tense → 働きませんでした.' },
        { type: 'mcq', prompt: 'What is the dictionary form of 終わります?', options: ['終わる', '終わるる', '終わりる', '終わった'], answer: 0, explain: '終わります ↔ 終わる (Group 1 verb).' },
        { type: 'mcq', prompt: 'What does 郵便局 (ゆうびんきょく) mean?', options: ['bank', 'post office', 'library', 'museum'], answer: 1, explain: '郵便局 is the post office.' },
        { type: 'mcq', prompt: 'How do you read 10 minutes (10分)?', options: ['じゅうふん', 'じゅっぷん', 'とおぷん', 'じゅうぷん'], answer: 1, explain: '10 minutes contracts to じゅっぷん.' },
        { type: 'mcq', prompt: 'What day is 月曜日 (げつようび)?', options: ['Sunday', 'Monday', 'Tuesday', 'Friday'], answer: 1, explain: '月 = moon = Monday.' },
        { type: 'mcq', prompt: 'What is the dictionary form of 休みます?', options: ['休める', '休む', '休みる', '休んだ'], answer: 1, explain: '休みます ↔ 休む (Group 1 verb).' },
        { type: 'mcq', prompt: 'What does 何曜日 (なんようび) ask?', options: ['What time?', 'What price?', 'What day of the week?', 'Which floor?'], answer: 2, explain: '何曜日 asks what day of the week something is.' }
    ]
};

/* ============================================================================
 * LESSON 5 — Going & Coming (京都へ行きます)
 * Verbs show BOTH polite (ます-form) AND dictionary form side-by-side!
 * ============================================================================ */
window.JLPT_LESSONS_DATA[5] = {
    id: 5,
    level: 'n5',
    titleEn: 'Going & Coming',
    titleJp: '京都へ行きます',
    summary: 'Talk about destinations (へ), transportation (で), companions (と), and dates/birthdays.',
    vocab: [
        { jp: '行きます', reading: 'いきます', en: 'go', pos: 'verb', polite: '行きます', dict: '行く (いく)' },
        { jp: '来ます', reading: 'きます', en: 'come', pos: 'verb', polite: '来ます', dict: '来る (くる)' },
        { jp: '帰ります', reading: 'かえります', en: 'return home', pos: 'verb', polite: '帰ります', dict: '帰る (かえる)' },
        { jp: '学校', reading: 'がっこう', en: 'school', pos: 'noun' },
        { jp: 'スーパー', reading: 'すーぱー', en: 'supermarket', pos: 'noun' },
        { jp: '駅', reading: 'えき', en: 'station', pos: 'noun' },
        { jp: '飛行機', reading: 'ひこうき', en: 'airplane', pos: 'noun' },
        { jp: '船', reading: 'ふね', en: 'ship / boat', pos: 'noun' },
        { jp: '電車', reading: 'でんしゃ', en: 'train', pos: 'noun' },
        { jp: '地下鉄', reading: 'ちかてつ', en: 'subway', pos: 'noun' },
        { jp: '新幹線', reading: 'しんかんせん', en: 'bullet train', pos: 'noun' },
        { jp: 'バス', reading: 'ばす', en: 'bus', pos: 'noun' },
        { jp: 'タクシー', reading: 'たくしー', en: 'taxi', pos: 'noun' },
        { jp: '自転車', reading: 'じてんしゃ', en: 'bicycle', pos: 'noun' },
        { jp: '歩いて', reading: 'あるいて', en: 'on foot (no で!)', pos: 'phrase' },
        { jp: '人', reading: 'ひと', en: 'person', pos: 'noun' },
        { jp: '友達', reading: 'ともだち', en: 'friend', pos: 'noun' },
        { jp: '家族', reading: 'かぞく', en: 'family', pos: 'noun' },
        { jp: '一人で', reading: 'ひとりで', en: 'alone (no と!)', pos: 'phrase' },
        { jp: '先週', reading: 'せんしゅう', en: 'last week', pos: 'time' },
        { jp: '今週', reading: 'こんしゅう', en: 'this week', pos: 'time' },
        { jp: '来週', reading: 'らいしゅう', en: 'next week', pos: 'time' },
        { jp: '誕生日', reading: 'たんじょうび', en: 'birthday', pos: 'noun' },
        { jp: 'いつ', reading: 'いつ', en: 'when', pos: 'question' }
    ],
    grammar: [
        {
            pattern: '[Place] へ 行きます / 来ます / 帰ります',
            meaning: 'Movement toward a destination',
            formula: '[Destination] + へ (pronounced "e") + [Motion Verb]',
            note: 'へ indicates direction (written "he" but always pronounced "e"). For nowhere, say どこも行きません.',
            examples: [
                { jp: '明日、京都へ行きます。', reading: 'あした、きょうとへいきます。', en: 'Tomorrow I am going to Kyoto.' },
                { jp: '七時に家へ帰ります。', reading: 'しちじにうちへかえります。', en: 'I return home at 7:00.' }
            ]
        },
        {
            pattern: '[Vehicle] で 行きます',
            meaning: 'Means of transportation',
            formula: '[Train/Bus/Bike] + で + [Motion Verb]   (Exception: 歩いて)',
            note: 'Do NOT put で after 歩いて ("on foot") — just say 歩いて行きます.',
            examples: [
                { jp: '新幹線で大阪へ行きます。', reading: 'しんかんせんでおおさかへいきます。', en: 'I go to Osaka by bullet train.' },
                { jp: '駅まで歩いて行きます。', reading: 'えきまであるいていきます。', en: 'I walk to the station.' }
            ]
        },
        {
            pattern: '[Person] と 行きます',
            meaning: 'Do something together with someone',
            formula: '[Friend/Family] + と + [Verb]   (Exception: 一人で)',
            note: 'Do NOT add と after 一人で ("alone").',
            examples: [
                { jp: '家族と日本へ来ました。', reading: 'かぞくとにほんへきました。', en: 'I came to Japan with my family.' },
                { jp: '一人でスーパーへ行きます。', reading: 'ひとりですーぱーへいきます。', en: 'I go to the supermarket alone.' }
            ]
        },
        {
            pattern: 'いつ + Vます / 誕生日は [Date] です',
            meaning: 'Asking "when" and saying dates',
            formula: 'いつ (no に!) + [Verb]',
            note: 'Never put に after いつ! Say いつ日本へ来ましたか。',
            examples: [
                { jp: '誕生日はいつですか。— 四月九日です。', reading: 'たんじょうびはいつですか。— しがつここのかです。', en: 'When is your birthday? — April 9th.' }
            ]
        }
    ],
    sentences: [
        { jp: '来週、友達と沖縄へ行きます。', reading: 'らいしゅう、ともだちとおきなわへいきます。', en: 'Next week I am going to Okinawa with a friend.' },
        { jp: '何で学校へ行きますか。— 自転車で行きます。', reading: 'なんでがっこうへいきますか。— じてんしゃでいきます。', en: 'How do you go to school? — By bicycle.' },
        { jp: '昨日、どこへ行きましたか。— どこも行きませんでした。', reading: 'きのう、どこへいきましたか。— どこもいきませんでした。', en: 'Where did you go yesterday? — I did not go anywhere.' },
        { jp: 'この電車は新宿へ行きますか。', reading: 'このでんしゃはしんじゅくへいきますか。', en: 'Does this train go to Shinjuku?' },
        { jp: '来月、国へ帰ります。', reading: 'らいげつ、くにへかえります。', en: 'Next month I am returning to my country.' }
    ],
    dialogue: {
        title: 'Weekend Trip Plan',
        lines: [
            { speaker: 'A', jp: '週末、どこか行きますか。', reading: 'しゅうまつ、どこかいきますか。', en: 'Are you going somewhere this weekend?' },
            { speaker: 'B', jp: 'はい、京都へ行きます。', reading: 'はい、きょうとへいきます。', en: 'Yes, I am going to Kyoto.' },
            { speaker: 'A', jp: 'だれと行きますか。', reading: 'だれといきますか。', en: 'Who are you going with?' },
            { speaker: 'B', jp: '家族と行きます。新幹線で行きます。', reading: 'かぞくといきます。しんかんせんでいきます。', en: 'I am going with my family. By bullet train.' },
            { speaker: 'A', jp: 'いいですね！いつ帰りますか。', reading: 'いいですね！いつかえりますか。', en: 'Sounds great! When will you return?' },
            { speaker: 'B', jp: '日曜日の夜、帰ります。', reading: 'にちようびのよる、かえります。', en: 'I will return Sunday night.' }
        ]
    },
    quiz: [
        { type: 'mcq', prompt: '明日、東京＿＿行きます。', options: ['を', 'へ', 'で', 'と'], answer: 1, explain: 'へ (pronounced "e") marks the destination of motion.' },
        { type: 'mcq', prompt: '電車＿＿駅へ行きます。', options: ['に', 'で', 'と', 'の'], answer: 1, explain: 'で marks the means of transportation.' },
        { type: 'mcq', prompt: '友達＿＿京都へ行きました。', options: ['で', 'へ', 'と', 'を'], answer: 2, explain: 'と marks the companion ("with").' },
        { type: 'mcq', prompt: 'Which phrase means "on foot" (no で!)?', options: ['あるいて', 'くるまで', 'ふねで', 'ばすで'], answer: 0, explain: '歩いて means on foot — never add で.' },
        { type: 'mcq', prompt: 'Which phrase means "alone" (no と!)?', options: ['ひとりで', 'ともだちと', 'かぞくと', 'だれと'], answer: 0, explain: '一人で means alone — do not add と.' },
        { type: 'mcq', prompt: 'What is the dictionary form of 来ます (きます)?', options: ['来る (くる)', '来いる', '来た', 'きて'], answer: 0, explain: '来ます ↔ 来る (くる) is a Group 3 irregular verb.' },
        { type: 'mcq', prompt: 'What is the dictionary form of 帰ります (かえります)?', options: ['帰れる', '帰る (かえる)', '帰た', '帰りる'], answer: 1, explain: '帰ります ↔ 帰る (かえる) is a Group 1 verb (despite ending in -eru!).' },
        { type: 'mcq', prompt: 'What is the dictionary form of 行きます (いきます)?', options: ['行きる', '行く (いく)', '行いた', '行って'], answer: 1, explain: '行きます ↔ 行く (いく) is a Group 1 verb.' },
        { type: 'mcq', prompt: '＿＿日本へ来ましたか。— 先月です。', options: ['どこ', 'いつ', 'だれ', 'いくら'], answer: 1, explain: 'いつ asks "when" (never add に).' },
        { type: 'mcq', prompt: '昨日、どこへ行きましたか。— ＿＿。', options: ['どこも行きました', 'どこも行きませんでした', 'どこへ行きます', '一人です'], answer: 1, explain: 'どこも + negative means "nowhere / not anywhere."' },
        { type: 'mcq', prompt: 'What does 新幹線 (しんかんせん) mean?', options: ['subway', 'ferry', 'bullet train', 'airplane'], answer: 2, explain: '新幹線 is Japan’s high-speed bullet train.' },
        { type: 'mcq', prompt: 'What does 地下鉄 (ちかてつ) mean?', options: ['underground subway', 'bus', 'bicycle', 'taxi'], answer: 0, explain: '地下 (underground) + 鉄 (rail) = subway.' },
        { type: 'mcq', prompt: 'How do you read 4月 (April)?', options: ['よんがつ', 'しがつ', 'よがつ', 'しちがつ'], answer: 1, explain: 'April is always しがつ (not よんがつ).' },
        { type: 'mcq', prompt: 'What does 来週 (らいしゅう) mean?', options: ['last week', 'this week', 'next week', 'every week'], answer: 2, explain: '来週 means next week; 先週 means last week.' },
        { type: 'mcq', prompt: '何＿＿学校へ行きますか。 (asking transport)', options: ['で', 'に', 'を', 'と'], answer: 0, explain: '何で (なんで) asks "by what means / transport?"' },
        { type: 'mcq', prompt: 'What does 誕生日 (たんじょうび) mean?', options: ['holiday', 'birthday', 'today', 'yesterday'], answer: 1, explain: '誕生日 is birthday.' }
    ]
};
