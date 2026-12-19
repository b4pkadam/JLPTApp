/**
 * Master 64-Location Dataset for Japanese Room Collector
 * Includes the 4 Core Starter Rooms + all 60 requested locations across Groups A–H:
 *   A. Home & Everyday Life (10)
 *   B. Shopping & Commercial (10)
 *   C. Education & Learning (8)
 *   D. Transportation & Travel (8)
 *   E. Healthcare & Public Services (6)
 *   F. Food & Hospitality (6)
 *   G. Nature & Outdoor (8)
 *   H. Work & Industry (4)
 */

const LOCATION_GROUPS = [
    { id: 'core', label: 'Core', jp: '基本', color: '#cc5137' },
    { id: 'A', label: 'Home', jp: '家・生活', color: '#496591' },
    { id: 'B', label: 'Shopping', jp: '買い物', color: '#d46a3e' },
    { id: 'C', label: 'Education', jp: '教育', color: '#3b8269' },
    { id: 'D', label: 'Travel', jp: '交通', color: '#3b6fa0' },
    { id: 'E', label: 'Services', jp: '公共', color: '#4d92a8' },
    { id: 'F', label: 'Food', jp: '飲食', color: '#b8534e' },
    { id: 'G', label: 'Nature', jp: '自然', color: '#4f8f54' },
    { id: 'H', label: 'Work', jp: '仕事', color: '#6b657e' }
];

// Shared default surface & floor scatter layouts for wide 16:9 panoramic scenes
const DEFAULT_WIDE_SURFACES = [
    { x: 14, y: 50, s: 0.74 }, { x: 24, y: 50, s: 0.74 },
    { x: 40, y: 40, s: 0.72 }, { x: 50, y: 40, s: 0.72 }, { x: 60, y: 40, s: 0.72 },
    { x: 74, y: 49, s: 0.74 }, { x: 85, y: 50, s: 0.74 }
];
const DEFAULT_WIDE_FLOOR = { minX: 7, maxX: 93, minY: 61, maxY: 90 };

// Curated item pools mapped to crisp SVG props by theme
const THEME_POOLS = {
    care: ['nail_clipper', 'wallet', 'scissors', 'mirror', 'perfume', 'cotton_swabs', 'nail_polish', 'lotion', 'shampoo', 'soap', 'brush', 'comb', 'curler', 'towel', 'clip', 'spray', 'cream', 'tissue'],
    food: ['apple', 'banana', 'strawberry', 'grapes', 'watermelon', 'rice', 'bread', 'egg', 'water', 'tea', 'milk', 'mug', 'plate', 'spoon', 'fork', 'pot'],
    study: ['book', 'pencil', 'notebook', 'bag', 'watch', 'glasses', 'umbrella', 'phone', 'camera', 'padlock', 'hat', 'beanie', 'ruler', 'eraser', 'scissors', 'wallet'],
    living: ['dog', 'cat', 'bird', 'fish', 'rabbit', 'duck', 'car', 'train', 'bus', 'airplane', 'ship', 'flower', 'ball', 'guitar', 'bear', 'tree'],
    home: ['towel', 'soap', 'mirror', 'brush', 'comb', 'watch', 'phone', 'glasses', 'hat', 'beanie', 'mug', 'water', 'tissue', 'bag', 'umbrella', 'padlock', 'cream', 'spray'],
    travel: ['bag', 'watch', 'camera', 'phone', 'wallet', 'umbrella', 'hat', 'glasses', 'water', 'car', 'train', 'bus', 'airplane', 'ship', 'padlock', 'book'],
    nature: ['flower', 'tree', 'apple', 'bird', 'rabbit', 'dog', 'cat', 'fish', 'duck', 'umbrella', 'hat', 'camera', 'water', 'bread', 'ball', 'bag'],
    work: ['book', 'notebook', 'pencil', 'ruler', 'eraser', 'phone', 'camera', 'watch', 'glasses', 'mug', 'water', 'bag', 'scissors', 'padlock', 'spray', 'tissue']
};

