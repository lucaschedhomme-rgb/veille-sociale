import * as BackgroundTask from 'expo-background-task';
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import { Platform } from 'react-native';
import { fetchAddedSince } from '../api/judilibre';
import { BACKGROUND_INTERVAL_MINUTES, DEMO_MODE } from '../config';
import { formatDate, pourvoi } from './format';
import { addSeenIds, getLastCheck, getSeenIds, getSettings, setLastCheck } from './storage';

export const CHECK_TASK = 'veille-sociale-check-new-decisions';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: true,
  }),
});

/**
 * Interroge Judilibre, repère les arrêts jamais vus et envoie une notification locale.
 * Renvoie le nombre de nouveaux arrêts.
 */
export async function checkForNewDecisions(opts: { notify: boolean }): Promise<number> {
  const settings = await getSettings();
  const last = await getLastCheck();
  // Première exécution : on regarde les 7 derniers jours sans notifier (initialisation).
  const since = last ?? new Date(Date.now() - 7 * 86400000).toISOString();
  const startedAt = new Date().toISOString();

  const decisions = await fetchAddedSince(since, settings.notifyFilters);
  const seen = await getSeenIds();
  const fresh = decisions.filter((d) => !seen.has(d.id));

  await addSeenIds(decisions.map((d) => d.id));
  await setLastCheck(startedAt);

  if (opts.notify && last && fresh.length > 0 && settings.notificationsEnabled) {
    const first = fresh[0];
    await Notifications.scheduleNotificationAsync({
      content: {
        title:
          fresh.length === 1
            ? 'Nouvel arrêt de la chambre sociale'
            : `${fresh.length} nouveaux arrêts de la chambre sociale`,
        body: [formatDate(first.decision_date), pourvoi(first), first.summary?.slice(0, 140)]
          .filter(Boolean)
          .join(' - '),
        data: { id: fresh.length === 1 ? first.id : null },
      },
      trigger: null,
    });
  }
  return fresh.length;
}

// La tâche doit être définie au niveau du module (hors composant).
TaskManager.defineTask(CHECK_TASK, async () => {
  try {
    await checkForNewDecisions({ notify: true });
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function requestNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Nouveaux arrêts',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const req = await Notifications.requestPermissionsAsync();
  return req.granted;
}

export async function enableBackgroundCheck(): Promise<void> {
  if (DEMO_MODE) return;
  const status = await BackgroundTask.getStatusAsync();
  if (status !== BackgroundTask.BackgroundTaskStatus.Available) return;
  const registered = await TaskManager.isTaskRegisteredAsync(CHECK_TASK);
  if (!registered) {
    await BackgroundTask.registerTaskAsync(CHECK_TASK, {
      minimumInterval: BACKGROUND_INTERVAL_MINUTES,
    });
  }
}

export async function disableBackgroundCheck(): Promise<void> {
  if (await TaskManager.isTaskRegisteredAsync(CHECK_TASK)) {
    await BackgroundTask.unregisterTaskAsync(CHECK_TASK);
  }
}
