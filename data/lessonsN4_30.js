/**
 * JLPT N4 Structured Lesson — Lesson 30 (第30課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 50 Kotoba (ALL Minna no Nihongo II Lesson 30 verbs with ます + dict + group, room/office decor nouns, positions, events, adjectives & Kaiwa expressions)
 *  - 6 Grammar Patterns (N1にN2がVてあります, N2はN1にVてあります, Vておきます preparation + spoken 〜とく contraction, Vておきます reset/leave as is, まだVています, L29 〜ています vs L30 〜てあります table)
 *  - 8 Example Sentences (Reibun)
 *  - Full Kaiwa (Dialogue — 会議の準備 / Preparing & wrapping up an event)
 *  - Full Renshuu A / B / C + 〜ておく Contraction Reference Card
 *  - Rich Game Pack: Particles, Sentence Builder, Roleplay (with optEn!), Listening (with English!), and STRICT N5/N4 Kanji Writing + Typing!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[30] = {
    id: 30,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'Prepared States & Advance Actions',
    titleJp: '〜てあります・〜ておきます',
    summary: 'Complete Lesson 30: Transitive 〜てあります (prepared state), 〜ておきます (in advance / leave as is), まだ〜ています, L29 vs L30 contrast, all kotoba, Renshuu A/B/C, listening & N5/N4 kanji writing.',
    vocab: [
        // ===== Verbs (polite ます + dict + group) =====
        { cat: 'Verbs', jp: 'はります', reading: 'はります', en: 'stick / paste / put up (poster)', pos: 'verb', polite: 'はります', dict: 'はる (はる) · G1 tr.' },
        { cat: 'Verbs', jp: 'かけます', reading: 'かけます', en: 'hang (a mirror, picture, calendar)', pos: 'verb', polite: 'かけます', dict: 'かける (かける) · G2 tr.' },
        { cat: 'Verbs', jp: '飾ります', reading: 'かざります', en: 'decorate / display', pos: 'verb', polite: '飾ります', dict: '飾る (かざる) · G1 tr.' },
        { cat: 'Verbs', jp: '並べます', reading: 'ならべます', en: 'line up / arrange', pos: 'verb', polite: '並べます', dict: '並べる (ならべる) · G2 tr.' },
        { cat: 'Verbs', jp: '植えます', reading: 'うえます', en: 'plant / grow', pos: 'verb', polite: '植えます', dict: '植える (うえる) · G2 tr.' },
        { cat: 'Verbs', jp: '戻します', reading: 'もどします', en: 'put back / return to original place', pos: 'verb', polite: '戻します', dict: '戻す (もどす) · G1 tr.' },
        { cat: 'Verbs', jp: 'まとめます', reading: 'まとめます', en: 'put together / gather / summarize', pos: 'verb', polite: 'まとめます', dict: 'まとめる · G2 tr.' },
        { cat: 'Verbs', jp: 'しまいます', reading: 'しまいます', en: 'put away / stash away', pos: 'verb', polite: 'しまいます', dict: 'しまう (しまう) · G1 tr.' },
        { cat: 'Verbs', jp: '決めます', reading: 'きめます', en: 'decide', pos: 'verb', polite: '決めます', dict: '決める (きめる) · G2 tr.' },
        { cat: 'Verbs', jp: '予習します', reading: 'よしゅうします', en: 'prepare for a lesson', pos: 'verb', polite: '予習します', dict: '予習する · G3 tr.' },
        { cat: 'Verbs', jp: '復習します', reading: 'ふくしゅうします', en: 'review a lesson', pos: 'verb', polite: '復習します', dict: '復習する · G3 tr.' },
        { cat: 'Verbs', jp: 'そのままにします', reading: 'そのままにします', en: 'leave as it is', pos: 'verb', polite: 'そのままにします', dict: 'そのままにする · G3' },
        { cat: 'Verbs', jp: '案内します', reading: 'あんないします', en: 'guide / show around', pos: 'verb', polite: '案内します', dict: '案内する · G3 tr.' },
        { cat: 'Verbs', jp: '集めます', reading: 'あつめます', en: 'collect / gather', pos: 'verb', polite: '集めます', dict: '集める (あつめる) · G2 tr.' },

        // ===== Objects & Room Decor =====
        { cat: 'Objects & Decor', jp: 'カレンダー', reading: 'かれんだー', en: 'calendar', pos: 'noun' },
        { cat: 'Objects & Decor', jp: 'ポスター', reading: 'ぽすたー', en: 'poster', pos: 'noun' },
        { cat: 'Objects & Decor', jp: 'ごみ箱', reading: 'ごみばこ', en: 'trash can / dustbin', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '人形', reading: 'にんぎょう', en: 'doll / figure', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '花瓶', reading: 'かびん', en: 'flower vase', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '鏡', reading: 'かがみ', en: 'mirror', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '引き出し', reading: 'ひきだし', en: 'drawer', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '玄関', reading: 'げんかん', en: 'entrance hallway', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '廊下', reading: 'ろうか', en: 'corridor / hallway', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '壁', reading: 'かべ', en: 'wall', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '池', reading: 'いけ', en: 'pond', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '案内所', reading: 'あんないじょ', en: 'information desk / office', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '写真', reading: 'しゃしん', en: 'photo / photograph', pos: 'noun' },
        { cat: 'Objects & Decor', jp: '資料', reading: 'しりょう', en: 'materials / handouts', pos: 'noun' },

        // ===== Positions, Events & Plans =====
        { cat: 'Positions & Plans', jp: 'もとの所', reading: 'もとのところ', en: 'original place', pos: 'phrase' },
        { cat: 'Positions & Plans', jp: '周り', reading: 'まわり', en: 'surroundings / around', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '真ん中', reading: 'まんなか', en: 'center / middle', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '隅', reading: 'すみ', en: 'corner (inside)', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '行事', reading: 'ぎょうじ', en: 'event / function', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '予定', reading: 'よてい', en: 'schedule / plan', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '計画', reading: 'けいかく', en: 'plan / project', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '授業', reading: 'じゅぎょう', en: 'class / lesson', pos: 'noun' },
        { cat: 'Positions & Plans', jp: '講義', reading: 'こうぎ', en: 'lecture', pos: 'noun' },
        { cat: 'Positions & Plans', jp: 'ミーティング', reading: 'みーてぃんぐ', en: 'meeting', pos: 'noun' },

        // ===== Adjectives, Adverbs & Expressions =====
        { cat: 'Expressions', jp: 'まだ', reading: 'まだ', en: 'still / not yet', pos: 'adverb' },
        { cat: 'Expressions', jp: '〜ほど', reading: '〜ほど', en: 'about / approximately', pos: 'suffix' },
        { cat: 'Expressions', jp: '丸い', reading: 'まるい', en: 'round / circular', pos: 'い-adj' },
        { cat: 'Expressions', jp: 'うれしい', reading: 'うれしい', en: 'happy / glad', pos: 'い-adj' },
        { cat: 'Expressions', jp: 'いや', reading: 'いや', en: 'unpleasant / disagreeable', pos: 'な-adj' },
        { cat: 'Expressions', jp: 'ご苦労さま', reading: 'ごくろうさま', en: 'Thank you for your hard work (to junior)', pos: 'phrase' },
        { cat: 'Expressions', jp: 'お疲れさま', reading: 'おつかれさま', en: 'Good job / Thank you (general polite)', pos: 'phrase' },
        { cat: 'Expressions', jp: 'それはいいですね', reading: 'それはいいですね', en: 'That sounds great / good idea', pos: 'phrase' },
        { cat: 'Expressions', jp: '〜てあります', reading: '〜てあります', en: 'has been done (prepared state)', pos: 'grammar' },
        { cat: 'Expressions', jp: '〜ておきます', reading: '〜ておきます', en: 'do in advance / leave as is', pos: 'grammar' },
        { cat: 'Expressions', jp: '予定表', reading: 'よていひょう', en: 'schedule chart', pos: 'noun' },
        { cat: 'Expressions', jp: '非常口', reading: 'ひじょうぐち', en: 'emergency exit', pos: 'noun' }
    ],

    grammar: [
        {
            pattern: 'N1 に N2 が V(transitive) て あります',
            meaning: 'Prepared state: N2 has been intentionally placed/done on N1',
            formula: '[Place N1] に + [Object N2] が + [Transitive Vて] + あります',
            note: 'Use 〜てあります ONLY with transitive verbs! It emphasizes that someone deliberately performed the action beforehand and the result is still there (e.g. 壁にポスターがはってあります = A poster is put up on the wall). Note that を changes to が!',
            examples: [
                { jp: '壁にカレンダーがかけてあります。', reading: 'かべにかれんだーがかけてあります。', en: 'A calendar is hanging on the wall (someone hung it).' },
                { jp: '玄関に花瓶が飾ってあります。', reading: 'げんかんにかびんがかざってあります。', en: 'A flower vase is displayed at the entrance.' },
                { jp: 'テーブルに皿が並べてあります。', reading: 'てーぶるにさらがならべてあります。', en: 'Plates are lined up on the table.' }
            ]
        },
        {
            pattern: 'N2 は N1 に V(transitive) て あります (Topic)',
            meaning: 'Talk about a specific item’s prepared location/state',
            formula: '[Object N2] は + [Place N1] に + [Transitive Vて] + あります',
            note: 'When N2 is already known or being asked about (e.g. ポスターはどこですか), make it the topic with は!',
            examples: [
                { jp: '資料は引き出しにしまってあります。', reading: 'しりょうはひきだしにしまってあります。', en: 'The materials are put away in the drawer.' },
                { jp: 'ごみ箱は部屋の隅に置いてあります。', reading: 'ごみばこはへやのすみにおいてあります。', en: 'The trash can is placed in the corner of the room.' }
            ]
        },
        {
            pattern: 'Vて おきます (Action in Advance / Preparation)',
            meaning: 'Do something beforehand to get ready for the future',
            formula: '[Action / Event] の前に、[Vて-form] + おきます   (spoken: 〜ときます)',
            note: 'Classic preparation pattern! Used before trips, meetings, classes, or guests. In casual speech, ておく contracts to とく (書いておきます → 書いときます, 買っておく → 買っとく).',
            examples: [
                { jp: '授業の前に、予習しておきます。', reading: 'じゅぎょうのまえに、よしゅうしておきます。', en: 'I will prepare the lesson in advance before class.' },
                { jp: '会議の前に、資料をコピーしておいてください。', reading: 'かいぎのまえに、しりょうをこぴーしておいてください。', en: 'Please copy the materials beforehand before the meeting.' },
                { jp: '旅行の予定を先に決めておきます。', reading: 'りょこうのよていをさきにきめておきます。', en: 'I’ll decide the travel schedule in advance.' }
            ]
        },
        {
            pattern: 'Vて おきます (Reset / Leave in a State)',
            meaning: 'Put things back after use, or leave something as it is',
            formula: '使ったら、もとの所に戻しておいてください。 / そのままにしておきます。',
            note: 'Also used AFTER finishing something to keep things ready for the next time (like returning tools to their place, or leaving the window open / lights on).',
            examples: [
                { jp: 'はさみを使ったら、もとの所に戻しておいてください。', reading: 'はさみをつかったら、もとのところにもどしておいてください。', en: 'After using the scissors, please put them back in their original place.' },
                { jp: 'いすはそのままにしておいてください。', reading: 'いすはそのままにしておいてください。', en: 'Please leave the chairs as they are.' }
            ]
        },
        {
            pattern: 'まだ Vて います (Still Ongoing / Continuing)',
            meaning: 'Express that an action or state is still continuing',
            formula: 'まだ + [Vて] + います   (vs まだ + Vていません = not yet)',
            note: 'Affirmative まだ〜ています means "still happening/in that state" (e.g. まだ雨が降っています = It is still raining). Negative まだ〜ていません means "not done yet" (e.g. まだ決めていません = haven’t decided yet).',
            examples: [
                { jp: '外はまだ雨が降っていますよ。', reading: 'そとはまだあめがふっていますよ。', en: 'It is still raining outside!' },
                { jp: '来月の予定はまだ決まっていません。', reading: 'らいげつのよていはまだきまっていません。', en: 'Next month’s schedule hasn’t been decided yet.' }
            ]
        },
        {
            pattern: 'L29 〜ています vs L30 〜てあります',
            meaning: 'Key JLPT N4 contrast: natural state vs intentional prepared state',
            formula: '自動詞 + ています (no agent implied)   ｜   他動詞 + てあります (someone did it!)',
            note: 'Compare these two carefully! If you simply observe the window is open, say 窓が開いています. If you intentionally opened it for ventilation/guests, say 窓が開けてあります.',
            table: [
                { type: 'L29 State', plain: 'ドアが開いています / 電気がついています', form: '自動詞 (int.)' },
                { type: 'L30 Prep', plain: 'ドアが開けてあります / ポスターがはってあります', form: '他動詞 (tr.)' },
                { type: 'L30 Advance', plain: '買っておきます / 予習しておきます', form: 'before event' },
                { type: 'L30 Reset', plain: '戻しておきます / そのままにしておきます', form: 'after / keep' }
            ],
            examples: [
                { jp: '窓が開いています。', reading: 'まどがあいています。', en: 'The window is open. (just observing the state)' },
                { jp: '窓が開けてあります。', reading: 'まどがあけてあります。', en: 'The window has been left open. (intentionally prepared)' }
            ]
        }
    ],

    sentences: [
        { jp: '壁に大きなポスターがはってあります。', reading: 'かべにおおきなぽすたーがはってあります。', en: 'A big poster is put up on the wall.' },
        { jp: '部屋の真ん中に丸いテーブルが置いてあります。', reading: 'へやのまんなかにまるいてーぶるがおいてあります。', en: 'A round table is placed in the center of the room.' },
        { jp: '池の周りに木が植えてあります。', reading: 'いけのまわりにきがうえてあります。', en: 'Trees are planted around the pond.' },
        { jp: '会議の前に、資料をまとめておいてください。', reading: 'かいぎのまえに、しりょうをまとめておいてください。', en: 'Please organize the materials before the meeting.' },
        { jp: '授業のあとで、よく復習しておきます。', reading: 'じゅぎょうのあとで、よくふくしゅうしておきます。', en: 'I’ll review well after the class.' },
        { jp: '資料は引き出しの中にしまってあります。', reading: 'しりょうはひきだしのなかにしまってあります。', en: 'The materials are put away inside the drawer.' },
        { jp: 'まだみんなミーティングをしています。', reading: 'まだみんなみーてぃんぐをしています。', en: 'Everyone is still having a meeting.' },
        { jp: 'それはいいですね！計画を立てておきましょう。', reading: 'それはいいですね！けいかくをたてておきましょう。', en: 'That sounds great! Let’s make a plan in advance.' }
    ],

    dialogue: {
        title: 'Kaiwa: Preparing for the Event (ご苦労さまでした)',
        lines: [
            { speaker: 'B', jp: 'お疲れさま！明日の行事の準備はどうですか。', reading: 'おつかれさま！あしたのぎょうじのじゅんびはどうですか。', en: 'Good work! How are the preparations for tomorrow’s event?' },
            { speaker: 'A', jp: 'はい、かなり進みました。玄関にポスターがはってあります。', reading: 'はい、かなりすすみました。げんかんにぽすたーがはってあります。', en: 'Yes, we’ve made good progress. A poster is put up at the entrance.' },
            { speaker: 'B', jp: '廊下はどうなっていますか。', reading: 'ろうかはどうなっていますか。', en: 'How is the hallway?' },
            { speaker: 'A', jp: 'ごみ箱を隅に置いて、案内所の前にいすを並べてあります。', reading: 'ごみばこをすみにおいて、あんないじょのまえにいすをならべてあります。', en: 'We put a trash can in the corner and lined up chairs in front of the info desk.' },
            { speaker: 'B', jp: 'すばらしいですね。資料はもう集めましたか。', reading: 'すばらしいですね。しりょうはもうあつめましたか。', en: 'Wonderful! Have you gathered the handouts already?' },
            { speaker: 'A', jp: 'はい、まとめて引き出しにしまってあります。', reading: 'はい、まとめてひきだしにしまってあります。', en: 'Yes, they’re gathered together and put away in the drawer.' },
            { speaker: 'B', jp: '部屋の真ん中の花瓶、きれいですね。', reading: 'へやのまんなかのかびん、きれいですね。', en: 'The flower vase in the center of the room is lovely!' },
            { speaker: 'A', jp: 'ありがとうございます。あとで飲み物も買っておきましょうか。', reading: 'ありがとうございます。あとでのみものもかっておきましょうか。', en: 'Thank you. Shall I buy drinks in advance later too?' },
            { speaker: 'B', jp: 'それはいいですね！三十人ほど来る予定ですから、多めに買っておいてください。', reading: 'それはいいですね！さんじゅうにんほどくるよていですから、おおめにかっておいてください。', en: 'That sounds great! About 30 people are scheduled to come, so please buy extra.' },
            { speaker: 'A', jp: 'わかりました。いすはこのままにしておきますね。', reading: 'わかりました。いすはこのままにしておきますね。', en: 'Got it. I’ll leave the chairs as they are then.' },
            { speaker: 'B', jp: 'ええ、ありがとう。今日は本当にご苦労さまでした。', reading: 'ええ、ありがとう。きょうはほんとうにごくろうさまでした。', en: 'Yes, thanks. Thank you so much for your hard work today!' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · N1 に N2 が Vてあります', items: [
                { jp: '壁にカレンダーがかけてあります。', reading: 'かべにかれんだーがかけてあります。', en: 'A calendar is hung on the wall.' },
                { jp: '玄関に人形が飾ってあります。', reading: 'げんかんににんぎょうがかざってあります。', en: 'A doll is displayed at the entrance.' },
                { jp: 'テーブルにコップが並べてあります。', reading: 'てーぶるにこっぷがならべてあります。', en: 'Cups are lined up on the table.' },
                { jp: '池の周りに花が植えてあります。', reading: 'いけのまわりにはながうえてあります。', en: 'Flowers are planted around the pond.' }
            ]},
            { title: 'A-2 · N2 は N1 に Vてあります', items: [
                { jp: '鏡は壁にかけてあります。', reading: 'かがみはかべにかけてあります。', en: 'The mirror is hung on the wall.' },
                { jp: '写真は机の上に置いてあります。', reading: 'しゃしんはつくえのうえにおいてあります。', en: 'The photo is placed on the desk.' },
                { jp: '書類は引き出しにしまってあります。', reading: 'しょるいはひきだしにしまってあります。', en: 'The documents are put away in the drawer.' }
            ]},
            { title: 'A-3 · Vて おきます (Preparation)', items: [
                { jp: '講義の前に、予習しておきます。', reading: 'こうぎのまえに、よしゅうしておきます。', en: 'I’ll prepare in advance before the lecture.' },
                { jp: '旅行の前に、ホテルを予約しておきます。', reading: 'りょこうのまえに、ほてるをよやくしておきます。', en: 'I’ll book the hotel beforehand before the trip.' },
                { jp: '会議の資料をまとめておいてください。', reading: 'かいぎのしりょうをまとめておいてください。', en: 'Please organize the meeting materials in advance.' }
            ]},
            { title: 'A-4 · Reset / Leave As Is / まだ〜ています', items: [
                { jp: '本はもとの所に戻しておいてください。', reading: 'ほんはもとのところにもどしておいてください。', en: 'Please put the book back where it belongs.' },
                { jp: 'そのままにしておきます。', reading: 'そのままにしておきます。', en: 'I’ll leave it as it is.' },
                { jp: 'まだ雨が降っています。', reading: 'まだあめがふっています。', en: 'It is still raining.' }
            ]}
        ],
        b: [
            { jp: '壁に予定表がはってありますから、見てください。', reading: 'かべによていひょうがはってありますから、みてください。', en: 'The schedule chart is posted on the wall, so please check it.' },
            { jp: '廊下の隅にごみ箱が置いてあります。', reading: 'ろうかのすみにごみばこがおいてあります。', en: 'A trash can is placed in the corner of the hallway.' },
            { jp: '部屋の真ん中に丸い花瓶が飾ってあります。', reading: 'へやのまんなかにまるいかびんがかざってあります。', en: 'A round vase is displayed in the center of the room.' },
            { jp: '明日の授業のために、よく予習しておきました。', reading: 'あしたのじゅぎょうのために、よくよしゅうしておきました。', en: 'I prepared well in advance for tomorrow’s class.' },
            { jp: 'はさみは使ったら、引き出しにしまっておいてください。', reading: 'はさみはつかったら、ひきだしにしまっておいてください。', en: 'After using the scissors, please put them back in the drawer.' },
            { jp: 'ミーティングの予定はもう決めてありますか。', reading: 'みーてぃんぐのよていはもうきめてありますか。', en: 'Has the meeting schedule already been decided?' },
            { jp: '三十人ほど参加する予定です。', reading: 'さんじゅうにんほどさんかするよていです。', en: 'About 30 people are scheduled to participate.' },
            { jp: 'プレゼントをもらって、とてもうれしかったです。', reading: 'ぷれぜんとをもらって、とてもうれしかったです。', en: 'I was very happy to receive the present.' }
        ],
        c: [
            {
                title: 'C-1 · Checking Preparations',
                lines: [
                    { speaker: 'A', jp: 'ポスターはもうはりましたか。', reading: 'ぽすたーはもうはりましたか。', en: 'Have you put up the poster yet?' },
                    { speaker: 'B', jp: 'はい、玄関の壁にはってありますよ。', reading: 'はい、げんかんのかべにはってありますよ。', en: 'Yes, it’s already put up on the entrance wall!' }
                ]
            },
            {
                title: 'C-2 · Asking Before Leaving',
                lines: [
                    { speaker: 'A', jp: 'テーブルの上の資料は片づけましょうか。', reading: 'てーぶるのうえのしりょうはかたづけましょうか。', en: 'Shall I put away the materials on the table?' },
                    { speaker: 'B', jp: 'いいえ、明日も使うのでそのままにしておいてください。', reading: 'いいえ、あしたもつかうのでそのままにしておいてください。', en: 'No, we’re using them tomorrow too, so please leave them as they are.' }
                ]
            },
            {
                title: 'C-3 · Making Plans Together',
                lines: [
                    { speaker: 'A', jp: '来週のパーティー、先に飲み物を買っておきましょうか。', reading: 'らいしゅうのぱーてぃー、さきにのみものをかっておきましょうか。', en: 'Shall we buy drinks in advance for next week’s party?' },
                    { speaker: 'B', jp: 'それはいいですね！お願いします。', reading: 'それはいいですね！おねがいします。', en: 'That sounds great! Please do.' }
                ]
            }
        ],
        culture: {
            title: 'Spoken Contractions: 〜ておく → 〜とく',
            items: [
                { icon: '💬', jp: '書いておきます → 書いときます', reading: 'かいておきます → かいときます', en: 'I’ll write it down beforehand.' },
                { icon: '🛍️', jp: '買っておきます → 買っときます', reading: 'かっておきます → かっときます', en: 'I’ll buy it in advance.' },
                { icon: '📖', jp: '読んでおきます → 読んどきます', reading: 'よんでおきます → よんどきます', en: 'I’ll read it beforehand.' },
                { icon: '🤝', jp: 'ご苦労さま vs お疲れさま', reading: 'ごくろうさま vs おつかれさま', en: 'ご苦労さま: to juniors · お疲れさま: polite for everyone!' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 14 Particle & Grammar Form Catcher prompts
        particles: [
            { before: '壁', beforeR: 'かべ', after: 'ポスターがはってあります。', afterR: 'ぽすたーがはってあります。', answer: 'に', options: ['に', 'で', 'を', 'へ'], en: 'A poster is put up on the wall.', explain: 'With 〜てあります, use に for the location where something is placed.' },
            { before: '壁にポスター', beforeR: 'かべにぽすたー', after: 'はってあります。', afterR: 'はってあります。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'A poster is put up on the wall.', explain: 'With 〜てあります, を changes to が!' },
            { before: '資料', beforeR: 'しりょう', after: '引き出しにしまってあります。', afterR: 'ひきだしにしまってあります。', answer: 'は', options: ['は', 'を', 'で', 'に'], en: 'The materials are put away in the drawer.', explain: 'When the object is the topic, mark it with は.' },
            { before: '玄関に花瓶', beforeR: 'げんかんにかびん', after: '飾ってあります。', afterR: 'かざってあります。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'A flower vase is displayed at the entrance.', explain: '飾ってあります takes が for the displayed object.' },
            { before: '池', beforeR: 'いけ', after: '周りに木が植えてあります。', afterR: 'まわりにきがうえてあります。', answer: 'の', options: ['の', 'に', 'で', 'を'], en: 'Trees are planted around the pond.', explain: 'Use の to connect a noun with 周り (surroundings).' },
            { before: '会議の前', beforeR: 'かいぎのまえ', after: '資料をまとめておきます。', afterR: 'しりょうをまとめておきます。', answer: 'に', options: ['に', 'で', 'を', 'から'], en: 'I’ll gather the materials before the meeting.', explain: '［N］の前に = before N.' },
            { before: 'もとの所', beforeR: 'もとのところ', after: '戻しておいてください。', afterR: 'もどしておいてください。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please put it back in its original place.', explain: '戻す takes に for the destination where it returns.' },
            { before: 'いすはそのまま', beforeR: 'いすはそのまま', after: 'しておいてください。', afterR: 'しておいてください。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please leave the chairs as they are.', explain: 'Fixed pattern: そのままにする (leave as is).' },
            { before: '部屋の真ん中', beforeR: 'へやのまんなか', after: 'テーブルがあります。', afterR: 'てーぶるがあります。', answer: 'に', options: ['に', 'を', 'で', 'と'], en: 'There is a table in the center of the room.', explain: 'に marks the location of existence.' },
            { before: '廊下', beforeR: 'ろうか', after: '隅にごみ箱が置いてあります。', afterR: 'すみにごみばこがおいてあります。', answer: 'の', options: ['の', 'に', 'で', 'を'], en: 'A trash can is placed in the corner of the hallway.', explain: 'Use の to connect 廊下 with 隅 (corner).' },
            { before: '三十人', beforeR: 'さんじゅうにん', after: '来る予定です。', afterR: 'くるよていです。', answer: 'ほど', options: ['ほど', 'しか', 'まで', 'に'], en: 'About 30 people are scheduled to come.', explain: '〜ほど means "about / approximately".' },
            { before: '窓が開けて', beforeR: 'まどがあけて', after: '。', afterR: '', answer: 'あります', options: ['あります', 'います', 'おきます', 'しまいます'], en: 'The window has been left open (intentionally).', explain: '開ける is transitive → 開けてあります.' },
            { before: '旅行の前に切符を買って', beforeR: 'りょこうのまえにきっぷをかって', after: '。', afterR: '', answer: 'おきます', options: ['おきます', 'あります', 'しまいます', 'います'], en: 'I’ll buy tickets in advance before the trip.', explain: '〜ておきます = do in advance as preparation.' },
            { before: 'まだ雨', beforeR: 'まだあめ', after: '降っています。', afterR: 'ふっています。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'It is still raining.', explain: '雨が降っています always marks 雨 with が.' }
        ],

        // 14 Sentence Builder prompts (English shown after answer!)
        sentences: [
            { en: 'A poster is put up on the wall.', tokens: ['壁に', 'ポスターが', 'はって', 'あります'], readings: ['かべに', 'ぽすたーが', 'はって', 'あります'], full: '壁にポスターがはってあります。', fullR: 'かべにぽすたーがはってあります。' },
            { en: 'A calendar is hung on the wall.', tokens: ['壁に', 'カレンダーが', 'かけて', 'あります'], readings: ['かべに', 'かれんだーが', 'かけて', 'あります'], full: '壁にカレンダーがかけてあります。', fullR: 'かべにかれんだーがかけてあります。' },
            { en: 'A flower vase is displayed at the entrance.', tokens: ['玄関に', '花瓶が', '飾って', 'あります'], readings: ['げんかんに', 'かびんが', 'かざって', 'あります'], full: '玄関に花瓶が飾ってあります。', fullR: 'げんかんにかびんがかざってあります。' },
            { en: 'The materials are put away in the drawer.', tokens: ['資料は', '引き出しに', 'しまって', 'あります'], readings: ['しりょうは', 'ひきだしに', 'しまって', 'あります'], full: '資料は引き出しにしまってあります。', fullR: 'しりょうはひきだしにしまってあります。' },
            { en: 'Trees are planted around the pond.', tokens: ['池の', '周りに', '木が', '植えてあります'], readings: ['いけの', 'まわりに', 'きが', 'うえてあります'], full: '池の周りに木が植えてあります。', fullR: 'いけのまわりにきがうえてあります。' },
            { en: 'I will prepare in advance before class.', tokens: ['授業の', '前に', '予習して', 'おきます'], readings: ['じゅぎょうの', 'まえに', 'よしゅうして', 'おきます'], full: '授業の前に予習しておきます。', fullR: 'じゅぎょうのまえによしゅうしておきます。' },
            { en: 'Please put it back in its original place.', tokens: ['もとの', '所に', '戻して', 'おいてください'], readings: ['もとの', 'ところに', 'もどして', 'おいてください'], full: 'もとの所に戻しておいてください。', fullR: 'もとのところにもどしておいてください。' },
            { en: 'Please leave it as it is.', tokens: ['そのまま', 'にして', 'おいてください'], readings: ['そのまま', 'にして', 'おいてください'], full: 'そのままにしておいてください。', fullR: 'そのままにしておいてください。' },
            { en: 'I’ll review well after the lecture.', tokens: ['講義の', 'あとで', '復習して', 'おきます'], readings: ['こうぎの', 'あとで', 'ふくしゅうして', 'おきます'], full: '講義のあとで復習しておきます。', fullR: 'こうぎのあとでふくしゅうしておきます。' },
            { en: 'A trash can is in the corner of the hallway.', tokens: ['廊下の', '隅に', 'ごみ箱が', '置いてあります'], readings: ['ろうかの', 'すみに', 'ごみばこが', 'おいてあります'], full: '廊下の隅にごみ箱が置いてあります。', fullR: 'ろうかのすみにごみばこがおいてあります。' },
            { en: 'It is still raining.', tokens: ['まだ', '雨が', '降って', 'います'], readings: ['まだ', 'あめが', 'ふって', 'います'], full: 'まだ雨が降っています。', fullR: 'まだあめがふっています。' },
            { en: 'Let’s decide the schedule in advance.', tokens: ['予定を', '決めて', 'おきましょう'], readings: ['よていを', 'きめて', 'おきましょう'], full: '予定を決めておきましょう。', fullR: 'よていをきめておきましょう。' },
            { en: 'That sounds great!', tokens: ['それは', 'いい', 'ですね'], readings: ['それは', 'いい', 'ですね'], full: 'それはいいですね。', fullR: 'それはいいですね。' },
            { en: 'Chairs are lined up in the center.', tokens: ['真ん中に', 'いすが', '並べて', 'あります'], readings: ['まんなかに', 'いすが', 'ならべて', 'あります'], full: '真ん中にいすが並べてあります。', fullR: 'まんなかにいすがならべてあります。' }
        ],

        // 10 Roleplay Reply prompts (with optEn!)
        roleplay: [
            {
                speaker: '明日の行事のポスターはもうはりましたか。',
                reading: 'あしたのぎょうじのぽすたーはもうはりましたか。',
                options: ['はい、玄関の壁にはってありますよ。', 'まだ雨が降っています。', '丸いです。', '池の周りです。'],
                optReadings: ['はい、げんかんのかべにはってありますよ。', 'まだあめがふっています。', 'まるいです。', 'いけのまわりです。'],
                optEn: ['Yes, it’s already put up on the entrance wall!', 'It is still raining.', 'It’s round.', 'Around the pond.'],
                answer: 0,
                en: 'Have you put up the poster for tomorrow’s event yet?'
            },
            {
                speaker: '会議の資料はどこにありますか。',
                reading: 'かいぎのしりょうはどこにありますか。',
                options: ['まとめて引き出しにしまってあります。', 'それはいいですね。', 'うれしいです。', 'ご苦労さまです。'],
                optReadings: ['まとめてひきだしにしまってあります。', 'それはいいですね。', 'うれしいです。', 'ごくろうさまです。'],
                optEn: ['They’re gathered and put away in the drawer.', 'That sounds great.', 'I’m happy.', 'Good work.'],
                answer: 0,
                en: 'Where are the meeting materials?'
            },
            {
                speaker: 'いすは片づけましょうか。',
                reading: 'いすはかたづけましょうか。',
                options: ['いいえ、そのままにしておいてください。', '木が植えてあります。', '花瓶です。', '予習します。'],
                optReadings: ['いいえ、そのままにしておいてください。', 'きがうえてあります。', 'かびんです。', 'よしゅうします。'],
                optEn: ['No, please leave them as they are.', 'Trees are planted.', 'It’s a vase.', 'I’ll prepare for class.'],
                answer: 0,
                en: 'Shall I put away the chairs?'
            },
            {
                speaker: '先に飲み物を買っておきましょうか。',
                reading: 'さきにのみものをかっておきましょうか。',
                options: ['それはいいですね！お願いします。', 'いやです。', '鏡がかけてあります。', 'まだ決めていません。'],
                optReadings: ['それはいいですね！おねがいします。', 'いやです。', 'かがみがかけてあります。', 'まだきめていません。'],
                optEn: ['That sounds great! Please do.', 'I dislike it.', 'A mirror is hanging.', 'I haven’t decided yet.'],
                answer: 0,
                en: 'Shall we buy drinks in advance?'
            },
            {
                speaker: 'はさみを使いました。どこに置きますか。',
                reading: 'はさみをつかいました。どこにおきますか。',
                options: ['もとの所に戻しておいてください。', '壁にはってあります。', '丸いテーブルです。', '三十人ほどです。'],
                optReadings: ['もとのところにもどしておいてください。', 'かべにはってあります。', 'まるいてーぶるです。', 'さんじゅうにんほどです。'],
                optEn: ['Please put them back in their original place.', 'It’s posted on the wall.', 'It’s a round table.', 'About 30 people.'],
                answer: 0,
                en: 'I used the scissors. Where should I put them?'
            },
            {
                speaker: '雨、もうやみましたか。',
                reading: 'あめ、もうやみましたか。',
                options: ['いいえ、まだ降っていますよ。', '廊下の隅です。', '飾ってあります。', 'お疲れさまです。'],
                optReadings: ['いいえ、まだふっていますよ。', 'ろうかのすみです。', 'かざってあります。', 'おつかれさまです。'],
                optEn: ['No, it’s still raining!', 'In the corner of the hallway.', 'It’s displayed.', 'Good work.'],
                answer: 0,
                en: 'Has the rain stopped yet?'
            },
            {
                speaker: '今日は準備をありがとうございました。',
                reading: 'きょうはじゅんびをありがとうございました。',
                options: ['いいえ、お疲れさまでした！', '人形です。', '引き出しです。', '復習しておきます。'],
                optReadings: ['いいえ、おつかれさまでした！', 'にんぎょうです。', 'ひきだしです。', 'ふくしゅうしておきます。'],
                optEn: ['Not at all — thank you for your hard work!', 'It’s a doll.', 'It’s a drawer.', 'I’ll review it.'],
                answer: 0,
                en: 'Thank you for preparing today.'
            },
            {
                speaker: '授業の前は何をしておきますか。',
                reading: 'じゅぎょうのまえはなにをしておきますか。',
                options: ['新しい言葉を予習しておきます。', '池の周りに植えます。', 'ごみ箱です。', '写真です。'],
                optReadings: ['あたらしいことばをよしゅうしておきます。', 'いけのまわりにうえます。', 'ごみばこです。', 'しゃしんです。'],
                optEn: ['I prepare the new vocabulary in advance.', 'I plant around the pond.', 'It’s a trash can.', 'It’s a photo.'],
                answer: 0,
                en: 'What do you do before class?'
            },
            {
                speaker: '明日は何人ほど来る予定ですか。',
                reading: 'あしたはなんにんほどくるよていですか。',
                options: ['三十人ほど来る予定です。', 'そのままにします。', 'とてもうれしいです。', '壁にかけてあります。'],
                optReadings: ['さんじゅうにんほどくるよていです。', 'そのままにします。', 'とてもうれしいです。', 'かべにかけてあります。'],
                optEn: ['About 30 people are scheduled to come.', 'I’ll leave it as is.', 'I’m very happy.', 'It’s hung on the wall.'],
                answer: 0,
                en: 'About how many people are scheduled to come tomorrow?'
            },
            {
                speaker: '花瓶はどこに飾りますか。',
                reading: 'かびんはどこにかざりますか。',
                options: ['部屋の真ん中に飾っておきましょう。', 'もう復習しました。', 'まだ降っています。', '予定表です。'],
                optReadings: ['へやのまんなかにかざっておきましょう。', 'もうふくしゅうしました。', 'まだふっています。', 'よていひょうです。'],
                optEn: ['Let’s display it in the center of the room.', 'I already reviewed.', 'It’s still raining.', 'It’s a schedule chart.'],
                answer: 0,
                en: 'Where shall we display the flower vase?'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: '玄関の壁に、来月の予定表がはってあります。',
                reading: 'げんかんのかべに、らいげつのよていひょうがはってあります。',
                en: 'Next month’s schedule chart is posted on the entrance wall.',
                question: 'Where is next month’s schedule chart?',
                options: ['On the entrance wall', 'Inside the drawer', 'Beside the pond', 'On the round table'],
                answer: 0,
                explain: '玄関の壁にはってあります = posted on the entrance wall.'
            },
            {
                role: 'B',
                jp: '資料はもう全部まとめて引き出しにしまってあります。',
                reading: 'しりょうはもうぜんぶまとめてひきだしにしまってあります。',
                en: 'All the handouts are already gathered and put away in the drawer.',
                question: 'Where are the handouts stored?',
                options: ['Inside the drawer', 'On the hallway floor', 'At the info desk', 'In the trash can'],
                answer: 0,
                explain: '引き出しにしまってあります = put away in the drawer.'
            },
            {
                role: 'A',
                jp: '明日のミーティングの前に、計画を決めておいてください。',
                reading: 'あしたのみーてぃんぐのまえに、けいかくをきめておいてください。',
                en: 'Please decide the plan in advance before tomorrow’s meeting.',
                question: 'What should be done before tomorrow’s meeting?',
                options: ['Decide the plan beforehand', 'Hang up the mirror', 'Plant new flowers', 'Throw away the posters'],
                answer: 0,
                explain: '計画を決めておいてください = decide the plan in advance.'
            },
            {
                role: 'B',
                jp: 'テーブルの上の皿はそのままにしておいてください。',
                reading: 'てーぶるのうえのさらはそのままにしておいてください。',
                en: 'Please leave the plates on the table as they are.',
                question: 'What should be done with the plates?',
                options: ['Leave them as they are', 'Put them in the drawer', 'Wash them immediately', 'Line them up in the hall'],
                answer: 0,
                explain: 'そのままにしておく = leave as it is.'
            },
            {
                role: 'A',
                jp: 'はさみを使ったら、もとの所に戻しておいてください。',
                reading: 'はさみをつかったら、もとのところにもどしておいてください。',
                en: 'After using the scissors, please put them back where they belong.',
                question: 'What does the speaker ask after using the scissors?',
                options: ['Return them to their original place', 'Leave them on the desk', 'Give them to the teacher', 'Put them in the trash'],
                answer: 0,
                explain: 'もとの所に戻しておいて = put back in the original place.'
            },
            {
                role: 'B',
                jp: '明日の行事には三十人ほど来る予定です。',
                reading: 'あしたのぎょうじにはさんじゅうにんほどくるよていです。',
                en: 'About 30 people are scheduled to come to tomorrow’s event.',
                question: 'About how many people are expected?',
                options: ['About 30 people', 'About 10 people', 'About 50 people', 'About 100 people'],
                answer: 0,
                explain: '三十人ほど = approximately 30 people.'
            },
            {
                role: 'A',
                jp: '池の周りにきれいな花が植えてあります。',
                reading: 'いけのまわりにきれいなはながうえてあります。',
                en: 'Pretty flowers are planted around the pond.',
                question: 'What is planted around the pond?',
                options: ['Pretty flowers', 'Big pine trees', 'Small dolls', 'Colorful posters'],
                answer: 0,
                explain: '池の周りに = around the pond; 植えてあります = planted.'
            },
            {
                role: 'B',
                jp: '廊下の隅にごみ箱が置いてありますよ。',
                reading: 'ろうかのすみにごみばこがおいてありますよ。',
                en: 'A trash can is placed in the corner of the hallway.',
                question: 'Where is the trash can?',
                options: ['In the corner of the hallway', 'In the middle of the room', 'By the pond', 'Inside the entrance drawer'],
                answer: 0,
                explain: '廊下の隅 = corner of the hallway.'
            },
            {
                role: 'A',
                jp: '外はまだ雨が降っていますから、傘を持って行ってください。',
                reading: 'そとはまだあめがふっていますから、かさをもっていってください。',
                en: 'It is still raining outside, so please take an umbrella.',
                question: 'Why should you bring an umbrella?',
                options: ['It is still raining outside', 'It might snow later', 'The meeting is outdoors', 'The train is delayed'],
                answer: 0,
                explain: 'まだ雨が降っています = still raining.'
            },
            {
                role: 'B',
                jp: '授業のあとで、毎日三十分復習しておきます。',
                reading: 'じゅぎょうのあとで、まいにちさんじゅっぷんふくしゅうしておきます。',
                en: 'After class, I review for 30 minutes every day.',
                question: 'What does the speaker do after class?',
                options: ['Reviews for 30 minutes', 'Takes a walk around the pond', 'Drinks coffee with friends', 'Lines up the desks'],
                answer: 0,
                explain: '復習しておきます = review in advance / habitually.'
            }
        ],

        // 12 Writing rounds interleaved (6 STRICT N5/N4 Canvas Kanji + 6 Active-Recall Type)
        writing: [
            { mode: 'draw', level: 'n5', jp: '花', reading: 'はな / か', en: 'flower (花瓶)', hint: 'N5 kanji — grass 艹 + 化' },
            { mode: 'type', jp: 'てあります', reading: 'てあります', en: 'has been done (prepared state)', hint: 'Transitive V + 〜', accept: ['てあります', 'tearimasu', 'であります', 'dearimasu'] },
            { mode: 'draw', level: 'n5', jp: '中', reading: 'なか / ちゅう', en: 'middle / inside (真ん中)', hint: 'N5 kanji — 4 strokes!' },
            { mode: 'type', jp: 'ておきます', reading: 'ておきます', en: 'do in advance / leave as is', hint: 'Preparation grammar', accept: ['ておきます', 'teokimasu', 'でおきます', 'deokimasu'] },
            { mode: 'draw', level: 'n4', jp: '真', reading: 'ま / しん', en: 'true / center (真ん中・写真)', hint: 'N4 kanji — 十 + 目 + 八' },
            { mode: 'type', jp: '飾ります', reading: 'かざります', en: 'decorate / display', hint: 'Hiragana or romaji', accept: ['飾ります', '飾る', 'かざります', 'かざる', 'kazarimasu', 'kazaru'] },
            { mode: 'draw', level: 'n4', jp: '写', reading: 'うつ・す / しゃ', en: 'copy / photo (写真)', hint: 'N4 kanji — 冖 + 与' },
            { mode: 'type', jp: '並べます', reading: 'ならべます', en: 'line up / arrange', hint: 'Hiragana or romaji', accept: ['並べます', '並べる', 'ならべます', 'ならべる', 'narabemasu', 'naraberu'] },
            { mode: 'draw', level: 'n4', jp: '計', reading: 'けい / はか・る', en: 'plan / measure (計画)', hint: 'N4 kanji — 言 + 十' },
            { mode: 'type', jp: '戻します', reading: 'もどします', en: 'put back / return', hint: 'Hiragana or romaji', accept: ['戻します', '戻す', 'もどします', 'もどす', 'modoshimasu', 'modosu'] },
            { mode: 'draw', level: 'n4', jp: '画', reading: 'が / かく', en: 'picture / plan (計画)', hint: 'N4 kanji — 一 + 田 + 凵' },
            { mode: 'type', jp: 'まだ', reading: 'まだ', en: 'still / not yet', hint: 'Adverb (まだ〜ています)', accept: ['まだ', 'mada'] }
        ]
    }
};
