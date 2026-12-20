import { MENU_ITEMS } from '../data/menu';
import type { OrderLine } from '../types/booking';

export function getItemSubtotal(line: OrderLine): number {
  const item = MENU_ITEMS.find((dish) => dish.id === line.menuItemId);
  return item ? item.priceUzs * line.quantity : 0;
}

export function getOrderTotal(lines: OrderLine[]): number {
  return lines.reduce((total, line) => total + getItemSubtotal(line), 0);
}

export function getKitchenStartTime(date: string, time: string, lines: OrderLine[]): string | undefined {
  const longestPrep = Math.max(0, ...lines.map((line) => MENU_ITEMS.find((dish) => dish.id === line.menuItemId)?.preparationTimeMinutes ?? 0));
  const start = new Date(`${date}T${time}:00`);
  start.setMinutes(start.getMinutes() - longestPrep);
  return `${String(start.getHours()).padStart(2, '0')}:${String(start.getMinutes()).padStart(2, '0')}`;
}

export function isPreOrderDeadlineOpen(date: string, time: string, now = new Date()): boolean {
  const bookingTime = new Date(`${date}T${time}:00`).getTime();
  return bookingTime - now.getTime() >= 2 * 60 * 60 * 1000;
}
