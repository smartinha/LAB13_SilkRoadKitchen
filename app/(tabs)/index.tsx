import { router } from 'expo-router';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../src/theme';

function RestaurantIllustration() {
  return (
    <ImageBackground
      accessible
      accessibilityLabel="Interior of the restaurant"
      source={require('../../assets/images/restaurant-interior.jpg')}
      resizeMode="cover"
      imageStyle={styles.heroImage}
      style={styles.hero}
    >
      <View style={styles.heroShade} />
      <Text style={styles.heroCaption}>A table is waiting for you</Text>
    </ImageBackground>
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
  hero: { width: '100%', alignSelf: 'stretch', height: 260, borderRadius: 24, backgroundColor: COLORS.sand, overflow: 'hidden', marginTop: 22, justifyContent: 'flex-end', alignItems: 'center' },
  heroImage: { borderRadius: 24 },
  heroShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(30, 23, 18, 0.22)' },
  heroCaption: { marginBottom: 15, color: COLORS.white, fontSize: 15, fontWeight: '800', textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 4, textShadowOffset: { width: 0, height: 1 } },
  hours: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 18, marginBottom: 16 },
  openDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: COLORS.green, marginRight: 8 },
  hoursText: { color: COLORS.ink, fontSize: 16, fontWeight: '600' },
  primaryButton: { minHeight: 58, backgroundColor: COLORS.terracotta, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  primaryText: { color: COLORS.white, fontSize: 18, fontWeight: '800' },
  secondaryButton: { minHeight: 58, backgroundColor: COLORS.white, borderColor: COLORS.terracotta, borderWidth: 2, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  secondaryText: { color: COLORS.terracotta, fontSize: 18, fontWeight: '800' },
  footer: { textAlign: 'center', color: COLORS.muted, fontSize: 14, marginTop: 17 },
});
