import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { BACKGROUND_INTERVAL_MINUTES, DEMO_MODE, JUDILIBRE_BASE_URL } from '../../config';
import {
  checkForNewDecisions,
  disableBackgroundCheck,
  enableBackgroundCheck,
  requestNotificationPermission,
} from '../../lib/background';
import { getLastCheck, getSettings, saveSettings, type Settings } from '../../lib/storage';
import { useTheme } from '../../lib/theme';

export default function SettingsScreen() {
  const t = useTheme();
  const [s, setS] = useState<Settings | null>(null);
  const [lastCheck, setLast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getSettings().then(setS);
    getLastCheck().then(setLast);
  }, []);

  if (!s) return null;

  const update = async (next: Settings) => {
    setS(next);
    await saveSettings(next);
  };

  const toggleNotifications = async (on: boolean) => {
    if (on) {
      const ok = await requestNotificationPermission();
      if (!ok) {
        Alert.alert('Notifications refusées', 'Autorisez-les dans Réglages iOS > Veille Sociale.');
        return;
      }
      await enableBackgroundCheck();
      // Initialise la liste des arrêts déjà connus pour ne notifier que les suivants.
      if (!DEMO_MODE) await checkForNewDecisions({ notify: false }).catch(() => {});
      setLast(await getLastCheck());
    } else {
      await disableBackgroundCheck();
    }
    await update({ ...s, notificationsEnabled: on });
  };

  const checkNow = async () => {
    setBusy(true);
    try {
      const n = await checkForNewDecisions({ notify: true });
      setLast(await getLastCheck());
      Alert.alert('Vérification terminée', n ? `${n} nouvel(s) arrêt(s).` : 'Aucun nouvel arrêt.');
    } catch (e) {
      Alert.alert('Erreur', e instanceof Error ? e.message : 'Erreur inconnue.');
    } finally {
      setBusy(false);
    }
  };

  const row = [styles.row, { backgroundColor: t.card, borderColor: t.border }];
  const label = [styles.label, { color: t.text }];
  const hint = [styles.hint, { color: t.muted }];

  return (
    <ScrollView style={{ backgroundColor: t.bg }} contentContainerStyle={styles.content}>
      <Text style={[styles.section, { color: t.muted }]}>NOTIFICATIONS</Text>
      <View style={row}>
        <Text style={label}>Nouveaux arrêts de la chambre sociale</Text>
        <Switch value={s.notificationsEnabled} onValueChange={toggleNotifications} disabled={DEMO_MODE} />
      </View>
      <View style={row}>
        <Text style={label}>Uniquement les arrêts publiés au Bulletin</Text>
        <Switch
          value={s.notifyFilters.bulletinOnly}
          onValueChange={(v) => update({ ...s, notifyFilters: { ...s.notifyFilters, bulletinOnly: v } })}
        />
      </View>
      <Text style={hint}>
        Vérification en arrière-plan demandée toutes les {BACKGROUND_INTERVAL_MINUTES / 60} h au minimum.
        iOS choisit seul le moment réel (souvent la nuit ou en charge) : la notification peut arriver avec
        plusieurs heures de décalage. Dernière vérification :{' '}
        {lastCheck ? new Date(lastCheck).toLocaleString('fr-FR') : 'jamais'}.
      </Text>
      <Pressable
        onPress={checkNow}
        disabled={busy || DEMO_MODE}
        style={[styles.button, { backgroundColor: t.accent, opacity: busy || DEMO_MODE ? 0.5 : 1 }]}
      >
        <Text style={styles.buttonText}>{busy ? 'Vérification…' : 'Vérifier maintenant'}</Text>
      </Pressable>

      <Text style={[styles.section, { color: t.muted }]}>SOURCE</Text>
      <View style={[row, { flexDirection: 'column', alignItems: 'flex-start', gap: 4 }]}>
        <Text style={label}>{DEMO_MODE ? 'Mode démo (exemples fictifs)' : 'API Judilibre (PISTE)'}</Text>
        <Text style={hint}>{DEMO_MODE ? 'Ajoutez EXPO_PUBLIC_JUDILIBRE_KEY dans .env' : JUDILIBRE_BASE_URL}</Text>
      </View>
      <Text style={hint}>
        Données : Judilibre, base de diffusion des décisions de la Cour de cassation (Licence Ouverte).
        Filtre : Cour de cassation, chambre sociale. Les arrêts apparaissent dans Judilibre après un délai de
        diffusion variable suivant leur prononcé.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 10, paddingBottom: 48 },
  section: { fontSize: 12, fontWeight: '600', marginTop: 12, letterSpacing: 0.5 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  label: { fontSize: 15, flexShrink: 1 },
  hint: { fontSize: 13, lineHeight: 18 },
  button: { padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  buttonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
