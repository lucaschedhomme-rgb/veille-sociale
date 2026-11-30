import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { fetchDecision } from '../../api/judilibre';
import type { Decision } from '../../api/types';
import { Pill } from '../../components/Pill';
import {
  courDeCassationUrl,
  formatDate,
  pourvoi,
  publicationLabels,
  solutionLabel,
} from '../../lib/format';
import { isFavorite, toggleFavorite } from '../../lib/storage';
import { useTheme } from '../../lib/theme';

export default function DecisionScreen() {
  const t = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [d, setD] = useState<Decision | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fav, setFav] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetchDecision(id)
      .then(setD)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur inconnue.'));
    isFavorite(id).then(setFav);
  }, [id]);

  const share = () => {
    if (!d) return;
    const title = `Cass. soc., ${formatDate(d.decision_date)}, ${pourvoi(d)}`;
    Share.share({ message: `${title}\n${courDeCassationUrl(d)}` });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: d ? `Cass. soc., ${formatDate(d.decision_date)}` : 'Arrêt',
          headerRight: () =>
            d ? (
              <Pressable onPress={async () => setFav(await toggleFavorite(d))} hitSlop={12}
                accessibilityLabel={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}>
                <Text style={{ fontSize: 22, color: t.accent, marginRight: 8 }}>{fav ? '★' : '☆'}</Text>
              </Pressable>
            ) : null,
        }}
      />
      {!d ? (
        <View style={[styles.center, { backgroundColor: t.bg }]}>
          {error ? <Text style={{ color: t.accent }}>{error}</Text> : <ActivityIndicator color={t.accent} />}
        </View>
      ) : (
        <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={styles.content}>
          <Text style={[styles.title, { color: t.text }]}>
            Cass. soc., {formatDate(d.decision_date)}, {pourvoi(d)}
          </Text>
          <View style={styles.pills}>
            {d.demo && <Pill label="Exemple fictif" color={t.demo} bg={t.demoSoft} />}
            {!!d.solution && <Pill label={solutionLabel(d)} color={t.accent} bg={t.accentSoft} />}
            {publicationLabels(d).map((p) => (
              <Pill key={p} label={p} color={p === 'Bulletin' ? t.bulletin : t.muted}
                bg={p === 'Bulletin' ? t.bulletinSoft : t.card} />
            ))}
          </View>
          {!!(d.formation || d.ecli) && (
            <Text style={[styles.meta, { color: t.muted }]}>{[d.formation, d.ecli].filter(Boolean).join(' - ')}</Text>
          )}

          {!!d.themes?.length && (
            <Section title="Thèmes" t={t}>
              <Text style={[styles.body, { color: t.text }]}>{d.themes.join(' - ')}</Text>
            </Section>
          )}
          {!!d.digest && (
            <Section title="Résumé" t={t}>
              {!!d.headline && <Text style={[styles.headline, { color: t.text }]}>{d.headline}</Text>}
              {([
                ['Faits', d.digest.faits],
                ['Question', d.digest.question],
                ['Solution', d.digest.solution],
                ['Portée pour l’employeur', d.digest.portee],
              ] as const).map(([label, body]) => (
                <View key={label} style={{ gap: 2 }}>
                  <Text style={[styles.label, { color: t.accent }]}>{label}</Text>
                  <Text style={[styles.body, { color: t.text }]} selectable>{body}</Text>
                </View>
              ))}
              <Text style={[styles.meta, { color: t.muted }]}>
                Résumé rédigé à partir du texte de l’arrêt sur Légifrance. À vérifier avant tout usage client.
              </Text>
            </Section>
          )}
          {!!d.summary && (
            <Section title="Sommaire officiel (Légifrance)" t={t}>
              <Text style={[styles.body, { color: t.text }]} selectable>{d.summary}</Text>
            </Section>
          )}
          {!!d.visa?.length && (
            <Section title="Visa" t={t}>
              {d.visa.map((v, i) => (
                <Text key={i} style={[styles.body, { color: t.text }]}>{v.title}</Text>
              ))}
            </Section>
          )}
          <Section title="Texte intégral" t={t}>
            <Text style={[styles.text, { color: t.text }]} selectable>{d.text || 'Texte intégral consultable sur Légifrance (bouton ci-dessous).'}</Text>
          </Section>

          <View style={styles.actions}>
            <Pressable onPress={share} style={[styles.button, { borderColor: t.accent }]}>
              <Text style={{ color: t.accent, fontWeight: '600' }}>Partager la référence</Text>
            </Pressable>
            {!d.demo && (
              <Pressable onPress={() => Linking.openURL(courDeCassationUrl(d))}
                style={[styles.button, { borderColor: t.accent }]}>
                <Text style={{ color: t.accent, fontWeight: '600' }}>
                  {d.url ? 'Lire le texte intégral sur Légifrance' : 'Ouvrir sur courdecassation.fr'}
                </Text>
              </Pressable>
            )}
          </View>
        </ScrollView>
      )}
    </>
  );
}

function Section({ title, t, children }: { title: string; t: ReturnType<typeof useTheme>; children: React.ReactNode }) {
  return (
    <View style={[styles.section, { backgroundColor: t.card, borderColor: t.border }]}>
      <Text style={[styles.sectionTitle, { color: t.muted }]}>{title.toUpperCase()}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  content: { padding: 16, gap: 12, paddingBottom: 48 },
  title: { fontSize: 20, fontWeight: '700', lineHeight: 26 },
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  meta: { fontSize: 12 },
  section: { padding: 14, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, gap: 8 },
  sectionTitle: { fontSize: 12, fontWeight: '600', letterSpacing: 0.5 },
  body: { fontSize: 15, lineHeight: 22 },
  headline: { fontSize: 17, lineHeight: 23, fontWeight: '700' },
  label: { fontSize: 13, fontWeight: '700' },
  text: { fontSize: 14, lineHeight: 21 },
  actions: { gap: 10, marginTop: 4 },
  button: { borderWidth: 1, borderRadius: 12, padding: 12, alignItems: 'center' },
});
