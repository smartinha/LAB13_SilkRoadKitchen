export type RestaurantTable = { id: string; number: number; seats: number };
export type SlotReservation = { tableId: string; date: string; time: string; durationMinutes: number; status: 'requested' | 'confirmed' | 'cancelled' };

export const TABLES: RestaurantTable[] = [
  { id: 'table-2', number: 2, seats: 2 },
  { id: 'table-4', number: 4, seats: 4 },
  { id: 'table-6', number: 6, seats: 6 },
];

export function getDemoReservations(date: string): SlotReservation[] {
  const weekday = new Date(`${date}T12:00:00`).getDay();
  if (weekday !== 5) return [];
  return [
    { tableId: 'table-6', date, time: '19:00', durationMinutes: 120, status: 'confirmed' },
  ];
}
