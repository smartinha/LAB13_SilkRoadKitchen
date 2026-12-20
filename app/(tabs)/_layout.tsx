import { Tabs } from 'expo-router';
import { COLORS } from '../../src/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.terracotta,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarIcon: () => null,
        tabBarStyle: { height: 76, paddingTop: 6, paddingBottom: 6, backgroundColor: COLORS.white },
        tabBarItemStyle: { marginHorizontal: 6, marginVertical: 6, borderWidth: 1, borderColor: COLORS.sand, borderRadius: 12 },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '700' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
      <Tabs.Screen name="book" options={{ title: 'Book' }} />
      <Tabs.Screen name="dish/[id]" options={{ href: null, title: 'Dish details' }} />
    </Tabs>
  );
}
