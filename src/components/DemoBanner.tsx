import { StyleSheet, Text, View } from 'react-native';
import { DEMO_MODE } from '../config';
import { useTheme } from '../lib/theme';

export function DemoBanner() {
  const t = useTheme();
  if (!DEMO_MODE) return null;
  return (
    <View style={[styles.box, { backgroundColor: t.demoSoft }]}>
      <Text style={[styles.text, { color: t.demo }]}>
        Mode démo : aucune clé PISTE configurée, les arrêts affichés sont des exemples fictifs.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginHorizontal: 16, marginTop: 8, padding: 10, borderRadius: 10 },
  text: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
});
