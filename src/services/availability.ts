import type { RestaurantTable, SlotReservation } from '../data/tables';

const BOOKING_DURATION_MINUTES = 120;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function overlaps(startA: number, durationA: number, startB: number, durationB: number): boolean {
  return startA < startB + durationB && startB < startA + durationA;
}

export function findFreeTable(tables: RestaurantTable[], reservations: SlotReservation[], date: string, time: string, guests: number): RestaurantTable | undefined {
  return tables
    .filter((table) => table.seats >= guests)
    .sort((a, b) => a.seats - b.seats)
    .find((table) => !reservations.some((reservation) =>
      reservation.tableId === table.id && reservation.date === date && reservation.status !== 'cancelled' &&
      overlaps(toMinutes(time), BOOKING_DURATION_MINUTES, toMinutes(reservation.time), reservation.durationMinutes)
    ));
}
