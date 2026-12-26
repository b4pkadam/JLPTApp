/**
 * JLPT N4 Structured Lesson — Lesson 38 (第38課 / Minna no Nihongo II)
 * Complete Lesson Coverage (researched from Minna no Nihongo Shokyū II):
 *  - 52 Kotoba (verbs with ます + dict + group, adjectives, life/hospital/school/office nouns, counters & Kaiwa expressions)
 *  - 7 Grammar Patterns (Nominalization 〜のは adj, 〜のが likes/skills/speed, 〜のを忘れました, 〜のを知っていますか, Emphasis/Cleft 〜のは N です, 〜の vs 〜こと, Key L38 collocations & 大きな/小さな)
 *  - 10 Example Sentences (Reibun)
 *  - Full 12-line Kaiwa (Dialogue — 研究室で・回覧とお手伝い / Office circular, tidying up & locking up)
 *  - BIG Renshuu A (6 groups) / B (16 full sentences) / C (5 dialogues) + Quick Reference Card
 *  - Rich Game Pack (naturally sized — 140 playable rounds!):
 *      · 52 Speed Match (all kotoba)
 *      · 22 BIG Interactive Renshuu (れんしゅう) Practice questions
 *      · 16 Particle & Grammar Fill-in prompts (tagged kind: 'particle' | 'grammar')
 *      · 14 Sentence Builder prompts
 *      · 14 Kanji → Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
 *      · 11 Listening (聴解) audio-only comprehension prompts
 *      · 11 Roleplay Reply prompts (with optReadings & optEn)
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[38] = {
    id: 38,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Nominalizing Actions with の',
    titleJp: '〜のは・〜のが・〜のを',
    summary: 'Complete Lesson 38: turning verbs into nouns with の (〜のは adj, 〜のが好き/上手/早い, 〜のを忘れました, 〜のを知っていますか, cleft emphasis 〜のは N です), 〜の vs 〜こと, 52 kotoba, 22 BIG Renshuu drills & kanji-to-hiragana choice quiz.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: '育てます', reading: 'そだてます', en: 'raise / grow (children, plants)', pos: 'verb', polite: '育てます', dict: '育てる (そだてる) · G2 tr.' },
        { cat: 'Verbs', jp: '運びます', reading: 'はこびます', en: 'carry / transport', pos: 'verb', polite: '運びます', dict: '運ぶ (はこぶ) · G1 tr.' },
        { cat: 'Verbs', jp: '亡くなります', reading: 'なくなります', en: 'pass away (polite)', pos: 'verb', polite: '亡くなります', dict: '亡くなる · G1 int.' },
        { cat: 'Verbs', jp: '入院します', reading: 'にゅういんします', en: 'be hospitalized / enter hospital', pos: 'verb', polite: '入院します', dict: '入院する · G3 int.' },
        { cat: 'Verbs', jp: '退院します', reading: 'たいいんします', en: 'leave hospital / be discharged', pos: 'verb', polite: '退院します', dict: '退院する · G3 int.' },
        { cat: 'Verbs', jp: '入れます', reading: 'いれます', en: 'turn on (power: 電源を〜)', pos: 'verb', polite: '入れます', dict: '入れる (いれる) · G2 tr.' },
        { cat: 'Verbs', jp: '切ります', reading: 'きります', en: 'turn off (power: 電源を〜)', pos: 'verb', polite: '切ります', dict: '切る (きる) · G1 tr.' },
        { cat: 'Verbs', jp: '掛けます', reading: 'かけます', en: 'lock (かぎを〜)', pos: 'verb', polite: '掛けます', dict: '掛ける (かける) · G2 tr.' },
        { cat: 'Verbs', jp: '付きます', reading: 'つきます', en: 'tell (a lie: うそを〜)', pos: 'verb', polite: 'つきます', dict: 'つく (うそを〜) · G1 tr.' },
        { cat: 'Verbs', jp: '整理します', reading: 'せいりします', en: 'organize / tidy / sort', pos: 'verb', polite: '整理します', dict: '整理する · G3 tr.' },
        { cat: 'Verbs', jp: '押します', reading: 'おします', en: 'stamp / press (はんこを〜)', pos: 'verb', polite: '押します', dict: '押す (おす) · G1 tr.' },
        { cat: 'Verbs', jp: '世話をします', reading: 'せわをします', en: 'take care of', pos: 'verb', polite: '世話をします', dict: '世話をする · G3 tr.' },
        { cat: 'Verbs', jp: '経ちます', reading: 'たちます', en: 'pass (time: 三年が〜)', pos: 'verb', polite: '経ちます', dict: '経つ (たつ) · G1 int.' },
        { cat: 'Verbs', jp: '似ています', reading: 'にています', en: 'resemble / look alike', pos: 'verb', polite: '似ています', dict: '似る (にる) · G2 int.' },
        { cat: 'Verbs', jp: '回覧します', reading: 'かいらんします', en: 'circulate / pass around', pos: 'verb', polite: '回覧します', dict: '回覧する · G3 tr.' },
        { cat: 'Verbs', jp: 'けんかします', reading: 'けんかします', en: 'quarrel / argue / fight', pos: 'verb', polite: 'けんかします', dict: 'けんかする · G3' },

        // ===== Adjectives & Adverbs =====
        { cat: 'Adjectives & Adverbs', jp: '気持ちがいい', reading: 'きもちがいい', en: 'pleasant / feels good', pos: 'い-adj' },
        { cat: 'Adjectives & Adverbs', jp: '気持ちが悪い', reading: 'きもちがわるい', en: 'unpleasant / feels sick', pos: 'い-adj' },
        { cat: 'Adjectives & Adverbs', jp: '大きな', reading: 'おおきな', en: 'big / large (+ Noun)', pos: 'pre-noun' },
        { cat: 'Adjectives & Adverbs', jp: '小さな', reading: 'ちいさな', en: 'small / little (+ Noun)', pos: 'pre-noun' },
        { cat: 'Adjectives & Adverbs', jp: 'おとなしい', reading: 'おとなしい', en: 'quiet / gentle / well-behaved', pos: 'い-adj' },
        { cat: 'Adjectives & Adverbs', jp: 'きちんと', reading: 'きちんと', en: 'neatly / properly / accurately', pos: 'adverb' },

        // ===== Family, Schools & Places =====
        { cat: 'People & Places', jp: '赤ちゃん', reading: 'あかちゃん', en: 'baby', pos: 'noun' },
        { cat: 'People & Places', jp: '双子', reading: 'ふたご', en: 'twins', pos: 'noun' },
        { cat: 'People & Places', jp: '姉妹', reading: 'しまい', en: 'sisters', pos: 'noun' },
        { cat: 'People & Places', jp: '性格', reading: 'せいかく', en: 'personality / character', pos: 'noun' },
        { cat: 'People & Places', jp: '小学校', reading: 'しょうがっこう', en: 'elementary school', pos: 'noun' },
        { cat: 'People & Places', jp: '中学校', reading: 'ちゅうがっこう', en: 'junior high school', pos: 'noun' },
        { cat: 'People & Places', jp: '駅前', reading: 'えきまえ', en: 'in front of the station', pos: 'noun' },
        { cat: 'People & Places', jp: '海岸', reading: 'かいがん', en: 'coast / seaside', pos: 'noun' },
        { cat: 'People & Places', jp: '研究室', reading: 'けんきゅうしつ', en: 'laboratory / professor’s office', pos: 'noun' },
        { cat: 'People & Places', jp: 'クラス', reading: 'くらす', en: 'class', pos: 'noun' },

        // ===== Office, Objects & Life =====
        { cat: 'Objects & Office', jp: '書類', reading: 'しょるい', en: 'documents / papers', pos: 'noun' },
        { cat: 'Objects & Office', jp: '電源', reading: 'でんげん', en: 'power source / switch', pos: 'noun' },
        { cat: 'Objects & Office', jp: '回覧', reading: 'かいらん', en: 'circular (office notice)', pos: 'noun' },
        { cat: 'Objects & Office', jp: 'はんこ', reading: 'はんこ', en: 'personal seal / stamp', pos: 'noun' },
        { cat: 'Objects & Office', jp: 'うそ', reading: 'うそ', en: 'lie / falsehood', pos: 'noun' },
        { cat: 'Objects & Office', jp: '点', reading: 'てん', en: 'point / score / mark', pos: 'noun' },
        { cat: 'Objects & Office', jp: 'かな', reading: 'かな', en: 'Japanese kana (hiragana/katakana)', pos: 'noun' },
        { cat: 'Objects & Office', jp: '指輪', reading: 'ゆびわ', en: 'ring (jewelry)', pos: 'noun' },
        { cat: 'Objects & Office', jp: 'おととし', reading: 'おととし', en: 'the year before last', pos: 'noun' },
        { cat: 'Objects & Office', jp: '〜年生', reading: '〜ねんせい', en: '—th year student / grader', pos: 'suffix' },

        // ===== Counters, Suffixes & Expressions =====
        { cat: 'Expressions', jp: '〜製', reading: '〜せい', en: 'made in / manufactured by ~', pos: 'suffix' },
        { cat: 'Expressions', jp: '〜冊', reading: '〜さつ', en: 'counter for books / notebooks', pos: 'counter' },
        { cat: 'Expressions', jp: '〜という', reading: '〜という', en: 'called ~ / named ~', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜のは', reading: '〜のは', en: 'doing ~ is (topic nominalizer)', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜のが', reading: '〜のが', en: 'doing ~ (with likes/skills/speed)', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜のを', reading: '〜のを', en: 'doing/that ~ (forgotten / known)', pos: 'grammar' },
        { cat: 'Expressions', jp: 'あ、いけない', reading: 'あ、いけない', en: 'oh no! / oops!', pos: 'phrase' },
        { cat: 'Expressions', jp: 'お先に', reading: 'おさきに', en: 'excuse me for leaving first', pos: 'phrase' },
        { cat: 'Expressions', jp: 'ごめんください', reading: 'ごめんください', en: 'excuse me (calling out at door)', pos: 'phrase' },
        { cat: 'Expressions', jp: 'そうしましょう', reading: 'そうしましょう', en: 'let’s do that', pos: 'phrase' }
    ],

    grammar: [
        {
            pattern: 'V(dictionary form) + のは + [Adjective] です',
            meaning: 'Evaluate or describe an action — “Doing ~ is [adjective]”',
            formula: '[Plain Vる] + のは + [おもしろい / 難しい / 大変 / 気持ちがいい] です',
            note: 'Adding の turns ANY verb phrase into a noun! Always use the dictionary form (食べるの, 見るの, 育てるの) right before のは.',
            examples: [
                { jp: 'テニスを見るのはおもしろいです。', reading: 'てにすをみるのはおもしろいです。', en: 'Watching tennis is interesting.' },
                { jp: '朝、海岸を散歩するのは気持ちがいいです。', reading: 'あさ、かいがんをさんぽするのはきもちがいいです。', en: 'Walking along the coast in the morning feels pleasant.' },
                { jp: '一人で赤ちゃんを育てるのは大変です。', reading: 'ひとりであかちゃんをそだてるのはたいへんです。', en: 'Raising a baby alone is tough.' }
            ]
        },
        {
            pattern: 'V(dictionary form) + のが + [好き・嫌い・上手・下手・早い・遅い] です',
            meaning: 'Talk about likes, dislikes, skills, or speed of an action',
            formula: '[Plain Vる] + のが + [好き / 嫌い / 上手 / 下手 / 早い / 遅い]',
            note: 'Remember: 好き・上手・早い all mark their target with が — so the nominalized verb takes のが (NOT のは)!',
            examples: [
                { jp: '私は花を育てるのが好きです。', reading: 'わたしははなをそだてるのがすきです。', en: 'I like growing flowers.' },
                { jp: '田中さんは書類を整理するのが上手です。', reading: 'たなかさんはしょるいをせいりするのがじょうずです。', en: 'Mr. Tanaka is good at organizing documents.' },
                { jp: '山田さんは歩くのが速いです。', reading: 'やまださんはあるくのがはやいです。', en: 'Mr. Yamada walks fast.' }
            ]
        },
        {
            pattern: 'V(dictionary form) + のを 忘れました',
            meaning: '“I forgot to [do an action]”',
            formula: '[Plain Vる] + のを 忘れました',
            note: 'Super practical daily phrase! Classic L38 pairings: かぎを掛けるのを忘れました, 電源を切るのを忘れました, はんこを押すのを忘れました!',
            examples: [
                { jp: 'あ、いけない！電源を切るのを忘れました。', reading: 'あ、いけない！でんげんをきるのをわすれました。', en: 'Oh no! I forgot to turn off the power.' },
                { jp: 'ドアにかぎを掛けるのを忘れました。', reading: 'どあにかぎをかけるのをわすれました。', en: 'I forgot to lock the door.' },
                { jp: '牛乳を買うのを忘れました。', reading: 'ぎゅうにゅうをかうのをわすれました。', en: 'I forgot to buy milk.' }
            ]
        },
        {
            pattern: '[Plain clause] + のを 知っていますか',
            meaning: '“Do you know that [fact / event happened]?”',
            formula: '[Vplain / い-adj / な-adjな / Nな] + のを 知っていますか',
            note: 'BIG RULE: For な-adjectives and Nouns before の, use な (NOT だ!): e.g. 休み なの を 知っていますか. Reply: はい、知っています / いいえ、知りませんでした!',
            examples: [
                { jp: '駅前に大きな銀行ができたのを知っていますか。', reading: 'えきまえにおおきなぎんこうができたのをしっていますか。', en: 'Do you know that a big bank opened in front of the station?' },
                { jp: '木村さんが先週退院したのを知っていますか。', reading: 'きむらさんがせんしゅうたいいんしたのをしっていますか。', en: 'Did you know that Ms. Kimura left the hospital last week?' },
                { jp: 'あした授業が休みなのを知っていますか。', reading: 'あしたじゅぎょうがやすみなのをしっていますか。', en: 'Do you know that class is off tomorrow?' }
            ]
        },
        {
            pattern: 'Cleft Emphasis: [Plain clause] + のは + [Noun] です',
            meaning: 'Highlight ONE key piece of information (person, place, time, or reason)',
            formula: '[Clause] + のは + [Highlighted Person / Place / Time / Thing] です',
            note: 'Shifts the spotlight to the end of the sentence! “Where I was born is…” / “The one who broke it is…” / “When I got married was…”',
            examples: [
                { jp: '父が生まれたのは北海道の小さな村です。', reading: 'ちちがうまれたのはほっかいどうのちいさなむらです。', en: 'It was a small village in Hokkaido where my father was born.' },
                { jp: 'おととし初めて日本へ来たのは四月です。', reading: 'おととしはじめてにほんへきたのはしがつです。', en: 'It was April when I first came to Japan the year before last.' },
                { jp: 'この書類にはんこを押したのは課長です。', reading: 'このしょるいにはんこをおしたのはかちょうです。', en: 'It was the section manager who stamped this document.' }
            ]
        },
        {
            pattern: '〜の vs 〜こと (When You MUST Use One or the Other!)',
            meaning: 'Both nominalize verbs — know the exact JLPT N4 split!',
            formula: 'Direct perception/memory/forget → の   ｜   End of sentence / ことができます / あります → こと',
            note: 'Use の with 見る・聞く・忘れる・待つ・手伝う・早い・遅い! Use こと before です (趣味は〜ことです), ことができます, and たことがあります!',
            table: [
                { type: 'Use 〜の', plain: '電源を切るのを忘れました', form: '忘れる / 知っている / 見る / 聞く' },
                { type: 'Use 〜の', plain: '歩くのが速いです', form: 'Speed / physical action feeling' },
                { type: 'Use 〜こと', plain: '趣味は本を読むことです', form: 'Before です / だ (definition)' },
                { type: 'Use 〜こと', plain: '泳ぐことができます', form: '〜ことができる / 〜たことがある' }
            ],
            examples: [
                { jp: '私の趣味は切手を集めることです。', reading: 'わたしのしゅみはきってをあつめることです。', en: 'My hobby is collecting stamps. (before です → こと!)' }
            ]
        },
        {
            pattern: 'Key L38 Collocations, Pre-nouns & Counters',
            meaning: '電源を入れる・切る / かぎを掛ける / はんこを押す / うそをつく / 大きな・小さな / 〜製・〜冊',
            formula: '大きな・小さな + Noun (NO な!)  ｜  〜という + Noun  ｜  1冊・2冊・3冊 (books)',
            note: 'Notice: 大きい / 小さい become 大きな / 小さな directly before a noun (often more emotional/expressive than 大きい!). And remember: 亡くなります is the polite verb for pass away!',
            examples: [
                { jp: 'これは日本製で、とても丈夫です。', reading: 'これはにほんせいで、とてもじょうぶです。', en: 'This is made in Japan and very sturdy.' },
                { jp: '双子の姉妹は顔がよく似ていますが、性格が違います。', reading: 'ふたごのしまいはかおがよくにていますが、せいかくがちがいます。', en: 'The twin sisters look very alike, but their personalities are different.' }
            ]
        }
    ],

    sentences: [
        { jp: '花を育てるのはとても楽しいです。', reading: 'はなをそだてるのはとてもたのしいです。', en: 'Growing flowers is very fun.' },
        { jp: '私は料理を作るのが好きです。', reading: 'わたしはりょうりをつくるのがすきです。', en: 'I like cooking meals.' },
        { jp: '田中さんは書類を整理するのが上手です。', reading: 'たなかさんはしょるいをせいりするのがじょうずです。', en: 'Mr. Tanaka is good at organizing documents.' },
        { jp: '電源を切るのを忘れました。', reading: 'でんげんをきるのをわすれました。', en: 'I forgot to turn off the power.' },
        { jp: 'かぎを掛けるのを忘れて出かけました。', reading: 'かぎをかけるのをわすれてでかけました。', en: 'I went out forgetting to lock the door.' },
        { jp: '駅前に新しい店ができたのを知っていますか。', reading: 'えきまえにあたらしいみせができたのをしっていますか。', en: 'Do you know that a new shop opened in front of the station?' },
        { jp: '母が生まれたのは海岸の近くの小さな町です。', reading: 'ははがうまれたのはかいがんのちかくのちいさなまちです。', en: 'It was a small town near the coast where my mother was born.' },
        { jp: '書類にはんこを押して、きちんと整理してください。', reading: 'しょるいにはんこをおして、きちんとせいりしてください。', en: 'Please stamp the document and organize it neatly.' },
        { jp: '姉が入院して、もう二週間が経ちました。', reading: 'あねがにゅういんして、もうにしゅうかんがたちました。', en: 'Two weeks have passed since my older sister entered the hospital.' },
        { jp: 'おととし日本へ来たのは秋でした。', reading: 'おととしにほんへきたのはあきでした。', en: 'It was autumn when I came to Japan the year before last.' }
    ],

    dialogue: {
        title: 'Kaiwa: In the Professor’s Office (研究室で・回覧と戸締まり)',
        lines: [
            { speaker: 'A', jp: 'ごめんください。先生、回覧です。書類にはんこをお願いします。', reading: 'ごめんください。せんせい、かいらんです。しょるいにはんこをおねがいします。', en: 'Excuse me. Professor, here’s the circular. Please stamp the document.' },
            { speaker: 'B', jp: 'ああ、ありがとう。机の上、少し散らかっていてすみませんね。', reading: 'ああ、ありがとう。つくえのうえ、すこしちらかっていてすみませんね。', en: 'Oh, thank you. Sorry my desk is a bit messy.' },
            { speaker: 'A', jp: 'いいえ、本もきちんと並べてありますよ。あ、手伝いましょうか。', reading: 'いいえ、ほんもきちんとならべてありますよ。あ、てつだいましょうか。', en: 'Not at all, your books are lined up neatly. Oh, shall I help?' },
            { speaker: 'B', jp: '助かります。実は重い本を運ぶのはちょっと大変で…。', reading: 'たすかります。じつはおもいほんをはこぶのはちょっとたいへんで。', en: 'That’s a big help. Actually, carrying heavy books is a bit tough…' },
            { speaker: 'A', jp: '私は部屋を整理するのが好きですから、任せてください！', reading: 'わたしはへやをせいりするのがすきですから、まかせてください！', en: 'I love tidying rooms, so leave it to me!' },
            { speaker: 'B', jp: 'ところで、山本さんが退院したのを知っていますか。', reading: 'ところで、やまもとさんがたいいんしたのをしっていますか。', en: 'By the way, did you know Mr. Yamamoto left the hospital?' },
            { speaker: 'A', jp: 'いいえ、知りませんでした！入院してからもう一か月が経ちましたね。', reading: 'いいえ、しりませんでした！にゅういんしてからもういっかげつがたちましたね。', en: 'No, I didn’t know! A month has already passed since he was hospitalized, hasn’t it?' },
            { speaker: 'B', jp: 'ええ、来週からまた研究室に来るそうですよ。', reading: 'ええ、らいしゅうからまたけんきゅうしつにくるそうですよ。', en: 'Yes, I heard he’s coming back to the lab starting next week.' },
            { speaker: 'A', jp: 'よかったですね！整理が終わりましたよ。全部で二十冊ありました。', reading: 'よかったですね！せいりがおわりましたよ。ぜんぶでにじゅっさつありました。', en: 'That’s great! I finished tidying up. There were 20 books in total.' },
            { speaker: 'B', jp: 'もう五時ですね。私はもう少し仕事が残っているので、お先にどうぞ。', reading: 'もうごじですね。わたしはもうすこししごとがのこっているので、おさきにどうぞ。', en: 'It’s already 5 o’clock. I still have a little work left, so please go ahead.' },
            { speaker: 'A', jp: 'ではお先に失礼します。あ、いけない！パソコンの電源を切るのを忘れました。', reading: 'ではおさきにしつれいします。あ、いけない！ぱそこんのでんげんをきるのをわすれました。', en: 'Then excuse me for leaving first. Oh no! I forgot to turn off the computer power.' },
            { speaker: 'B', jp: 'はは、最後にドアにかぎを掛けるのも忘れないでくださいね。', reading: 'はは、さいごにどあにかぎをかけるのもわすれないでくださいね。', en: 'Haha, please don’t forget to lock the door last either!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · 〜のは [Adjective] です', items: [
                { jp: '花を育てるのはおもしろいです。', reading: 'はなをそだてるのはおもしろいです。', en: 'Growing flowers is interesting.' },
                { jp: '重い荷物を運ぶのは大変です。', reading: 'おもいにもつをはこぶのはたいへんです。', en: 'Carrying heavy luggage is hard.' },
                { jp: '海岸を歩くのは気持ちがいいです。', reading: 'かいがんをあるくのはきもちがいいです。', en: 'Walking on the coast feels pleasant.' }
            ]},
            { title: 'A-2 · 〜のが [Likes / Skills / Speed]', items: [
                { jp: '私は書類を整理するのが好きです。', reading: 'わたしはしょるいをせいりするのがすきです。', en: 'I like organizing documents.' },
                { jp: '姉は赤ちゃんを育てるのが上手です。', reading: 'あねはあかちゃんをそだてるのがじょうずです。', en: 'My older sister is good at raising babies.' },
                { jp: '弟はご飯を食べるのが速いです。', reading: 'おとうとはごはんをたべるのがはやいです。', en: 'My little brother eats fast.' }
            ]},
            { title: 'A-3 · 〜のを忘れました (Forgot to ~)', items: [
                { jp: '電源を切るのを忘れました。', reading: 'でんげんをきるのをわすれました。', en: 'I forgot to turn off the power.' },
                { jp: 'かぎを掛けるのを忘れました。', reading: 'かぎをかけるのをわすれました。', en: 'I forgot to lock the door.' },
                { jp: '書類にはんこを押すのを忘れました。', reading: 'しょるいにはんこをおすのをわすれました。', en: 'I forgot to stamp the document.' }
            ]},
            { title: 'A-4 · 〜のを知っていますか (Do you know that ~?)', items: [
                { jp: '駅前に銀行ができたのを知っていますか。', reading: 'えきまえにぎんこうができたのをしっていますか。', en: 'Do you know a bank opened in front of the station?' },
                { jp: '山田さんが退院したのを知っていますか。', reading: 'やまださんがたいいんしたのをしっていますか。', en: 'Did you know Mr. Yamada left the hospital?' },
                { jp: '明日が休みなのを知っていますか。', reading: 'あしたがやすみなのをしっていますか。', en: 'Do you know tomorrow is a holiday? (N + な + の!)' }
            ]},
            { title: 'A-5 · Emphasis: 〜のは [Noun] です', items: [
                { jp: '私が生まれたのは小さな村です。', reading: 'わたしがうまれたのはちいさなむらです。', en: 'It was a small village where I was born.' },
                { jp: '日本へ来たのはおととしの四月です。', reading: 'にほんへきたのはおととしのしがつです。', en: 'It was April the year before last when I came to Japan.' },
                { jp: '回覧を作ったのは田中さんです。', reading: 'かいらんをつくったのはたなかさんです。', en: 'It was Mr. Tanaka who made the circular.' }
            ]},
            { title: 'A-6 · 〜の vs 〜こと', items: [
                { jp: '漢字を書くのを忘れました。(◯ の)', reading: 'かんじをかくのをわすれました。', en: 'Before 忘れる → use の!' },
                { jp: '私の趣味は読書することです。(◯ こと)', reading: 'わたしのしゅみはどくしょすることです。', en: 'Before です → use こと!' },
                { jp: '英語を話すことができます。(◯ こと)', reading: 'えいごをはなすことができます。', en: 'Before ができます → use こと!' }
            ]}
        ],
        b: [
            { jp: '小さな子どもにうそをつくのはよくありません。', reading: 'ちいさなこどもにうそをつくのはよくありません。', en: 'Telling lies to a small child is not good.' },
            { jp: '祖父は去年、病院で亡くなりました。', reading: 'そふはきょねん、びょういんでなくなりました。', en: 'My grandfather passed away at the hospital last year.' },
            { jp: '妹は一週間前に入院しましたが、昨日退院しました。', reading: 'いもうとはいっしゅうかんまえににゅういんしましたが、きのうたいいんしました。', en: 'My little sister was hospitalized a week ago, but was discharged yesterday.' },
            { jp: '夜、電源を入れないで眠るほうが電気代が安いです。', reading: 'よる、でんげんをいれないでねむるほうがでんきだいがやすいです。', en: 'Sleeping without turning the power on makes the electricity bill cheaper.' },
            { jp: '部屋を出るとき、必ずかぎを掛けるようにしてください。', reading: 'へやをでるとき、かならずかぎをかけるようにしてください。', en: 'Please make sure to always lock up when leaving the room.' },
            { jp: '私は犬や猫の世話をするのが大好きです。', reading: 'わたしはいぬやねこのせわをするのがだいすきです。', en: 'I love taking care of dogs and cats.' },
            { jp: '小学校のとき、よく友達とけんかしました。', reading: 'しょうがっこうのとき、よくともだちとけんかしました。', en: 'When I was in elementary school, I often quarreled with friends.' },
            { jp: '中学校に入ってから、もう二年が経ちました。', reading: 'ちゅうがっこうにはいってから、もうにねんがたちました。', en: 'Two years have already passed since entering junior high.' },
            { jp: 'この双子の姉妹はおとなしい性格で、よく似ています。', reading: 'このふたごのしまいはおとなしいせいかくで、よくにています。', en: 'These twin sisters have gentle personalities and look very alike.' },
            { jp: 'あ、いけない！重要な書類に押すのを忘れました。', reading: 'あ、いけない！じゅうようなしょるいにおすのをわすれました。', en: 'Oh no! I forgot to stamp the important document.' },
            { jp: '図書館で日本語の本を三冊借りました。', reading: 'としょかんでにほんごのほんをさんさつかりました。', en: 'I borrowed three Japanese books at the library.' },
            { jp: 'これは日本製のカメラで、とても使いやすいです。', reading: 'これはにほんせいのかめらで、とてもつかいやすいです。', en: 'This is a Japanese-made camera and very easy to use.' },
            { jp: '今日は気持ちが悪いので、少し休みます。', reading: 'きょうはきもちがわるいので、すこしやすみます。', en: 'I feel sick today, so I’ll rest a little.' },
            { jp: '試験でいい点を取るのは簡単ではありません。', reading: 'しけんでいいてんをとるのはかんたんではありません。', en: 'Getting a good score on an exam isn’t easy.' },
            { jp: '「さくら」という名前の喫茶店が駅前にあります。', reading: 'さくらというなまえのきっさてんがえきまえにあります。', en: 'There is a café named “Sakura” in front of the station.' },
            { jp: '研究室の机の上をきちんと整理しました。', reading: 'けんきゅうしつのつくえのうえをきちんとせいりしました。', en: 'I neatly organized the top of the desk in the lab.' }
        ],
        c: [
            {
                title: 'C-1 · Asking Preferences (〜のが好き)',
                lines: [
                    { speaker: 'A', jp: '休みの日は何をするのが好きですか。', reading: 'やすみのひはなにをするのがすきですか。', en: 'What do you like doing on your days off?' },
                    { speaker: 'B', jp: '海岸を散歩して、写真を撮るのが好きです。', reading: 'かいがんをさんぽして、しゃしんをとるのがすきです。', en: 'I like walking along the coast and taking photos.' }
                ]
            },
            {
                title: 'C-2 · Forgetting an Action (〜のを忘れる)',
                lines: [
                    { speaker: 'A', jp: 'あ、いけない！', reading: 'あ、いけない！', en: 'Oh no!' },
                    { speaker: 'B', jp: 'どうしたんですか。', reading: 'どうしたんですか。', en: 'What happened?' },
                    { speaker: 'A', jp: 'エアコンの電源を切るのを忘れました。', reading: 'えあこんのでんげんをきるのをわすれました。', en: 'I forgot to turn off the air conditioner!' }
                ]
            },
            {
                title: 'C-3 · Sharing News (〜のを知っていますか)',
                lines: [
                    { speaker: 'A', jp: '山田さんが退院したのを知っていますか。', reading: 'やまださんがたいいんしたのをしっていますか。', en: 'Did you know Mr. Yamada left the hospital?' },
                    { speaker: 'B', jp: 'いいえ、知りませんでした。本当によかったですね。', reading: 'いいえ、しりませんでした。ほんとうによかったですね。', en: 'No, I didn’t know! That’s really great news.' }
                ]
            },
            {
                title: 'C-4 · Emphasizing a Fact (〜のは N です)',
                lines: [
                    { speaker: 'A', jp: 'この指輪を買ったのはいつですか。', reading: 'このゆびわをかったのはいつですか。', en: 'When was it that you bought this ring?' },
                    { speaker: 'B', jp: 'おととしの秋に京都で買ったんです。', reading: 'おととしのあきにきょうとでかったんです。', en: 'I bought it in Kyoto in the autumn of the year before last.' }
                ]
            },
            {
                title: 'C-5 · Leaving the Office (お先に)',
                lines: [
                    { speaker: 'A', jp: 'お先に失礼します。', reading: 'おさきにしつれいします。', en: 'Excuse me for leaving first.' },
                    { speaker: 'B', jp: 'お疲れさまでした。かぎを掛けるのを忘れないでくださいね。', reading: 'おつかれさまでした。かぎをかけるのをわすれないでくださいね。', en: 'Good work today! Don’t forget to lock up, okay?' }
                ]
            }
        ],
        culture: {
            title: 'Reference: の Nominalizer Quick Card (L38)',
            items: [
                { icon: '⚖️', jp: '〜のは [Adj] です', reading: '〜のはです', en: 'Evaluation/comment on doing an action.' },
                { icon: '❤️', jp: '〜のが 好き/上手/速い', reading: '〜のがすき', en: 'Likes, dislikes, skills, and speed.' },
                { icon: '🙈', jp: '〜のを 忘れました', reading: '〜のをわすれました', en: 'Forgot to do an action (e.g. 電源を切るのを).' },
                { icon: '📰', jp: '〜のを 知っていますか', reading: '〜のをしっていますか', en: 'Do you know that ~? (use な before の for N/な-adj!).' },
                { icon: '🔦', jp: '〜のは [Noun] です', reading: '〜のはです', en: 'Cleft spotlight on person, place, or time.' },
                { icon: '📚', jp: '〜の vs 〜こと', reading: '〜の vs 〜こと', en: '忘れる・見る・聞く → の ｜ です・できる・ことがある → こと.' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 16 Particle & Grammar Fill-ins
        particles: [
            { kind: 'grammar', before: '花を育てる', beforeR: 'はなをそだてる', after: 'おもしろいです。', afterR: 'おもしろいです。', answer: 'のは', options: ['のは', 'のが', 'のを', 'には'], en: 'Growing flowers is interesting.', explain: 'Topic/evaluation of an action takes 〜のは.' },
            { kind: 'grammar', before: '私は書類を整理する', beforeR: 'わたしはしょるいをせいりする', after: '上手です。', afterR: 'じょうずです。', answer: 'のが', options: ['のが', 'のは', 'のを', 'に'], en: 'I am good at organizing documents.', explain: '好き・嫌い・上手・下手・早い take 〜のが!' },
            { kind: 'grammar', before: '電源を切る', beforeR: 'でんげんをきる', after: '忘れました。', afterR: 'わすれました。', answer: 'のを', options: ['のを', 'のが', 'のは', 'ことを'], en: 'I forgot to turn off the power.', explain: 'Before 忘れました, ALWAYS use 〜のを!' },
            { kind: 'grammar', before: '駅前に銀行ができた', beforeR: 'えきまえにぎんこうができた', after: '知っていますか。', afterR: 'しっていますか。', answer: 'のを', options: ['のを', 'のは', 'のが', 'のに'], en: 'Do you know a bank opened in front of the station?', explain: 'Plain past + のを知っていますか.' },
            { kind: 'grammar', before: 'あした授業が休み', beforeR: 'あしたじゅぎょうがやすみ', after: 'のを知っていますか。', afterR: 'のをしっていますか。', answer: 'な', options: ['な', 'だ', 'の', 'に'], en: 'Do you know that class is off tomorrow?', explain: 'Nouns & な-adjectives take な (NOT だ!) before の!' },
            { kind: 'grammar', before: '私の趣味は切手を集める', beforeR: 'わたしのしゅみはきってをあつめる', after: 'です。', afterR: 'です。', answer: 'こと', options: ['こと', 'の', 'もの', 'ほう'], en: 'My hobby is collecting stamps.', explain: 'Before です at sentence end, use こと (NOT の)!' },
            { kind: 'grammar', before: '父が生まれた', beforeR: 'ちちがうまれた', after: '北海道です。', afterR: 'ほっかいどうです。', answer: 'のは', options: ['のは', 'のが', 'のを', 'ことは'], en: 'It was Hokkaido where my father was born.', explain: 'Cleft spotlight pattern: [Clause] のは [N] です!' },
            { kind: 'particle', before: 'ドアにかぎ', beforeR: 'どあにかぎ', after: '掛けてください。', afterR: 'かけてください。', answer: 'を', options: ['を', 'が', 'に', 'で'], en: 'Please lock the door.', explain: 'Collocation: かぎを掛けます (transitive!).' },
            { kind: 'particle', before: '書類にはんこ', beforeR: 'しょるいにはんこ', after: '押します。', afterR: 'おします。', answer: 'を', options: ['を', 'が', 'に', 'で'], en: 'I stamp the document.', explain: 'Collocation: はんこを押します.' },
            { kind: 'particle', before: '小さい子どもにうそ', beforeR: 'ちいさいこどもにうそ', after: 'つくのはよくありません。', afterR: 'つくのはよくありません。', answer: 'を', options: ['を', 'が', 'に', 'で'], en: 'Telling lies to a small child is not good.', explain: 'Collocation: うそをつきます (tell a lie).' },
            { kind: 'particle', before: '犬や猫の世話', beforeR: 'いぬやねこのせわ', after: 'するのが大好きです。', afterR: 'するのがだいすきです。', answer: 'を', options: ['を', 'に', 'が', 'で'], en: 'I love taking care of dogs and cats.', explain: 'Collocation: 世話をします.' },
            { kind: 'particle', before: '入院してからもう一か月', beforeR: 'にゅういんしてからもういっかげつ', after: '経ちました。', afterR: 'たちました。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'One month has already passed since hospitalization.', explain: '経ちます (time passes) is intransitive — takes が!' },
            { kind: 'particle', before: 'これは日本', beforeR: 'これはにほん', after: 'のカメラではありません。日本製です。', afterR: 'のかめらではありません。にほんせいです。', answer: '製', options: ['製', '中', '方', '屋'], en: 'This is made in Japan.', explain: '〜製 (〜せい) = made in / manufactured by.' },
            { kind: 'particle', before: '本を三', beforeR: 'ほんをさん', after: '借りました。', afterR: 'かりました。', answer: '冊', options: ['冊', '本', '枚', '台'], en: 'I borrowed three books.', explain: 'Counter for books & notebooks: 〜冊 (さんさつ)!' },
            { kind: 'grammar', before: '「さくら」', beforeR: 'さくら', after: '喫茶店が駅前にあります。', afterR: 'きっさてんがえきまえにあります。', answer: 'という', options: ['という', 'の', 'ほど', 'なら'], en: 'There’s a café called “Sakura” by the station.', explain: '[Name] + という + [Noun] = called ~!' },
            { kind: 'particle', before: '気持ち', beforeR: 'きもち', after: 'いい朝ですね。', afterR: 'いいあさですね。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'What a pleasant morning!', explain: 'Set adjective: 気持ちがいい (pleasant).' }
        ],

        // 22 BIG Interactive Renshuu (れんしゅう) Practice Questions!
        renshuu: [
            { tag: '練習A · のは vs のが vs のを', prompt: '「料理を作る ＿＿ 好きです。」', reading: 'りょうりをつくるのがすきです。', en: 'Pick the right nominalizer before 好き.', options: ['のが', 'のは', 'のを', 'ことが'], answer: 0, explain: '好き・嫌い・上手・下手 always take 〜のが!' },
            { tag: '練習A · のは vs のが vs のを', prompt: '「一人で赤ちゃんを育てる ＿＿ 大変です。」', reading: 'ひとりであかちゃんをそだてるのはたいへんです。', en: 'Comment/evaluate an action as a topic.', options: ['のは', 'のが', 'のを', 'に'], answer: 0, explain: 'General evaluation of an action uses 〜のは + adj!' },
            { tag: '練習A · のは vs のが vs のを', prompt: '「あ、いけない！はんこを押す ＿＿ 忘れました。」', reading: 'あ、いけない！はんこをおすのをわすれました。', en: '“I forgot to stamp it!”', options: ['のを', 'のが', 'のは', 'ことを'], answer: 0, explain: 'Before 忘れる (forget to do), use 〜のを!' },
            { tag: '練習A · のを 知っていますか', prompt: '「この店が来月 ＿＿ のを知っていますか。」', reading: 'このみせがらいげつやすみなのをしっていますか。', en: '“Do you know this shop is closed next month?” (Noun 休み!)', options: ['休みな (やすみな)', '休みだ (やすみだ)', '休み (やすみ)', '休みで (やすみで)'], answer: 0, explain: 'Nouns and な-adjectives take な (NOT だ!) before の!' },
            { tag: '練習A · の vs こと Trap!', prompt: '「私の趣味は音楽を聞く ＿＿ です。」', reading: 'わたしのしゅみはおんがくをきくことです。', en: 'Which nominalizer MUST be used right before です?', options: ['こと', 'の', 'もの', 'ほう'], answer: 0, explain: 'Before です (definition sentences like 趣味は〜ことです), use こと!' },
            { tag: '練習A · の vs こと Trap!', prompt: '「漢字をきれいに書く ＿＿ ができます。」', reading: 'かんじをきれいにかくことができます。', en: 'Before ができます, which nominalizer is REQUIRED?', options: ['こと', 'の', 'わけ', 'ため'], answer: 0, explain: 'Fixed potential pattern: Vdictionary + ことができます!' },
            { tag: '練習A · の vs こと Trap!', prompt: '「山田さんが駅を歩く ＿＿ を見ました。」', reading: 'やまださんがえきをあるくのをみました。', en: 'With perception verbs (見る・聞く), pick the right one!', options: ['の', 'こと', 'もの', 'ため'], answer: 0, explain: 'Direct perception (見る・聞く・感じる) uses 〜の!' },
            { tag: '練習A · Cleft Emphasis', prompt: '「＿＿＿＿ は北海道の小さな村です。」', reading: 'ちちがうまれたのはほっかいどうのちいさなむらです。', en: '“It was a small village in Hokkaido where my father was born.”', options: ['父が生まれたの', '父が生まれるが', '父は生まれたを', '父が生まれたこと'], answer: 0, explain: 'Cleft spotlight pattern: [Plain clause] のは [Highlighted Noun] です!' },
            { tag: '練習B · Verb Form Check', prompt: 'Before のは・のが・のを, verbs MUST be in…', reading: 'じしょけい', en: 'e.g. 食べるのは / 行くのが / 切るのを', options: ['Dictionary (plain) form', 'ます-form', 'て-form', '命令形'], answer: 0, explain: 'Never attach の to ます-form (✕ 食べますのは → ○ 食べるのは)!' },
            { tag: '練習B · Pre-noun Adjective Trap', prompt: '「えきまえに ＿＿＿＿ ぎんこうができました。」', reading: 'えきまえにおおきなぎんこうができました。', en: 'Choose the natural pre-noun form of “big”.', options: ['大きな (おおきな)', '大き (おおき)', '大きく (おおきく)', '大きで (おおきで)'], answer: 0, explain: '大きな & 小さな modify nouns directly (no な needed separately)!' },
            { tag: '練習B · Opposites', prompt: '入院します (enter hospital) ↔ ＿＿＿＿?', reading: 'たいいんします', en: 'Opposite of entering the hospital?', options: ['退院します (be discharged)', '亡くなります (pass away)', '整理します (organize)', '回覧します (circulate)'], answer: 0, explain: '入院 (enter) ↔ 退院 (leave hospital)!' },
            { tag: '練習B · Opposites', prompt: '電源を入れます (turn power ON) ↔ ＿＿＿＿?', reading: 'でんげんをきります', en: 'How do you say “turn the power OFF”?', options: ['電源を切ります', '電源を押します', '電源を掛けます', '電源を運びます'], answer: 0, explain: '電源を入れる (ON) ↔ 電源を切る (OFF)!' },
            { tag: '練習B · Opposites', prompt: '気持ちがいい (feels good) ↔ ＿＿＿＿?', reading: 'きもちがわるい', en: 'Opposite of 気持ちがいい?', options: ['気持ちが悪い', 'おとなしい', '汚い', '複雑'], answer: 0, explain: '気持ちがいい (pleasant) ↔ 気持ちが悪い (unpleasant / nauseous)!' },
            { tag: '練習B · Transitive Lock Pair', prompt: 'L35: かぎがかかります (is locked) vs L38: かぎを ＿＿＿＿?', reading: 'かぎをかけます', en: 'Transitive action: “to lock (the door)”', options: ['掛けます (かけます)', '入れます (いれます)', '押します (おします)', '育てます (そだてます)'], answer: 0, explain: 'かぎが かかります (int.) vs かぎを 掛けます (tr.)!' },
            { tag: '練習B · Time Passing', prompt: '「日本へ来てから、もう三年 ＿＿ 経ちました。」', reading: 'にほんへきてから、もうさんねんがたちました。', en: 'Which particle marks the elapsed time before 経ちます?', options: ['が', 'を', 'に', 'で'], answer: 0, explain: '経ちます (time passes) is intransitive — takes が!' },
            { tag: '練習B · Polite Expression', prompt: 'Polite word for “passed away” (instead of 死にました)?', reading: 'なくなります', en: 'Used respectfully for people:', options: ['亡くなります (なくなります)', '退院します (たいいんします)', '運びます (はこびます)', '似ています (にています)'], answer: 0, explain: '亡くなります (polite euphemism for 死にます)!' },
            { tag: '練習B · Adverb Match', prompt: '「机の上の本を ＿＿＿＿ 並べてください。」', reading: 'つくえのうえのほんをきちんとならべてください。', en: '“Please line up the books neatly / properly.”', options: ['きちんと', 'やっと', '絶対に', 'かなり'], answer: 0, explain: 'きちんと = neatly, tidily, accurately!' },
            { tag: '練習B · Book Counter', prompt: 'How do you read 「3冊」 (three books)?', reading: 'さんさつ', en: 'Watch the sound!', options: ['さんさつ', 'さんざつ', 'さんほん', 'みっつ'], answer: 0, explain: '1冊(いっさつ), 2冊(にさつ), 3冊(さんさつ), 8冊(はっさつ), 10冊(じゅっさつ)!' },
            { tag: '練習B · Vocabulary Nuance', prompt: '「双子の姉妹は顔がよく ＿＿＿＿ います。」', reading: 'ふたごのしまいはかおがよくにています。', en: '“The twin sisters look very alike.”', options: ['似て (にて)', '育てて (そだてて)', '運んで (はこんで)', '押して (おして)'], answer: 0, explain: '似ています (にています) = resemble / look alike!' },
            { tag: '練習B · Suffix Check', prompt: '「日本製 (にほんせい)」 means:', reading: 'にほんせい', en: 'Pick the correct meaning of 〜製.', options: ['Made in Japan', 'Japanese language', 'Japanese food', 'All over Japan'], answer: 0, explain: '〜製 = made in / manufactured by (日本製, ドイツ製, etc.)!' },
            { tag: '練習C · Quick Exclamation', prompt: 'You just realized you forgot to turn off the power! Say:', reading: 'あ、いけない！', en: 'Natural exclamation for a sudden mistake:', options: ['あ、いけない！', 'よかったですね！', 'ごめんください！', 'お先にどうぞ！'], answer: 0, explain: 'あ、いけない！ = “Oh no! / Oops!”' },
            { tag: '練習C · Polite Answer to 知っていますか', prompt: 'A: 「山田さんが退院したのを知っていますか。」 → Natural “No”?', reading: 'いいえ、しりませんでした。', en: 'Standard natural negative reply for news you didn’t know:', options: ['いいえ、知りませんでした。', 'いいえ、知っていません。', 'いいえ、忘れました。', 'いいえ、退院しました。'], answer: 0, explain: 'BIG N4 TRAP: Always reply いいえ、知りません (or 知りませんでした), NEVER 知っていません!' }
        ],

        // 14 Sentence Builder prompts
        sentences: [
            { en: 'Growing flowers is interesting.', tokens: ['花を', '育てるのは', 'おもしろい', 'です'], readings: ['はなを', 'そだてるのは', 'おもしろい', 'です'], full: '花を育てるのはおもしろいです。', fullR: 'はなをそだてるのはおもしろいです。' },
            { en: 'I like organizing documents.', tokens: ['書類を', '整理するのが', '好き', 'です'], readings: ['しょるいを', 'せいりするのが', 'すき', 'です'], full: '書類を整理するのが好きです。', fullR: 'しょるいをせいりするのがすきです。' },
            { en: 'I forgot to turn off the power.', tokens: ['電源を', '切るのを', '忘れ', 'ました'], readings: ['でんげんを', 'きるのを', 'わすれ', 'ました'], full: '電源を切るのを忘れました。', fullR: 'でんげんをきるのをわすれました。' },
            { en: 'I forgot to lock the door.', tokens: ['かぎを', '掛けるのを', '忘れ', 'ました'], readings: ['かぎを', 'かけるのを', 'わすれ', 'ました'], full: 'かぎを掛けるのを忘れました。', fullR: 'かぎをかけるのをわすれました。' },
            { en: 'Walking along the coast feels good.', tokens: ['海岸を', '歩くのは', '気持ちが', 'いいです'], readings: ['かいがんを', 'あるくのは', 'きもちが', 'いいです'], full: '海岸を歩くのは気持ちがいいです。', fullR: 'かいがんをあるくのはきもちがいいです。' },
            { en: 'Do you know a bank opened by the station?', tokens: ['駅前に', '銀行が', 'できたのを', '知っていますか'], readings: ['えきまえに', 'ぎんこうが', 'できたのを', 'しっていますか'], full: '駅前に銀行ができたのを知っていますか。', fullR: 'えきまえにぎんこうができたのをしっていますか。' },
            { en: 'It was a small village where my dad was born.', tokens: ['父が', '生まれたのは', '小さな', '村です'], readings: ['ちちが', 'うまれたのは', 'ちいさな', 'むらです'], full: '父が生まれたのは小さな村です。', fullR: 'ちちがうまれたのはちいさなむらです。' },
            { en: 'Please stamp the document.', tokens: ['書類に', 'はんこを', '押して', 'ください'], readings: ['しょるいに', 'はんこを', 'おして', 'ください'], full: '書類にはんこを押してください。', fullR: 'しょるいにはんこをおしてください。' },
            { en: 'My sister left the hospital yesterday.', tokens: ['姉は', '昨日', '退院', 'しました'], readings: ['あねは', 'きのう', 'たいいん', 'しました'], full: '姉は昨日退院しました。', fullR: 'あねはきのうたいいんしました。' },
            { en: 'Please organize the books neatly.', tokens: ['本を', 'きちんと', '整理して', 'ください'], readings: ['ほんを', 'きちんと', 'せいりして', 'ください'], full: '本をきちんと整理してください。', fullR: 'ほんをきちんとせいりしてください。' },
            { en: 'The twin sisters look very alike.', tokens: ['双子の', '姉妹は', 'よく', '似ています'], readings: ['ふたごの', 'しまいは', 'よく', 'にています'], full: '双子の姉妹はよく似ています。', fullR: 'ふたごのしまいはよくにています。' },
            { en: 'Three years have passed since I came.', tokens: ['来てから', 'もう', '三年が', '経ちました'], readings: ['きてから', 'もう', 'さんねんが', 'たちました'], full: '来てからもう三年が経ちました。', fullR: 'きてからもうさんねんがたちました。' },
            { en: 'This camera is made in Japan.', tokens: ['この', 'カメラは', '日本製', 'です'], readings: ['この', 'かめらは', 'にほんせい', 'です'], full: 'このカメラは日本製です。', fullR: 'このかめらはにほんせいです。' },
            { en: 'I borrowed three Japanese books.', tokens: ['日本の', '本を', '三冊', '借りました'], readings: ['にほんの', 'ほんを', 'さんさつ', 'かりました'], full: '日本の本を三冊借りました。', fullR: 'にほんのほんをさんさつかりました。' }
        ],

        // 11 Roleplay Reply prompts (with optReadings & optEn!)
        roleplay: [
            {
                speaker: '休みの日は何をするのが好きですか。',
                reading: 'やすみのひはなにをするのがすきですか。',
                options: ['海岸を散歩して、花を育てるのが好きです。', 'はい、知りませんでした。', '電源です。', '三冊です。'],
                optReadings: ['かいがんをさんぽして、はなをそだてるのがすきです。', 'はい、しりませんでした。', 'でんげんです。', 'さんさつです。'],
                optEn: ['I like walking on the coast and growing flowers.', 'Yes, I didn’t know.', 'It’s power.', 'Three books.'],
                answer: 0,
                en: 'What do you like doing on your days off?'
            },
            {
                speaker: '山本さんが先週退院したのを知っていますか。',
                reading: 'やまもとさんがせんしゅうたいいんしたのをしっていますか。',
                options: ['いいえ、知りませんでした。よかったですね！', 'いいえ、知っていません。', 'かぎを掛けました。', 'おととしです。'],
                optReadings: ['いいえ、しりませんでした。よかったですね！', 'いいえ、しっていません。', 'かぎをかけました。', 'おととしです。'],
                optEn: ['No, I didn’t know. That’s great!', '(Incorrect: 知っていません)', 'I locked it.', 'Year before last.'],
                answer: 0,
                en: 'Did you know Mr. Yamamoto left the hospital last week?'
            },
            {
                speaker: 'あ、いけない！どうしたんですか。',
                reading: 'あ、いけない！どうしたんですか。',
                options: ['パソコンの電源を切るのを忘れました！', 'おとなしい性格です。', '双子の姉妹です。', '日本製です。'],
                optReadings: ['ぱそこんのでんげんをきるのをわすれました！', 'おとなしいせいかくです。', 'ふたごのしまいです。', 'にほんせいです。'],
                optEn: ['I forgot to turn off the computer power!', 'Quiet personality.', 'Twin sisters.', 'Made in Japan.'],
                answer: 0,
                en: 'Oh no! What happened?'
            },
            {
                speaker: 'お先に失礼します。',
                reading: 'おさきにしつれいします。',
                options: ['お疲れさまでした！かぎを掛けるのを忘れないでね。', 'ごめんください。', '気持ちが悪いです。', '二十冊です。'],
                optReadings: ['おつかれさまでした！かぎをかけるのをわすれないでね。', 'ごめんください。', 'きもちがわるいです。', 'にじゅっさつです。'],
                optEn: ['Good work today! Don’t forget to lock up.', 'Excuse me (entering).', 'I feel sick.', '20 books.'],
                answer: 0,
                en: 'Excuse me for leaving first.'
            },
            {
                speaker: '先生、回覧です。書類にはんこをお願いします。',
                reading: 'せんせい、かいらんです。しょるいにはんこをおねがいします。',
                options: ['ああ、ありがとう。すぐ押しますね。', 'いいえ、亡くなりました。', 'うそをつきました。', '海岸です。'],
                optReadings: ['ああ、ありがとう。すぐおしますね。', 'いいえ、なくなりました。', 'うそをつきました。', 'かいがんです。'],
                optEn: ['Oh, thank you. I’ll stamp it right away.', 'No, passed away.', 'Told a lie.', 'The coast.'],
                answer: 0,
                en: 'Professor, here’s the circular. Please stamp it.'
            },
            {
                speaker: 'お父さんが生まれたのはどこですか。',
                reading: 'おとうさんがうまれたのはどこですか。',
                options: ['北海道の小さな村です。', '三冊借りました。', '電源を入れます。', '整理するのが上手です。'],
                optReadings: ['ほっかいどうのちいさなむらです。', 'さんさつかりました。', 'でんげんをいれます。', 'せいりするのがじょうずです。'],
                optEn: ['It’s a small village in Hokkaido.', 'I borrowed 3 books.', 'Turn on the power.', 'Good at organizing.'],
                answer: 0,
                en: 'Where was it that your father was born?'
            },
            {
                speaker: '今日はどうして休んでいるんですか。',
                reading: 'きょうはどうしてやすんでいるんですか。',
                options: ['朝から気持ちが悪いんです。', '大きな銀行です。', 'けんかしました。', '小学校です。'],
                optReadings: ['あさからきもちがわるいんです。', 'おおきなぎんこうです。', 'けんかしました。', 'しょうがっこうです。'],
                optEn: ['I’ve been feeling sick since morning.', 'A big bank.', 'Quarreled.', 'Elementary school.'],
                answer: 0,
                en: 'Why are you taking the day off today?'
            },
            {
                speaker: '双子の姉妹は似ていますか。',
                reading: 'ふたごのしまいはにていますか。',
                options: ['ええ、顔は似ていますが、性格は違いますよ。', 'いいえ、はんこです。', '研究室です。', '退院しました。'],
                optReadings: ['ええ、かおはにていますが、せいかくはちがいますよ。', 'いいえ、はんこです。', 'けんきゅうしつです。', 'たいいんしました。'],
                optEn: ['Yes, their faces look alike, though their personalities differ.', 'No, a stamp.', 'The lab.', 'Discharged.'],
                answer: 0,
                en: 'Do the twin sisters look alike?'
            },
            {
                speaker: 'このカメラ、どこのですか。',
                reading: 'このかめら、どこのですか。',
                options: ['日本製で、とても軽いですよ。', '駅前の銀行です。', '三年が経ちました。', 'うそです。'],
                optReadings: ['にほんせいで、とてもかるいですよ。', 'えきまえのぎんこうです。', 'さんねんがたちました。', 'うそです。'],
                optEn: ['It’s made in Japan and very light.', 'Bank by station.', '3 years passed.', 'It’s a lie.'],
                answer: 0,
                en: 'Where is this camera made?'
            },
            {
                speaker: '重い本を運ぶのは大変そうですね。手伝いましょうか。',
                reading: 'おもいほんをはこぶのはたいへんそうですね。てつだいましょうか。',
                options: ['ありがとうございます！すごく助かります。', 'あ、いけない！', 'いいえ、知りませんでした。', 'お先に失礼します。'],
                optReadings: ['ありがとうございます！すごくたすかります。', 'あ、いけない！', 'いいえ、しりませんでした。', 'おさきにしつれいします。'],
                optEn: ['Thank you! That’s a huge help.', 'Oh no!', 'No, I didn’t know.', 'Excuse me for leaving first.'],
                answer: 0,
                en: 'Carrying those heavy books looks tough. Shall I help?'
            },
            {
                speaker: '日本へ来てからどのくらい経ちましたか。',
                reading: 'にほんへきてからどのくらいたちましたか。',
                options: ['おととし来たので、もう二年が経ちました。', 'はんこを押しました。', '小学校です。', '気持ちがいいです。'],
                optReadings: ['おととしきたので、もうにねんがたちました。', 'はんこをおしました。', 'しょうがっこうです。', 'きもちがいいです。'],
                optEn: ['I came the year before last, so two years have already passed.', 'I stamped it.', 'Elementary school.', 'Feels good.'],
                answer: 0,
                en: 'How long has passed since you came to Japan?'
            }
        ],

        // 11 Audio-only Listening (聴解) rounds
        listening: [
            { role: 'A', jp: '駅前に大きな病院ができたのを知っていますか。', reading: 'えきまえにおおきなびょういんができたのをしっていますか。', en: 'Do you know that a big hospital opened in front of the station?', question: 'What opened in front of the station?', options: ['A big hospital', 'A small bank', 'An elementary school', 'A café'], answer: 0, explain: '大きな病院ができた = a big hospital opened.' },
            { role: 'B', jp: 'あ、いけない！出る前に電源を切るのを忘れてしまいました。', reading: 'あ、いけない！でるまえにでんげんをきるのをわすれてしまいました。', en: 'Oh no! I forgot to turn off the power before leaving.', question: 'What did the speaker forget to do?', options: ['Turn off the power', 'Lock the car', 'Bring a stamp', 'Organize books'], answer: 0, explain: '電源を切るのを忘れてしまいました.' },
            { role: 'A', jp: '私は犬や猫の世話をするのが大好きです。', reading: 'わたしはいぬやねこのせわをするのがだいすきです。', en: 'I love taking care of dogs and cats.', question: 'What does the speaker love doing?', options: ['Taking care of dogs and cats', 'Growing flowers', 'Cooking meals', 'Organizing files'], answer: 0, explain: '犬や猫の世話をするのが大好き.' },
            { role: 'B', jp: '妹は一週間前に入院しましたが、昨日退院しました。', reading: 'いもうとはいっしゅうかんまえににゅういんしましたが、きのうたいいんしました。', en: 'My little sister entered the hospital a week ago, but was discharged yesterday.', question: 'When did the sister leave the hospital?', options: ['Yesterday', 'A week ago', 'Last month', 'Today'], answer: 0, explain: '昨日退院しました = left the hospital yesterday.' },
            { role: 'A', jp: '父が生まれたのは北海道の海岸に近い小さな村です。', reading: 'ちちがうまれたのはほっかいどうのかいがんにちかいちいさなむらです。', en: 'It was a small village near the coast in Hokkaido where my father was born.', question: 'Where was the speaker’s father born?', options: ['A small coastal village in Hokkaido', 'A big city in Osaka', 'In front of Tokyo Station', 'Overseas'], answer: 0, explain: '北海道の海岸に近い小さな村.' },
            { role: 'B', jp: '双子の姉妹は顔は似ていますが、性格はぜんぜん違います。', reading: 'ふたごのしまいはかおはにていますが、せいかくはぜんぜんちがいます。', en: 'The twin sisters look alike in face, but their personalities are completely different.', question: 'What is different about the twin sisters?', options: ['Their personalities', 'Their faces', 'Their heights', 'Their ages'], answer: 0, explain: '性格はぜんぜん違います.' },
            { role: 'A', jp: '書類にはんこを押して、机の上にきちんと整理しました。', reading: 'しょるいにはんこをおして、つくえのうえにきちんとせいりしました。', en: 'I stamped the documents and neatly organized them on the desk.', question: 'What did the speaker do to the documents?', options: ['Stamped and organized them neatly', 'Threw them away', 'Circulated them to students', 'Forgot them'], answer: 0, explain: 'はんこを押して、きちんと整理しました.' },
            { role: 'B', jp: '図書館から日本語の本を三冊借りました。', reading: 'としょかんからにほんごのほんをさんさつかりました。', en: 'I borrowed three Japanese books from the library.', question: 'How many books did the speaker borrow?', options: ['3 books', '1 book', '5 books', '10 books'], answer: 0, explain: '三冊 (さんさつ) = 3 books.' },
            { role: 'A', jp: 'おととし日本へ来たので、もう二年が経ちました。', reading: 'おととしにほんへきたので、もうにねんがたちました。', en: 'I came to Japan the year before last, so two years have already passed.', question: 'How long has passed since coming to Japan?', options: ['2 years', '1 year', '3 years', '6 months'], answer: 0, explain: 'おととし…もう二年が経ちました.' },
            { role: 'B', jp: 'この指輪は日本製で、とてもきれいです。', reading: 'このゆびわはにほんせいで、とてもきれいです。', en: 'This ring is made in Japan and very pretty.', question: 'Where was the ring made?', options: ['Japan', 'France', 'Italy', 'China'], answer: 0, explain: '日本製 = made in Japan.' },
            { role: 'A', jp: '朝の海岸を散歩するのはとても気持ちがいいですね。', reading: 'あさのかいがんをさんぽするのはとてもきもちがいいですね。', en: 'Walking along the coast in the morning feels so pleasant!', question: 'How does walking on the coast in the morning feel?', options: ['Pleasant (気持ちがいい)', 'Unpleasant', 'Difficult', 'Tiring'], answer: 0, explain: '気持ちがいい = pleasant / feels good.' }
        ],

        // 14 Kanji -> Hiragana Option rounds (tap hiragana choices instead of writing kanji!)
        writing: [
            { mode: 'draw', level: 'n4', jp: '育', reading: 'そだてる', en: 'raise / grow (育てます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['そだてる', 'ならべる', 'おぼえる', 'しらべる'] },
            { mode: 'draw', level: 'n4', jp: '運', reading: 'はこぶ', en: 'carry / transport (運びます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['はこぶ', 'あそぶ', 'およぐ', 'えらぶ'] },
            { mode: 'draw', level: 'n4', jp: '亡', reading: 'なくなる', en: 'pass away (亡くなります)', hint: 'Polite verb!', hiraganaOptions: ['なくなる', 'あつまる', 'はじまる', 'かわる'] },
            { mode: 'draw', level: 'n4', jp: '似', reading: 'にる', en: 'resemble (似ています)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['にる', 'きる', 'みる', 'おりる'] },
            { mode: 'draw', level: 'n4', jp: '経', reading: 'たつ', en: 'time passes (経ちます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['たつ', 'まつ', 'もつ', 'うつ'] },
            { mode: 'draw', level: 'n4', jp: '冊', reading: 'さつ', en: 'book counter (〜冊)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['さつ', 'ほん', 'まい', 'だい'] },
            { mode: 'draw', level: 'n4', jp: '掛', reading: 'かける', en: 'lock (かぎを掛けます)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['かける', 'あける', 'つける', 'ぬける'] },
            { mode: 'draw', level: 'n4', jp: '双子', reading: 'ふたご', en: 'twins (双子)', hint: 'Pick the correct hiragana reading!', hiraganaOptions: ['ふたご', 'しまい', 'かぞく', 'こども'] },
            { mode: 'type', jp: '入院', reading: 'にゅういん', en: 'hospitalization', hint: 'Choose hiragana or type!', hiraganaOptions: ['にゅういん', 'たいいん', 'びょういん', 'かいらん'], accept: ['入院', 'にゅういん', 'nyuuin', 'nyuin'] },
            { mode: 'type', jp: '退院', reading: 'たいいん', en: 'leaving hospital', hint: 'Choose hiragana or type!', hiraganaOptions: ['たいいん', 'にゅういん', 'びょういん', 'かいぎ'], accept: ['退院', 'たいいん', 'taiin'] },
            { mode: 'type', jp: '書類', reading: 'しょるい', en: 'documents / papers', hint: 'Choose hiragana or type!', hiraganaOptions: ['しょるい', 'せいかく', 'かいらん', 'でんげん'], accept: ['書類', 'しょるい', 'shorui'] },
            { mode: 'type', jp: '電源', reading: 'でんげん', en: 'power switch / source', hint: 'Choose hiragana or type!', hiraganaOptions: ['でんげん', 'でんき', 'でんわ', 'しょるい'], accept: ['電源', 'でんげん', 'dengen'] },
            { mode: 'type', jp: '整理', reading: 'せいり', en: 'organizing / tidying', hint: 'Choose hiragana or type!', hiraganaOptions: ['せいり', 'かいらん', 'しゅうり', 'せわ'], accept: ['整理', 'せいり', 'seiri'] },
            { mode: 'type', jp: '海岸', reading: 'かいがん', en: 'coast / seaside', hint: 'Choose hiragana or type!', hiraganaOptions: ['かいがん', 'えきまえ', 'かいがい', 'こうじょう'], accept: ['海岸', 'かいがん', 'kaigan'] }
        ]
    }
};
