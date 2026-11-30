import type { Decision } from '../api/types';

const PUBLICATION_LABELS: Record<string, string> = {
  b: 'Bulletin',
  r: 'Rapport',
  l: 'Lettre de chambre',
  c: 'Communiqué',
  n: 'Non publié',
};

export function publicationLabels(d: Decision): string[] {
  return (d.publication ?? []).map((p) => PUBLICATION_LABELS[p] ?? p);
}

export function isBulletin(d: Decision): boolean {
  return (d.publication ?? []).includes('b');
}

const SOLUTION_LABELS: Record<string, string> = {
  cassation: 'Cassation',
  cassation_partielle: 'Cassation partielle',
  rejet: 'Rejet',
  irrecevabilite: 'Irrecevabilité',
  non_lieu_a_statuer: 'Non-lieu à statuer',
  qpc: 'QPC',
  avis: 'Avis',
  annulation: 'Annulation',
  desistement: 'Désistement',
  renvoi: 'Renvoi',
  other: 'Autre',
};

export function solutionLabel(d: Decision): string {
  if (!d.solution) return '';
  const key = d.solution.toLowerCase();
  return SOLUTION_LABELS[key] ?? d.solution.charAt(0).toUpperCase() + d.solution.slice(1);
}

export function formatDate(iso?: string): string {
  if (!iso) return '';
  const [y, m, day] = iso.slice(0, 10).split('-');
  return day && m && y ? `${day}/${m}/${y}` : iso;
}

export function pourvoi(d: Decision): string {
  const nums = d.numbers?.length ? d.numbers : d.number ? [d.number] : [];
  return nums.length ? `n° ${nums.join(', ')}` : '';
}

export function isoDaysAgo(days: number): string {
  const dt = new Date(Date.now() - days * 24 * 3600 * 1000);
  return dt.toISOString().slice(0, 10);
}

export function courDeCassationUrl(d: Decision): string {
  return d.url ?? `https://www.courdecassation.fr/decision/${d.id}`;
}

/** Thèmes proposés en filtre rapide (le filtrage compare ces libellés au champ `themes`). */
export const QUICK_THEMES = [
  'Contrat de travail',
  'Licenciement',
  'Durée du travail',
  'Salaire',
  'Représentation des salariés',
  'Statut collectif',
  'Santé et sécurité',
  'Discrimination',
  'Harcèlement',
  'Procédure prud’homale',
];

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, ' ');
}

export function matchesTheme(d: Decision, theme: string | null): boolean {
  if (!theme) return true;
  const t = normalize(theme);
  const haystack = normalize([...(d.themes ?? []), d.summary ?? ''].join(' '));
  return haystack.includes(t);
}
