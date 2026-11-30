import type { Decision } from './types';

/**
 * EXEMPLES FICTIFS pour le mode démo (aucune clé PISTE configurée).
 * Ces décisions n'existent pas : numéros, dates et contenus sont inventés
 * uniquement pour illustrer l'interface.
 */
const today = new Date();
const daysAgo = (n: number) =>
  new Date(today.getTime() - n * 86400000).toISOString().slice(0, 10);

export const DEMO_DECISIONS: Decision[] = [
  {
    id: 'demo-1',
    demo: true,
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '00-00.001',
    formation: 'fs',
    publication: ['b'],
    decision_date: daysAgo(3),
    solution: 'cassation',
    themes: ['Contrat de travail, rupture', 'Licenciement', 'Cause réelle et sérieuse'],
    summary:
      'EXEMPLE FICTIF. Sommaire de démonstration : illustration de l’affichage d’un arrêt publié au Bulletin portant sur la rupture du contrat de travail.',
    text:
      'EXEMPLE FICTIF - texte de démonstration.\n\nLA COUR DE CASSATION, CHAMBRE SOCIALE, a rendu l’arrêt suivant :\n\n[Faits et procédure]\n\n[Examen du moyen]\n\nPAR CES MOTIFS, la Cour : CASSE ET ANNULE...',
  },
  {
    id: 'demo-2',
    demo: true,
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '00-00.002',
    formation: 'f',
    publication: ['n'],
    decision_date: daysAgo(5),
    solution: 'rejet',
    themes: ['Durée du travail', 'Heures supplémentaires'],
    summary: 'EXEMPLE FICTIF. Arrêt non publié de démonstration sur la durée du travail.',
    text: 'EXEMPLE FICTIF - texte de démonstration.\n\nREJETTE le pourvoi.',
  },
  {
    id: 'demo-3',
    demo: true,
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '00-00.003',
    formation: 'fp',
    publication: ['b', 'r'],
    decision_date: daysAgo(8),
    solution: 'cassation_partielle',
    themes: ['Représentation des salariés', 'Comité social et économique'],
    summary:
      'EXEMPLE FICTIF. Sommaire de démonstration relatif aux institutions représentatives du personnel.',
    text: 'EXEMPLE FICTIF - texte de démonstration.\n\nCASSE ET ANNULE, mais seulement en ce que...',
  },
  {
    id: 'demo-4',
    demo: true,
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '00-00.004',
    formation: 'f',
    publication: ['b'],
    decision_date: daysAgo(12),
    solution: 'rejet',
    themes: ['Harcèlement', 'Santé et sécurité au travail'],
    summary: 'EXEMPLE FICTIF. Sommaire de démonstration en matière de harcèlement moral.',
    text: 'EXEMPLE FICTIF - texte de démonstration.\n\nREJETTE le pourvoi.',
  },
];
