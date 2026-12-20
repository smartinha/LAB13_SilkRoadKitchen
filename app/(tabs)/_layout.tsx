import { Tabs } from 'expo-router';
import { COLORS } from '../../src/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.terracotta,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: { height: 68, paddingTop: 8, paddingBottom: 8, backgroundColor: COLORS.white },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu' }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings' }} />
      <Tabs.Screen name="book" options={{ href: null, title: 'Book a table' }} />
      <Tabs.Screen name="dish/[id]" options={{ href: null, title: 'Dish details' }} />
      <Tabs.Screen name="preorder" options={{ href: null, title: 'Pre-order' }} />
      <Tabs.Screen name="confirm" options={{ href: null, title: 'Confirm booking' }} />
    </Tabs>
  );
}
