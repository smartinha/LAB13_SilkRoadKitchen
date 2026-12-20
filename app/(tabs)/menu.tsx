import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MENU_ITEMS, formatPrice } from '../../src/data/menu';
import type { MenuItem } from '../../src/types/menu';
import { COLORS } from '../../src/theme';

function DishCard({ item }: { item: MenuItem }) {
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push(`../dish/${item.id}`)} style={styles.card}>
      <View style={styles.illustration}>
        <Text style={styles.illustrationText}>{item.illustration}</Text>
      </View>
      <View style={styles.cardText}>
        <Text style={styles.dishName}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

export default function MenuScreen() {
  const categories = [...new Set(MENU_ITEMS.map((item) => item.category))];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>MADE WITH CARE</Text>
      <Text style={styles.title}>Our Menu</Text>
      <Text style={styles.intro}>Find something lovely for your table.</Text>
      {categories.map((category) => (
        <View key={category} style={styles.section}>
          <Text style={styles.category}>{category}</Text>
          {MENU_ITEMS.filter((item) => item.category === category).map((item) => (
            <DishCard item={item} key={item.id} />
          ))}
        </View>
      ))}
      <Pressable accessibilityRole="button" onPress={() => router.push('/(tabs)/book')} style={styles.bookButton}><Text style={styles.bookButtonText}>Book a table and pre-order</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 26, paddingBottom: 32, backgroundColor: COLORS.cream },
  eyebrow: { color: COLORS.terracotta, fontSize: 12, fontWeight: '800', letterSpacing: 1.7 },
  title: { marginTop: 5, color: COLORS.ink, fontSize: 34, fontWeight: '800' },
  intro: { marginTop: 5, color: COLORS.muted, fontSize: 16 },
  section: { marginTop: 24 },
  category: { marginBottom: 10, color: COLORS.ink, fontSize: 20, fontWeight: '800' },
  card: { minHeight: 92, flexDirection: 'row', alignItems: 'center', padding: 12, marginBottom: 10, borderRadius: 18, backgroundColor: COLORS.white },
  illustration: { width: 64, height: 64, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand },
  illustrationText: { fontSize: 34 },
  cardText: { flex: 1, marginLeft: 13 },
  dishName: { color: COLORS.ink, fontSize: 17, fontWeight: '700' },
  price: { marginTop: 5, color: COLORS.terracotta, fontSize: 16, fontWeight: '800' },
  chevron: { paddingHorizontal: 4, color: COLORS.muted, fontSize: 28 },
  bookButton: { minHeight: 56, marginTop: 10, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.terracotta },
  bookButtonText: { color: COLORS.white, fontSize: 17, fontWeight: '800' },
});
