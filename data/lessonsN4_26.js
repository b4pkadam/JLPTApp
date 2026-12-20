/**
 * JLPT N4 Structured Lesson — Lesson 26 (Elementary II Start!)
 * Topic: Explanatory tone (~んです), polite requests (~ていただけませんか),
 *        explaining problems & asking for advice.
 * 100% original vocabulary, grammar explanations, dialogues & playable game rounds.
 * Verbs display BOTH polite (ます-form) and dictionary form side-by-side!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[26] = {
    id: 26,
    level: 'n4',
    titleEn: 'Explanations & Requests',
    titleJp: 'どうしたんですか',
    summary: 'Master explanatory 〜んです, polite favors 〜ていただけませんか, checking problems, and asking for advice (~たらいいですか).',
    vocab: [
        { jp: '見ます', reading: 'みます', en: 'check / examine / see', pos: 'verb', polite: '見ます', dict: '見る (みる)' },
        { jp: '探します', reading: 'さがします', en: 'search / look for', pos: 'verb', polite: '探します', dict: '探す (さがす)' },
        { jp: '遅れます', reading: 'おくれます', en: 'be late (for time)', pos: 'verb', polite: '遅れます', dict: '遅れる (おくれる)' },
        { jp: '間に合います', reading: 'まにあいます', en: 'be on time', pos: 'verb', polite: '間に合います', dict: '間に合う (まにあう)' },
        { jp: 'やります', reading: 'やります', en: 'do (casual/action)', pos: 'verb', polite: 'やります', dict: 'やる (やる)' },
        { jp: '参加します', reading: 'さんかします', en: 'participate / join', pos: 'verb', polite: '参加します', dict: '参加する (さんかする)' },
        { jp: '申し込みます', reading: 'もうしこみます', en: 'apply / sign up', pos: 'verb', polite: '申し込みます', dict: '申し込む (もうしこむ)' },
        { jp: '拾います', reading: 'ひろいます', en: 'pick up / find', pos: 'verb', polite: '拾います', dict: '拾う (ひろう)' },
        { jp: '連絡します', reading: 'れんらくします', en: 'contact / notify', pos: 'verb', polite: '連絡します', dict: '連絡する (れんらくする)' },
        { jp: '片づけます', reading: 'かたづけます', en: 'tidy up / put away', pos: 'verb', polite: '片づけます', dict: '片づける (かたづける)' },
        { jp: '出します', reading: 'だします', en: 'take out (trash) / submit', pos: 'verb', polite: '出します', dict: '出す (だす)' },
        { jp: '気分がいい', reading: 'きぶんがいい', en: 'feel well', pos: 'phrase' },
        { jp: '気分が悪い', reading: 'きぶんがわるい', en: 'feel sick / unwell', pos: 'phrase' },
        { jp: '都合がいい', reading: 'つごうがいい', en: 'convenient (time)', pos: 'phrase' },
        { jp: '都合が悪い', reading: 'つごうがわるい', en: 'inconvenient (time)', pos: 'phrase' },
        { jp: 'ゴミ', reading: 'ごみ', en: 'trash / garbage', pos: 'noun' },
        { jp: '燃えるゴミ', reading: 'もえるごみ', en: 'burnable trash', pos: 'noun' },
        { jp: '置き場', reading: 'おきば', en: 'designated place (to put)', pos: 'noun' },
        { jp: 'ボランティア', reading: 'ぼらんてぃあ', en: 'volunteer', pos: 'noun' },
        { jp: '説明書', reading: 'せつめいしょ', en: 'instruction manual', pos: 'noun' },
        { jp: '場所', reading: 'ばしょ', en: 'location / venue', pos: 'noun' },
        { jp: '財布', reading: 'さいふ', en: 'wallet', pos: 'noun' },
        { jp: '熱', reading: 'ねつ', en: 'fever', pos: 'noun' },
        { jp: '喉', reading: 'のど', en: 'throat', pos: 'noun' }
    ],
    grammar: [
        {
            pattern: '[Plain] んです / んですか',
            meaning: 'Give or ask for an explanation / context',
            formula: 'Vる/Vた/Vない/い-adj + んです   ·   な-adj / N + なんです',
            note: 'Remember な before んです for な-adjectives and nouns! E.g. 便利なんです, 雨なんです. Very natural in spoken Japanese.',
            examples: [
                { jp: 'どうしたんですか。— 熱があるんです。', reading: 'どうしたんですか。— ねつがあるんです。', en: 'What happened? — I have a fever.' },
                { jp: '今日は雨なんです。', reading: 'きょうはあめなんです。', en: 'It is raining today (explaining why).' }
            ]
        },
        {
            pattern: '[Plain] んですが、〜ていただけませんか',
            meaning: 'Polite favor request with background reason',
            formula: '[Situation] + んですが、+ [Vて] + いただけませんか',
            note: ' softer and more polite than 〜てください! Great for asking staff, neighbors, or teachers for help.',
            examples: [
                { jp: '場所がわからないんですが、教えていただけませんか。', reading: 'ばしょがわからないんですが、おしえていただけませんか。', en: 'I don’t know the location — could you please tell me?' },
                { jp: '説明書が読めないんですが、見せていただけませんか。', reading: 'せつめいしょがよめないんですが、みせていただけませんか。', en: 'I can’t read the manual — could you show me?' }
            ]
        },
        {
            pattern: '[Q-word] + Vたら いいですか',
            meaning: 'Ask for advice: "What/Where/How should I...?"',
            formula: '[どこで / だれに / どう] + [Vた-form + ら] + いいですか',
            note: 'Use this whenever you need instructions or guidance in daily life in Japan.',
            examples: [
                { jp: 'どこにゴミを出したらいいですか。', reading: 'どこにごみをだしたらいいですか。', en: 'Where should I put out the trash?' },
                { jp: 'だれに連絡したらいいですか。', reading: 'だれにれんらくしたらいいですか。', en: 'Who should I contact?' }
            ]
        },
        {
            pattern: '〜に 遅れます / 〜に 間に合います / 〜を 探しています',
            meaning: 'Key N4 particle collocations for L26',
            formula: '[Event/Time] に 遅れる / 間に合う   ·   [Lost item] を 探す',
            note: 'Watch the particle に with both 遅れる (be late for) and 間に合う (be on time for)!',
            examples: [
                { jp: '会議に遅れました。', reading: 'かいぎにおくれました。', en: 'I was late for the meeting.' },
                { jp: '電車に間に合いました。', reading: 'でんしゃにまにあいました。', en: 'I made it in time for the train.' }
            ]
        }
    ],
    sentences: [
        { jp: 'すみません、財布を落としたんですが、拾いませんでしたか。', reading: 'すみません、さいふをおとしたんですが、ひろいませんでしたか。', en: 'Excuse me, I dropped my wallet — did you happen to find it?' },
        { jp: '燃えるゴミはどこに出したらいいですか。', reading: 'もえるごみはどこにだしたらいいですか。', en: 'Where should I put out burnable trash?' },
        { jp: '明日、都合が悪いんですが、木曜日はいかがですか。', reading: 'あした、つごうがわるいんですが、もくようびはいかがですか。', en: 'Tomorrow is inconvenient for me — how about Thursday?' },
        { jp: 'ボランティアに参加したいんですが、どこで申し込んだらいいですか。', reading: 'ぼらんてぃあにさんかしたいんですが、どこでもうしこんだらいいですか。', en: 'I want to join the volunteer event — where should I sign up?' },
        { jp: '喉が痛くて、気分が悪いんです。', reading: 'のどがいたくて、きぶんがわるいんです。', en: 'My throat hurts and I feel unwell.' }
    ],
    dialogue: {
        title: 'Asking a Neighbor About Trash & Rules',
        lines: [
            { speaker: 'A', jp: 'すみません。ちょっと聞きたいんですが、いいですか。', reading: 'すみません。ちょっとききたいんですが、いいですか。', en: 'Excuse me. I have a quick question — is now okay?' },
            { speaker: 'B', jp: 'はい、何ですか。どうしたんですか。', reading: 'はい、なんですか。どうしたんですか。', en: 'Yes, what is it? What’s the matter?' },
            { speaker: 'A', jp: '燃えるゴミはどこに出したらいいんですか。', reading: 'もえるごみはどこにだしたらいいんですか。', en: 'Where should I put out burnable trash?' },
            { speaker: 'B', jp: 'あの角のゴミ置き場ですよ。火曜日と金曜日の朝です。', reading: 'あのかどのごみおきばですよ。かようびときんようびのあさです。', en: 'At that corner trash station. Tuesday and Friday mornings.' },
            { speaker: 'A', jp: 'ありがとうございます。もう一つ教えていただけませんか。', reading: 'ありがとうございます。もうひとつおしえていただけませんか。', en: 'Thank you. Could you tell me one more thing?' },
            { speaker: 'B', jp: 'ええ、どうぞ！何でも聞いてくださいね。', reading: 'ええ、どうぞ！なんでもきいてくださいね。', en: 'Of course, go ahead! Ask anything.' }
        ]
    },
    quiz: [],
    gamePack: {
        linkedGames: [],
        particles: [
            { before: '会議', beforeR: 'かいぎ', after: '遅れました。', afterR: 'おくれました。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'I was late for the meeting.', explain: '遅れる takes に for the event/time you are late to.' },
            { before: '電車', beforeR: 'でんしゃ', after: '間に合いました。', afterR: 'まにあいました。', answer: 'に', options: ['に', 'を', 'へ', 'と'], en: 'I made it in time for the train.', explain: '間に合う also takes に!' },
            { before: '財布', beforeR: 'さいふ', after: '探しています。', afterR: 'さがしています。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'I am looking for my wallet.', explain: '探す (search for) marks the target item with を.' },
            { before: 'どこ', beforeR: 'どこ', after: 'ゴミを出したらいいですか。', afterR: 'ごみをだしたらいいですか。', answer: 'に', options: ['に', 'を', 'と', 'から'], en: 'Where should I put out the trash?', explain: 'に marks the destination / trash station.' },
            { before: '今日', beforeR: 'きょう', after: '雨なんです。', afterR: 'あめなんです。', answer: 'は', options: ['は', 'を', 'で', 'に'], en: 'It is raining today (explaining).', explain: 'は marks the topic "today" before 雨なんです.' },
            { before: 'ボランティア', beforeR: 'ぼらんてぃあ', after: '参加したいんです。', afterR: 'さんかしたいんです。', answer: 'に', options: ['に', 'を', 'で', 'へ'], en: 'I want to join the volunteer activity.', explain: '参加する always uses に for the event you join.' }
        ],
        sentences: [
            { en: 'What happened? (asking context)', tokens: ['どう', 'した', 'んですか'], readings: ['どう', 'した', 'んですか'], full: 'どうしたんですか。', fullR: 'どうしたんですか。' },
            { en: 'I have a fever (explaining).', tokens: ['熱が', 'ある', 'んです'], readings: ['ねつが', 'ある', 'んです'], full: '熱があるんです。', fullR: 'ねつがあるんです。' },
            { en: 'Could you please teach/tell me?', tokens: ['教えて', 'いただけ', 'ませんか'], readings: ['おしえて', 'いただけ', 'ませんか'], full: '教えていただけませんか。', fullR: 'おしえていただけませんか。' },
            { en: 'Where should I put out the trash?', tokens: ['どこに', 'ゴミを', '出したら', 'いいですか'], readings: ['どこに', 'ごみを', 'だしたら', 'いいですか'], full: 'どこにゴミを出したらいいですか。', fullR: 'どこにごみをだしたらいいですか。' },
            { en: 'I made it in time for the train.', tokens: ['電車', 'に', '間に合い', 'ました'], readings: ['でんしゃ', 'に', 'まにあい', 'ました'], full: '電車に間に合いました。', fullR: 'でんしゃにまにあいました。' },
            { en: 'Who should I contact?', tokens: ['だれに', '連絡', 'したら', 'いいですか'], readings: ['だれに', 'れんらく', 'したら', 'いいですか'], full: 'だれに連絡したらいいですか。', fullR: 'だれにれんらくしたらいいですか。' }
        ],
        roleplay: [
            {
                speaker: 'どうしたんですか。顔が赤いですよ。',
                reading: 'どうしたんですか。かおがあかいですよ。',
                options: ['実は、熱があるんです。', '燃えるゴミです。', '間に合いました。', '説明書です。'],
                optReadings: ['じつは、ねつがあるんです。', 'もえるごみです。', 'まにあいました。', 'せつめいしょです。'],
                answer: 0,
                en: 'What happened? Your face looks red.'
            },
            {
                speaker: 'すみません、場所がわからないんですが…',
                reading: 'すみません、ばしょがわからないんですが…',
                options: ['ああ、こちらへどうぞ。案内します。', 'はい、燃えるゴミです。', '都合が悪いんです。', '財布を拾いました。'],
                optReadings: ['ああ、こちらへどうぞ。あんないします。', 'はい、もえるごみです。', 'つごうがわるいんです。', 'さいふをひろいました。'],
                answer: 0,
                en: 'Excuse me, I don’t know the location…'
            },
            {
                speaker: '燃えるゴミはどこに出したらいいですか。',
                reading: 'もえるごみはどこにだしたらいいですか。',
                options: ['あの角の置き場に出してください。', '熱があるんです。', '参加しませんでした。', '気分がいいです。'],
                optReadings: ['あのかどのおきばにだしてください。', 'ねつがあるんです。', 'さんかしませんでした。', 'きぶんがいいです。'],
                answer: 0,
                en: 'Where should I put out burnable trash?'
            },
            {
                speaker: '明日、都合がいいですか。',
                reading: 'あした、つごうがいいですか。',
                options: ['すみません、明日はちょっと都合が悪いんです。', 'いいえ、電車に間に合いました。', 'ここに財布があります。', '説明書を読んでください。'],
                optReadings: ['すみません、あしたはちょっとつごうがわるいんです。', 'いいえ、でんしゃにまにあいました。', 'ここにさいふがあります。', 'せつめいしょをよんでください。'],
                answer: 0,
                en: 'Is tomorrow convenient for you?'
            },
            {
                speaker: '財布を拾ったんですが、どうしたらいいですか。',
                reading: 'さいふをひろったんですが、どうしたらいいですか。',
                options: ['駅の受付に連絡したらいいですよ。', 'ゴミ置き場に出してください。', '喉が痛いんです。', '遅れます。'],
                optReadings: ['えきのうけつけにれんらくしたらいいですよ。', 'ごみおきばにだしてください。', 'のどがいたいんです。', 'おくれます。'],
                answer: 0,
                en: 'I found a wallet — what should I do?'
            }
        ]
    }
};
