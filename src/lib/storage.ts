import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Decision, Filters } from '../api/types';
import { DEFAULT_FILTERS } from '../api/types';

const K = {
  favorites: 'veille:favorites',
  seen: 'veille:seenIds',
  lastCheck: 'veille:lastCheck',
  settings: 'veille:settings',
};

export type Settings = {
  notificationsEnabled: boolean;
  /** Filtres appliqués aux notifications (ex. uniquement Bulletin). */
  notifyFilters: Filters;
};

export const DEFAULT_SETTINGS: Settings = {
  notificationsEnabled: false,
  notifyFilters: { ...DEFAULT_FILTERS, bulletinOnly: false },
};

async function readJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/* Favoris : on stocke l'arrêt sans son texte intégral pour limiter le volume. */
export type Favorite = Omit<Decision, 'text'> & { savedAt: string };

export async function getFavorites(): Promise<Favorite[]> {
  return readJson<Favorite[]>(K.favorites, []);
}

export async function isFavorite(id: string): Promise<boolean> {
  return (await getFavorites()).some((f) => f.id === id);
}

export async function toggleFavorite(d: Decision): Promise<boolean> {
  const favs = await getFavorites();
  const exists = favs.some((f) => f.id === d.id);
  const { text: _text, highlights: _h, ...light } = d;
  const next = exists
    ? favs.filter((f) => f.id !== d.id)
    : [{ ...light, savedAt: new Date().toISOString() }, ...favs];
  await AsyncStorage.setItem(K.favorites, JSON.stringify(next));
  return !exists;
}

/* Suivi des arrêts déjà vus, pour ne notifier que les nouveaux. */
export async function getSeenIds(): Promise<Set<string>> {
  return new Set(await readJson<string[]>(K.seen, []));
}

export async function addSeenIds(ids: string[]): Promise<void> {
  const seen = await getSeenIds();
  ids.forEach((id) => seen.add(id));
  // On garde les 2 000 derniers identifiants.
  const arr = Array.from(seen).slice(-2000);
  await AsyncStorage.setItem(K.seen, JSON.stringify(arr));
}

export async function getLastCheck(): Promise<string | null> {
  return AsyncStorage.getItem(K.lastCheck);
}

export async function setLastCheck(iso: string): Promise<void> {
  await AsyncStorage.setItem(K.lastCheck, iso);
}

export async function getSettings(): Promise<Settings> {
  return { ...DEFAULT_SETTINGS, ...(await readJson<Partial<Settings>>(K.settings, {})) };
}

export async function saveSettings(s: Settings): Promise<void> {
  await AsyncStorage.setItem(K.settings, JSON.stringify(s));
}
