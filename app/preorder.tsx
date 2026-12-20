import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MENU_ITEMS, formatPrice } from '../src/data/menu';
import { getKitchenStartTime, getOrderTotal, getItemSubtotal, isPreOrderDeadlineOpen } from '../src/services/preOrder';
import type { OrderLine } from '../src/types/booking';
import { COLORS } from '../src/theme';

const MENU_SECTIONS = [
  { title: 'Starters', category: 'Starters' },
  { title: 'Main food', category: 'Main dishes' },
  { title: 'Salads', category: 'Salads' },
] as const;

export default function PreOrderScreen() {
  const params = useLocalSearchParams<{ date: string; time: string; guests: string; tableId: string; tableNumber: string }>();
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const lines = useMemo<OrderLine[]>(() => MENU_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({ menuItemId: item.id, quantity: quantities[item.id] })), [quantities]);
  const deadlineOpen = isPreOrderDeadlineOpen(params.date, params.time);
  const total = getOrderTotal(lines);
  const kitchenStart = lines.length ? getKitchenStartTime(params.date, params.time, lines) : undefined;

  function changeQuantity(id: string, amount: number) {
    setQuantities((current) => ({ ...current, [id]: Math.max(0, Math.min(20, (current[id] ?? 0) + amount)) }));
  }

  function continueToConfirmation() {
    if (!deadlineOpen || lines.length === 0) return;
    router.push({ pathname: '/confirm', params: { date: params.date, time: params.time, guests: params.guests, tableId: params.tableId, tableNumber: params.tableNumber, items: JSON.stringify(lines) } });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.back}><Text style={styles.backText}>‹  Back to booking</Text></Pressable>
      <Text style={styles.eyebrow}>TABLE {params.tableNumber} · {params.guests} GUESTS</Text>
      <Text style={styles.title}>Pre-order</Text>
      <Text style={styles.subtitle}>{params.date} · {params.time}</Text>

      {!deadlineOpen && <View style={styles.warning}><Text style={styles.warningTitle}>This time is too soon</Text><Text style={styles.warningText}>Please place your pre-order at least two hours before your booking. Go back and choose a later time.</Text></View>}

      {MENU_SECTIONS.map((section) => {
        const sectionItems = MENU_ITEMS.filter((item) => item.category === section.category);
        if (sectionItems.length === 0) return null;

        return (
          <View key={section.category}>
            <Text style={styles.sectionHeading}>{section.title}</Text>
            {sectionItems.map((item) => {
              const quantity = quantities[item.id] ?? 0;
              return <View key={item.id} style={styles.dishRow}><View style={styles.dishArt}><Text style={styles.emoji}>{item.illustration}</Text></View><View style={styles.dishInfo}><Text style={styles.dishName}>{item.name}</Text><Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>{quantity > 0 && <Text style={styles.subtotal}>Subtotal {formatPrice(getItemSubtotal({ menuItemId: item.id, quantity }))}</Text>}</View><View style={styles.quantity}><Pressable accessibilityLabel={'Remove one ' + item.name} onPress={() => changeQuantity(item.id, -1)} style={styles.quantityButton}><Text style={styles.quantityText}>−</Text></Pressable><Text style={styles.quantityValue}>{quantity}</Text><Pressable accessibilityLabel={'Add one ' + item.name} onPress={() => changeQuantity(item.id, 1)} style={styles.quantityButton}><Text style={styles.quantityText}>+</Text></Pressable></View></View>;
            })}
          </View>
        );
      })}

      <View style={styles.totalCard}><Text style={styles.totalLabel}>Total</Text><Text style={styles.totalValue}>{formatPrice(total)}</Text>{kitchenStart && <Text style={styles.kitchen}>Kitchen should start by {kitchenStart}</Text>}</View>
      <Pressable accessibilityRole="button" disabled={!deadlineOpen || lines.length === 0} onPress={continueToConfirmation} style={[styles.primaryButton, (!deadlineOpen || lines.length === 0) && styles.disabledButton]}><Text style={styles.primaryText}>{lines.length === 0 ? 'Choose at least one dish' : 'Continue to confirmation'}</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingTop: 16, paddingBottom: 32, backgroundColor: COLORS.cream },
  back: { minHeight: 42, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { color: COLORS.terracotta, fontSize: 16, fontWeight: '700' },
  eyebrow: { marginTop: 8, color: COLORS.terracotta, fontSize: 12, fontWeight: '800', letterSpacing: 1.2 },
  title: { marginTop: 4, color: COLORS.ink, fontSize: 32, fontWeight: '800' },
  subtitle: { marginTop: 4, marginBottom: 16, color: COLORS.muted, fontSize: 16 },
  warning: { padding: 14, borderRadius: 16, backgroundColor: '#FBE7DE', marginBottom: 14 },
  warningTitle: { color: COLORS.terracotta, fontSize: 17, fontWeight: '800' },
  warningText: { marginTop: 5, color: COLORS.ink, fontSize: 15, lineHeight: 21 },
  sectionHeading: { marginTop: 10, marginBottom: 10, color: COLORS.ink, fontSize: 22, fontWeight: '800' },
  dishRow: { minHeight: 96, flexDirection: 'row', alignItems: 'center', padding: 10, marginBottom: 10, borderRadius: 16, backgroundColor: COLORS.white },
  dishArt: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand },
  emoji: { fontSize: 30 },
  dishInfo: { flex: 1, marginLeft: 10 },
  dishName: { color: COLORS.ink, fontSize: 15, fontWeight: '800' },
  price: { marginTop: 3, color: COLORS.terracotta, fontSize: 14, fontWeight: '700' },
  subtotal: { marginTop: 3, color: COLORS.muted, fontSize: 12 },
  quantity: { flexDirection: 'row', alignItems: 'center' },
  quantityButton: { width: 36, height: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand },
  quantityText: { color: COLORS.ink, fontSize: 20, fontWeight: '800' },
  quantityValue: { minWidth: 27, textAlign: 'center', color: COLORS.ink, fontSize: 16, fontWeight: '800' },
  totalCard: { padding: 16, marginTop: 8, borderRadius: 16, backgroundColor: COLORS.white },
  totalLabel: { color: COLORS.muted, fontSize: 14 },
  totalValue: { marginTop: 2, color: COLORS.ink, fontSize: 22, fontWeight: '800' },
  kitchen: { marginTop: 8, color: COLORS.green, fontSize: 14, fontWeight: '700' },
  primaryButton: { minHeight: 58, marginTop: 16, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.terracotta },
  disabledButton: { opacity: 0.5 },
  primaryText: { color: COLORS.white, fontSize: 17, fontWeight: '800' },
});
