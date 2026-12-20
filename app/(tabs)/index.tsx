import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../src/theme';
import { DishIllustration } from '../../src/components/DishIllustration';

function RestaurantIllustration() {
  return (
    <View accessibilityLabel="Illustration of a welcoming restaurant courtyard" style={styles.hero}>
      <View style={styles.sun} />
      <View style={styles.arch}>
        <View style={styles.archInside} />
      </View>
      <View style={styles.tileLeft} />
      <View style={styles.tileRight} />
      <View style={styles.lantern}>
        <View style={styles.lanternTop} />
        <View style={styles.lanternBody} />
        <View style={styles.lanternBase} />
      </View>
      <View style={styles.plantLeft}>
        <View style={styles.plantLeafOne} />
        <View style={styles.plantLeafTwo} />
        <View style={styles.plantLeafThree} />
        <View style={styles.plantPot} />
      </View>
      <View style={styles.plantRight}>
        <View style={styles.plantLeafOne} />
        <View style={styles.plantLeafTwo} />
        <View style={styles.plantLeafThree} />
        <View style={styles.plantPot} />
      </View>
      <View style={styles.heroDish}><DishIllustration itemId="wedding-plov" size={76} /></View>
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
  tileLeft: { position: 'absolute', top: 101, left: '25%', width: 13, height: 13, borderRadius: 4, backgroundColor: '#C98756', transform: [{ rotate: '45deg' }] },
  tileRight: { position: 'absolute', top: 116, right: '26%', width: 10, height: 10, borderRadius: 3, backgroundColor: COLORS.sun, transform: [{ rotate: '45deg' }] },
  lantern: { position: 'absolute', top: 26, left: '24%', width: 28, height: 53, alignItems: 'center' },
  lanternTop: { width: 10, height: 8, borderTopLeftRadius: 5, borderTopRightRadius: 5, backgroundColor: COLORS.wood },
  lanternBody: { width: 24, height: 31, borderWidth: 3, borderColor: COLORS.wood, borderRadius: 7, backgroundColor: '#F6C96E' },
  lanternBase: { width: 16, height: 5, borderBottomLeftRadius: 4, borderBottomRightRadius: 4, backgroundColor: COLORS.wood },
  plantLeft: { position: 'absolute', left: 22, bottom: 35, width: 52, height: 58, alignItems: 'center' },
  plantRight: { position: 'absolute', right: 22, bottom: 35, width: 52, height: 58, alignItems: 'center', transform: [{ scale: 0.85 }] },
  plantPot: { position: 'absolute', bottom: 0, width: 34, height: 24, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, backgroundColor: COLORS.terracotta },
  plantLeafOne: { position: 'absolute', bottom: 22, left: 8, width: 22, height: 12, borderTopLeftRadius: 15, borderBottomRightRadius: 15, backgroundColor: COLORS.green, transform: [{ rotate: '-35deg' }] },
  plantLeafTwo: { position: 'absolute', bottom: 28, width: 22, height: 13, borderTopLeftRadius: 15, borderBottomRightRadius: 15, backgroundColor: '#57905A', transform: [{ rotate: '25deg' }] },
  plantLeafThree: { position: 'absolute', bottom: 22, right: 6, width: 20, height: 12, borderTopLeftRadius: 15, borderBottomRightRadius: 15, backgroundColor: '#78A85A', transform: [{ rotate: '52deg' }] },
  heroDish: { position: 'absolute', bottom: 37, left: '50%', marginLeft: -106 },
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
