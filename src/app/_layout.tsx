import * as Notifications from 'expo-notifications';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import '../lib/background'; // enregistre la tâche de fond au démarrage
import { useTheme } from '../lib/theme';

/** Ouverture d'une notification : on va directement sur l'arrêt s'il est unique (iOS/Android). */
function NotificationRouter() {
  const response = Notifications.useLastNotificationResponse();
  useEffect(() => {
    const id = response?.notification.request.content.data?.id;
    if (typeof id === 'string') router.push({ pathname: '/decision/[id]', params: { id } });
  }, [response]);
  return null;
}

export default function RootLayout() {
  const t = useTheme();
  return (
    <>
      {Platform.OS !== 'web' && <NotificationRouter />}
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: t.bg },
          headerTintColor: t.accent,
          headerTitleStyle: { color: t.text },
          contentStyle: { backgroundColor: t.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="decision/[id]" options={{ title: 'Arrêt', headerBackTitle: 'Retour' }} />
      </Stack>
    </>
  );
}
