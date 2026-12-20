import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MENU_ITEMS, formatPrice } from '../../../src/data/menu';
import { COLORS } from '../../../src/theme';
import { DishIllustration } from '../../../src/components/DishIllustration';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = MENU_ITEMS.find((dish) => dish.id === id);

  if (!item) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Dish not found</Text>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>Back to menu</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>‹  Back to menu</Text>
      </Pressable>
      <View style={styles.hero}>
        <DishIllustration itemId={item.id} size={176} />
      </View>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <View style={styles.timeCard}>
        <Text style={styles.timeLabel}>Preparation time</Text>
        <Text style={styles.timeValue}>{item.preparationTimeMinutes} minutes</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 24, paddingTop: 22, backgroundColor: COLORS.cream },
  backButton: { minHeight: 48, justifyContent: 'center', alignSelf: 'flex-start' },
  backText: { color: COLORS.terracotta, fontSize: 17, fontWeight: '700' },
  hero: { height: 240, borderRadius: 24, marginTop: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.sand },
  category: { marginTop: 24, color: COLORS.terracotta, fontSize: 14, fontWeight: '800', letterSpacing: 1 },
  title: { marginTop: 5, color: COLORS.ink, fontSize: 32, fontWeight: '800' },
  price: { marginTop: 8, color: COLORS.terracotta, fontSize: 20, fontWeight: '800' },
  description: { marginTop: 17, color: COLORS.ink, fontSize: 17, lineHeight: 25 },
  timeCard: { marginTop: 22, padding: 16, borderRadius: 16, backgroundColor: COLORS.white },
  timeLabel: { color: COLORS.muted, fontSize: 14 },
  timeValue: { marginTop: 4, color: COLORS.ink, fontSize: 17, fontWeight: '800' },
});
