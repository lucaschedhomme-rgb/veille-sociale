import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Decision } from '../api/types';
import { formatDate, isBulletin, pourvoi, publicationLabels, solutionLabel } from '../lib/format';
import { useTheme } from '../lib/theme';
import { Pill } from './Pill';

export function DecisionCard({ decision }: { decision: Decision }) {
  const t = useTheme();
  const summary = decision.digest?.solution || decision.summary || decision.themes?.join(' - ') || '';
  return (
    <Link href={{ pathname: '/decision/[id]', params: { id: decision.id } }} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: t.card, borderColor: t.border, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <View style={styles.row}>
          <Text style={[styles.date, { color: t.text }]}>{formatDate(decision.decision_date)}</Text>
          <Text style={[styles.number, { color: t.muted }]}>{pourvoi(decision)}</Text>
        </View>
        <View style={styles.pills}>
          {decision.demo && <Pill label="Exemple fictif" color={t.demo} bg={t.demoSoft} />}
          {!!decision.solution && (
            <Pill label={solutionLabel(decision)} color={t.accent} bg={t.accentSoft} />
          )}
          {publicationLabels(decision).map((p) => (
            <Pill
              key={p}
              label={p}
              color={p === 'Bulletin' ? t.bulletin : t.muted}
              bg={p === 'Bulletin' ? t.bulletinSoft : t.bg}
            />
          ))}
        </View>
        {!!decision.headline && (
          <Text style={[styles.headline, { color: t.text }]}>{decision.headline}</Text>
        )}
        {!!summary && (
          <Text style={[styles.summary, { color: t.text }]} numberOfLines={decision.headline ? 3 : isBulletin(decision) ? 5 : 3}>
            {summary}
          </Text>
        )}
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, padding: 14, gap: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 },
  date: { fontSize: 16, fontWeight: '600' },
  number: { fontSize: 14, fontVariant: ['tabular-nums'], flexShrink: 1, textAlign: 'right' },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  headline: { fontSize: 15, lineHeight: 21, fontWeight: '700' },
  summary: { fontSize: 14, lineHeight: 20 },
});
