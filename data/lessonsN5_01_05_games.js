/**
 * Playable Game Round Data for N5 Lessons 1–5 (Sentence Builder, Particle Catcher, Roleplay)
 * Attaches cleanly onto window.JLPT_LESSONS_DATA[1..5] so vocab/grammar/dialogue remain the
 * single source of truth for the compact Cheat Sheet drawer & Speed Match rounds.
 */

(function attachLessonGameRounds() {
    const D = window.JLPT_LESSONS_DATA;
    if (!D) return;

    const GAME_PACKS = {
        1: {
            linkedGames: [],
            particles: [
                { before: '私', after: '学生です。', answer: 'は', options: ['は', 'を', 'へ', 'で'], en: 'I am a student.', explain: 'は (wa) marks the topic of the sentence.' },
                { before: 'ユナさん', after: 'エンジニアです。', answer: 'も', options: ['は', 'も', 'の', 'か'], en: 'Yuna is also an engineer.', explain: 'も means "also / too" and replaces は.' },
                { before: 'さくら病院', after: '医者です。', answer: 'の', options: ['は', 'も', 'の', 'か'], en: 'A doctor at Sakura Hospital.', explain: 'の links an organization to a person or role.' },
                { before: 'ケンさんは学生です', after: '。', answer: 'か', options: ['は', 'も', 'の', 'か'], en: 'Is Ken a student?', explain: 'か turns a polite statement into a question.' }
            ],
            sentences: [
                { en: 'I am a student.', tokens: ['私', 'は', '学生', 'です'], full: '私は学生です。' },
                { en: 'I am not a doctor.', tokens: ['私', 'は', '医者', 'じゃありません'], full: '私は医者じゃありません。' },
                { en: 'Ken is also a student.', tokens: ['ケンさん', 'も', '学生', 'です'], full: 'ケンさんも学生です。' },
                { en: 'Who is that person? (polite)', tokens: ['あの方', 'は', 'どなた', 'ですか'], full: 'あの方はどなたですか。' }
            ],
            roleplay: [
                { speaker: 'はじめまして。田中です。', reading: 'はじめまして。たなかです。', options: ['よろしくお願いします。', '医者じゃありません。', 'おいくつですか。', '病院です。'], answer: 0, en: 'Nice to meet you. I am Tanaka.' },
                { speaker: 'エンジニアですか。', reading: 'えんじにあですか。', options: ['はい、そうです。', 'どなたですか。', 'みなさんです。', 'インドです。'], answer: 0, en: 'Are you an engineer?' },
                { speaker: 'あの方はどなたですか。', reading: 'あのかたはどなたですか。', options: ['佐藤先生です。', 'はい、学生です。', 'いいえ、違います。', '二十歳です。'], answer: 0, en: 'Who is that person over there?' },
                { speaker: '失礼ですが、おいくつですか。', reading: 'しつれいですが、おいくつですか。', options: ['二十五歳です。', '日本人です。', '会社員です。', '大学です。'], answer: 0, en: 'Excuse me, how old are you?' }
            ]
        },
        2: {
            linkedGames: [
                { label: '🧺 Play Study Room', fn: "startVocabSortGame(1, 'study')" }
            ],
            particles: [
                { before: 'これはだれ', after: '傘ですか。', answer: 'の', options: ['は', 'の', 'も', 'か'], en: 'Whose umbrella is this?', explain: 'だれの means "whose".' },
                { before: 'これ', after: '辞書です。', answer: 'は', options: ['は', 'の', 'も', 'を'], en: 'This is a dictionary.', explain: 'は marks the topic "this".' },
                { before: 'これは日本語', after: '本です。', answer: 'の', options: ['は', 'も', 'の', 'か'], en: 'This is a Japanese book.', explain: 'の describes what the book is about.' },
                { before: 'それはペンです', after: '、鉛筆ですか。', answer: 'か', options: ['の', 'も', 'か', 'は'], en: 'Is that a pen or a pencil?', explain: 'Use か after each option for "A or B?" questions.' }
            ],
            sentences: [
                { en: 'What is this?', tokens: ['これ', 'は', '何', 'ですか'], full: 'これは何ですか。' },
                { en: 'This umbrella is mine.', tokens: ['この', '傘は', '私の', 'です'], full: 'この傘は私のです。' },
                { en: 'Whose bag is that over there?', tokens: ['あの', '鞄は', 'だれの', 'ですか'], full: 'あの鞄はだれのですか。' },
                { en: 'That is a car magazine.', tokens: ['それ', 'は', '車雑誌', 'です'], full: 'それは車雑誌です。' }
            ],
            roleplay: [
                { speaker: 'これは何ですか。', reading: 'これはなんですか。', options: ['それは手帳です。', 'はい、そうです。', 'いいえ、違います。', 'どなたですか。'], answer: 0, en: 'What is this?' },
                { speaker: 'この鍵はあなたのですか。', reading: 'このかぎはあなたのですか。', options: ['いいえ、ユキさんのです。', 'それは鍵です。', '三千円です。', 'こちらです。'], answer: 0, en: 'Is this key yours?' },
                { speaker: 'それは「6」ですか、「9」ですか。', reading: 'それはろくですか、きゅうですか。', options: ['「9」です。', 'はい、そうです。', 'いいえ、違います。', '私のです。'], answer: 0, en: 'Is that a 6 or a 9?' },
                { speaker: 'これ、どうぞ。', reading: 'これ、どうぞ。', options: ['ありがとうございます。', '違います。', 'だれの傘ですか。', '何ですか。'], answer: 0, en: 'Here you go (for you).' }
            ]
        },
        3: {
            linkedGames: [
                { label: '🧺 Play Entrance Room', fn: "startVocabSortGame(1, 'entrance')" }
            ],
            particles: [
                { before: 'ここ', after: '食堂です。', answer: 'は', options: ['は', 'の', 'も', 'を'], en: 'Here is the cafeteria.', explain: 'は marks the location topic.' },
                { before: 'これはどこ', after: '時計ですか。', answer: 'の', options: ['は', 'の', 'か', 'に'], en: 'What country is this watch from?', explain: 'どこの asks the origin or maker.' },
                { before: '受付は一階です', after: '。', answer: 'か', options: ['は', 'の', 'も', 'か'], en: 'Is reception on the 1st floor?', explain: 'か makes it a question.' },
                { before: 'フランスのワイン', after: 'ください。', answer: 'を', options: ['を', 'は', 'の', 'で'], en: 'I will take the French wine, please.', explain: '〜をください asks to buy or receive an item.' }
            ],
            sentences: [
                { en: 'Where is the restroom?', tokens: ['トイレ', 'は', 'どこ', 'ですか'], full: 'トイレはどこですか。' },
                { en: 'The elevator is this way.', tokens: ['エレベーター', 'は', 'こちら', 'です'], full: 'エレベーターはこちらです。' },
                { en: 'How much is this bag?', tokens: ['この', '鞄は', 'いくら', 'ですか'], full: 'この鞄はいくらですか。' },
                { en: 'Where are you from? (polite)', tokens: ['お国', 'は', 'どちら', 'ですか'], full: 'お国はどちらですか。' }
            ],
            roleplay: [
                { speaker: 'すみません、トイレはどこですか。', reading: 'すみません、といれはどこですか。', options: ['あそこです。', '五千円です。', 'インドです。', '違います。'], answer: 0, en: 'Excuse me, where is the restroom?' },
                { speaker: 'お国はどちらですか。', reading: 'おくにはどちらですか。', options: ['インドです。', '一階です。', '三千円です。', '食堂です。'], answer: 0, en: 'Where are you from?' },
                { speaker: 'この時計はいくらですか。', reading: 'このとけいはいくらですか。', options: ['一万二千円です。', 'あちらです。', '日本の時計です。', '教室です。'], answer: 0, en: 'How much is this watch?' },
                { speaker: '日本のカメラです。三万円です。', reading: 'にほんのかめらです。さんまんえんです。', options: ['じゃあ、これをください。', 'トイレはどこですか。', 'おいくつですか。', 'はい、学生です。'], answer: 0, en: 'It is a Japanese camera. 30,000 yen.' }
            ]
        },
        4: {
            linkedGames: [
                { label: '⚡ Play Verb Rush', fn: 'startVerbRushGame()' }
            ],
            particles: [
                { before: '毎朝六時', after: '起きます。', answer: 'に', options: ['に', 'で', 'を', 'から'], en: 'I wake up at 6 every morning.', explain: 'Use に with specific clock times.' },
                { before: '銀行は九時', after: '三時までです。', answer: 'から', options: ['に', 'から', 'まで', 'を'], en: 'The bank is open from 9 to 3.', explain: 'から marks the starting time.' },
                { before: '九時から五時', after: '働きます。', answer: 'まで', options: ['に', 'から', 'まで', 'で'], en: 'I work from 9 until 5.', explain: 'まで marks the ending time.' },
                { before: '日曜日', after: '休みます。', answer: 'に', options: ['に', 'で', 'を', 'へ'], en: 'I rest on Sunday.', explain: 'Use に with days of the week.' }
            ],
            sentences: [
                { en: 'It is 7:30 now.', tokens: ['今、', '七時半', 'です'], full: '今、七時半です。' },
                { en: 'I go to bed at 11 o’clock.', tokens: ['十一時', 'に', '寝ます'], full: '十一時に寝ます。' },
                { en: 'Yesterday I did not study.', tokens: ['昨日', 'は', '勉強しませんでした'], full: '昨日は勉強しませんでした。' },
                { en: 'The library is open from 9 to 8.', tokens: ['図書館は', '九時から', '八時まで', 'です'], full: '図書館は九時から八時までです。' }
            ],
            roleplay: [
                { speaker: '今、何時ですか。', reading: 'いま、なんじですか。', options: ['七時五十分です。', '月曜日です。', '図書館です。', '勉強します。'], answer: 0, en: 'What time is it now?' },
                { speaker: '毎晩、何時に寝ますか。', reading: 'まいばん、なんじにねますか。', options: ['十一時に寝ます。', '今朝起きました。', '三千円です。', '銀行です。'], answer: 0, en: 'What time do you sleep every night?' },
                { speaker: '昨日は勉強しましたか。', reading: 'きのうはべんきょうしましたか。', options: ['いいえ、勉強しませんでした。', 'はい、勉強しません。', '月曜日です。', '七時半です。'], answer: 0, en: 'Did you study yesterday?' },
                { speaker: '図書館の休みは何曜日ですか。', reading: 'としょかんのやすみはなんようびですか。', options: ['月曜日です。', '九時からです。', '三万円です。', 'あそこです。'], answer: 0, en: 'What day is the library closed?' }
            ]
        },
        5: {
            linkedGames: [
                { label: '🎬 City & Travel Verbs', fn: "startActionMatcherGame('city_verbs')" },
                { label: '⚡ Verb Rush', fn: 'startVerbRushGame()' }
            ],
            particles: [
                { before: '明日、京都', after: '行きます。', answer: 'へ', options: ['へ', 'で', 'を', 'と'], en: 'Tomorrow I go to Kyoto.', explain: 'へ (e) marks the destination of motion.' },
                { before: '新幹線', after: '大阪へ行きます。', answer: 'で', options: ['へ', 'で', 'に', 'と'], en: 'I go to Osaka by bullet train.', explain: 'で marks the means of transport.' },
                { before: '家族', after: '日本へ来ました。', answer: 'と', options: ['へ', 'で', 'と', 'の'], en: 'I came to Japan with my family.', explain: 'と marks a companion ("with").' },
                { before: '何', after: '学校へ行きますか。', answer: 'で', options: ['に', 'で', 'へ', 'を'], en: 'How do you go to school?', explain: '何で (なんで) asks "by what transport?"' }
            ],
            sentences: [
                { en: 'I go to the station on foot.', tokens: ['駅まで', '歩いて', '行きます'], full: '駅まで歩いて行きます。' },
                { en: 'I go to the supermarket alone.', tokens: ['一人で', 'スーパーへ', '行きます'], full: '一人でスーパーへ行きます。' },
                { en: 'Next week I go to Okinawa with friends.', tokens: ['来週、', '友達と', '沖縄へ', '行きます'], full: '来週、友達と沖縄へ行きます。' },
                { en: 'When is your birthday?', tokens: ['誕生日', 'は', 'いつ', 'ですか'], full: '誕生日はいつですか。' }
            ],
            roleplay: [
                { speaker: '週末、どこか行きますか。', reading: 'しゅうまつ、どこかいきますか。', options: ['はい、京都へ行きます。', '自転車です。', '四月九日です。', '一人です。'], answer: 0, en: 'Are you going somewhere this weekend?' },
                { speaker: 'だれと行きますか。', reading: 'だれといきますか。', options: ['家族と行きます。', '新幹線で行きます。', '京都へ行きます。', '日曜日です。'], answer: 0, en: 'Who are you going with?' },
                { speaker: '何で学校へ行きますか。', reading: 'なんでがっこうへいきますか。', options: ['歩いて行きます。', '友達と行きます。', '月曜日に行きます。', '来週です。'], answer: 0, en: 'How do you go to school?' },
                { speaker: '昨日、どこへ行きましたか。', reading: 'きのう、どこへいきましたか。', options: ['どこも行きませんでした。', 'どこも行きました。', '明日行きます。', '四月です。'], answer: 0, en: 'Where did you go yesterday?' }
            ]
        }
    };

    for (const [id, pack] of Object.entries(GAME_PACKS)) {
        if (D[id]) {
            D[id].gamePack = pack;
        }
    }
})();