const ROOM_LOCATIONS = [
    // ===== CORE STARTER ROOMS (4) =====
    {
        id: 'salon', group: 'core', jpLabel: '美容室', reading: 'びようしつ', label: 'Salon',
        category: 'Care & Grooming', targetItems: 120, wallColor: '#c44629', accentColor: '#ffad8c',
        image: 'room-salon-wide.jpg', hasBespokeBg: true,
        items: THEME_POOLS.care,
        surfaces: [
            { x: 10, y: 49, s: 0.78 }, { x: 17, y: 50, s: 0.76 }, { x: 32, y: 53, s: 0.76 },
            { x: 40, y: 40, s: 0.72 }, { x: 45, y: 40, s: 0.72 }, { x: 55, y: 40, s: 0.72 }, { x: 59, y: 40, s: 0.72 },
            { x: 49, y: 54, s: 0.72 }, { x: 49, y: 63, s: 0.70 }, { x: 67, y: 54, s: 0.76 },
            { x: 77, y: 31, s: 0.68 }, { x: 82, y: 31, s: 0.68 }, { x: 77, y: 41, s: 0.68 }, { x: 83, y: 41, s: 0.68 }
        ],
        floorBounds: { minX: 7, maxX: 93, minY: 60, maxY: 90 }
    },
    {
        id: 'kitchen', group: 'core', jpLabel: '台所', reading: 'だいどころ', label: 'Kitchen',
        category: 'Food & Drinks', targetItems: 120, wallColor: '#58b092', accentColor: '#a8f5db',
        image: 'room-kitchen-wide.jpg', hasBespokeBg: true,
        items: THEME_POOLS.food,
        surfaces: [
            { x: 23, y: 48, s: 0.74 }, { x: 28, y: 49, s: 0.74 },
            { x: 39, y: 37, s: 0.70 }, { x: 43, y: 37, s: 0.70 }, { x: 53, y: 37, s: 0.70 }, { x: 60, y: 37, s: 0.74 },
            { x: 76, y: 48, s: 0.76 }, { x: 83, y: 51, s: 0.76 }
        ],
        floorBounds: { minX: 8, maxX: 92, minY: 60, maxY: 90 }
    },
    {
        id: 'study', group: 'core', jpLabel: '教室', reading: 'きょうしつ', label: 'Study',
        category: 'School & Daily', targetItems: 120, wallColor: '#c67926', accentColor: '#ffd68c',
        image: 'room-study-wide.jpg', hasBespokeBg: true,
        items: THEME_POOLS.study,
        surfaces: [
            { x: 13, y: 40, s: 0.68 }, { x: 13, y: 49, s: 0.68 }, { x: 14, y: 58, s: 0.68 },
            { x: 25, y: 55, s: 0.76 },
            { x: 47, y: 50, s: 0.72 }, { x: 55, y: 51, s: 0.72 }, { x: 63, y: 53, s: 0.72 },
            { x: 78, y: 60, s: 0.72 }, { x: 84, y: 62, s: 0.72 }
        ],
        floorBounds: { minX: 16, maxX: 90, minY: 64, maxY: 91 }
    },
    {
        id: 'living', group: 'core', jpLabel: 'リビング', reading: 'りびんぐ', label: 'Living',
        category: 'Animals & Toys', targetItems: 120, wallColor: '#7e488e', accentColor: '#e9bdff',
        image: 'room-living-wide.jpg', hasBespokeBg: true,
        items: THEME_POOLS.living,
        surfaces: [
            { x: 13, y: 52, s: 0.76 }, { x: 20, y: 54, s: 0.76 }, { x: 24, y: 65, s: 0.76 },
            { x: 43, y: 48, s: 0.72 }, { x: 50, y: 48, s: 0.72 }, { x: 57, y: 48, s: 0.72 },
            { x: 74, y: 58, s: 0.80 }, { x: 88, y: 50, s: 0.72 }
        ],
        floorBounds: { minX: 7, maxX: 93, minY: 68, maxY: 91 }
    },

    // ===== A. HOME & EVERYDAY LIFE (10) =====
    {
        id: 'bedroom', group: 'A', num: 1, jpLabel: '寝室', reading: 'しんしつ', label: 'Bedroom',
        category: 'Home & Rest', targetItems: 120, wallColor: '#406397', accentColor: '#a8ccf7',
        image: 'room-bedroom-wide.jpg', hasBespokeBg: true,
        items: ['watch', 'glasses', 'phone', 'book', 'notebook', 'hat', 'beanie', 'bag', 'towel', 'cream', 'perfume', 'mirror', 'comb', 'brush', 'tissue', 'bear'],
        surfaces: [
            { x: 29, y: 55, s: 0.72 }, { x: 45, y: 51, s: 0.72 }, { x: 55, y: 58, s: 0.76 },
            { x: 60, y: 63, s: 0.76 }, { x: 77, y: 54, s: 0.74 }, { x: 84, y: 57, s: 0.74 }
        ],
        floorBounds: { minX: 14, maxX: 88, minY: 66, maxY: 92 }
    },
    { id: 'bathroom', group: 'A', num: 2, jpLabel: '浴室', reading: 'よくしつ', label: 'Bathroom', category: 'Bath & Care', targetItems: 120, wallColor: '#3b97b8', accentColor: '#9be7ff', image: '', hasBespokeBg: false, items: ['soap', 'shampoo', 'lotion', 'towel', 'duck', 'mirror', 'brush', 'comb', 'nail_clipper', 'cotton_swabs', 'cream', 'spray', 'tissue', 'clip', 'water', 'perfume'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    {
        id: 'entrance', group: 'A', num: 3, jpLabel: '玄関', reading: 'げんかん', label: 'Entrance',
        category: 'Hallway & Go', targetItems: 100, wallColor: '#5b9060', accentColor: '#b9ebb8',
        image: 'room-entrance-wide.jpg', hasBespokeBg: true,
        items: ['umbrella', 'bag', 'wallet', 'padlock', 'hat', 'beanie', 'glasses', 'watch', 'phone', 'towel', 'spray', 'tissue', 'mirror', 'camera', 'book', 'flower'],
        surfaces: [
            { x: 35, y: 39, s: 0.72 }, { x: 42, y: 42, s: 0.72 }, { x: 50, y: 45, s: 0.72 },
            { x: 72, y: 54, s: 0.75 }, { x: 78, y: 50, s: 0.74 }, { x: 18, y: 60, s: 0.78 }
        ],
        floorBounds: { minX: 10, maxX: 90, minY: 66, maxY: 92 }
    },
    {
        id: 'laundry', group: 'A', num: 4, jpLabel: '洗濯室', reading: 'せんたくしつ', label: 'Laundry Room',
        category: 'Wash & Clean', targetItems: 100, wallColor: '#4e8bc9', accentColor: '#b6d8ff',
        image: 'room-laundry-wide.jpg', hasBespokeBg: true,
        items: ['towel', 'soap', 'spray', 'shampoo', 'lotion', 'water', 'tissue', 'clip', 'brush', 'hat', 'beanie', 'bag', 'nail_clipper', 'cotton_swabs', 'scissors', 'cream'],
        surfaces: [
            { x: 15, y: 44, s: 0.70 }, { x: 15, y: 53, s: 0.70 }, { x: 39, y: 45, s: 0.72 },
            { x: 46, y: 43, s: 0.72 }, { x: 53, y: 41, s: 0.72 }, { x: 73, y: 31, s: 0.70 },
            { x: 80, y: 35, s: 0.70 }, { x: 88, y: 74, s: 0.76 }
        ],
        floorBounds: { minX: 18, maxX: 88, minY: 68, maxY: 92 }
    },
    {
        id: 'kidsroom', group: 'A', num: 5, jpLabel: '子供部屋', reading: 'こどもべや', label: "Children's Room",
        category: 'Play & Learn', targetItems: 120, wallColor: '#ea6369', accentColor: '#ffc2c7',
        image: 'room-kidsroom-wide.jpg', hasBespokeBg: true,
        items: ['bear', 'ball', 'car', 'train', 'bus', 'airplane', 'ship', 'duck', 'rabbit', 'dog', 'cat', 'book', 'pencil', 'notebook', 'eraser', 'ruler'],
        surfaces: [
            { x: 21, y: 40, s: 0.74 }, { x: 21, y: 60, s: 0.74 },
            { x: 43, y: 52, s: 0.72 }, { x: 50, y: 52, s: 0.72 }, { x: 57, y: 52, s: 0.72 },
            { x: 71, y: 61, s: 0.74 }, { x: 87, y: 47, s: 0.70 }, { x: 87, y: 57, s: 0.70 }
        ],
        floorBounds: { minX: 18, maxX: 86, minY: 70, maxY: 92 }
    },
    { id: 'office', group: 'A', num: 6, jpLabel: '書斎', reading: 'しょさい', label: 'Home Office', category: 'Desk & Study', targetItems: 120, wallColor: '#546e7a', accentColor: '#b0cedb', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'balcony', group: 'A', num: 7, jpLabel: 'ベランダ', reading: 'べらんだ', label: 'Balcony', category: 'Air & Plants', targetItems: 100, wallColor: '#5a94a8', accentColor: '#b8ecff', image: '', hasBespokeBg: false, items: ['flower', 'tree', 'bird', 'water', 'spray', 'towel', 'clip', 'hat', 'glasses', 'umbrella', 'mug', 'tea', 'camera', 'book', 'soap', 'apple'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'garden', group: 'A', num: 8, jpLabel: '庭', reading: 'にわ', label: 'Garden', category: 'Yard & Flora', targetItems: 120, wallColor: '#4e8a52', accentColor: '#b4e8b5', image: '', hasBespokeBg: false, items: THEME_POOLS.nature, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'storage', group: 'A', num: 9, jpLabel: '倉庫', reading: 'そうこ', label: 'Storage Room', category: 'Tools & Boxes', targetItems: 120, wallColor: '#8c6e54', accentColor: '#dfc4ab', image: '', hasBespokeBg: false, items: ['padlock', 'bag', 'umbrella', 'scissors', 'spray', 'towel', 'hat', 'book', 'notebook', 'ball', 'camera', 'watch', 'ruler', 'soap', 'tissue', 'water'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'garage', group: 'A', num: 10, jpLabel: 'ガレージ', reading: 'がれーじ', label: 'Garage', category: 'Tools & Auto', targetItems: 120, wallColor: '#52606d', accentColor: '#b7c7d6', image: '', hasBespokeBg: false, items: ['car', 'padlock', 'spray', 'scissors', 'ruler', 'watch', 'hat', 'towel', 'soap', 'water', 'ball', 'bag', 'umbrella', 'camera', 'phone', 'wallet'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== B. SHOPPING & COMMERCIAL (10) =====
    { id: 'supermarket', group: 'B', num: 11, jpLabel: 'スーパー', reading: 'すーぱー', label: 'Supermarket', category: 'Groceries', targetItems: 150, wallColor: '#d46a3e', accentColor: '#ffbe9f', image: '', hasBespokeBg: false, items: THEME_POOLS.food, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'konbini', group: 'B', num: 12, jpLabel: 'コンビニ', reading: 'こんびに', label: 'Convenience Store', category: 'Daily Shop', targetItems: 120, wallColor: '#3e997a', accentColor: '#a6ebd3', image: '', hasBespokeBg: false, items: THEME_POOLS.food, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'bakery', group: 'B', num: 13, jpLabel: 'パン屋', reading: 'ぱんや', label: 'Bakery', category: 'Bread & Pastry', targetItems: 120, wallColor: '#c98249', accentColor: '#ffd2a8', image: '', hasBespokeBg: false, items: ['bread', 'egg', 'milk', 'mug', 'tea', 'plate', 'apple', 'strawberry', 'banana', 'spoon', 'fork', 'water', 'wallet', 'bag', 'tissue', 'pot'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'vegshop', group: 'B', num: 14, jpLabel: '八百屋', reading: 'やおや', label: 'Vegetable Shop', category: 'Fresh Produce', targetItems: 120, wallColor: '#56944f', accentColor: '#bce8b7', image: '', hasBespokeBg: false, items: ['apple', 'banana', 'strawberry', 'grapes', 'watermelon', 'egg', 'rice', 'water', 'bag', 'wallet', 'flower', 'tree', 'pot', 'plate', 'tissue', 'hat'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'fishmarket', group: 'B', num: 15, jpLabel: '魚屋', reading: 'さかなや', label: 'Fish Market', category: 'Seafood', targetItems: 120, wallColor: '#387ea8', accentColor: '#9fd7fa', image: '', hasBespokeBg: false, items: ['fish', 'ship', 'water', 'plate', 'pot', 'rice', 'spoon', 'fork', 'towel', 'soap', 'spray', 'bag', 'wallet', 'watch', 'hat', 'tissue'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'butcher', group: 'B', num: 16, jpLabel: '肉屋', reading: 'にくや', label: 'Butcher Shop', category: 'Meat & Prep', targetItems: 100, wallColor: '#b84b4e', accentColor: '#f7b2b4', image: '', hasBespokeBg: false, items: ['plate', 'pot', 'egg', 'rice', 'water', 'spoon', 'fork', 'soap', 'towel', 'spray', 'bag', 'wallet', 'tissue', 'watch', 'hat', 'bread'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'bookstore', group: 'B', num: 17, jpLabel: '本屋', reading: 'ほんや', label: 'Bookstore', category: 'Books & Media', targetItems: 120, wallColor: '#8d5b3e', accentColor: '#e3b89c', image: '', hasBespokeBg: false, items: THEME_POOLS.study, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'flowershop', group: 'B', num: 18, jpLabel: '花屋', reading: 'はなや', label: 'Flower Shop', category: 'Flowers & Gifts', targetItems: 100, wallColor: '#d16b8f', accentColor: '#ffc2d9', image: '', hasBespokeBg: false, items: ['flower', 'tree', 'spray', 'water', 'scissors', 'bag', 'wallet', 'hat', 'bird', 'perfume', 'cream', 'mirror', 'pot', 'towel', 'soap', 'clip'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'pharmacy', group: 'B', num: 19, jpLabel: '薬局', reading: 'やっきょく', label: 'Pharmacy', category: 'Health & Care', targetItems: 120, wallColor: '#3f9999', accentColor: '#a8eded', image: '', hasBespokeBg: false, items: THEME_POOLS.care, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'deptstore', group: 'B', num: 20, jpLabel: 'デパート', reading: 'でぱーと', label: 'Department Store', category: 'All Goods', targetItems: 150, wallColor: '#7a568f', accentColor: '#dfb8f5', image: '', hasBespokeBg: false, items: THEME_POOLS.care, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== C. EDUCATION & LEARNING (8) =====
    { id: 'elementary', group: 'C', num: 21, jpLabel: '小学校', reading: 'しょうがっこう', label: 'Elementary School', category: 'School Life', targetItems: 150, wallColor: '#c9883a', accentColor: '#ffd499', image: '', hasBespokeBg: false, items: THEME_POOLS.study, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'library', group: 'C', num: 22, jpLabel: '図書館', reading: 'としょかん', label: 'Library', category: 'Reading', targetItems: 150, wallColor: '#6d5440', accentColor: '#d4b49a', image: '', hasBespokeBg: false, items: THEME_POOLS.study, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'sciencelab', group: 'C', num: 23, jpLabel: '理科室', reading: 'りかしつ', label: 'Science Lab', category: 'Science', targetItems: 120, wallColor: '#3b8269', accentColor: '#9be8cd', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'gymnasium', group: 'C', num: 24, jpLabel: '体育館', reading: 'たいいくかん', label: 'Gymnasium', category: 'Sports', targetItems: 120, wallColor: '#b56e3f', accentColor: '#f5be98', image: '', hasBespokeBg: false, items: ['ball', 'water', 'towel', 'bag', 'watch', 'hat', 'spray', 'tissue', 'soap', 'umbrella', 'phone', 'wallet', 'ruler', 'book', 'glasses', 'camera'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'musicroom', group: 'C', num: 25, jpLabel: '音楽室', reading: 'おんがくしつ', label: 'Music Room', category: 'Music', targetItems: 120, wallColor: '#6f4e8c', accentColor: '#d1b0f0', image: '', hasBespokeBg: false, items: ['guitar', 'book', 'notebook', 'pencil', 'bag', 'watch', 'glasses', 'phone', 'water', 'hat', 'bear', 'flower', 'ball', 'camera', 'eraser', 'ruler'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'artroom', group: 'C', num: 26, jpLabel: '美術室', reading: 'びじゅつしつ', label: 'Art Room', category: 'Art & Craft', targetItems: 120, wallColor: '#c45b6e', accentColor: '#ffb3c0', image: '', hasBespokeBg: false, items: ['pencil', 'brush', 'scissors', 'ruler', 'eraser', 'notebook', 'book', 'spray', 'towel', 'soap', 'water', 'mug', 'flower', 'bag', 'hat', 'glasses'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'computerlab', group: 'C', num: 27, jpLabel: 'パソコン室', reading: 'ぱそこんしつ', label: 'Computer Lab', category: 'Tech & Study', targetItems: 120, wallColor: '#3f6e99', accentColor: '#a6d2fc', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'university', group: 'C', num: 28, jpLabel: '大学', reading: 'だいがく', label: 'University', category: 'Campus Life', targetItems: 150, wallColor: '#566c85', accentColor: '#b5cbe3', image: '', hasBespokeBg: false, items: THEME_POOLS.study, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== D. TRANSPORTATION & TRAVEL (8) =====
    { id: 'station', group: 'D', num: 29, jpLabel: '駅', reading: 'えき', label: 'Railway Station', category: 'Trains & Trips', targetItems: 150, wallColor: '#3b6fa0', accentColor: '#a3d1fc', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'airport', group: 'D', num: 30, jpLabel: '空港', reading: 'くうこう', label: 'Airport', category: 'Air Travel', targetItems: 150, wallColor: '#3a7ca5', accentColor: '#a8dfff', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'busstop', group: 'D', num: 31, jpLabel: 'バス停', reading: 'ばすてい', label: 'Bus Stop', category: 'Commute', targetItems: 100, wallColor: '#4c80a6', accentColor: '#add8f7', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'traincar', group: 'D', num: 32, jpLabel: '電車', reading: 'でんしゃ', label: 'Train', category: 'On Board', targetItems: 120, wallColor: '#3e8075', accentColor: '#a3e3d8', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'carinterior', group: 'D', num: 33, jpLabel: '車内', reading: 'しゃない', label: 'Car Interior', category: 'Driving', targetItems: 120, wallColor: '#4e5f70', accentColor: '#b3c6d9', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'autoshop', group: 'D', num: 34, jpLabel: '自動車整備工場', reading: 'じどうしゃせいびこうじょう', label: 'Auto Workshop', category: 'Repairs', targetItems: 150, wallColor: '#695c54', accentColor: '#d1bfb4', image: '', hasBespokeBg: false, items: ['car', 'padlock', 'spray', 'scissors', 'ruler', 'towel', 'soap', 'watch', 'hat', 'glasses', 'water', 'wallet', 'phone', 'bag', 'bus', 'train'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'parking', group: 'D', num: 35, jpLabel: '駐車場', reading: 'ちゅうしゃじょう', label: 'Parking Area', category: 'Vehicles', targetItems: 100, wallColor: '#5c6670', accentColor: '#c0cbd6', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'harbour', group: 'D', num: 36, jpLabel: '港', reading: 'みなと', label: 'Harbour', category: 'Sea & Ships', targetItems: 120, wallColor: '#2f7da3', accentColor: '#99dcff', image: '', hasBespokeBg: false, items: ['ship', 'fish', 'bird', 'water', 'hat', 'glasses', 'camera', 'bag', 'wallet', 'umbrella', 'watch', 'phone', 'towel', 'spray', 'duck', 'bread'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== E. HEALTHCARE & PUBLIC SERVICES (6) =====
    { id: 'hospital', group: 'E', num: 37, jpLabel: '病院', reading: 'びょういん', label: 'Hospital', category: 'Medical', targetItems: 150, wallColor: '#4d92a8', accentColor: '#b0e4f5', image: '', hasBespokeBg: false, items: THEME_POOLS.care, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'dental', group: 'E', num: 38, jpLabel: '歯医者', reading: 'はいしゃ', label: 'Dental Clinic', category: 'Dental Care', targetItems: 120, wallColor: '#46a3a6', accentColor: '#a8f0f2', image: '', hasBespokeBg: false, items: THEME_POOLS.care, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'firestation', group: 'E', num: 39, jpLabel: '消防署', reading: 'しょうぼうしょ', label: 'Fire Station', category: 'Rescue', targetItems: 120, wallColor: '#c44641', accentColor: '#ffaaa6', image: '', hasBespokeBg: false, items: THEME_POOLS.travel, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'policestation', group: 'E', num: 40, jpLabel: '警察署', reading: 'けいさつしょ', label: 'Police Station', category: 'Safety', targetItems: 120, wallColor: '#3f5a8a', accentColor: '#a8c2f0', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'postoffice', group: 'E', num: 41, jpLabel: '郵便局', reading: 'ゆうびんきょく', label: 'Post Office', category: 'Mail & Parcels', targetItems: 100, wallColor: '#cf5a40', accentColor: '#ffb8a8', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'cityhall', group: 'E', num: 42, jpLabel: '市役所', reading: 'しやくしょ', label: 'City Hall', category: 'Public Office', targetItems: 120, wallColor: '#5c7891', accentColor: '#bdd6ed', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== F. FOOD & HOSPITALITY (6) =====
    { id: 'restaurant', group: 'F', num: 43, jpLabel: 'レストラン', reading: 'れすとらん', label: 'Restaurant', category: 'Dining', targetItems: 150, wallColor: '#b8534e', accentColor: '#fab9b6', image: '', hasBespokeBg: false, items: THEME_POOLS.food, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'cafe', group: 'F', num: 44, jpLabel: 'カフェ', reading: 'かふぇ', label: 'Coffee Shop', category: 'Cafe & Sweets', targetItems: 120, wallColor: '#8c5e3c', accentColor: '#e0b99b', image: '', hasBespokeBg: false, items: ['mug', 'tea', 'milk', 'bread', 'apple', 'strawberry', 'banana', 'plate', 'spoon', 'fork', 'water', 'book', 'notebook', 'phone', 'wallet', 'tissue'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'sushi', group: 'F', num: 45, jpLabel: '寿司屋', reading: 'すしや', label: 'Sushi Shop', category: 'Japanese Food', targetItems: 120, wallColor: '#3d7080', accentColor: '#9fd0e0', image: '', hasBespokeBg: false, items: ['fish', 'rice', 'tea', 'plate', 'mug', 'water', 'towel', 'egg', 'spoon', 'fork', 'pot', 'tissue', 'wallet', 'watch', 'bag', 'umbrella'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'ramen', group: 'F', num: 46, jpLabel: 'ラーメン屋', reading: 'らーめんや', label: 'Ramen Shop', category: 'Noodles', targetItems: 120, wallColor: '#c44d39', accentColor: '#ffbaa8', image: '', hasBespokeBg: false, items: ['pot', 'rice', 'egg', 'water', 'tea', 'mug', 'plate', 'spoon', 'fork', 'towel', 'tissue', 'wallet', 'phone', 'bag', 'umbrella', 'hat'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'hotel', group: 'F', num: 47, jpLabel: 'ホテル', reading: 'ほてる', label: 'Hotel', category: 'Hospitality', targetItems: 150, wallColor: '#6d5785', accentColor: '#d1bceb', image: '', hasBespokeBg: false, items: THEME_POOLS.home, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'izakaya', group: 'F', num: 48, jpLabel: '居酒屋', reading: 'いざかや', label: 'Japanese Pub', category: 'Night Dining', targetItems: 120, wallColor: '#9e4742', accentColor: '#f2aba7', image: '', hasBespokeBg: false, items: THEME_POOLS.food, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== G. NATURE & OUTDOOR (8) =====
    { id: 'park', group: 'G', num: 49, jpLabel: '公園', reading: 'こうえん', label: 'Park', category: 'Outdoors', targetItems: 150, wallColor: '#4f8f54', accentColor: '#b3edb8', image: '', hasBespokeBg: false, items: THEME_POOLS.nature, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'zoo', group: 'G', num: 50, jpLabel: '動物園', reading: 'どうぶつえん', label: 'Zoo', category: 'Animals', targetItems: 150, wallColor: '#6d9148', accentColor: '#c9eba6', image: '', hasBespokeBg: false, items: THEME_POOLS.living, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'aquarium', group: 'G', num: 51, jpLabel: '水族館', reading: 'すいぞくかん', label: 'Aquarium', category: 'Sea Life', targetItems: 150, wallColor: '#2d7ea3', accentColor: '#96ddfc', image: '', hasBespokeBg: false, items: ['fish', 'duck', 'ship', 'water', 'camera', 'phone', 'hat', 'glasses', 'bag', 'umbrella', 'ball', 'bear', 'wallet', 'watch', 'book', 'bird'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'forest', group: 'G', num: 52, jpLabel: '森', reading: 'もり', label: 'Forest', category: 'Woods', targetItems: 150, wallColor: '#3f7349', accentColor: '#9ed6a9', image: '', hasBespokeBg: false, items: THEME_POOLS.nature, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'farm', group: 'G', num: 53, jpLabel: '農場', reading: 'のうじょう', label: 'Farm', category: 'Countryside', targetItems: 150, wallColor: '#8c8a3d', accentColor: '#e8e699', image: '', hasBespokeBg: false, items: THEME_POOLS.nature, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'beach', group: 'G', num: 54, jpLabel: '海岸', reading: 'かいがん', label: 'Beach', category: 'Seaside', targetItems: 120, wallColor: '#3a94b8', accentColor: '#a3e5ff', image: '', hasBespokeBg: false, items: ['ball', 'hat', 'glasses', 'umbrella', 'water', 'towel', 'camera', 'duck', 'ship', 'fish', 'bird', 'cream', 'spray', 'bag', 'watermelon', 'flower'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'mountain', group: 'G', num: 55, jpLabel: '山', reading: 'やま', label: 'Mountain', category: 'Hiking', targetItems: 120, wallColor: '#4e7d6c', accentColor: '#a8d9c7', image: '', hasBespokeBg: false, items: THEME_POOLS.nature, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'campsite', group: 'G', num: 56, jpLabel: 'キャンプ場', reading: 'きゃんぷじょう', label: 'Camping Site', category: 'Camping', targetItems: 120, wallColor: '#4d7a4f', accentColor: '#a9dea9', image: '', hasBespokeBg: false, items: ['pot', 'mug', 'water', 'bread', 'apple', 'bag', 'hat', 'camera', 'watch', 'umbrella', 'towel', 'spray', 'guitar', 'bird', 'tree', 'flower'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },

    // ===== H. WORK & INDUSTRY (4) =====
    { id: 'corp_office', group: 'H', num: 57, jpLabel: 'オフィス', reading: 'おふぃす', label: 'Corporate Office', category: 'Business', targetItems: 150, wallColor: '#566f8f', accentColor: '#b5ccf0', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'factory', group: 'H', num: 58, jpLabel: '工場', reading: 'こうじょう', label: 'Factory', category: 'Industry', targetItems: 150, wallColor: '#6b657e', accentColor: '#c9c2e0', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'researchlab', group: 'H', num: 59, jpLabel: '研究室', reading: 'けんきゅうしつ', label: 'Research Lab', category: 'R&D', targetItems: 150, wallColor: '#4a7f99', accentColor: '#a8dcf5', image: '', hasBespokeBg: false, items: THEME_POOLS.work, surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR },
    { id: 'construction', group: 'H', num: 60, jpLabel: '建設現場', reading: 'けんせつげんば', label: 'Construction Site', category: 'Building', targetItems: 150, wallColor: '#b87e34', accentColor: '#ffd28f', image: '', hasBespokeBg: false, items: ['hat', 'ruler', 'padlock', 'car', 'bus', 'towel', 'water', 'watch', 'phone', 'bag', 'glasses', 'spray', 'camera', 'notebook', 'pencil', 'train'], surfaces: DEFAULT_WIDE_SURFACES, floorBounds: DEFAULT_WIDE_FLOOR }
];
