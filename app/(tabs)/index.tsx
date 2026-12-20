import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../src/theme';

function RestaurantIllustration() {
  return (
    <View accessibilityLabel="Illustration of a welcoming restaurant courtyard" style={styles.hero}>
      <View style={styles.sun} />
      <View style={styles.arch}>
        <View style={styles.archInside} />
      </View>
      <View style={styles.table} />
      <Text style={styles.heroCaption}>A table is waiting for you</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>WELCOME TO</Text>
      <Text style={styles.title}>Silk Road{ '\n' }Kitchen</Text>
      <RestaurantIllustration />
      <View style={styles.hours}>
        <View style={styles.openDot} />
        <Text style={styles.hoursText}>Open daily · 11:00–23:00</Text>
      </View>
      <Pressable accessibilityRole="button" style={styles.primaryButton} onPress={() => router.push('/(tabs)/book')}>
        <Text style={styles.primaryText}>Book a table</Text>
      </Pressable>
      <Pressable accessibilityRole="button" style={styles.secondaryButton} onPress={() => router.navigate('/menu')}>
        <Text style={styles.secondaryText}>View menu</Text>
      </Pressable>
      <Text style={styles.footer}>Good food, warm company.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 24, paddingTop: 26, paddingBottom: 24 },
  eyebrow: { color: COLORS.terracotta, fontSize: 13, fontWeight: '800', letterSpacing: 2 },
  title: { color: COLORS.ink, fontSize: 36, lineHeight: 42, fontWeight: '800', marginTop: 6 },
  hero: { height: 210, borderRadius: 24, backgroundColor: COLORS.sand, overflow: 'hidden', marginTop: 22, justifyContent: 'flex-end', alignItems: 'center' },
  sun: { position: 'absolute', top: 25, right: 34, width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.sun },
  arch: { position: 'absolute', bottom: 30, width: 132, height: 150, borderTopLeftRadius: 68, borderTopRightRadius: 68, backgroundColor: COLORS.terracotta, alignItems: 'center', justifyContent: 'flex-end' },
  archInside: { width: 82, height: 105, borderTopLeftRadius: 42, borderTopRightRadius: 42, backgroundColor: COLORS.cream },
  table: { position: 'absolute', bottom: 43, width: 170, height: 12, borderRadius: 6, backgroundColor: COLORS.wood },
  heroCaption: { position: 'absolute', bottom: 14, color: COLORS.ink, fontSize: 13, fontWeight: '700' },
  hours: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 18, marginBottom: 16 },
  openDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.green, marginRight: 8 },
  hoursText: { color: COLORS.ink, fontSize: 16, fontWeight: '600' },
  primaryButton: { minHeight: 58, backgroundColor: COLORS.terracotta, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  primaryText: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  secondaryButton: { minHeight: 58, backgroundColor: COLORS.white, borderColor: COLORS.terracotta, borderWidth: 2, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  secondaryText: { color: COLORS.terracotta, fontSize: 18, fontWeight: '800' },
  footer: { textAlign: 'center', color: COLORS.muted, fontSize: 14, marginTop: 17 },
});
