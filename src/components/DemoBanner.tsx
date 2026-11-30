import { StyleSheet, Text, View } from 'react-native';
import { SNAPSHOT_DATE } from '../api/mock';
import { DEMO_MODE } from '../config';
import { formatDate } from '../lib/format';
import { useTheme } from '../lib/theme';

export function DemoBanner() {
  const t = useTheme();
  if (!DEMO_MODE) return null;
  return (
    <View style={[styles.box, { backgroundColor: t.demoSoft }]}>
      <Text style={[styles.text, { color: t.demo }]}>
        Mode hors ligne : 5 derniers arrêts de la chambre sociale diffusés sur Légifrance, relevés le {formatDate(SNAPSHOT_DATE)}. Le flux en direct nécessite une clé PISTE.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { marginHorizontal: 16, marginTop: 8, padding: 10, borderRadius: 10 },
  text: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
});
