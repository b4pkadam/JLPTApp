/**
 * Standalone Verb Learning Games — Data Bank (JLPT N5 / N4)
 * Completely decoupled from Room Pile Finder (`vocabRoomGame.js`).
 * Every verb, action card, and switch-pair includes an optional `img` field
 * so bespoke real PNG sprite sheets can drop in cleanly without touching game logic.
 */

const VERB_PARTICLE_COLORS = {
    'を': { bg: '#dbeafe', text: '#1d4ed8', border: '#60a5fa', role: 'Object' },
    'に': { bg: '#dcfce7', text: '#15803d', border: '#4ade80', role: 'Target / Place' },
    'で': { bg: '#ffedd5', text: '#c2410c', border: '#fb923c', role: 'Tool / Place' },
    'が': { bg: '#f3e8ff', text: '#7e22ce', border: '#c084fc', role: 'Subject / State' },
    'から': { bg: '#fef9c3', text: '#a16207', border: '#facc15', role: 'From' }
};

/**
 * 1. ACTION MATCHER LOCATIONS (動詞アクション)
 * Match verbs + particles to real/basic objects inside each location.
 * `img` reuses already-saved PNGs when available, with clean SVG/emoji fallbacks.
 */
const VERB_ACTION_SCENES = [
    {
        id: 'kitchen_verbs',
        title: 'Kitchen Actions',
        jpTitle: '台所アクション',
        icon: '🍳',
        bgGradient: 'linear-gradient(180deg, #52b091 0%, #3a8b72 48%, #e9c998 48%, #d7ab6f 100%)',
        items: [
            { id: 'apple', jp: 'りんご', en: 'Apple', emoji: '🍎', img: 'items/kitchen/apple.png', verbs: ['eat', 'cut', 'wash', 'buy'] },
            { id: 'banana', jp: 'バナナ', en: 'Banana', emoji: '🍌', img: 'items/kitchen/banana.png', verbs: ['eat', 'buy'] },
            { id: 'strawberry', jp: 'いちご', en: 'Strawberry', emoji: '🍓', img: 'items/kitchen/strawberry.png', verbs: ['eat', 'wash', 'buy'] },
            { id: 'water', jp: '水', en: 'Water', emoji: '💧', img: 'items/kitchen/water.png', verbs: ['drink', 'boil', 'pour'] },
            { id: 'green_tea', jp: 'お茶', en: 'Green Tea', emoji: '🍵', img: 'items/kitchen/green_tea.png', verbs: ['drink', 'pour', 'buy'] },
            { id: 'milk', jp: '牛乳', en: 'Milk', emoji: '🥛', img: 'items/kitchen/milk.png', verbs: ['drink', 'pour', 'buy'] },
            { id: 'orange_juice', jp: 'ジュース', en: 'Juice', emoji: '🧃', img: 'items/kitchen/orange_juice.png', verbs: ['drink', 'buy'] },
            { id: 'knife', jp: '包丁', en: 'Kitchen Knife', emoji: '🔪', img: 'items/kitchen/kitchen_knife.png', verbs: ['cut', 'wash', 'use'] },
            { id: 'cutting_board', jp: 'まな板', en: 'Cutting Board', emoji: '🪵', img: 'items/kitchen/cutting_board.png', verbs: ['cut', 'wash', 'use'] },
            { id: 'pot', jp: '鍋', en: 'Cooking Pot', emoji: '🍲', img: 'items/kitchen/cooking_pot.png', verbs: ['boil', 'wash', 'use'] },
            { id: 'kettle', jp: 'やかん', en: 'Kettle', emoji: '🫖', img: 'items/kitchen/kettle.png', verbs: ['boil', 'pour', 'wash'] },
            { id: 'pan', jp: 'フライパン', en: 'Frying Pan', emoji: '🍳', img: 'items/kitchen/frying_pan.png', verbs: ['wash', 'use'] },
            { id: 'rice_bowl', jp: 'ご飯', en: 'Rice Bowl', emoji: '🍚', img: 'items/kitchen/rice_bowl.png', verbs: ['eat', 'wash'] },
            { id: 'bread', jp: 'パン', en: 'Bread', emoji: '🍞', img: 'items/kitchen/bread.png', verbs: ['eat', 'cut', 'buy'] },
            { id: 'plate', jp: 'お皿', en: 'Plate', emoji: '🍽️', img: 'items/kitchen/plate.png', verbs: ['wash', 'use'] },
            { id: 'mug', jp: 'マグカップ', en: 'Mug', emoji: '☕', img: 'items/kitchen/mug.png', verbs: ['wash', 'use', 'pour'] }
        ],
        challenges: [
            { id: 'eat', jp: '食べる', reading: 'たべる', en: 'to eat', particle: 'を', example: 'りんごを食べます。', exEn: 'I eat an apple.', hint: 'Pick foods you can eat' },
            { id: 'drink', jp: '飲む', reading: 'のむ', en: 'to drink', particle: 'を', example: '冷たい水を飲みます。', exEn: 'I drink cold water.', hint: 'Pick drinks' },
            { id: 'cut', jp: '切る', reading: 'きる', en: 'to cut', particle: 'で / を', example: '包丁でパンを切ります。', exEn: 'I cut bread with a knife.', hint: 'Pick foods to slice or cutting tools' },
            { id: 'boil', jp: '沸かす', reading: 'わかす', en: 'to boil', particle: 'を / で', example: 'やかんで水を沸かします。', exEn: 'I boil water in a kettle.', hint: 'Pick water or boiling cookware' },
            { id: 'wash', jp: '洗う', reading: 'あらう', en: 'to wash', particle: 'を', example: 'お皿といちごを洗います。', exEn: 'I wash plates and strawberries.', hint: 'Pick fruit or dirty cookware/dishes' },
            { id: 'pour', jp: '注ぐ', reading: 'そそぐ', en: 'to pour', particle: 'を / に', example: 'マグカップに牛乳を注ぎます。', exEn: 'I pour milk into a mug.', hint: 'Pick liquids, kettle, or cup' }
        ]
    },
    {
        id: 'salon_verbs',
        title: 'Morning & Salon',
        jpTitle: '朝の準備・美容',
        icon: '💈',
        bgGradient: 'linear-gradient(180deg, #c44629 0%, #9f331c 48%, #5e554f 48%, #47403b 100%)',
        items: [
            { id: 'scissors', jp: 'はさみ', en: 'Scissors', emoji: '✂️', img: 'items/salon/scissors.png', verbs: ['cut', 'use'] },
            { id: 'nail_clipper', jp: '爪切り', en: 'Nail Clipper', emoji: '💅', img: 'items/salon/nail_clipper.png', verbs: ['cut', 'use'] },
            { id: 'comb', jp: '櫛', en: 'Comb', emoji: '🪮', img: 'items/salon/comb.png', verbs: ['brush', 'use'] },
            { id: 'hair_brush', jp: 'ブラシ', en: 'Hair Brush', emoji: '🪮', img: 'items/salon/hair_brush.png', verbs: ['brush', 'use'] },
            { id: 'shampoo', jp: 'シャンプー', en: 'Shampoo', emoji: '🧴', img: 'items/salon/shampoo.png', verbs: ['wash', 'apply'] },
            { id: 'cleanser', jp: 'クレンジング', en: 'Cleanser', emoji: '🧼', img: 'items/salon/cleanser.png', verbs: ['wash', 'apply'] },
            { id: 'hand_mirror', jp: '手鏡', en: 'Hand Mirror', emoji: '🪞', img: 'items/salon/hand_mirror.png', verbs: ['look', 'use'] },
            { id: 'compact_mirror', jp: '鏡台', en: 'Compact Mirror', emoji: '🪞', img: 'items/salon/compact_mirror.png', verbs: ['look', 'use'] },
            { id: 'lipstick', jp: 'リップ', en: 'Lipstick', emoji: '💄', img: 'items/salon/lipstick.png', verbs: ['apply', 'look'] },
            { id: 'hand_cream', jp: 'ハンドクリーム', en: 'Hand Cream', emoji: '🧴', img: 'items/salon/hand_cream.png', verbs: ['apply'] },
            { id: 'sunscreen', jp: '日焼け止め', en: 'Sunscreen', emoji: '🧴', img: 'items/salon/sunscreen.png', verbs: ['apply'] },
            { id: 'nail_polish', jp: 'マニキュア', en: 'Nail Polish', emoji: '💅', img: 'items/salon/nail_polish.png', verbs: ['apply'] },
            { id: 'hair_dryer', jp: 'ドライヤー', en: 'Hair Dryer', emoji: '💨', img: 'items/salon/hair_dryer.png', verbs: ['dry', 'use'] },
            { id: 'salon_towel', jp: '美容タオル', en: 'Salon Towel', emoji: '🧻', img: 'items/salon/salon_towel.png', verbs: ['dry', 'wash'] },
            { id: 'hot_towel', jp: '蒸しタオル', en: 'Hot Towel', emoji: '♨️', img: 'items/salon/hot_towel.png', verbs: ['dry', 'wash'] },
            { id: 'perfume', jp: '香水', en: 'Perfume', emoji: '🧴', img: 'items/salon/perfume.png', verbs: ['apply', 'use'] }
        ],
        challenges: [
            { id: 'cut', jp: '切る', reading: 'きる', en: 'to cut / trim', particle: 'で', example: 'はさみで髪を切ります。', exEn: 'I cut hair with scissors.', hint: 'Pick cutting/trimming tools' },
            { id: 'apply', jp: '塗る・つける', reading: 'ぬる', en: 'to apply / put on', particle: 'を', example: '日焼け止めを塗ります。', exEn: 'I apply sunscreen.', hint: 'Pick creams, polish, lipstick, or scent' },
            { id: 'look', jp: '見る', reading: 'みる', en: 'to look in', particle: 'を', example: '手鏡を見ます。', exEn: 'I look in the hand mirror.', hint: 'Pick items you look into' },
            { id: 'dry', jp: '乾かす・ふく', reading: 'かわかす', en: 'to dry / wipe', particle: 'で', example: 'ドライヤーで髪を乾かします。', exEn: 'I dry hair with a dryer.', hint: 'Pick dryer or towels' },
            { id: 'brush', jp: 'とかす', reading: 'とかす', en: 'to comb / brush', particle: 'で', example: 'ブラシで髪をとかします。', exEn: 'I brush hair with a brush.', hint: 'Pick comb or hairbrush' },
            { id: 'wash', jp: '洗う', reading: 'あらう', en: 'to wash', particle: 'で / を', example: 'シャンプーで頭を洗います。', exEn: 'I wash my hair with shampoo.', hint: 'Pick soap/shampoo or towels' }
        ]
    },
    {
        id: 'city_verbs',
        title: 'City & Travel',
        jpTitle: '駅・街アクション',
        icon: '🚉',
        bgGradient: 'linear-gradient(180deg, #3b6fa0 0%, #2a537a 48%, #707982 48%, #535b63 100%)',
        items: [
            { id: 'train', jp: '電車', en: 'Train', emoji: '🚃', img: '', verbs: ['ride', 'wait', 'getoff'] },
            { id: 'bus', jp: 'バス', en: 'Bus', emoji: '🚌', img: '', verbs: ['ride', 'wait', 'getoff'] },
            { id: 'bicycle', jp: '自転車', en: 'Bicycle', emoji: '🚲', img: '', verbs: ['ride', 'buy'] },
            { id: 'ticket', jp: '切符', en: 'Ticket', emoji: '🎫', img: '', verbs: ['buy', 'show'] },
            { id: 'ic_card', jp: 'ICカード', en: 'IC Card', emoji: '💳', img: '', verbs: ['buy', 'show', 'pay'] },
            { id: 'crosswalk', jp: '横断歩道', en: 'Crosswalk', emoji: '🚶', img: '', verbs: ['cross', 'wait'] },
            { id: 'bridge', jp: '橋', en: 'Bridge', emoji: '🌉', img: '', verbs: ['cross', 'walk'] },
            { id: 'map', jp: '地図', en: 'Map', emoji: '🗺️', img: '', verbs: ['look', 'show'] },
            { id: 'sign', jp: '案内板', en: 'Station Sign', emoji: '🪧', img: '', verbs: ['look', 'walk'] },
            { id: 'coin', jp: 'お金', en: 'Money', emoji: '💴', img: '', verbs: ['pay', 'buy'] },
            { id: 'bag', jp: 'かばん', en: 'Bag', emoji: '🎒', img: '', verbs: ['carry', 'buy'] },
            { id: 'umbrella', jp: '傘', en: 'Umbrella', emoji: '☂️', img: '', verbs: ['carry', 'buy'] },
            { id: 'passport', jp: 'パスポート', en: 'Passport', emoji: '🛂', img: '', verbs: ['show', 'carry'] },
            { id: 'bench', jp: 'ベンチ', en: 'Bench', emoji: '🪑', img: '', verbs: ['wait', 'sit'] },
            { id: 'stair', jp: '階段', en: 'Stairs', emoji: '🪜', img: '', verbs: ['walk', 'getoff'] },
            { id: 'shop', jp: 'お土産', en: 'Souvenir', emoji: '🎁', img: '', verbs: ['buy', 'carry'] }
        ],
        challenges: [
            { id: 'ride', jp: '乗る', reading: 'のる', en: 'to ride / board', particle: 'に', example: '電車に乗ります。', exEn: 'I get on the train.', hint: 'Pick vehicles you ride' },
            { id: 'cross', jp: '渡る', reading: 'わたる', en: 'to cross', particle: 'を', example: '横断歩道を渡ります。', exEn: 'I cross the crosswalk.', hint: 'Pick crosswalk or bridge' },
            { id: 'buy', jp: '買う', reading: 'かう', en: 'to buy', particle: 'を', example: '切符を買います。', exEn: 'I buy a ticket.', hint: 'Pick things you purchase' },
            { id: 'wait', jp: '待つ', reading: 'まつ', en: 'to wait', particle: 'を / で', example: 'ベンチでバスを待ちます。', exEn: 'I wait for the bus on the bench.', hint: 'Pick vehicles, crosswalk, or bench' },
            { id: 'show', jp: '見せる', reading: 'みせる', en: 'to show', particle: 'を', example: 'パスポートを見せます。', exEn: 'I show my passport.', hint: 'Pick ticket, ID, card, or map' },
            { id: 'carry', jp: '持つ', reading: 'もつ', en: 'to hold / carry', particle: 'を', example: '傘とかばんを持ちます。', exEn: 'I carry an umbrella and bag.', hint: 'Pick portable items' }
        ]
    },
    {
        id: 'park_verbs',
        title: 'Park & Daily Life',
        jpTitle: '公園・日常',
        icon: '🌳',
        bgGradient: 'linear-gradient(180deg, #5da9e9 0%, #90caf9 48%, #5aa469 48%, #3e804c 100%)',
        items: [
            { id: 'ball', jp: 'ボール', en: 'Ball', emoji: '⚽', img: '', verbs: ['play', 'throw', 'kick'] },
            { id: 'baseball', jp: '野球ボール', en: 'Baseball', emoji: '⚾', img: '', verbs: ['play', 'throw'] },
            { id: 'camera', jp: 'カメラ', en: 'Camera', emoji: '📷', img: '', verbs: ['take_photo', 'carry'] },
            { id: 'flower', jp: '花', en: 'Flower', emoji: '🌸', img: '', verbs: ['take_photo', 'look'] },
            { id: 'dog', jp: '犬', en: 'Dog', emoji: '🐕', img: '', verbs: ['play', 'walk', 'take_photo'] },
            { id: 'book', jp: '本', en: 'Book', emoji: '📕', img: '', verbs: ['read', 'sit'] },
            { id: 'newspaper', jp: '新聞', en: 'Newspaper', emoji: '📰', img: '', verbs: ['read'] },
            { id: 'notebook', jp: 'ノート', en: 'Notebook', emoji: '📓', img: '', verbs: ['write', 'read'] },
            { id: 'pen', jp: 'ペン', en: 'Pen', emoji: '🖊️', img: '', verbs: ['write'] },
            { id: 'bench2', jp: 'ベンチ', en: 'Bench', emoji: '🪑', img: '', verbs: ['sit', 'rest'] },
            { id: 'music', jp: '音楽', en: 'Music', emoji: '🎵', img: '', verbs: ['listen'] },
            { id: 'bird', jp: '鳥', en: 'Bird', emoji: '🐦', img: '', verbs: ['listen', 'take_photo', 'look'] },
            { id: 'tree', jp: '木', en: 'Tree', emoji: '🌳', img: '', verbs: ['rest', 'take_photo', 'look'] },
            { id: 'shoe', jp: '靴', en: 'Running Shoes', emoji: '👟', img: '', verbs: ['run', 'kick', 'walk'] },
            { id: 'pool', jp: 'プール', en: 'Pool', emoji: '🏊', img: '', verbs: ['swim'] },
            { id: 'swing', jp: 'ブランコ', en: 'Swing', emoji: '🛝', img: '', verbs: ['play', 'sit'] }
        ],
        challenges: [
            { id: 'play', jp: '遊ぶ', reading: 'あそぶ', en: 'to play', particle: 'で / と', example: 'ボールと犬と遊びます。', exEn: 'I play with a ball and a dog.', hint: 'Pick toys, sports, or pets' },
            { id: 'read', jp: '読む', reading: 'よむ', en: 'to read', particle: 'を', example: '公園で本を読みます。', exEn: 'I read a book in the park.', hint: 'Pick reading materials' },
            { id: 'write', jp: '書く', reading: 'かく', en: 'to write', particle: 'に / で', example: 'ペンでノートに書きます。', exEn: 'I write in a notebook with a pen.', hint: 'Pick notebook or pen' },
            { id: 'take_photo', jp: '撮る', reading: 'とる', en: 'to take a photo', particle: 'を / で', example: 'カメラで花を撮ります。', exEn: 'I take a photo of flowers with a camera.', hint: 'Pick camera or scenic things' },
            { id: 'listen', jp: '聞く', reading: 'きく', en: 'to listen', particle: 'を', example: '音楽と鳥の声を聞きます。', exEn: 'I listen to music and birds.', hint: 'Pick things you hear' },
            { id: 'throw', jp: '投げる', reading: 'なげる', en: 'to throw', particle: 'を', example: 'ボールを投げます。', exEn: 'I throw the ball.', hint: 'Pick balls' }
        ]
    }
];

