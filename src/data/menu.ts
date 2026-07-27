import menuData from '../../content/menu.json';

export type MenuCategory = 'trotters' | 'skewers' | 'offal' | 'drinks';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  price: number; // JPY — from the shop's hand-written board
  image?: string; // set ONLY when a real photo genuinely matching THIS item exists
  bestseller?: boolean;
  free?: boolean;
}

// Menu content is edited via the /admin panel and stored in content/menu.json.
// Names/desc live in /messages under `menu.items.<id>`.
export const menuItems = menuData as unknown as MenuItem[];

export const menuCategories: MenuCategory[] = ['trotters', 'skewers', 'offal', 'drinks'];

// Items with a verified matching photo — shown as visual suggestions.
export const featuredItems = menuItems.filter((m) => m.image);
