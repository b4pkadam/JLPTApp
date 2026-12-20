/**
 * Playable Game Round Data for N5 Lessons 1–5 (Sentence Builder, Particle Catcher, Roleplay)
 * Now includes complete hiragana readings for EVERY particle prompt, sentence token,
 * and roleplay option so learners can toggle Furigana ON/OFF across ALL question types.
 */

(function attachLessonGameRounds() {
    const D = window.JLPT_LESSONS_DATA;
    if (!D) return;

    const GAME_PACKS = {
        1: {
            linkedGames: [],
            particles: [
                { before: '私', beforeR: 'わたし', after: '学生です。', afterR: 'がくせいです。', answer: 'は', options: ['は', 'を', 'へ', 'で'], en: 'I am a student.', explain: 'は (wa) marks the topic of the sentence.' },
                { before: 'ユナさん', beforeR: 'ゆなさん', after: 'エンジニアです。', afterR: 'えんじにあです。', answer: 'も', options: ['は', 'も', 'の', 'か'], en: 'Yuna is also an engineer.', explain: 'も means "also / too" and replaces は.' },
                { before: 'さくら病院', beforeR: 'さくらびょういん', after: '医者です。', afterR: 'いしゃです。', answer: 'の', options: ['は', 'も', 'の', 'か'], en: 'A doctor at Sakura Hospital.', explain: 'の links an organization to a person or role.' },
                { before: 'ケンさんは学生です', beforeR: 'けんさんはがくせいです', after: '。', afterR: '', answer: 'か', options: ['は', 'も', 'の', 'か'], en: 'Is Ken a student?', explain: 'か turns a polite statement into a question.' },
                { before: '私は医者', beforeR: 'わたしはいしゃ', after: 'ありません。', afterR: 'ありません。', answer: 'じゃ', options: ['じゃ', 'は', 'も', 'の'], en: 'I am not a doctor.', explain: 'じゃありません is the polite negative ending for nouns.' }
            ],
            sentences: [
                { en: 'I am a student.', tokens: ['私', 'は', '学生', 'です'], readings: ['わたし', 'は', 'がくせい', 'です'], full: '私は学生です。', fullR: 'わたしはがくせいです。' },
                { en: 'I am not a doctor.', tokens: ['私', 'は', '医者', 'じゃありません'], readings: ['わたし', 'は', 'いしゃ', 'じゃありません'], full: '私は医者じゃありません。', fullR: 'わたしはいしゃじゃありません。' },
                { en: 'Ken is also a student.', tokens: ['ケンさん', 'も', '学生', 'です'], readings: ['けんさん', 'も', 'がくせい', 'です'], full: 'ケンさんも学生です。', fullR: 'けんさんもがくせいです。' },
                { en: 'Who is that person? (polite)', tokens: ['あの方', 'は', 'どなた', 'ですか'], readings: ['あのかた', 'は', 'どなた', 'ですか'], full: 'あの方はどなたですか。', fullR: 'あのかたはどなたですか。' },
                { en: 'I am a student at Tokyo University.', tokens: ['私は', '東京大学の', '学生', 'です'], readings: ['わたしは', 'とうきょうだいがくの', 'がくせい', 'です'], full: '私は東京大学の学生です。', fullR: 'わたしはとうきょうだいがくのがくせいです。' }
            ],
            roleplay: [
                { speaker: 'はじめまして。田中です。', reading: 'はじめまして。たなかです。', options: ['よろしくお願いします。', '医者じゃありません。', 'おいくつですか。', '病院です。'], optReadings: ['よろしくおねがいします。', 'いしゃじゃありません。', 'おいくつですか。', 'びょういんです。'], answer: 0, en: 'Nice to meet you. I am Tanaka.' },
                { speaker: 'エンジニアですか。', reading: 'えんじにあですか。', options: ['はい、そうです。', 'どなたですか。', 'みなさんです。', 'インドです。'], optReadings: ['はい、そうです。', 'どなたですか。', 'みなさんです。', 'いんどです。'], answer: 0, en: 'Are you an engineer?' },
                { speaker: 'あの方はどなたですか。', reading: 'あのかたはどなたですか。', options: ['佐藤先生です。', 'はい、学生です。', 'いいえ、違います。', '二十歳です。'], optReadings: ['さとうせんせいです。', 'はい、がくせいです。', 'いいえ、ちがいます。', 'はたちです。'], answer: 0, en: 'Who is that person over there?' },
                { speaker: '失礼ですが、おいくつですか。', reading: 'しつれいですが、おいくつですか。', options: ['二十五歳です。', '日本人です。', '会社員です。', '大学です。'], optReadings: ['にじゅうごさいです。', 'にほんじんです。', 'かいしゃいんです。', 'だいがくです。'], answer: 0, en: 'Excuse me, how old are you?' }
            ]
        },
        2: {
            linkedGames: [
                { label: '🧺 Play Study Room', fn: "startVocabSortGame(1, 'study')" }
            ],
            particles: [
                { before: 'これはだれ', beforeR: 'これはだれ', after: '傘ですか。', afterR: 'かさですか。', answer: 'の', options: ['は', 'の', 'も', 'か'], en: 'Whose umbrella is this?', explain: 'だれの means "whose".' },
                { before: 'これ', beforeR: 'これ', after: '辞書です。', afterR: 'じしょです。', answer: 'は', options: ['は', 'の', 'も', 'を'], en: 'This is a dictionary.', explain: 'は marks the topic "this".' },
                { before: 'これは日本語', beforeR: 'これはにほんご', after: '本です。', afterR: 'ほんです。', answer: 'の', options: ['は', 'も', 'の', 'か'], en: 'This is a Japanese book.', explain: 'の describes what the book is about.' },
                { before: 'それはペンです', beforeR: 'それはぺんです', after: '、鉛筆ですか。', afterR: '、えんぴつですか。', answer: 'か', options: ['の', 'も', 'か', 'は'], en: 'Is that a pen or a pencil?', explain: 'Use か after each option for "A or B?" questions.' }
            ],
            sentences: [
                { en: 'What is this?', tokens: ['これ', 'は', '何', 'ですか'], readings: ['これ', 'は', 'なん', 'ですか'], full: 'これは何ですか。', fullR: 'これはなんですか。' },
                { en: 'This umbrella is mine.', tokens: ['この', '傘は', '私の', 'です'], readings: ['この', 'かさは', 'わたしの', 'です'], full: 'この傘は私のです。', fullR: 'このかさはわたしのです。' },
                { en: 'Whose bag is that over there?', tokens: ['あの', '鞄は', 'だれの', 'ですか'], readings: ['あの', 'かばんは', 'だれの', 'ですか'], full: 'あの鞄はだれのですか。', fullR: 'あのかばんはだれのですか。' },
                { en: 'That is a car magazine.', tokens: ['それ', 'は', '車雑誌', 'です'], readings: ['それ', 'は', 'くるまざっし', 'です'], full: 'それは車雑誌です。', fullR: 'それはくるまざっしです。' }
            ],
            roleplay: [
                { speaker: 'これは何ですか。', reading: 'これはなんですか。', options: ['それは手帳です。', 'はい、そうです。', 'いいえ、違います。', 'どなたですか。'], optReadings: ['それはてちょうです。', 'はい、そうです。', 'いいえ、ちがいます。', 'どなたですか。'], answer: 0, en: 'What is this?' },
                { speaker: 'この鍵はあなたのですか。', reading: 'このかぎはあなたのですか。', options: ['いいえ、ユキさんのです。', 'それは鍵です。', '三千円です。', 'こちらです。'], optReadings: ['いいえ、ゆきさんのです。', 'それはかぎです。', 'さんぜんえんです。', 'こちらです。'], answer: 0, en: 'Is this key yours?' },
                { speaker: 'それは「6」ですか、「9」ですか。', reading: 'それはろくですか、きゅうですか。', options: ['「9」です。', 'はい、そうです。', 'いいえ、違います。', '私のです。'], optReadings: ['きゅうです。', 'はい、そうです。', 'いいえ、ちがいます。', 'わたしのです。'], answer: 0, en: 'Is that a 6 or a 9?' },
                { speaker: 'これ、どうぞ。', reading: 'これ、どうぞ。', options: ['ありがとうございます。', '違います。', 'だれの傘ですか。', '何ですか。'], optReadings: ['ありがとうございます。', 'ちがいます。', 'だれのかさですか。', 'なんですか。'], answer: 0, en: 'Here you go (for you).' }
            ]
        },
        3: {
            linkedGames: [
                { label: '🧺 Play Entrance Room', fn: "startVocabSortGame(1, 'entrance')" }
            ],
            particles: [
                { before: 'ここ', beforeR: 'ここ', after: '食堂です。', afterR: 'しょくどうです。', answer: 'は', options: ['は', 'の', 'も', 'を'], en: 'Here is the cafeteria.', explain: 'は marks the location topic.' },
                { before: 'これはどこ', beforeR: 'これはどこ', after: '時計ですか。', afterR: 'とけいですか。', answer: 'の', options: ['は', 'の', 'か', 'に'], en: 'What country is this watch from?', explain: 'どこの asks the origin or maker.' },
                { before: '受付は一階です', beforeR: 'うけつけはいっかいです', after: '。', afterR: '', answer: 'か', options: ['は', 'の', 'も', 'か'], en: 'Is reception on the 1st floor?', explain: 'か makes it a question.' },
                { before: 'フランスのワイン', beforeR: 'ふらんすのわいん', after: 'ください。', afterR: 'ください。', answer: 'を', options: ['を', 'は', 'の', 'で'], en: 'I will take the French wine, please.', explain: '〜をください asks to buy or receive an item.' }
            ],
            sentences: [
                { en: 'Where is the restroom?', tokens: ['トイレ', 'は', 'どこ', 'ですか'], readings: ['といれ', 'は', 'どこ', 'ですか'], full: 'トイレはどこですか。', fullR: 'といれはどこですか。' },
                { en: 'The elevator is this way.', tokens: ['エレベーター', 'は', 'こちら', 'です'], readings: ['えれべーたー', 'は', 'こちら', 'です'], full: 'エレベーターはこちらです。', fullR: 'えれべーたーはこちらです。' },
                { en: 'How much is this bag?', tokens: ['この', '鞄は', 'いくら', 'ですか'], readings: ['この', 'かばんは', 'いくら', 'ですか'], full: 'この鞄はいくらですか。', fullR: 'このかばんはいくらですか。' },
                { en: 'Where are you from? (polite)', tokens: ['お国', 'は', 'どちら', 'ですか'], readings: ['おくに', 'は', 'どちら', 'ですか'], full: 'お国はどちらですか。', fullR: 'おくにはどちらですか。' }
            ],
            roleplay: [
                { speaker: 'すみません、トイレはどこですか。', reading: 'すみません、といれはどこですか。', options: ['あそこです。', '五千円です。', 'インドです。', '違います。'], optReadings: ['あそこです。', 'ごせんえんです。', 'いんどです。', 'ちがいます。'], answer: 0, en: 'Excuse me, where is the restroom?' },
                { speaker: 'お国はどちらですか。', reading: 'おくにはどちらですか。', options: ['インドです。', '一階です。', '三千円です。', '食堂です。'], optReadings: ['いんどです。', 'いっかいです。', 'さんぜんえんです。', 'しょくどうです。'], answer: 0, en: 'Where are you from?' },
                { speaker: 'この時計はいくらですか。', reading: 'このとけいはいくらですか。', options: ['一万二千円です。', 'あちらです。', '日本の時計です。', '教室です。'], optReadings: ['いちまんにせんえんです。', 'あちらです。', 'にほんのとけいです。', 'きょうしつです。'], answer: 0, en: 'How much is this watch?' },
                { speaker: '日本のカメラです。三万円です。', reading: 'にほんのかめらです。さんまんえんです。', options: ['じゃあ、これをください。', 'トイレはどこですか。', 'おいくつですか。', 'はい、学生です。'], optReadings: ['じゃあ、これをください。', 'といれはどこですか。', 'おいくつですか。', 'はい、がくせいです。'], answer: 0, en: 'It is a Japanese camera. 30,000 yen.' }
            ]
        },
        4: {
            linkedGames: [
                { label: '⚡ Play Verb Rush', fn: 'startVerbRushGame()' }
            ],
            particles: [
                { before: '毎朝六時', beforeR: 'まいあさろくじ', after: '起きます。', afterR: 'おきます。', answer: 'に', options: ['に', 'で', 'を', 'から'], en: 'I wake up at 6 every morning.', explain: 'Use に with specific clock times.' },
                { before: '銀行は九時', beforeR: 'ぎんこうはくじ', after: '三時までです。', afterR: 'さんじまでです。', answer: 'から', options: ['に', 'から', 'まで', 'を'], en: 'The bank is open from 9 to 3.', explain: 'から marks the starting time.' },
                { before: '九時から五時', beforeR: 'くじからごじ', after: '働きます。', afterR: 'はたらきます。', answer: 'まで', options: ['に', 'から', 'まで', 'で'], en: 'I work from 9 until 5.', explain: 'まで marks the ending time.' },
                { before: '日曜日', beforeR: 'にちようび', after: '休みます。', afterR: 'やすみます。', answer: 'に', options: ['に', 'で', 'を', 'へ'], en: 'I rest on Sunday.', explain: 'Use に with days of the week.' },
                { before: '毎晩十一時', beforeR: 'まいばんじゅういちじ', after: '寝ます。', afterR: 'ねます。', answer: 'に', options: ['に', 'から', 'まで', 'で'], en: 'I sleep at 11 every night.', explain: 'Use に with exact clock times.' }
            ],
            sentences: [
                { en: 'It is 7:30 now.', tokens: ['今、', '七時半', 'です'], readings: ['いま、', 'しちじはん', 'です'], full: '今、七時半です。', fullR: 'いま、しちじはんです。' },
                { en: 'I go to bed at 11 o’clock.', tokens: ['十一時', 'に', '寝ます'], readings: ['じゅういちじ', 'に', 'ねます'], full: '十一時に寝ます。', fullR: 'じゅういちじにねます。' },
                { en: 'Yesterday I did not study.', tokens: ['昨日', 'は', '勉強しませんでした'], readings: ['きのう', 'は', 'べんきょうしませんでした'], full: '昨日は勉強しませんでした。', fullR: 'きのうはべんきょうしませんでした。' },
                { en: 'The library is open from 9 to 8.', tokens: ['図書館は', '九時から', '八時まで', 'です'], readings: ['としょかんは', 'くじから', 'はちじまで', 'です'], full: '図書館は九時から八時までです。', fullR: 'としょかんはくじからはちじまでです。' }
            ],
            roleplay: [
                { speaker: '今、何時ですか。', reading: 'いま、なんじですか。', options: ['七時五十分です。', '月曜日です。', '図書館です。', '勉強します。'], optReadings: ['しちじごじゅっぷんです。', 'げつようびです。', 'としょかんです。', 'べんきょうします。'], answer: 0, en: 'What time is it now?' },
                { speaker: '毎晩、何時に寝ますか。', reading: 'まいばん、なんじにねますか。', options: ['十一時に寝ます。', '今朝起きました。', '三千円です。', '銀行です。'], optReadings: ['じゅういちじにねます。', 'けさおきました。', 'さんぜんえんです。', 'ぎんこうです。'], answer: 0, en: 'What time do you sleep every night?' },
                { speaker: '昨日は勉強しましたか。', reading: 'きのうはべんきょうしましたか。', options: ['いいえ、勉強しませんでした。', 'はい、勉強しません。', '月曜日です。', '七時半です。'], optReadings: ['いいえ、べんきょうしませんでした。', 'はい、べんきょうしません。', 'げつようびです。', 'しちじはんです。'], answer: 0, en: 'Did you study yesterday?' },
                { speaker: '図書館の休みは何曜日ですか。', reading: 'としょかんのやすみはなんようびですか。', options: ['月曜日です。', '九時からです。', '三万円です。', 'あそこです。'], optReadings: ['げつようびです。', 'くじからです。', 'さんまんえんです。', 'あそこです。'], answer: 0, en: 'What day is the library closed?' }
            ]
        },
        5: {
            linkedGames: [
                { label: '🎬 City & Travel Verbs', fn: "startActionMatcherGame('city_verbs')" },
                { label: '⚡ Verb Rush', fn: 'startVerbRushGame()' }
            ],
            particles: [
                { before: '明日、京都', beforeR: 'あした、きょうと', after: '行きます。', afterR: 'いきます。', answer: 'へ', options: ['へ', 'で', 'を', 'と'], en: 'Tomorrow I go to Kyoto.', explain: 'へ (e) marks the destination of motion.' },
                { before: '新幹線', beforeR: 'しんかんせん', after: '大阪へ行きます。', afterR: 'おおさかへいきます。', answer: 'で', options: ['へ', 'で', 'に', 'と'], en: 'I go to Osaka by bullet train.', explain: 'で marks the means of transport.' },
                { before: '家族', beforeR: 'かぞく', after: '日本へ来ました。', afterR: 'にほんへきました。', answer: 'と', options: ['へ', 'で', 'と', 'の'], en: 'I came to Japan with my family.', explain: 'と marks a companion ("with").' },
                { before: '何', beforeR: 'なん', after: '学校へ行きますか。', afterR: 'がっこうへいきますか。', answer: 'で', options: ['に', 'で', 'へ', 'を'], en: 'How do you go to school?', explain: '何で (なんで) asks "by what transport?"' },
                { before: 'どこ', beforeR: 'どこ', after: '行きませんでした。', afterR: 'いきませんでした。', answer: 'も', options: ['も', 'へ', 'で', 'と'], en: 'I did not go anywhere.', explain: 'どこも + negative means "nowhere / not anywhere."' }
            ],
            sentences: [
                { en: 'I go to the station on foot.', tokens: ['駅まで', '歩いて', '行きます'], readings: ['えきまで', 'あるいて', 'いきます'], full: '駅まで歩いて行きます。', fullR: 'えきまであるいていきます。' },
                { en: 'I go to the supermarket alone.', tokens: ['一人で', 'スーパーへ', '行きます'], readings: ['ひとりで', 'すーぱーへ', 'いきます'], full: '一人でスーパーへ行きます。', fullR: 'ひとりですーぱーへいきます。' },
                { en: 'Next week I go to Okinawa with friends.', tokens: ['来週、', '友達と', '沖縄へ', '行きます'], readings: ['らいしゅう、', 'ともだちと', 'おきなわへ', 'いきます'], full: '来週、友達と沖縄へ行きます。', fullR: 'らいしゅう、ともだちとおきなわへいきます。' },
                { en: 'When is your birthday?', tokens: ['誕生日', 'は', 'いつ', 'ですか'], readings: ['たんじょうび', 'は', 'いつ', 'ですか'], full: '誕生日はいつですか。', fullR: 'たんじょうびはいつですか。' }
            ],
            roleplay: [
                { speaker: '週末、どこか行きますか。', reading: 'しゅうまつ、どこかいきますか。', options: ['はい、京都へ行きます。', '自転車です。', '四月九日です。', '一人です。'], optReadings: ['はい、きょうとへいきます。', 'じてんしゃです。', 'しがつここのかです。', 'ひとりです。'], answer: 0, en: 'Are you going somewhere this weekend?' },
                { speaker: 'だれと行きますか。', reading: 'だれといきますか。', options: ['家族と行きます。', '新幹線で行きます。', '京都へ行きます。', '日曜日です。'], optReadings: ['かぞくといきます。', 'しんかんせんでいきます。', 'きょうとへいきます。', 'にちようびです。'], answer: 0, en: 'Who are you going with?' },
                { speaker: '何で学校へ行きますか。', reading: 'なんでがっこうへいきますか。', options: ['歩いて行きます。', '友達と行きます。', '月曜日に行きます。', '来週です。'], optReadings: ['あるいていきます。', 'ともだちといきます。', 'げつようびにいきます。', 'らいしゅうです。'], answer: 0, en: 'How do you go to school?' },
                { speaker: '昨日、どこへ行きましたか。', reading: 'きのう、どこへいきましたか。', options: ['どこも行きませんでした。', 'どこも行きました。', '明日行きます。', '四月です。'], optReadings: ['どこもいきませんでした。', 'どこもいきました。', 'あしたいきます。', 'しがつです。'], answer: 0, en: 'Where did you go yesterday?' }
            ]
        }
    };

    for (const [id, pack] of Object.entries(GAME_PACKS)) {
        if (D[id]) D[id].gamePack = pack;
    }
})();
