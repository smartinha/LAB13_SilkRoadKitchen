import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Booking } from '../types/booking';

const BOOKINGS_KEY = 'silk-road-kitchen:bookings:v1';

export async function getBookings(): Promise<Booking[]> {
  const saved = await AsyncStorage.getItem(BOOKINGS_KEY);
  if (!saved) return [];
  try {
    return JSON.parse(saved) as Booking[];
  } catch {
    return [];
  }
}

export async function createBooking(input: Omit<Booking, 'id' | 'confirmationNumber' | 'status'>): Promise<Booking> {
  const bookings = await getBookings();
  let suffix = Date.now() % 10000;
  let confirmationNumber = `SRK-${String(suffix).padStart(4, '0')}`;
  while (bookings.some((booking) => booking.confirmationNumber === confirmationNumber)) {
    suffix = (suffix + 1) % 10000;
    confirmationNumber = `SRK-${String(suffix).padStart(4, '0')}`;
  }
  const booking: Booking = { ...input, id: `booking-${Date.now()}`, confirmationNumber, status: 'confirmed' };
  await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify([booking, ...bookings]));
  return booking;
}

export async function updateBooking(updated: Booking): Promise<void> {
  const bookings = await getBookings();
  await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings.map((booking) => booking.id === updated.id ? updated : booking)));
}
