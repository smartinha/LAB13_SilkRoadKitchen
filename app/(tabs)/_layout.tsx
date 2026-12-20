import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { COLORS } from '../../src/theme';

const hiddenIcon = () => <Text style={{ fontSize: 0, lineHeight: 0 }} />;
const framedTab = { marginHorizontal: 6, marginVertical: 6, borderWidth: 1, borderColor: COLORS.sand, borderRadius: 12 };

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.terracotta,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarIcon: hiddenIcon,
        tabBarStyle: { height: 76, paddingTop: 6, paddingBottom: 6, backgroundColor: COLORS.white },
        tabBarItemStyle: framedTab,
        tabBarLabelStyle: { fontSize: 14, fontWeight: '700' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: hiddenIcon, tabBarItemStyle: framedTab, tabBarLabelStyle: { fontSize: 14, fontWeight: '700' } }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: hiddenIcon, tabBarItemStyle: framedTab, tabBarLabelStyle: { fontSize: 14, fontWeight: '700' } }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarIcon: hiddenIcon, tabBarItemStyle: framedTab, tabBarLabelStyle: { fontSize: 14, fontWeight: '700' } }} />
      <Tabs.Screen name="book" options={{ title: 'Book', tabBarIcon: hiddenIcon, tabBarItemStyle: framedTab, tabBarLabelStyle: { fontSize: 14, fontWeight: '700' } }} />
      <Tabs.Screen name="dish/[id]" options={{ href: null, title: 'Dish details' }} />
    </Tabs>
  );
}
