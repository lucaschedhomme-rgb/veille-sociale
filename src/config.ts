/**
 * Configuration de l'accès à l'API Judilibre (Cour de cassation), diffusée via PISTE.
 *
 * HYPOTHÈSES (à valider) :
 * - L'application PISTE est créée en mode "API Key" : la clé est envoyée dans l'en-tête `KeyId`.
 * - Les variables EXPO_PUBLIC_* sont intégrées au bundle de l'application : la clé est donc
 *   lisible par quiconque inspecte l'app. Acceptable pour un usage personnel ; pour une diffusion
 *   plus large, passer par un petit serveur relais (EXPO_PUBLIC_JUDILIBRE_BASE_URL pointant vers
 *   ce relais, qui ajoute lui-même la clé).
 * - Sans clé, l'application fonctionne en mode démo avec des exemples fictifs.
 */
export const JUDILIBRE_BASE_URL =
  process.env.EXPO_PUBLIC_JUDILIBRE_BASE_URL ??
  'https://api.piste.gouv.fr/cassation/judilibre/v1.0';

export const JUDILIBRE_SANDBOX_URL =
  'https://sandbox-api.piste.gouv.fr/cassation/judilibre/v1.0';

export const JUDILIBRE_KEY = process.env.EXPO_PUBLIC_JUDILIBRE_KEY ?? '';

export const DEMO_MODE =
  process.env.EXPO_PUBLIC_DEMO === '1' ||
  (!JUDILIBRE_KEY && !process.env.EXPO_PUBLIC_JUDILIBRE_BASE_URL);

/** Profondeur du fil "Derniers arrêts" (en jours). */
export const FEED_DAYS = 90;

/** Nombre d'arrêts par page. */
export const PAGE_SIZE = 20;

/**
 * Intervalle minimal demandé au système pour la vérification en arrière-plan (minutes).
 * iOS décide seul du moment réel d'exécution (souvent la nuit ou en charge) : il s'agit
 * d'un minimum, pas d'une garantie. Minimum technique : 15 minutes.
 */
export const BACKGROUND_INTERVAL_MINUTES = 6 * 60;