/**
 * 2. VERB RUSH CARDS (動詞ラッシュ) — Conjugation & Speed Recognition
 * Each verb supports basic emoji/SVG artwork now, and `img` for mascot PNGs later.
 */
const VERB_RUSH_CARDS = [
    {
        id: 'taberu', dict: '食べる', reading: 'たべる', en: 'eat', emoji: '🍱', color: '#ffedd5', accent: '#ea580c', img: '',
        forms: [
            { text: '食べて！', reading: 'たべて！', form: 'て-form (Request)', en: 'Please eat!' },
            { text: '食べます', reading: 'たべます', form: 'ます-form (Polite)', en: 'I eat / will eat' },
            { text: '食べたい！', reading: 'たべたい！', form: 'たい-form (Want)', en: 'I want to eat!' },
            { text: '食べない', reading: 'たべない', form: 'ない-form (Negative)', en: "don't eat" }
        ]
    },
    {
        id: 'nomu', dict: '飲む', reading: 'のむ', en: 'drink', emoji: '🥤', color: '#dbeafe', accent: '#2563eb', img: '',
        forms: [
            { text: '飲んで！', reading: 'のんで！', form: 'て-form (Request)', en: 'Please drink!' },
            { text: '飲みました', reading: 'のみました', form: 'た-form (Past)', en: 'drank' },
            { text: '飲みたい！', reading: 'のみたい！', form: 'たい-form (Want)', en: 'I want to drink!' },
            { text: '飲まない', reading: 'のまない', form: 'ない-form (Negative)', en: "don't drink" }
        ]
    },
    {
        id: 'yomu', dict: '読む', reading: 'よむ', en: 'read', emoji: '📖', color: '#f3e8ff', accent: '#7c3aed', img: '',
        forms: [
            { text: '読んで！', reading: 'よんで！', form: 'て-form (Request)', en: 'Please read!' },
            { text: '読みます', reading: 'よみます', form: 'ます-form (Polite)', en: 'read' },
            { text: '読んだ！', reading: 'よんだ！', form: 'た-form (Past)', en: 'read (past)' },
            { text: '読めない', reading: 'よめない', form: 'Potential Neg.', en: "can't read" }
        ]
    },
    {
        id: 'kaku', dict: '書く', reading: 'かく', en: 'write', emoji: '✍️', color: '#fef9c3', accent: '#ca8a04', img: '',
        forms: [
            { text: '書いて！', reading: 'かいて！', form: 'て-form (Request)', en: 'Please write!' },
            { text: '書きます', reading: 'かきます', form: 'ます-form (Polite)', en: 'write' },
            { text: '書きました', reading: 'かきました', form: 'た-form (Past)', en: 'wrote' },
            { text: '書かない', reading: 'かかない', form: 'ない-form (Negative)', en: "don't write" }
        ]
    },
    {
        id: 'kiku', dict: '聞く', reading: 'きく', en: 'listen / ask', emoji: '🎧', color: '#ccfbf1', accent: '#0d9488', img: '',
        forms: [
            { text: '聞いて！', reading: 'きいて！', form: 'て-form (Request)', en: 'Please listen!' },
            { text: '聞きます', reading: 'ききます', form: 'ます-form (Polite)', en: 'listen / ask' },
            { text: '聞きたい！', reading: 'ききたい！', form: 'たい-form (Want)', en: 'want to ask/hear' }
        ]
    },
    {
        id: 'miru', dict: '見る', reading: 'みる', en: 'watch / see', emoji: '👀', color: '#fce7f3', accent: '#db2777', img: '',
        forms: [
            { text: '見て！', reading: 'みて！', form: 'て-form (Request)', en: 'Look!' },
            { text: '見ました', reading: 'みました', form: 'た-form (Past)', en: 'saw / watched' },
            { text: '見ない', reading: 'みない', form: 'ない-form (Negative)', en: "don't watch" }
        ]
    },
    {
        id: 'iku', dict: '行く', reading: 'いく', en: 'go', emoji: '🚶', color: '#dcfce7', accent: '#16a34a', img: '',
        forms: [
            { text: '行って！', reading: 'いって！', form: 'て-form (Irregular)', en: 'Go!' },
            { text: '行きたい！', reading: 'いきたい！', form: 'たい-form (Want)', en: 'want to go' },
            { text: '行きます', reading: 'いきます', form: 'ます-form (Polite)', en: 'will go' },
            { text: '行かない', reading: 'いかない', form: 'ない-form (Negative)', en: "won't go" }
        ]
    },
    {
        id: 'hashiru', dict: '走る', reading: 'はしる', en: 'run', emoji: '🏃', color: '#fee2e2', accent: '#dc2626', img: '',
        forms: [
            { text: '走って！', reading: 'はしって！', form: 'て-form (Request)', en: 'Run!' },
            { text: '走ります', reading: 'はしります', form: 'ます-form (Polite)', en: 'run' },
            { text: '走った！', reading: 'はしった！', form: 'た-form (Past)', en: 'ran!' }
        ]
    },
    {
        id: 'neru', dict: '寝る', reading: 'ねる', en: 'sleep', emoji: '😴', color: '#e0e7ff', accent: '#4f46e5', img: '',
        forms: [
            { text: '寝て！', reading: 'ねて！', form: 'て-form (Request)', en: 'Go to sleep!' },
            { text: '寝たい…', reading: 'ねたい…', form: 'たい-form (Want)', en: 'want to sleep…' },
            { text: '寝ます', reading: 'ねます', form: 'ます-form (Polite)', en: 'go to bed' }
        ]
    },
    {
        id: 'arau', dict: '洗う', reading: 'あらう', en: 'wash', emoji: '🧼', color: '#cffafe', accent: '#0891b2', img: '',
        forms: [
            { text: '洗って！', reading: 'あらって！', form: 'て-form (Request)', en: 'Please wash!' },
            { text: '洗います', reading: 'あらいます', form: 'ます-form (Polite)', en: 'wash' },
            { text: '洗った！', reading: 'あらった！', form: 'た-form (Past)', en: 'washed' }
        ]
    },
    {
        id: 'kiru', dict: '切る', reading: 'きる', en: 'cut', emoji: '✂️', color: '#ffe4e6', accent: '#e11d48', img: '',
        forms: [
            { text: '切って！', reading: 'きって！', form: 'て-form (Request)', en: 'Please cut!' },
            { text: '切ります', reading: 'きります', form: 'ます-form (Polite)', en: 'cut' },
            { text: '切らないで', reading: 'きらないで', form: 'ない-form (Do not)', en: "Please don't cut" }
        ]
    },
    {
        id: 'kau', dict: '買う', reading: 'かう', en: 'buy', emoji: '🛍️', color: '#fef3c7', accent: '#d97706', img: '',
        forms: [
            { text: '買って！', reading: 'かって！', form: 'て-form (Request)', en: 'Please buy!' },
            { text: '買いたい！', reading: 'かいたい！', form: 'たい-form (Want)', en: 'want to buy' },
            { text: '買いました', reading: 'かいました', form: 'た-form (Past)', en: 'bought' }
        ]
    }
];

