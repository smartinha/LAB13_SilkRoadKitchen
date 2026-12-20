import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { MENU_ITEMS, formatPrice } from '../../src/data/menu';
import { createBooking } from '../../src/services/bookingStorage';
import { getOrderTotal } from '../../src/services/preOrder';
import type { Booking, OrderLine } from '../../src/types/booking';
import { COLORS } from '../../src/theme';

function readItems(value: string | string[] | undefined): OrderLine[] {
  if (typeof value !== 'string') return [];
  try {
    const parsed = JSON.parse(value) as OrderLine[];
    return Array.isArray(parsed) ? parsed.filter((line) => Number.isInteger(line.quantity) && line.quantity > 0) : [];
  } catch {
    return [];
  }
}

export default function ConfirmBookingScreen() {
  const params = useLocalSearchParams<{ date: string; time: string; guests: string; tableNumber: string; tableId: string; items: string }>();
  const items = useMemo(() => readItems(params.items), [params.items]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [savedBooking, setSavedBooking] = useState<Booking | null>(null);
  const [saving, setSaving] = useState(false);

  async function confirm() {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (cleanName.length < 2) { setError('Please enter your name.'); return; }
    if (!/^\+?[0-9 ()-]{7,18}$/.test(cleanPhone)) { setError('Enter a valid phone number.'); return; }
    if (!params.date || !params.time || !params.tableId || !items.length) { setError('Booking details are missing. Go back and try again.'); return; }
    setSaving(true);
    setError('');
    try {
      const booking = await createBooking({
        date: params.date,
        time: params.time,
        guestCount: Number(params.guests),
        tableId: params.tableId,
        tableNumber: Number(params.tableNumber),
        customer: { name: cleanName, phone: cleanPhone },
        preOrder: items,
      });
      setSavedBooking(booking);
    } catch {
      setError('Could not save this booking. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  const total = getOrderTotal(items);
  const savedItems = savedBooking?.preOrder ?? items;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {savedBooking ? (
        <>
          <View style={styles.checkMark}><Text style={styles.checkText}>✓</Text></View>
          <Text style={styles.title}>Booking confirmed</Text>
          <Text style={styles.confirmation}>Confirmation {savedBooking.confirmationNumber}</Text>
          <View style={styles.card}>
            <Text style={styles.detail}>{savedBooking.date} · {savedBooking.time}</Text>
            <Text style={styles.detail}>{savedBooking.guestCount} guests · Table {savedBooking.tableNumber}</Text>
            <View style={styles.divider} />
            {savedBooking.preOrder.map((line) => {
              const item = MENU_ITEMS.find((dish) => dish.id === line.menuItemId);
              return <Text key={line.menuItemId} style={styles.orderLine}>{line.quantity} × {item?.name ?? 'Dish'}</Text>;
            })}
            <Text style={styles.total}>Total: {formatPrice(getOrderTotal(savedBooking.preOrder))}</Text>
          </View>
          <View style={styles.sent}><Text style={styles.sentTitle}>Pre-order sent to the kitchen</Text><Text style={styles.sentBody}>The kitchen team can prepare your dishes before you arrive.</Text></View>
          <Pressable accessibilityRole="button" onPress={() => router.navigate('/bookings')} style={styles.primaryButton}><Text style={styles.primaryText}>View my bookings</Text></Pressable>
        </>
      ) : (
        <>
          <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}><Text style={styles.backText}>‹  Back to pre-order</Text></Pressable>
          <Text style={styles.eyebrow}>ONE LAST STEP</Text>
          <Text style={styles.title}>Confirm your booking</Text>
          <View style={styles.card}>
            <Text style={styles.detail}>{params.date} · {params.time}</Text>
            <Text style={styles.detail}>{params.guests} guests · Table {params.tableNumber}</Text>
            <View style={styles.divider} />
            {items.map((line) => <Text key={line.menuItemId} style={styles.orderLine}>{line.quantity} × {MENU_ITEMS.find((dish) => dish.id === line.menuItemId)?.name}</Text>)}
            <Text style={styles.total}>Total: {formatPrice(total)}</Text>
          </View>
          <Text style={styles.label}>Your name</Text>
          <TextInput accessibilityLabel="Your name" value={name} onChangeText={setName} placeholder="Full name" autoCapitalize="words" style={styles.input} />
          <Text style={styles.label}>Phone number</Text>
          <TextInput accessibilityLabel="Phone number" value={phone} onChangeText={setPhone} placeholder="+998 90 123 45 67" keyboardType="phone-pad" style={styles.input} />
          {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
          <Pressable accessibilityRole="button" disabled={saving} onPress={confirm} style={[styles.primaryButton, saving && styles.disabled]}><Text style={styles.primaryText}>{saving ? 'Saving…' : 'Confirm booking'}</Text></Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 22, paddingTop: 20, paddingBottom: 32, backgroundColor: COLORS.cream },
  back: { minHeight: 42, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { color: COLORS.terracotta, fontSize: 16, fontWeight: '700' },
  eyebrow: { marginTop: 8, color: COLORS.terracotta, fontSize: 12, fontWeight: '800', letterSpacing: 1.4 },
  title: { marginTop: 5, marginBottom: 16, color: COLORS.ink, fontSize: 30, fontWeight: '800' },
  card: { padding: 16, borderRadius: 18, backgroundColor: COLORS.white },
  detail: { marginTop: 4, color: COLORS.ink, fontSize: 16, fontWeight: '600' },
  divider: { height: 1, marginVertical: 12, backgroundColor: COLORS.sand },
  orderLine: { marginTop: 5, color: COLORS.ink, fontSize: 15 },
  total: { marginTop: 12, color: COLORS.terracotta, fontSize: 18, fontWeight: '800' },
  label: { marginTop: 18, marginBottom: 7, color: COLORS.ink, fontSize: 17, fontWeight: '800' },
  input: { minHeight: 56, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1, borderColor: COLORS.sand, backgroundColor: COLORS.white, color: COLORS.ink, fontSize: 17 },
  error: { marginTop: 12, color: COLORS.terracotta, fontSize: 15, fontWeight: '700' },
  primaryButton: { minHeight: 58, marginTop: 20, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.terracotta },
  primaryText: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  disabled: { opacity: 0.6 },
  checkMark: { width: 66, height: 66, borderRadius: 33, marginBottom: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.green },
  checkText: { color: COLORS.white, fontSize: 38, fontWeight: '800' },
  confirmation: { marginBottom: 16, color: COLORS.terracotta, fontSize: 18, fontWeight: '800' },
  sent: { padding: 14, marginTop: 14, borderRadius: 15, backgroundColor: '#E7F1E7' },
  sentTitle: { color: COLORS.green, fontSize: 16, fontWeight: '800' },
  sentBody: { marginTop: 4, color: COLORS.ink, fontSize: 14, lineHeight: 20 },
});
