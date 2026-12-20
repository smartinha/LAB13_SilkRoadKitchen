import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MENU_ITEMS, formatPrice } from '../../src/data/menu';
import { getBookings, updateBooking } from '../../src/services/bookingStorage';
import { getOrderTotal } from '../../src/services/preOrder';
import type { Booking } from '../../src/types/booking';
import { COLORS } from '../../src/theme';

export default function BookingsScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const refresh = useCallback(() => {
    getBookings().then(setBookings).catch(() => setError('Could not load bookings. Please reopen this screen.'));
  }, []);
  useFocusEffect(refresh);

  async function cancelBooking(booking: Booking) {
    try {
      const cancelled = { ...booking, status: 'cancelled' as const };
      await updateBooking(cancelled);
      setBookings((current) => current.map((item) => item.id === booking.id ? cancelled : item));
      setCancelId(null);
    } catch {
      setError('Could not cancel this booking. Please try again.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>YOUR PLANS</Text>
      <Text style={styles.title}>My Bookings</Text>
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      {bookings.length === 0 ? (
        <View style={styles.empty}><Text style={styles.emptyIcon}>▢</Text><Text style={styles.emptyTitle}>No bookings yet</Text><Text style={styles.emptyBody}>Choose a time and pre-order dishes to create your first booking.</Text><Pressable accessibilityRole="button" onPress={() => router.push('/(tabs)/book')} style={styles.bookButton}><Text style={styles.bookButtonText}>Book a table</Text></Pressable></View>
      ) : bookings.map((booking) => {
        const expanded = expandedId === booking.id;
        return (
          <View key={booking.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.cardText}><Text style={styles.date}>{booking.date}</Text><Text style={styles.time}>{booking.time} · {booking.guestCount} guests</Text><Text style={styles.number}>{booking.confirmationNumber}</Text></View>
              <View style={[styles.status, booking.status === 'confirmed' ? styles.confirmed : styles.cancelled]}><Text style={[styles.statusText, booking.status === 'confirmed' ? styles.confirmedText : styles.cancelledText]}>{booking.status === 'confirmed' ? 'Confirmed' : booking.status === 'cancelled' ? 'Cancelled' : 'Requested'}</Text></View>
            </View>
            <Pressable accessibilityRole="button" onPress={() => setExpandedId(expanded ? null : booking.id)} style={styles.detailsButton}><Text style={styles.detailsText}>{expanded ? 'Hide details' : 'View details'}</Text></Pressable>
            {expanded && <View style={styles.details}><Text style={styles.detailText}>Table {booking.tableNumber} · {booking.customer.name}</Text><Text style={styles.detailHeading}>Pre-order</Text>{booking.preOrder.map((line) => { const item = MENU_ITEMS.find((dish) => dish.id === line.menuItemId); return <Text key={line.menuItemId} style={styles.detailText}>{line.quantity} × {item?.name ?? 'Dish'}</Text>; })}<Text style={styles.total}>Total: {formatPrice(getOrderTotal(booking.preOrder))}</Text></View>}
            {booking.status === 'confirmed' && <Pressable accessibilityRole="button" onPress={() => setCancelId(booking.id)} style={styles.cancelButton}><Text style={styles.cancelText}>Cancel booking</Text></Pressable>}
            {cancelId === booking.id && <View style={styles.confirmCancel}><Text style={styles.confirmCancelText}>Cancel this booking?</Text><View style={styles.cancelActions}><Pressable accessibilityRole="button" onPress={() => setCancelId(null)} style={styles.keepButton}><Text style={styles.keepText}>Keep booking</Text></Pressable><Pressable accessibilityRole="button" onPress={() => cancelBooking(booking)} style={styles.finalCancelButton}><Text style={styles.finalCancelText}>Cancel it</Text></Pressable></View></View>}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 22, paddingTop: 26, paddingBottom: 32, backgroundColor: COLORS.cream },
  eyebrow: { color: COLORS.terracotta, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  title: { marginTop: 5, marginBottom: 18, color: COLORS.ink, fontSize: 32, fontWeight: '800' },
  empty: { marginTop: 35, alignItems: 'center', padding: 22, borderRadius: 18, backgroundColor: COLORS.white },
  emptyIcon: { color: COLORS.terracotta, fontSize: 42 },
  emptyTitle: { marginTop: 10, color: COLORS.ink, fontSize: 20, fontWeight: '800' },
  emptyBody: { marginTop: 6, textAlign: 'center', color: COLORS.muted, fontSize: 15, lineHeight: 21 },
  bookButton: { minHeight: 56, width: '100%', marginTop: 18, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.terracotta },
  bookButtonText: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  card: { padding: 15, marginBottom: 13, borderRadius: 17, backgroundColor: COLORS.white },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start' },
  cardText: { flex: 1 },
  date: { color: COLORS.ink, fontSize: 18, fontWeight: '800' },
  time: { marginTop: 5, color: COLORS.ink, fontSize: 15 },
  number: { marginTop: 5, color: COLORS.muted, fontSize: 13, fontWeight: '600' },
  status: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  confirmed: { backgroundColor: '#E7F1E7' },
  cancelled: { backgroundColor: '#F2EAE6' },
  statusText: { fontSize: 12, fontWeight: '800' },
  confirmedText: { color: COLORS.green },
  cancelledText: { color: COLORS.muted },
  detailsButton: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  detailsText: { color: COLORS.terracotta, fontSize: 15, fontWeight: '800' },
  details: { paddingTop: 10, paddingBottom: 6, borderTopWidth: 1, borderTopColor: COLORS.sand },
  detailHeading: { marginTop: 10, marginBottom: 2, color: COLORS.ink, fontSize: 14, fontWeight: '800' },
  detailText: { marginTop: 4, color: COLORS.ink, fontSize: 14 },
  total: { marginTop: 9, color: COLORS.terracotta, fontSize: 16, fontWeight: '800' },
  cancelButton: { minHeight: 44, alignSelf: 'flex-start', justifyContent: 'center' },
  cancelText: { color: COLORS.terracotta, fontSize: 15, fontWeight: '800' },
  confirmCancel: { padding: 12, borderRadius: 13, backgroundColor: '#FBE7DE' },
  confirmCancelText: { color: COLORS.ink, fontSize: 15, fontWeight: '800' },
  cancelActions: { flexDirection: 'row', marginTop: 10, gap: 8 },
  keepButton: { minHeight: 44, paddingHorizontal: 12, borderRadius: 10, justifyContent: 'center', backgroundColor: COLORS.white },
  keepText: { color: COLORS.ink, fontSize: 14, fontWeight: '700' },
  finalCancelButton: { minHeight: 44, paddingHorizontal: 12, borderRadius: 10, justifyContent: 'center', backgroundColor: COLORS.terracotta },
  finalCancelText: { color: COLORS.white, fontSize: 14, fontWeight: '800' },
  error: { color: COLORS.terracotta, fontSize: 15, fontWeight: '700' },
});
