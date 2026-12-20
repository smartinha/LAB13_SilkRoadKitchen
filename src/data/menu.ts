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
    id: 'lagman',
    name: 'Lagman',
    category: 'Main dishes',
    priceUzs: 40000,
    preparationTimeMinutes: 40,
    description: 'Hand-pulled noodles served with tender beef and vegetables in a rich, savory broth.',
    illustration: '🍜',
  },
  {
    id: 'shurpa',
    name: 'Shurpa',
    category: 'Main dishes',
    priceUzs: 35000,
    preparationTimeMinutes: 45,
    description: 'A comforting Uzbek soup with tender meat, potatoes, carrots, and herbs.',
    illustration: '🥣',
  },
  {
    id: 'mastava',
    name: 'Mastava',
    category: 'Main dishes',
    priceUzs: 45000,
    preparationTimeMinutes: 35,
    description: 'A hearty rice soup with tender beef, vegetables, and fresh herbs.',
    illustration: '🍲',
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
    id: 'greek-salad',
    name: 'Greek salad',
    category: 'Salads',
    priceUzs: 45000,
    preparationTimeMinutes: 10,
    description: 'Crisp cucumber and tomato with feta, olives, and a light herb dressing.',
    illustration: '🥗',
  },
  {
    id: 'caesar-salad',
    name: 'Caesar salad',
    category: 'Salads',
    priceUzs: 50000,
    preparationTimeMinutes: 15,
    description: 'Crisp lettuce with parmesan, golden croutons, and creamy Caesar dressing.',
    illustration: '🥗',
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
