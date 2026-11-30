/** Sous-ensemble des champs renvoyés par Judilibre pour une décision. */
export type Decision = {
  id: string;
  jurisdiction?: string;
  chamber?: string;
  number?: string;
  numbers?: string[];
  ecli?: string;
  formation?: string;
  publication?: string[];
  decision_date?: string;
  update_date?: string;
  solution?: string;
  summary?: string;
  themes?: string[];
  text?: string;
  visa?: { title?: string }[];
  /** Présent uniquement dans les résultats de /search. */
  highlights?: Record<string, string[]>;
  demo?: boolean;
  /** Point jugé en une ligne (rédactionnel, hors Judilibre). */
  headline?: string;
  /** Résumé rédigé à partir du texte de l'arrêt (hors Judilibre). */
  digest?: { faits: string; question: string; solution: string; portee: string };
  /** Lien vers la décision (Légifrance) pour les données hors ligne. */
  url?: string;
};

export type Page<T> = {
  results: T[];
  total: number;
  hasMore: boolean;
};

export type Filters = {
  /** Uniquement les arrêts publiés au Bulletin. */
  bulletinOnly: boolean;
  /** Filtre par thème (comparaison sur le champ `themes`). */
  theme: string | null;
};

export const DEFAULT_FILTERS: Filters = { bulletinOnly: false, theme: null };
