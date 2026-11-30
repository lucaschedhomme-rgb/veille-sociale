import { Tabs } from 'expo-router/tabs';
import { type ColorValue, Text } from 'react-native';
import { useTheme } from '../../lib/theme';

function icon(glyph: string) {
  return ({ color }: { color: ColorValue }) => <Text style={{ color, fontSize: 18 }}>{glyph}</Text>;
}

export default function TabsLayout() {
  const t = useTheme();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: t.accent,
        tabBarInactiveTintColor: t.muted,
        tabBarStyle: { backgroundColor: t.card, borderTopColor: t.border },
        headerStyle: { backgroundColor: t.bg },
        headerTitleStyle: { color: t.text },
        sceneStyle: { backgroundColor: t.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Derniers arrêts', tabBarLabel: 'Fil', tabBarIcon: icon('§') }} />
      <Tabs.Screen name="recherche" options={{ title: 'Recherche', tabBarIcon: icon('⌕') }} />
      <Tabs.Screen name="favoris" options={{ title: 'Favoris', tabBarIcon: icon('★') }} />
      <Tabs.Screen name="reglages" options={{ title: 'Réglages', tabBarIcon: icon('⚙') }} />
    </Tabs>
  );
}
