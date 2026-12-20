import type { MenuItem } from '../types/menu';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'wedding-plov',
    name: 'Wedding plov',
    category: 'Main dishes',
    priceUzs: 65000,
    preparationTimeMinutes: 60,
    description: 'Fragrant rice with tender beef, sweet carrots, and warm spices.',
    illustration: '🍚',
  },
  {
    id: 'achichuk',
    name: 'Achichuk salad',
    category: 'Salads',
    priceUzs: 18000,
    preparationTimeMinutes: 10,
    description: 'A fresh salad of ripe tomatoes, onion, and garden herbs.',
    illustration: '🍅',
  },
  {
    id: 'samsa',
    name: 'Beef samsa',
    category: 'Starters',
    priceUzs: 22000,
    preparationTimeMinutes: 25,
    description: 'Golden baked pastry filled with seasoned beef and onion.',
    illustration: '🥟',
  },
];

export function formatPrice(priceUzs: number): string {
  return `${priceUzs.toLocaleString('en-US')} UZS`;
}
