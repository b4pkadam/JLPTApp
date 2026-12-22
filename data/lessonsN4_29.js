/**
 * JLPT N4 Structured Lesson — Lesson 29 (第29課 / Minna no Nihongo II)
 * Complete Lesson Coverage:
 *  - 52 Kotoba (ALL core Minna no Nihongo Lesson 29 intransitive verbs with ます + dict + group, objects, places, Kaiwa & expressions — zero words omitted!)
 *  - 6 Grammar Patterns (NがVています resulting state, NはVています contrast, Vてしまいます completion, Vてしまいました regret/mistake, Intransitive vs Transitive pairs table, どこかで vs どこかに & L29 expressions)
 *  - 8 Example Sentences (Reibun)
 *  - Full Kaiwa (Dialogue — 忘れ物 / At the Station Lost & Found)
 *  - Full Renshuu A / B / C + Intransitive/Transitive Pair Reference Card
 *  - Rich Game Pack: Particles, Sentence Builder, Roleplay (with optEn!), Listening (with English!), and STRICT N5/N4 Kanji Writing + Typing!
 */

window.JLPT_LESSONS_DATA = window.JLPT_LESSONS_DATA || {};

window.JLPT_LESSONS_DATA[29] = {
    id: 29,
    dataVersion: 1,
    level: 'n4',
    titleEn: 'States, Completion & Regret',
    titleJp: '〜ています・〜てしまいます',
    summary: 'Complete Lesson 29: Intransitive verbs + 〜ています (resulting state), 〜てしまいます (completion & regret), どこかで/どこかに, all kotoba, Renshuu A/B/C, listening & N5/N4 kanji writing.',
    vocab: [
        // ===== Verbs (Intransitive & L29 change verbs) =====
        { cat: 'Verbs', jp: '開きます', reading: 'あきます', en: 'open (door opens by itself)', pos: 'verb', polite: '開きます', dict: '開く (あく) · G1 int.' },
        { cat: 'Verbs', jp: '閉まります', reading: 'しまります', en: 'close / shut (intransitive)', pos: 'verb', polite: '閉まります', dict: '閉まる (しまる) · G1 int.' },
        { cat: 'Verbs', jp: 'つきます', reading: 'つきます', en: 'turn on / come on (light)', pos: 'verb', polite: 'つきます', dict: 'つく (つく) · G1 int.' },
        { cat: 'Verbs', jp: '消えます', reading: 'きえます', en: 'go off / disappear (light)', pos: 'verb', polite: '消えます', dict: '消える (きえる) · G2 int.' },
        { cat: 'Verbs', jp: '込みます', reading: 'こみます', en: 'get crowded / congested', pos: 'verb', polite: '込みます', dict: '込む (こむ) · G1 int.' },
        { cat: 'Verbs', jp: 'すきます', reading: 'すきます', en: 'become empty / less crowded', pos: 'verb', polite: 'すきます', dict: 'すく (すく) · G1 int.' },
        { cat: 'Verbs', jp: '壊れます', reading: 'こわれます', en: 'break / break down (chair, machine)', pos: 'verb', polite: '壊れます', dict: '壊れる (こわれる) · G2 int.' },
        { cat: 'Verbs', jp: '割れます', reading: 'われます', en: 'crack / shatter (glass, plate)', pos: 'verb', polite: '割れます', dict: '割れる (われる) · G2 int.' },
        { cat: 'Verbs', jp: '折れます', reading: 'おれます', en: 'snap / break (tree, branch)', pos: 'verb', polite: '折れます', dict: '折れる (おれる) · G2 int.' },
        { cat: 'Verbs', jp: '破れます', reading: 'やぶれます', en: 'tear / rip (paper, bag)', pos: 'verb', polite: '破れます', dict: '破れる (やぶれる) · G2 int.' },
        { cat: 'Verbs', jp: '汚れます', reading: 'よごれます', en: 'get dirty (clothes, floor)', pos: 'verb', polite: '汚れます', dict: '汚れる (よごれる) · G2 int.' },
        { cat: 'Verbs', jp: '付きます', reading: 'つきます', en: 'be attached (pocket, tag)', pos: 'verb', polite: '付きます', dict: '付く (つく) · G1 int.' },
        { cat: 'Verbs', jp: '外れます', reading: 'はずれます', en: 'come off / come undone (button)', pos: 'verb', polite: '外れます', dict: '外れる (はずれる) · G2 int.' },
        { cat: 'Verbs', jp: '止まります', reading: 'とまります', en: 'stop (train, elevator, clock)', pos: 'verb', polite: '止まります', dict: '止まる (とまる) · G1 int.' },
        { cat: 'Verbs', jp: 'まちがえます', reading: 'まちがえます', en: 'make a mistake / get wrong', pos: 'verb', polite: 'まちがえます', dict: 'まちがえる · G2 tr.' },
        { cat: 'Verbs', jp: '落とします', reading: 'おとします', en: 'drop / lose (an object)', pos: 'verb', polite: '落とします', dict: '落とす (おとす) · G1 tr.' },
        { cat: 'Verbs', jp: 'かかります', reading: 'かかります', en: 'be locked (with 鍵が)', pos: 'verb', polite: 'かかります', dict: 'かかる (かかる) · G1 int.' },
        { cat: 'Verbs', jp: '拭きます', reading: 'ふきます', en: 'wipe', pos: 'verb', polite: '拭きます', dict: '拭く (ふく) · G1 tr.' },
        { cat: 'Verbs', jp: '取り替えます', reading: 'とりかえます', en: 'change / replace', pos: 'verb', polite: '取り替えます', dict: '取り替える · G2 tr.' },
        { cat: 'Verbs', jp: '指します', reading: 'さします', en: 'point to (clock hand)', pos: 'verb', polite: '指します', dict: '指す (さす) · G1 tr.' },

        // ===== Objects & Things =====
        { cat: 'Objects & Nouns', jp: '皿', reading: 'さら', en: 'plate / dish', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '茶碗', reading: 'ちゃわん', en: 'rice bowl', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: 'コップ', reading: 'こっぷ', en: 'cup / glass', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: 'ガラス', reading: 'がらす', en: 'glass (material)', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '袋', reading: 'ふくろ', en: 'bag / sack', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '書類', reading: 'しょるい', en: 'documents / papers', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '枝', reading: 'えだ', en: 'branch / twig', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '壁', reading: 'かべ', en: 'wall', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '針', reading: 'はり', en: 'hand (of a clock)', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '網棚', reading: 'あみだな', en: 'overhead luggage rack (train)', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '忘れ物', reading: 'わすれもの', en: 'forgotten / lost item', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: 'スピーチ', reading: 'すぴーち', en: 'speech', pos: 'noun' },
        { cat: 'Objects & Nouns', jp: '返事', reading: 'へんじ', en: 'reply / answer', pos: 'noun' },

        // ===== Places, People & Events =====
        { cat: 'Places & Events', jp: '駅員', reading: 'えきいん', en: 'station attendant / staff', pos: 'noun' },
        { cat: 'Places & Events', jp: '交番', reading: 'こうばん', en: 'police box (koban)', pos: 'noun' },
        { cat: 'Places & Events', jp: '地震', reading: 'じしん', en: 'earthquake', pos: 'noun' },
        { cat: 'Places & Events', jp: '今の電車', reading: 'いまのでんしゃ', en: 'the train that just left / current train', pos: 'phrase' },
        { cat: 'Places & Events', jp: 'この辺', reading: 'このへん', en: 'around here / this area', pos: 'phrase' },
        { cat: 'Places & Events', jp: '〜側', reading: '〜がわ', en: '~ side (e.g. 右側)', pos: 'suffix' },

        // ===== Expressions & Grammar Phrases =====
        { cat: 'Expressions', jp: 'お先にどうぞ', reading: 'おさきにどうぞ', en: 'Please go ahead (before me)', pos: 'phrase' },
        { cat: 'Expressions', jp: '覚えていません', reading: 'おぼえていません', en: 'I don’t remember', pos: 'phrase' },
        { cat: 'Expressions', jp: '確か', reading: 'たしか', en: 'if I’m not mistaken / for sure', pos: 'adverb' },
        { cat: 'Expressions', jp: 'ああ、よかった', reading: 'ああ、よかった', en: 'Oh, thank goodness! / What a relief!', pos: 'phrase' },
        { cat: 'Expressions', jp: 'どこかで', reading: 'どこかで', en: 'somewhere (location of action)', pos: 'phrase' },
        { cat: 'Expressions', jp: 'どこかに', reading: 'どこかに', en: 'somewhere (placement / existence)', pos: 'phrase' },
        { cat: 'Expressions', jp: '駅前', reading: 'えきまえ', en: 'in front of the station', pos: 'noun' },
        { cat: 'Expressions', jp: '〜てしまいます', reading: '〜てしまいます', en: 'finish completely / accidentally do', pos: 'grammar' },
        { cat: 'Expressions', jp: '駅前交番', reading: 'えきまえこうばん', en: 'police box in front of the station', pos: 'noun' },
        { cat: 'Expressions', jp: '財布を落とします', reading: 'さいふをおとします', en: 'drop / lose a wallet', pos: 'phrase' },
        { cat: 'Expressions', jp: '道をまちがえます', reading: 'みちをまちがえます', en: 'take the wrong road / way', pos: 'phrase' },
        { cat: 'Expressions', jp: '道が込みます', reading: 'みちがこみます', en: 'the road gets crowded', pos: 'phrase' },
        { cat: 'Expressions', jp: 'かぎがかかります', reading: 'かぎがかかります', en: 'it is locked / locks', pos: 'phrase' }
    ],

    grammar: [
        {
            pattern: 'N が V(intransitive) ています',
            meaning: 'Resulting state: describe how something looks or is right now',
            formula: '[Object / Subject] + が + [Intransitive Vて] + います',
            note: 'Lesson 29 introduces 〜ています for the RESULTING STATE after a change has happened! Always use が with an intransitive verb (e.g. 窓が開いています = The window is open, コップが割れています = The cup is broken).',
            examples: [
                { jp: '窓が開いています。', reading: 'まどがあいています。', en: 'The window is open.' },
                { jp: '部屋の電気がついています。', reading: 'へやのでんきがついています。', en: 'The room light is on.' },
                { jp: 'いすが壊れています。', reading: 'いすがこわれています。', en: 'The chair is broken.' }
            ]
        },
        {
            pattern: 'N は V(intransitive) ています (Topic / Contrast)',
            meaning: 'Focus on a specific known item already in the conversation',
            formula: '[この / その / あの N] + は + [Intransitive Vて] + います',
            note: 'When you point to or talk about a specific item (like この皿 or あのドア), replace が with は! (Compare: 皿が割れています "A plate is broken" vs この皿は割れています "This plate is broken").',
            examples: [
                { jp: 'この皿は割れていますよ。', reading: 'このさらはわれていますよ。', en: 'This plate is cracked!' },
                { jp: 'そのかばんは破れています。', reading: 'そのかばんはやぶれています。', en: 'That bag is torn.' }
            ]
        },
        {
            pattern: 'Vて しまいます / てしまいました (Completion)',
            meaning: 'Finish doing something completely / all the way',
            formula: '[Vて-form] + しまいます / しまいました   (often with もう / 全部)',
            note: 'Shows that an action is 100% done or will be finished completely! Very common with 全部 (all), もう (already), or deadlines.',
            examples: [
                { jp: '宿題はもう全部やってしまいました。', reading: 'しゅくだいはもうぜんぶやってしまいました。', en: 'I’ve already finished all my homework.' },
                { jp: 'この本は今日中に読んでしまいます。', reading: 'このほんはきょうじゅうによんでしまいます。', en: 'I’ll finish reading this book by the end of today.' }
            ]
        },
        {
            pattern: 'Vて しまいました (Regret / Mistake)',
            meaning: 'Oops! Unintentionally did something regrettable',
            formula: '[Vて-form] + しまいました   (casual: 〜ちゃった / 〜じゃった)',
            note: 'Expresses regret, surprise, or embarrassment about an accident or mistake — like losing a wallet, breaking a dish, or taking the wrong train!',
            examples: [
                { jp: 'パスポートをなくしてしまいました。', reading: 'ぱすぽーとをなくしてしまいました。', en: 'Oh no, I lost my passport.' },
                { jp: '電車に傘を忘れてしまいました。', reading: 'でんしゃにかさをわすれてしまいました。', en: 'I accidentally left my umbrella on the train.' },
                { jp: '道をまちがえてしまいました。', reading: 'みちをまちがえてしまいました。', en: 'I took the wrong road (unfortunately).' }
            ]
        },
        {
            pattern: 'Intransitive (自動詞) vs Transitive (他動詞) Pairs',
            meaning: 'Must-know L29 pairs: N が [int.] vs N を [tr.]',
            formula: 'N が 自動詞 (state/happens)   ｜   N を 他動詞 (person does it)',
            note: 'Memorize these core Lesson 29 pairs! Notice the ending patterns like -aru / -eru and -reru / -su.',
            table: [
                { type: 'Open/Close', plain: '開く / 開ける  ·  閉まる / 閉める', form: 'が / を' },
                { type: 'Light', plain: 'つく / つける  ·  消える / 消す', form: 'が / を' },
                { type: 'Damage', plain: '壊れる / 壊す  ·  割れる / 割る', form: 'が / を' },
                { type: 'Snap/Tear', plain: '折れる / 折る  ·  破れる / 破る', form: 'が / を' },
                { type: 'Dirty/Stop', plain: '汚れる / 汚す  ·  止まる / 止める', form: 'が / を' },
                { type: 'Off/Lock', plain: '外れる / 外す  ·  かかる / かける', form: 'が / を' }
            ],
            examples: [
                { jp: 'ドアが閉まっています。', reading: 'どあがしまっています。', en: 'The door is closed. (state)' },
                { jp: '私がドアを閉めました。', reading: 'わたしがどあをしめました。', en: 'I closed the door. (action)' }
            ]
        },
        {
            pattern: 'どこかで vs どこかに / 駅での忘れ物表現',
            meaning: 'Location of an action (で) vs placement/existence (に)',
            formula: 'どこかで 落としました (lost somewhere)  ｜  どこかに 置きました (put somewhere)',
            note: 'Use で with action verbs (落とす, なくす, 買う) and に with existence/placement verbs (置く, 忘れる, ある). Also learn ああ、よかった！ ("Thank goodness!") and お先にどうぞ ("Please go ahead!").',
            examples: [
                { jp: 'どこかで財布を落としてしまいました。', reading: 'どこかでさいふをおとしてしまいました。', en: 'I dropped my wallet somewhere.' },
                { jp: '網棚に書類を忘れてしまいました。', reading: 'あみだなにしょるいをわすれてしまいました。', en: 'I left my documents on the overhead rack.' }
            ]
        }
    ],

    sentences: [
        { jp: 'あ、ドアが開いていますよ。', reading: 'あ、どあがあいていますよ。', en: 'Oh, the door is open!' },
        { jp: '会議室の電気が消えています。', reading: 'かいぎしつのでんきがきえています。', en: 'The conference room light is off.' },
        { jp: 'このコップは割れています。取り替えますね。', reading: 'このこっぷはわれています。とりかえますね。', en: 'This cup is cracked. I’ll replace it.' },
        { jp: 'シャツのボタンが外れていますよ。', reading: 'しゃつのぼたんがはずれていますよ。', en: 'A button on your shirt has come off!' },
        { jp: '地震で壁の時計が止まってしまいました。', reading: 'じしんでかべのとけいがとまってしまいました。', en: 'The wall clock stopped because of the earthquake.' },
        { jp: '電車の中に忘れ物をしてしまいました。', reading: 'でんしゃのなかにわすれものをしてしまいました。', en: 'I accidentally left something on the train.' },
        { jp: '書類はもう全部読んでしまいました。', reading: 'しょるいはもうぜんぶよんでしまいました。', en: 'I have already finished reading all the documents.' },
        { jp: '交番に届いていましたよ。— ああ、よかった！', reading: 'こうばんにとどいていましたよ。— ああ、よかった！', en: 'It was turned in at the police box! — Oh, thank goodness!' }
    ],

    dialogue: {
        title: 'Kaiwa: Forgotten Bag on the Train (忘れ物)',
        lines: [
            { speaker: 'A', jp: 'すみません！今の電車に忘れ物をしてしまったんです。', reading: 'すみません！いまのでんしゃにわすれものをしてしまったんです。', en: 'Excuse me! I accidentally left something on the train that just left.' },
            { speaker: 'B', jp: 'えっ、何を忘れたんですか。', reading: 'えっ、なにをわすれたんですか。', en: 'Oh, what did you leave behind?' },
            { speaker: 'A', jp: '黒い袋です。中に大切な書類が入っています。', reading: 'くろいふくろです。なかにたいせつなしょるいがはいっています。', en: 'A black bag. There are important documents inside.' },
            { speaker: 'B', jp: 'どちら側の網棚に置きましたか。', reading: 'どちらがわのあみだなにおきましたか。', en: 'Which side’s overhead rack did you put it on?' },
            { speaker: 'A', jp: '覚えていません…。確か右側の辺だったと思います。', reading: 'おぼえていません…。たしかみぎがわのへんだったとおもいます。', en: 'I don’t remember… I believe it was around the right side.' },
            { speaker: 'B', jp: 'わかりました。すぐ次の駅に連絡して確認しますね。', reading: 'わかりました。すぐつぎのえきにれんらくしてかくにんしますね。', en: 'Understood. I’ll contact the next station right away and check.' },
            { speaker: 'A', jp: 'お願いします。とても困っています。', reading: 'おねがいします。とてもこまっています。', en: 'Please do. I’m really in trouble.' },
            { speaker: 'B', jp: 'あ、見つかりましたよ！もう駅員が預かっています。', reading: 'あ、みつかりましたよ！もうえきいんがあずかっています。', en: 'Oh, it’s been found! The station staff is holding it already.' },
            { speaker: 'A', jp: 'ああ、よかった！本当にありがとうございます！', reading: 'ああ、よかった！ほんとうにありがとうございます！', en: 'Oh, thank goodness! Thank you so much!' },
            { speaker: 'B', jp: 'いいえ。念のため、駅前交番の場所もメモしておきますね。', reading: 'いいえ。ねんのため、えきまえこうばんのばしょもめもしておきますね。', en: 'Not at all. Just in case, I’ll note the location of the police box too.' }
        ]
    },

    renshuu: {
        a: [
            { title: 'A-1 · N が Vています (Resulting State)', items: [
                { jp: '窓が開いています。', reading: 'まどがあいています。', en: 'The window is open.' },
                { jp: '電気がついています。', reading: 'でんきがついています。', en: 'The light is on.' },
                { jp: '道が込んでいます。', reading: 'みちがこんでいます。', en: 'The road is crowded.' },
                { jp: 'この皿は割れています。', reading: 'このさらはわれています。', en: 'This plate is broken.' }
            ]},
            { title: 'A-2 · Vて しまいます (Completion)', items: [
                { jp: '本を全部読んでしまいました。', reading: 'ほんをぜんぶよんでしまいました。', en: 'I finished reading the whole book.' },
                { jp: '仕事をもうやってしまいました。', reading: 'しごとをもうやってしまいました。', en: 'I’ve already finished the work.' },
                { jp: 'ケーキを食べてしまいました。', reading: 'けーきをたべてしまいました。', en: 'I ate up the whole cake.' }
            ]},
            { title: 'A-3 · Vて しまいました (Regret / Accident)', items: [
                { jp: '財布を落としてしまいました。', reading: 'さいふをおとしてしまいました。', en: 'Oh no, I dropped my wallet.' },
                { jp: '茶碗を割ってしまいました。', reading: 'ちゃわんをわってしまいました。', en: 'I accidentally broke the rice bowl.' },
                { jp: '時間をまちがえてしまいました。', reading: 'じかんをまちがえてしまいました。', en: 'I got the time wrong!' }
            ]},
            { title: 'A-4 · どこかで vs どこかに', items: [
                { jp: 'どこかでかぎを落としました。', reading: 'どこかでかぎをおとしました。', en: 'I dropped my key somewhere.' },
                { jp: 'どこかに書類を置きました。', reading: 'どこかにしょるいをおきました。', en: 'I put the documents somewhere.' }
            ]}
        ],
        b: [
            { jp: 'あ、シャツが汚れていますよ。', reading: 'あ、しゃつがよごれていますよ。', en: 'Oh, your shirt is dirty!' },
                { jp: 'かぎがかかっていますから、入れません。', reading: 'かぎがかかっていますから、はいれません。', en: 'Because it’s locked, I can’t enter.' },
            { jp: '台風で木の枝が折れてしまいました。', reading: 'たいふうできのえだがおれてしまいました。', en: 'A tree branch snapped because of the typhoon.' },
            { jp: '袋が破れています。新しいのと取り替えますね。', reading: 'ふくろがやぶれています。あたらしいのととりかえますね。', en: 'The bag is torn. I’ll swap it for a new one.' },
            { jp: '時計の針が止まっていますよ。', reading: 'とけいのはりがとまっていますよ。', en: 'The clock hands have stopped!' },
            { jp: 'メールの返事を書くのを忘れてしまいました。', reading: 'めーるのへんじをかくのをわすれてしまいました。', en: 'I accidentally forgot to write a reply to the email.' },
            { jp: '朝の電車はとても込んでいますが、昼はすいています。', reading: 'あさのでんしゃはとてもこんでいますが、ひるはすいています。', en: 'The morning train is very crowded, but empty at noon.' },
            { jp: 'ガラスが割れたので、早く拭いてください。', reading: 'がらすがわれたので、はやくふいてください。', en: 'The glass broke, so please wipe it up quickly.' }
        ],
        c: [
            {
                title: 'C-1 · Noticing Something Wrong',
                lines: [
                    { speaker: 'A', jp: 'あ、ドアが閉まっていますね。', reading: 'あ、どあがしまっていますね。', en: 'Oh, the door is closed.' },
                    { speaker: 'B', jp: '本当ですね。かぎもかかっていますよ。', reading: 'ほんとうですね。かぎもかかっていますよ。', en: 'You’re right. It’s locked too!' }
                ]
            },
            {
                title: 'C-2 · Apologizing for a Mistake',
                lines: [
                    { speaker: 'A', jp: 'どうしたんですか。', reading: 'どうしたんですか。', en: 'What happened?' },
                    { speaker: 'B', jp: 'すみません。コピーの書類を破ってしまいました。', reading: 'すみません。こぴーのしょるいをやぶってしまいました。', en: 'Sorry. I accidentally tore the copied document.' }
                ]
            },
            {
                title: 'C-3 · Finding a Lost Item',
                lines: [
                    { speaker: 'A', jp: 'かさがなくなりました。どこかで落としたのかもしれません。', reading: 'かさがなくなりました。どこかでおとしたのかもしれません。', en: 'My umbrella is gone. Maybe I dropped it somewhere.' },
                    { speaker: 'B', jp: '駅員に聞いてみたらどうですか。— ああ、ありました！よかった！', reading: 'えきいんにきいてみたらどうですか。— ああ、ありました！よかった！', en: 'Why not ask the station staff? — Oh, it’s here! Thank goodness!' }
                ]
            }
        ],
        culture: {
            title: 'Reference: Quick Particle Check (L29)',
            items: [
                { icon: '🚪', jp: 'ドアが開いています', reading: 'どあがあいています', en: 'Resulting state (intransitive + が)' },
                { icon: '😱', jp: '財布を落としてしまいました', reading: 'さいふをおとしてしまいました', en: 'Regrettable accident (てしまいました)' },
                { icon: '✅', jp: 'もう全部やってしまいました', reading: 'もうぜんぶやってしまいました', en: '100% finished (てしまいました)' },
                { icon: '📍', jp: 'どこかで落とす / どこかに置く', reading: 'どこかでおとす / どこかにおく', en: 'で = event place · に = resting place' }
            ]
        }
    },

    quiz: [],
    gamePack: {
        linkedGames: [],

        // 14 Particle & Grammar Form Catcher prompts
        particles: [
            { before: 'ドア', beforeR: 'どあ', after: '開いています。', afterR: 'あいています。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'The door is open.', explain: 'Intransitive verbs describing a state take が.' },
            { before: '電気', beforeR: 'でんき', after: '消えています。', afterR: 'きえています。', answer: 'が', options: ['が', 'を', 'に', 'へ'], en: 'The light is off.', explain: '消えています is intransitive — use が.' },
            { before: 'この皿', beforeR: 'このさら', after: '割れています。', afterR: 'われています。', answer: 'は', options: ['は', 'を', 'に', 'で'], en: 'This plate is cracked.', explain: 'When pointing to a specific item (この皿), use は!' },
            { before: 'かぎ', beforeR: 'かぎ', after: 'かかっています。', afterR: 'かかっています。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'It is locked.', explain: 'かぎがかかっています always uses が.' },
            { before: 'ボタン', beforeR: 'ぼたん', after: '外れていますよ。', afterR: 'はずれていますよ。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'A button has come off!', explain: '外れています is intransitive — mark the button with が.' },
            { before: 'どこか', beforeR: 'どこか', after: '財布を落としました。', afterR: 'さいふをおとしました。', answer: 'で', options: ['で', 'に', 'を', 'と'], en: 'I dropped my wallet somewhere.', explain: 'Use で for the location where an action (落とす) happened.' },
            { before: 'どこか', beforeR: 'どこか', after: '書類を置きました。', afterR: 'しょるいをおきました。', answer: 'に', options: ['に', 'で', 'を', 'から'], en: 'I put the documents somewhere.', explain: 'Use に with placement verbs like 置く.' },
            { before: '地震', beforeR: 'じしん', after: '時計が止まりました。', afterR: 'とけいがとまりました。', answer: 'で', options: ['で', 'に', 'を', 'が'], en: 'The clock stopped because of the earthquake.', explain: 'で marks a natural cause like 地震 (earthquake).' },
            { before: '網棚', beforeR: 'あみだな', after: '忘れ物をしました。', afterR: 'わすれものをしました。', answer: 'に', options: ['に', 'を', 'で', 'と'], en: 'I left something on the overhead rack.', explain: 'に marks where the forgotten item stayed.' },
            { before: '私', beforeR: 'わたし', after: 'ドアを閉めました。', afterR: 'どあをしめました。', answer: 'が', options: ['が', 'を', 'に', 'で'], en: 'I closed the door.', explain: 'Person performing the action takes が/は (and door takes を).' },
            { before: '道', beforeR: 'みち', after: 'まちがえてしまいました。', afterR: 'まちがえてしまいました。', answer: 'を', options: ['を', 'が', 'に', 'で'], en: 'I accidentally took the wrong road.', explain: 'まちがえます takes を for what you got wrong.' },
            { before: '朝は電車', beforeR: 'あさはでんしゃ', after: '込んでいます。', afterR: 'こんでいます。', answer: 'が', options: ['が', 'を', 'に', 'へ'], en: 'Trains are crowded in the morning.', explain: '込んでいます is intransitive — use が.' },
            { before: '新しいの', beforeR: 'あたらしいの', after: '取り替えます。', afterR: 'とりかえます。', answer: 'と', options: ['と', 'を', 'が', 'に'], en: 'I’ll replace it with a new one.', explain: '［A］と取り替えます = replace with A.' },
            { before: 'お先', beforeR: 'おさき', after: 'どうぞ。', afterR: 'どうぞ。', answer: 'に', options: ['に', 'を', 'で', 'が'], en: 'Please go ahead (before me).', explain: 'Fixed polite expression: お先にどうぞ.' }
        ],

        // 14 Sentence Builder prompts (English shown after answer!)
        sentences: [
            { en: 'The door is open.', tokens: ['ドアが', '開いて', 'います'], readings: ['どあが', 'あいて', 'います'], full: 'ドアが開いています。', fullR: 'どあがあいています。' },
            { en: 'The light is off.', tokens: ['電気が', '消えて', 'います'], readings: ['でんきが', 'きえて', 'います'], full: '電気が消えています。', fullR: 'でんきがきえています。' },
            { en: 'This cup is broken.', tokens: ['このコップは', '割れて', 'います'], readings: ['このこっぷは', 'われて', 'います'], full: 'このコップは割れています。', fullR: 'このこっぷはわれています。' },
            { en: 'It is locked.', tokens: ['かぎが', 'かかって', 'います'], readings: ['かぎが', 'かかって', 'います'], full: 'かぎがかかっています。', fullR: 'かぎがかかっています。' },
            { en: 'I already finished all the work.', tokens: ['仕事は', '全部', 'やってしまいました'], readings: ['しごとは', 'ぜんぶ', 'やってしまいました'], full: '仕事は全部やってしまいました。', fullR: 'しごとはぜんぶやってしまいました。' },
            { en: 'Oh no, I dropped my wallet.', tokens: ['財布を', '落として', 'しまいました'], readings: ['さいふを', 'おとして', 'しまいました'], full: '財布を落としてしまいました。', fullR: 'さいふをおとしてしまいました。' },
            { en: 'I took the wrong road.', tokens: ['道を', 'まちがえて', 'しまいました'], readings: ['みちを', 'まちがえて', 'しまいました'], full: '道をまちがえてしまいました。', fullR: 'みちをまちがえてしまいました。' },
            { en: 'The clock has stopped.', tokens: ['時計が', '止まって', 'います'], readings: ['とけいが', 'とまって', 'います'], full: '時計が止まっています。', fullR: 'とけいがとまっています。' },
            { en: 'The road is crowded.', tokens: ['道が', '込んで', 'います'], readings: ['みちが', 'こんで', 'います'], full: '道が込んでいます。', fullR: 'みちがこんでいます。' },
            { en: 'The bag is torn.', tokens: ['袋が', '破れて', 'います'], readings: ['ふくろが', 'やぶれて', 'います'], full: '袋が破れています。', fullR: 'ふくろがやぶれています。' },
            { en: 'A button came off.', tokens: ['ボタンが', '外れて', 'います'], readings: ['ぼたんが', 'はずれて', 'います'], full: 'ボタンが外れています。', fullR: 'ぼたんがはずれています。' },
            { en: 'I left my bag on the train.', tokens: ['電車に', '袋を', '忘れました'], readings: ['でんしゃに', 'ふくろを', 'わすれました'], full: '電車に袋を忘れました。', fullR: 'でんしゃにふくろをわすれました。' },
            { en: 'Oh, I don’t remember.', tokens: ['覚えて', 'いません'], readings: ['おぼえて', 'いません'], full: '覚えていません。', fullR: 'おぼえていません。' },
            { en: 'Please go ahead.', tokens: ['お先に', 'どうぞ'], readings: ['おさきに', 'どうぞ'], full: 'お先にどうぞ。', fullR: 'おさきにどうぞ。' }
        ],

        // 10 Roleplay Reply prompts (with optEn!)
        roleplay: [
            {
                speaker: 'どうしたんですか。',
                reading: 'どうしたんですか。',
                options: ['今の電車に忘れ物をしてしまったんです。', 'はい、閉まっています。', 'お先にどうぞ。', '返事です。'],
                optReadings: ['いまのでんしゃにわすれものをしてしまったんです。', 'はい、しまっています。', 'おさきにどうぞ。', 'へんじです。'],
                optEn: ['I accidentally left something on the train that just left.', 'Yes, it’s closed.', 'Please go ahead.', 'It’s a reply.'],
                answer: 0,
                en: 'What happened?'
            },
            {
                speaker: 'どちら側の網棚に置きましたか。',
                reading: 'どちらがわのあみだなにおきましたか。',
                options: ['確か右側の辺だったと思います。', '道が込んでいます。', '皿が割れました。', '地震でした。'],
                optReadings: ['たしかみぎがわのへんだったとおもいます。', 'みちがこんでいます。', 'さらがわれました。', 'じしんでした。'],
                optEn: ['I believe it was around the right side.', 'The road is crowded.', 'A plate broke.', 'It was an earthquake.'],
                answer: 0,
                en: 'Which side’s overhead rack did you put it on?'
            },
            {
                speaker: 'あ、忘れ物、見つかりましたよ！',
                reading: 'あ、わすれもの、みつかりましたよ！',
                options: ['ああ、よかった！ありがとうございます！', '覚えていません。', '閉まっています。', '壊れてしまいました。'],
                optReadings: ['ああ、よかった！ありがとうございます！', 'おぼえていません。', 'しまっています。', 'こわれてしまいました。'],
                optEn: ['Oh, thank goodness! Thank you so much!', 'I don’t remember.', 'It’s closed.', 'It broke.'],
                answer: 0,
                en: 'Oh, your lost item has been found!'
            },
            {
                speaker: 'この皿は割れていますよ。',
                reading: 'このさらはわれていますよ。',
                options: ['あっ、本当ですね。すぐ取り替えます。', 'お先にどうぞ。', '電車がすいています。', '交番です。'],
                optReadings: ['あっ、ほんとうですね。すぐとりかえます。', 'おさきにどうぞ。', 'でんしゃがすいています。', 'こうばんです。'],
                optEn: ['Oh, you’re right. I’ll replace it right away.', 'Please go ahead.', 'The train is empty.', 'It’s a police box.'],
                answer: 0,
                en: 'This plate is cracked!'
            },
            {
                speaker: '宿題はもう終わりましたか。',
                reading: 'しゅくだいはもうおわりましたか。',
                options: ['はい、もう全部やってしまいました。', '道が込んでいます。', 'かぎがかかっています。', 'ボタンが外れています。'],
                optReadings: ['はい、もうぜんぶやってしまいました。', 'みちがこんでいます。', 'かぎがかかっています。', 'ぼたんがはずれています。'],
                optEn: ['Yes, I’ve already finished all of it.', 'The road is crowded.', 'It’s locked.', 'A button came off.'],
                answer: 0,
                en: 'Have you finished your homework yet?'
            },
            {
                speaker: 'あ、この部屋は入れませんよ。',
                reading: 'あ、このへやははいれませんよ。',
                options: ['本当だ、かぎがかかっていますね。', 'お茶碗が割れました。', '駅前交番です。', 'スピーチです。'],
                optReadings: ['ほんとうだ、かぎがかかっていますね。', 'おちゃわんがわれました。', 'えきまえこうばんです。', 'すぴーちです。'],
                optEn: ['Really, it’s locked!', 'A rice bowl broke.', 'It’s the station police box.', 'It’s a speech.'],
                answer: 0,
                en: 'Oh, you can’t go into this room.'
            },
            {
                speaker: '朝の電車は込んでいましたか。',
                reading: 'あさのでんしゃはこんでいましたか。',
                options: ['いいえ、今日はすいていました。', '電気が消えています。', '枝が折れました。', '返事がありません。'],
                optReadings: ['いいえ、きょうはすいていました。', 'でんきがきえています。', 'えだがおれました。', 'へんじがありません。'],
                optEn: ['No, it was less crowded today.', 'The light is off.', 'A branch snapped.', 'There is no reply.'],
                answer: 0,
                en: 'Was the morning train crowded?'
            },
            {
                speaker: 'エレベーター、どうぞ。',
                reading: 'えれべーたー、どうぞ。',
                options: ['すみません、お先にどうぞ。', '壊れてしまいました。', '覚えていません。', '書類です。'],
                optReadings: ['すみません、おさきにどうぞ。', 'こわれてしまいました。', 'おぼえていません。', 'しょるいです。'],
                optEn: ['Excuse me, please go ahead.', 'It broke.', 'I don’t remember.', 'They’re documents.'],
                answer: 0,
                en: 'Go ahead into the elevator.'
            },
            {
                speaker: 'どこで財布を落としたんですか。',
                reading: 'どこでさいふをおとしたんですか。',
                options: ['駅前の交番の辺だと思います。', '電気がついています。', 'もう読んでしまいました。', 'シャツが汚れています。'],
                optReadings: ['えきまえのこうばんのへんだとおもいます。', 'でんきがついています。', 'もうよんでしまいました。', 'しゃつがよごれています。'],
                optEn: ['I think it was around the police box in front of the station.', 'The light is on.', 'I already finished reading it.', 'The shirt is dirty.'],
                answer: 0,
                en: 'Where did you drop your wallet?'
            },
            {
                speaker: 'あのコピーの書類はどこですか。',
                reading: 'あのこぴーのしょるいはどこですか。',
                options: ['すみません、まちがえて破ってしまいました。', '電車が止まっています。', '窓が開いています。', 'ああ、よかった！'],
                optReadings: ['すみません、まちがえてやぶってしまいました。', 'でんしゃがとまっています。', 'まどがあいています。', 'ああ、よかった！'],
                optEn: ['Sorry, I accidentally tore it.', 'The train is stopped.', 'The window is open.', 'Oh, thank goodness!'],
                answer: 0,
                en: 'Where are those copied documents?'
            }
        ],

        // 10 Audio-only Listening (聴解) rounds
        listening: [
            {
                role: 'A',
                jp: 'あ、会議室の窓が開いていますよ。',
                reading: 'あ、かいぎしつのまどがあいていますよ。',
                en: 'Oh, the conference room window is open!',
                question: 'What did the speaker notice?',
                options: ['The window is open', 'The door is locked', 'The light is off', 'A chair is broken'],
                answer: 0,
                explain: '窓が開いています = the window is open.'
            },
            {
                role: 'B',
                jp: '今の電車に黒い袋を忘れてしまいました。',
                reading: 'いまのでんしゃにくろいふくろをわすれてしまいました。',
                en: 'I accidentally left a black bag on the train that just left.',
                question: 'What happened on the train?',
                options: ['Left a black bag behind', 'Missed the train completely', 'Dropped a rice bowl', 'Got off at the wrong station'],
                answer: 0,
                explain: '黒い袋を忘れてしまいました = accidentally left a black bag.'
            },
            {
                role: 'A',
                jp: '駅員さんが交番に届けてくれました。ああ、よかった！',
                reading: 'えきいんさんがこうばんにとどけてくれました。ああ、よかった！',
                en: 'The station attendant turned it in to the police box. Oh, thank goodness!',
                question: 'How does the speaker feel?',
                options: ['Relieved that it was returned', 'Angry at the staff', 'Worried about rain', 'Tired after work'],
                answer: 0,
                explain: 'ああ、よかった！ = Oh, thank goodness / What a relief!'
            },
            {
                role: 'B',
                jp: '昨日の地震で、壁の時計が止まってしまいました。',
                reading: 'きのうのじしんで、かべのとけいがとまってしまいました。',
                en: 'Because of yesterday’s earthquake, the wall clock stopped.',
                question: 'Why did the wall clock stop?',
                options: ['Yesterday’s earthquake', 'The battery ran out', 'Someone turned it off', 'It fell into water'],
                answer: 0,
                explain: '地震で = because of the earthquake.'
            },
            {
                role: 'A',
                jp: 'この茶碗は割れていますから、使わないでください。',
                reading: 'このちゃわんはわれていますから、つかわないでください。',
                en: 'This rice bowl is cracked, so please don’t use it.',
                question: 'Why shouldn’t you use the rice bowl?',
                options: ['It is cracked/broken', 'It is dirty', 'It is too hot', 'It belongs to someone else'],
                answer: 0,
                explain: '割れています = is cracked / shattered.'
            },
            {
                role: 'B',
                jp: '明日の会議の書類はもう全部読んでしまいました。',
                reading: 'あしたのかいぎのしょるいはもうぜんぶよんでしまいました。',
                en: 'I’ve already finished reading all the documents for tomorrow’s meeting.',
                question: 'What did the speaker finish doing?',
                options: ['Reading all meeting documents', 'Writing a speech', 'Locking the office', 'Wiping the window'],
                answer: 0,
                explain: '全部読んでしまいました = finished reading completely.'
            },
            {
                role: 'A',
                jp: 'どこかで財布を落としてしまいました。',
                reading: 'どこかでさいふをおとしてしまいました。',
                en: 'I dropped my wallet somewhere.',
                question: 'What problem does the speaker have?',
                options: ['Dropped their wallet somewhere', 'Broke their watch', 'Forgot their homework', 'Got stuck in traffic'],
                answer: 0,
                explain: '落としてしまいました = accidentally dropped.'
            },
            {
                role: 'B',
                jp: '朝の電車は込んでいますが、十時ごろはすいています。',
                reading: 'あさのでんしゃはこんでいますが、じゅうじごろはすいています。',
                en: 'The morning train is crowded, but around 10 o’clock it’s empty.',
                question: 'When is the train less crowded?',
                options: ['Around 10 o’clock', 'Early morning', 'Midnight', 'Late evening'],
                answer: 0,
                explain: '十時ごろはすいています = less crowded around 10.'
            },
            {
                role: 'A',
                jp: 'コートのボタンが一つ外れていますよ。',
                reading: 'こーとのぼたんがひとつはずれていますよ。',
                en: 'One button on your coat has come off!',
                question: 'What is wrong with the coat?',
                options: ['A button came off', 'It is torn', 'It is dirty', 'It is too small'],
                answer: 0,
                explain: 'ボタンが外れています = button has come undone/off.'
            },
            {
                role: 'B',
                jp: '確か、右側の網棚に置いたと思います。',
                reading: 'たしか、みぎがわのあみだなにおいたとおもいます。',
                en: 'If I’m not mistaken, I put it on the right-side overhead rack.',
                question: 'Where does the speaker think they put the item?',
                options: ['Right-side overhead rack', 'Left-side floor', 'Under the seat', 'Inside the police box'],
                answer: 0,
                explain: '右側の網棚 = right-side overhead rack.'
            }
        ],

        // 12 Writing rounds interleaved (6 STRICT N5/N4 Canvas Kanji + 6 Active-Recall Type)
        writing: [
            { mode: 'draw', level: 'n4', jp: '開', reading: 'あ・く / かい', en: 'open (開きます / 開いています)', hint: 'N4 kanji — gate 門 + 开' },
            { mode: 'type', jp: '閉まります', reading: 'しまります', en: 'close / shut (intransitive)', hint: 'Hiragana or romaji', accept: ['閉まります', '閉まる', 'しまります', 'しまる', 'shimarimasu', 'shimaru'] },
            { mode: 'draw', level: 'n4', jp: '閉', reading: 'し・まる / へい', en: 'close / shut (閉まります)', hint: 'N4 kanji — gate 門 + 才' },
            { mode: 'type', jp: '壊れます', reading: 'こわれます', en: 'break / break down (machine, chair)', hint: 'Hiragana or romaji', accept: ['壊れます', '壊れる', 'こわれます', 'こわれる', 'kowaremasu', 'kowareru'] },
            { mode: 'draw', level: 'n5', jp: '止', reading: 'と・まる / し', en: 'stop (止まります)', hint: 'N5 kanji — 4 strokes!' },
            { mode: 'type', jp: '忘れ物', reading: 'わすれもの', en: 'forgotten / lost item', hint: 'Hiragana or romaji', accept: ['忘れ物', 'わすれもの', 'wasuremono'] },
            { mode: 'draw', level: 'n5', jp: '先', reading: 'さき / せん', en: 'ahead / before (お先にどうぞ)', hint: 'N5 kanji' },
            { mode: 'type', jp: 'お先にどうぞ', reading: 'おさきにどうぞ', en: 'Please go ahead', hint: 'Polite phrase', accept: ['お先にどうぞ', 'おさきにどうぞ', 'osakinidouzo', 'osakinidozo'] },
            { mode: 'draw', level: 'n5', jp: '駅', reading: 'えき', en: 'station (駅員・駅前)', hint: 'N5 kanji — 馬 + 尺' },
            { mode: 'type', jp: 'よかった', reading: 'よかった', en: 'thank goodness! / what a relief!', hint: 'ああ、〜！', accept: ['よかった', 'yokatta', 'ああよかった', 'aayokatta'] },
            { mode: 'draw', level: 'n5', jp: '電', reading: 'でん', en: 'electricity / train (電気・電車)', hint: 'N5 kanji — rain 雨 + bottom' },
            { mode: 'type', jp: 'てしまいました', reading: 'てしまいました', en: 'finished / accidentally did (~)', hint: 'L29 past form', accept: ['てしまいました', 'teshimaimashita', 'でしまいました', 'deshimaimashita'] }
        ]
    }
};
