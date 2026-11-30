import { DEMO_MODE, FEED_DAYS, JUDILIBRE_BASE_URL, JUDILIBRE_KEY, PAGE_SIZE } from '../config';
import { isoDaysAgo, matchesTheme } from '../lib/format';
import { DEMO_DECISIONS } from './mock';
import type { Decision, Filters, Page } from './types';

/**
 * Client Judilibre (API publique de la Cour de cassation, via PISTE).
 *
 * Points d'accès utilisés :
 * - GET /export   : flux des décisions par date (pas de mot-clé requis), utilisé pour le fil
 *                   et pour la détection des nouveaux arrêts.
 * - GET /search   : recherche plein texte.
 * - GET /decision : décision complète (texte intégral).
 *
 * Filtres communs : jurisdiction=cc (Cour de cassation), chamber=soc (chambre sociale).
 */

type Params = Record<string, string | number | string[] | undefined>;

export class JudilibreError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

async function get<T>(path: string, params: Params): Promise<T> {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    if (Array.isArray(v)) v.forEach((x) => qs.append(k, x));
    else qs.append(k, String(v));
  }
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (JUDILIBRE_KEY) headers.KeyId = JUDILIBRE_KEY;

  const res = await fetch(`${JUDILIBRE_BASE_URL}${path}?${qs.toString()}`, { headers });
  if (!res.ok) {
    const hint =
      res.status === 401 || res.status === 403
        ? 'Clé PISTE absente, invalide ou non abonnée à Judilibre.'
        : res.status === 429
          ? 'Quota PISTE dépassé, réessayez plus tard.'
          : `Erreur Judilibre (${res.status}).`;
    throw new JudilibreError(hint, res.status);
  }
  return (await res.json()) as T;
}

const BASE = { jurisdiction: 'cc', chamber: 'soc' };

function publicationParam(f: Filters): string[] | undefined {
  return f.bulletinOnly ? ['b'] : undefined;
}

type ExportResponse = { total: number; results: Decision[]; next_batch?: string | null };
type SearchResponse = { total: number; results: Decision[]; next_page?: string | null };

function demoPage(filters: Filters, query?: string): Page<Decision> {
  const q = query?.trim().toLowerCase();
  const results = DEMO_DECISIONS.filter(
    (d) =>
      (!filters.bulletinOnly || d.publication?.includes('b')) &&
      matchesTheme(d, filters.theme) &&
      (!q || `${d.summary} ${d.text} ${d.themes?.join(' ')}`.toLowerCase().includes(q)),
  );
  return { results, total: results.length, hasMore: false };
}

/** Derniers arrêts de la chambre sociale, du plus récent au plus ancien. */
export async function fetchLatest(filters: Filters, page = 0): Promise<Page<Decision>> {
  if (DEMO_MODE) return demoPage(filters);
  const data = await get<ExportResponse>('/export', {
    ...BASE,
    publication: publicationParam(filters),
    date_start: isoDaysAgo(FEED_DAYS),
    order: 'desc',
    batch: page,
    batch_size: PAGE_SIZE,
  });
  const results = data.results.filter((d) => matchesTheme(d, filters.theme));
  return {
    results,
    total: data.total,
    hasMore: (page + 1) * PAGE_SIZE < data.total,
  };
}

/** Recherche plein texte limitée à la chambre sociale, triée par date. */
export async function searchDecisions(
  query: string,
  filters: Filters,
  page = 0,
): Promise<Page<Decision>> {
  if (DEMO_MODE) return demoPage(filters, query);
  const data = await get<SearchResponse>('/search', {
    ...BASE,
    query,
    publication: publicationParam(filters),
    sort: 'date',
    order: 'desc',
    page,
    page_size: PAGE_SIZE,
  });
  const results = data.results.filter((d) => matchesTheme(d, filters.theme));
  return { results, total: data.total, hasMore: !!data.next_page };
}

/** Décision complète. */
export async function fetchDecision(id: string): Promise<Decision> {
  if (DEMO_MODE) {
    const d = DEMO_DECISIONS.find((x) => x.id === id);
    if (!d) throw new JudilibreError('Décision introuvable.');
    return d;
  }
  return get<Decision>('/decision', { id, resolve_references: 'true' });
}

/**
 * Décisions intégrées dans Judilibre depuis une date donnée (date de mise en ligne,
 * et non date de l'arrêt : un arrêt peut être diffusé plusieurs jours après son prononcé).
 */
export async function fetchAddedSince(sinceIso: string, filters: Filters): Promise<Decision[]> {
  if (DEMO_MODE) return [];
  const data = await get<ExportResponse>('/export', {
    ...BASE,
    publication: publicationParam(filters),
    date_start: sinceIso.slice(0, 10),
    date_type: 'creation',
    order: 'desc',
    batch: 0,
    batch_size: 100,
  });
  return data.results.filter((d) => matchesTheme(d, filters.theme));
}
