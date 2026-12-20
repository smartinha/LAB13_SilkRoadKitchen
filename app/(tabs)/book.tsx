import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getDemoReservations, TABLES, type SlotReservation } from '../../src/data/tables';
import { getBookings } from '../../src/services/bookingStorage';
import { findFreeTable } from '../../src/services/availability';
import { COLORS } from '../../src/theme';
import { useFocusEffect } from 'expo-router';

const TIMES = Array.from({ length: 9 }, (_, index) => {
  const minutes = 17 * 60 + index * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});

function getNextDates() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return { value, label: index === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) };
  });
}

export default function BookTableScreen() {
  const dates = useMemo(getNextDates, []);
  const [date, setDate] = useState(dates[0].value);
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(4);
  const [checked, setChecked] = useState(false);
  const [savedReservations, setSavedReservations] = useState<SlotReservation[]>([]);
  useFocusEffect(useCallback(() => {
    getBookings().then((bookings) => setSavedReservations(bookings.map((booking) => ({ tableId: booking.tableId, date: booking.date, time: booking.time, durationMinutes: 120, status: booking.status })))).catch(() => setSavedReservations([]));
  }, []));
  const reservations = [...getDemoReservations(date), ...savedReservations.filter((reservation) => reservation.date === date)];
  const table = findFreeTable(TABLES, reservations, date, time, guests);
  const alternatives = TIMES.filter((slot) => slot !== time && findFreeTable(TABLES, reservations, date, slot, guests)).slice(0, 3);

  function continueToPreOrder(selectedTime = time) {
    const selectedTable = findFreeTable(TABLES, reservations, date, selectedTime, guests);
    if (!selectedTable) return;
    router.push({ pathname: '../preorder', params: { date, time: selectedTime, guests: String(guests), tableId: selectedTable.id, tableNumber: String(selectedTable.number) } });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>LET'S PLAN YOUR VISIT</Text>
      <Text style={styles.title}>Book a table</Text>

      <Text style={styles.label}>Choose a date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {dates.map((item) => <Pressable key={item.value} onPress={() => { setDate(item.value); setChecked(false); }} style={[styles.dateChip, date === item.value && styles.selectedChip]}><Text style={[styles.chipText, date === item.value && styles.selectedText]}>{item.label}</Text></Pressable>)}
      </ScrollView>

      <Text style={styles.label}>Choose a time</Text>
      <View style={styles.timeGrid}>
        {TIMES.map((slot) => <Pressable key={slot} onPress={() => { setTime(slot); setChecked(false); }} style={[styles.timeChip, slot === time && styles.selectedChip]}><Text style={[styles.chipText, slot === time && styles.selectedText]}>{slot}</Text></Pressable>)}
      </View>

      <View style={styles.guestRow}>
        <View><Text style={styles.label}>Guests</Text><Text style={styles.helper}>How many people?</Text></View>
        <View style={styles.counter}>
          <Pressable accessibilityLabel="Remove one guest" onPress={() => { setGuests(Math.max(1, guests - 1)); setChecked(false); }} style={styles.countButton}><Text style={styles.countText}>−</Text></Pressable>
          <Text style={styles.guestCount}>{guests}</Text>
          <Pressable accessibilityLabel="Add one guest" onPress={() => { setGuests(Math.min(6, guests + 1)); setChecked(false); }} style={styles.countButton}><Text style={styles.countText}>+</Text></Pressable>
        </View>
      </View>

      <Pressable accessibilityRole="button" onPress={() => setChecked(true)} style={styles.primaryButton}><Text style={styles.primaryText}>Check availability</Text></Pressable>

      {checked && table && <View style={styles.resultCard}><Text style={styles.successTitle}>A table is available</Text><Text style={styles.resultText}>{date} · {time} · {guests} guests</Text><Text style={styles.resultText}>Table {table.number} · {table.seats} seats</Text><Pressable accessibilityRole="button" onPress={() => continueToPreOrder()} style={styles.continueButton}><Text style={styles.primaryText}>Continue to pre-order</Text></Pressable></View>}
      {checked && !table && <View style={styles.resultCard}><Text style={styles.unavailableTitle}>No table at {time}</Text><Text style={styles.resultText}>Here are other available times:</Text><View style={styles.alternativeRow}>{alternatives.map((slot) => <Pressable key={slot} onPress={() => { setTime(slot); setChecked(true); }} style={styles.alternativeButton}><Text style={styles.alternativeText}>{slot}</Text></Pressable>)}</View>{alternatives.length === 0 && <Text style={styles.helper}>Try a different date or guest count.</Text>}</View>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 22, paddingTop: 24, paddingBottom: 32, backgroundColor: COLORS.cream },
  eyebrow: { color: COLORS.terracotta, fontSize: 12, fontWeight: '800', letterSpacing: 1.5 },
  title: { marginTop: 5, marginBottom: 20, color: COLORS.ink, fontSize: 32, fontWeight: '800' },
  label: { color: COLORS.ink, fontSize: 18, fontWeight: '800' },
  helper: { marginTop: 4, color: COLORS.muted, fontSize: 14 },
  chips: { paddingVertical: 12, paddingRight: 8 },
  dateChip: { minHeight: 48, paddingHorizontal: 14, borderRadius: 14, marginRight: 8, justifyContent: 'center', backgroundColor: COLORS.white },
  chipText: { color: COLORS.ink, fontSize: 15, fontWeight: '700' },
  selectedChip: { backgroundColor: COLORS.terracotta },
  selectedText: { color: COLORS.white },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10, gap: 8 },
  timeChip: { width: '22%', minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.white },
  guestRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22 },
  counter: { flexDirection: 'row', alignItems: 'center', padding: 4, borderRadius: 16, backgroundColor: COLORS.white },
  countButton: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand },
  countText: { color: COLORS.ink, fontSize: 24, fontWeight: '700' },
  guestCount: { minWidth: 44, textAlign: 'center', color: COLORS.ink, fontSize: 20, fontWeight: '800' },
  primaryButton: { minHeight: 58, marginTop: 24, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.terracotta },
  primaryText: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  resultCard: { marginTop: 18, padding: 18, borderRadius: 18, backgroundColor: COLORS.white },
  successTitle: { color: COLORS.green, fontSize: 19, fontWeight: '800' },
  unavailableTitle: { color: COLORS.terracotta, fontSize: 19, fontWeight: '800' },
  resultText: { marginTop: 7, color: COLORS.ink, fontSize: 16 },
  continueButton: { minHeight: 56, marginTop: 16, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.terracotta },
  alternativeRow: { flexDirection: 'row', marginTop: 12, gap: 8 },
  alternativeButton: { minHeight: 48, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand },
  alternativeText: { color: COLORS.ink, fontSize: 16, fontWeight: '800' },
});
