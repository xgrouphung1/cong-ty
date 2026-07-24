export type MenuCategory = 'trotters' | 'skewers' | 'offal' | 'drinks';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  price: number; // JPY — from the shop's hand-written board
  image?: string; // set ONLY when a real photo genuinely matching THIS item exists (verified from Tabelog)
  bestseller?: boolean;
  free?: boolean;
}

// Full menu from the shop's board. `image` attached only to items with a verified matching photo.
// Names/desc: /messages `menu.items.<id>`.
export const menuItems: MenuItem[] = [
  // 豚足 — Trotters
  { id: 'tonsoku', category: 'trotters', price: 750, image: '/img/trotter.jpg', bestseller: true },
  { id: 'tonsoku-large', category: 'trotters', price: 800, bestseller: true },
  { id: 'hiya-tonsoku', category: 'trotters', price: 800 },
  { id: 'free-broth', category: 'trotters', price: 0, image: '/img/broth.jpg', free: true },
  { id: 'yasai-refill', category: 'trotters', price: 0, image: '/img/g4.jpg', free: true },

  // 串焼き — Skewers (3本1人前 / 3 sticks per portion)
  { id: 'yakiniku', category: 'skewers', price: 600, image: '/img/skewers.jpg' },
  { id: 'yakitori', category: 'skewers', price: 600 },
  { id: 'seseri', category: 'skewers', price: 600 },
  { id: 'gyu-akami', category: 'skewers', price: 600 },

  // ホルモン — Offal
  { id: 'nama-senmai', category: 'offal', price: 650, image: '/img/offal.jpg' },
  { id: 'horumon-yaki', category: 'offal', price: 600, image: '/img/g3.jpg' },
  { id: 'senmai', category: 'offal', price: 600 },
  { id: 'kawa', category: 'offal', price: 600 },
  { id: 'tan', category: 'offal', price: 600 },
  { id: 'kokoro', category: 'offal', price: 600 },
  { id: 'mame', category: 'offal', price: 600 },
  { id: 'harami', category: 'offal', price: 600 },

  // ドリンク — Drinks
  { id: 'oo-beer', category: 'drinks', price: 600, image: '/img/beer.jpg' },
  { id: 'ko-beer', category: 'drinks', price: 450 },
  { id: 'mini-beer', category: 'drinks', price: 300 },
  { id: 'ikkyu-sake', category: 'drinks', price: 350 },
  { id: 'nikyu-sake', category: 'drinks', price: 300 },
];

export const menuCategories: MenuCategory[] = ['trotters', 'skewers', 'offal', 'drinks'];

// Items with a verified matching photo — shown as visual suggestions.
export const featuredItems = menuItems.filter((m) => m.image);
