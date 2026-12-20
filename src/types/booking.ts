export type OrderLine = { menuItemId: string; quantity: number };
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type Booking = {
  id: string;
  confirmationNumber: string;
  date: string;
  time: string;
  guestCount: number;
  tableId: string;
  tableNumber: number;
  status: BookingStatus;
  customer: { name: string; phone: string };
  preOrder: OrderLine[];
};