/**
 * 3. SWITCH LAB PAIRS (自他動詞ラボ) — Transitive (を) vs Intransitive (が)
 */
const SWITCH_LAB_PAIRS = [
    {
        id: 'door',
        title: 'Door', jpNoun: 'ドア', emojiClosed: '🚪', emojiOpen: '🚪✨', sceneType: 'door',
        transitive: { verb: '開ける', reading: 'あける', particle: 'を', sentence: 'ドアを開けます。', en: 'I open the door. (person acts)' },
        intransitive: { verb: '開く', reading: 'あく', particle: 'が', sentence: 'ドアが開きます。', en: 'The door opens. (by itself)' }
    },
    {
        id: 'light',
        title: 'Room Light', jpNoun: '電気', emojiClosed: '🌑', emojiOpen: '💡', sceneType: 'light',
        transitive: { verb: 'つける', reading: 'つける', particle: 'を', sentence: '電気をつけます。', en: 'I turn on the light.' },
        intransitive: { verb: 'つく', reading: 'つく', particle: 'が', sentence: '電気がつきます。', en: 'The light turns on.' }
    },
    {
        id: 'window',
        title: 'Window', jpNoun: '窓', emojiClosed: '🪟', emojiOpen: '🌬️', sceneType: 'window',
        transitive: { verb: '閉める', reading: 'しめる', particle: 'を', sentence: '窓を閉めます。', en: 'I close the window.' },
        intransitive: { verb: '閉まる', reading: 'しまる', particle: 'が', sentence: '窓が閉まります。', en: 'The window closes.' }
    },
    {
        id: 'light_off',
        title: 'Candle / Flame', jpNoun: '火', emojiClosed: '💨', emojiOpen: '🔥', sceneType: 'flame',
        transitive: { verb: '消す', reading: 'けす', particle: 'を', sentence: '火を消します。', en: 'I put out the fire.' },
        intransitive: { verb: '消える', reading: 'きえる', particle: 'が', sentence: '火が消えます。', en: 'The fire goes out.' }
    },
    {
        id: 'cup',
        title: 'Glass Cup', jpNoun: 'コップ', emojiClosed: '🥛', emojiOpen: '💥', sceneType: 'cup',
        transitive: { verb: '割る', reading: 'わる', particle: 'を', sentence: 'コップを割ります。', en: 'I break the glass.' },
        intransitive: { verb: '割れる', reading: 'われる', particle: 'が', sentence: 'コップが割れます。', en: 'The glass breaks.' }
    },
    {
        id: 'kettle',
        title: 'Hot Water', jpNoun: 'お湯', emojiClosed: '🫖', emojiOpen: '♨️', sceneType: 'kettle',
        transitive: { verb: '沸かす', reading: 'わかす', particle: 'を', sentence: 'お湯を沸かします。', en: 'I boil water.' },
        intransitive: { verb: '沸く', reading: 'わく', particle: 'が', sentence: 'お湯が沸きます。', en: 'The water boils.' }
    },
    {
        id: 'bag',
        title: 'Dropped Key', jpNoun: '鍵', emojiClosed: '✋🔑', emojiOpen: '⬇️🔑', sceneType: 'drop',
        transitive: { verb: '落とす', reading: 'おとす', particle: 'を', sentence: '鍵を落とします。', en: 'I drop the key.' },
        intransitive: { verb: '落ちる', reading: 'おちる', particle: 'が', sentence: '鍵が落ちます。', en: 'The key falls.' }
    },
    {
        id: 'water_tap',
        title: 'Water Faucet', jpNoun: '水', emojiClosed: '🚰', emojiOpen: '💦', sceneType: 'water',
        transitive: { verb: '出す', reading: 'だす', particle: 'を', sentence: '水を出します。', en: 'I turn on / let out water.' },
        intransitive: { verb: '出る', reading: 'でる', particle: 'が', sentence: '水が出ます。', en: 'Water comes out.' }
    },
    {
        id: 'clothes',
        title: 'Wet Towel', jpNoun: 'タオル', emojiClosed: '💧🧻', emojiOpen: '☀️🧻', sceneType: 'dry',
        transitive: { verb: '乾かす', reading: 'かわかす', particle: 'を', sentence: 'タオルを乾かします。', en: 'I dry the towel.' },
        intransitive: { verb: '乾く', reading: 'かわく', particle: 'が', sentence: 'タオルが乾きます。', en: 'The towel dries.' }
    },
    {
        id: 'books',
        title: 'Bookshelf', jpNoun: '本', emojiClosed: '📚', emojiOpen: '📖📖', sceneType: 'line',
        transitive: { verb: '並べる', reading: 'ならべる', particle: 'を', sentence: '本を並べます。', en: 'I line up the books.' },
        intransitive: { verb: '並ぶ', reading: 'ならぶ', particle: 'が', sentence: '本が並びます。', en: 'The books line up.' }
    }
];
