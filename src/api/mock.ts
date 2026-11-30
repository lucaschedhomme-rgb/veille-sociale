import type { Decision } from './types';

/**
 * Jeu de données hors ligne (mode démo, sans clé PISTE) : les 5 derniers arrêts de la
 * chambre sociale diffusés sur Légifrance, relevés le 30/11/2026. Sommaires reproduits
 * tels que publiés ; texte intégral consultable via le lien Légifrance.
 */
export const SNAPSHOT_DATE = '2026-11-30';

const lf = (id: string) => `https://www.legifrance.gouv.fr/juri/id/${id}`;

export const DEMO_DECISIONS: Decision[] = [
  {
    id: 'JURITEXT000055128033',
    url: lf('JURITEXT000055128033'),
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '25-11.390',
    formation: 'FS-B+R',
    publication: ['b', 'r'],
    decision_date: '2026-11-18',
    solution: 'annulation',
    themes: [
      'Santé et sécurité',
      'Obligation de sécurité',
      "Préjudice d'anxiété",
      'Prescription décennale (art. 2226 C. civ.)',
    ],
    visa: [{ title: 'Articles L. 1471-1 du code du travail et 2226, alinéa 1, du code civil' }],
    summary:
      "Le préjudice d'anxiété résultant de la crainte d'une atteinte à l'intégrité physique provoquée par un risque élevé de développer une pathologie grave liée à l'exposition à un produit ou une substance toxique ou nocive est un préjudice consécutif à un dommage corporel. Par conséquent, l'action de droit commun en réparation d'un tel préjudice d'anxiété se prescrit dans le délai de dix ans à compter de la consolidation du dommage prévu à l'article 2226 du code civil. Lorsqu'est seul éprouvé un préjudice d'anxiété résultant de l'exposition à un produit ou une substance toxique ou nocive présentant un risque élevé de développer une pathologie grave, le dommage peut être considéré comme consolidé à compter de la date à laquelle la victime a connaissance de l'exposition, de celui qui doit en répondre et des risques encourus ; le point de départ du délai de prescription ne peut être antérieur à la date de la fin de l'exposition",
  },
  {
    id: 'JURITEXT000055128036',
    url: lf('JURITEXT000055128036'),
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '25-17.586',
    formation: 'FS-B',
    publication: ['b'],
    decision_date: '2026-11-18',
    solution: 'cassation_partielle',
    themes: ['Travail temporaire', 'CDI intérimaire', 'Application de la loi dans le temps'],
    visa: [
      {
        title:
          "Article 2 du code civil ; article 56 de la loi n° 2015-994 du 17 août 2015 ; article 116, I et II, de la loi n° 2018-771 du 5 septembre 2018",
      },
    ],
    summary:
      "Il résulte des articles 2 du code civil, 56 de la loi n° 2015-994 du 17 août 2015 relative au dialogue social et à l'emploi et 116, I et II, de la loi n° 2018-771 du 5 septembre 2018 pour la liberté de choisir son avenir professionnel que le régime du contrat de travail à durée indéterminée intérimaire n'est pas applicable à un contrat de travail conclu avant le 6 mars 2014",
  },
  {
    id: 'JURITEXT000055128039',
    url: lf('JURITEXT000055128039'),
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '24-18.263',
    formation: 'FS-B',
    publication: ['b'],
    decision_date: '2026-11-18',
    solution: 'cassation_partielle',
    themes: ['Durée du travail', 'Forfait en jours', 'Délégation de pouvoirs'],
    visa: [
      {
        title:
          'Articles L. 3121-60, L. 3121-65, I, du code du travail ; article 12, III, de la loi n° 2016-1088 du 8 août 2016',
      },
    ],
    summary:
      "1) Pour la période antérieure au 10 août 2016, date d'entrée en vigueur de l'article 12, III, de la loi n° 2016-1088 du 8 août 2016, lorsque les stipulations de l'accord collectif qui en est le support ne permettent pas à l'employeur de remédier en temps utile à une charge de travail éventuellement incompatible avec une durée raisonnable et ne sont pas de nature à garantir que l'amplitude et la charge de travail restent raisonnables et assurent une bonne répartition, dans le temps, du travail de l'intéressé, et, donc, à assurer la protection de la sécurité et de la santé du salarié, la convention de forfait en jours est nulle. 2) Pour la période postérieure au 10 août 2016, aux termes de l'article 12, III, de la loi n° 2016-1088 du 8 août 2016, l'exécution d'une convention individuelle de forfait en jours conclue sur le fondement d'une convention ou d'un accord de branche ou d'un accord d'entreprise ou d'établissement qui, à la date de publication de cette loi, n'est pas conforme aux 1° à 3° du II de l'article L. 3121-64 du code du travail peut être poursuivie, sous réserve que l'employeur respecte l'article L. 3121-65 du même code. Sous ces mêmes réserves, l'accord collectif précité peut également servir de fondement à la conclusion de nouvelles conventions individuelles de forfait. Aux termes de l'article L. 3121-60 du code du travail, dont les dispositions sont d'ordre public, l'employeur s'assure régulièrement que la charge de travail du salarié est raisonnable et permet une bonne répartition dans le temps de son travail. En cas de manquement de l'employeur à l'une des obligations prévues par l'article L. 3121-65 du code du travail, l'employeur ne peut pas se prévaloir du régime dérogatoire institué par ce texte et la convention individuelle de forfait en jours conclue, alors que l'accord collectif ouvrant le recours au forfait en jours ne répond pas aux exigences de l'article L. 3121-64, II, 1° et 2°, est nulle. Viole la loi une cour d'appel qui, par des motifs impropres tirés des attributions et des responsabilités confiées au salarié ainsi que de la délégation de pouvoirs dont il était investi, rejette la demande en nullité de la convention de forfait en jours formée par le salarié alors qu'il lui appartenait vérifier que l'employeur avait effectivement mis en oeuvre les garanties prévues à l'article L. 3121-65 du code du travail et avait, en application de l'article L. 3121-60 du même code, exécuté son obligation de s'assurer régulièrement que la charge de travail de l'intéressé était raisonnable et permettait une bonne répartition dans le temps de son travail",
  },
  {
    id: 'JURITEXT000055128042',
    url: lf('JURITEXT000055128042'),
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '25-14.595',
    formation: 'FS-B',
    publication: ['b'],
    decision_date: '2026-11-18',
    solution: 'rejet',
    themes: ['Durée du travail', 'Travail dissimulé', 'Bulletin de paie'],
    visa: [{ title: 'Article L. 8221-5 du code du travail' }],
    summary:
      "En application de l'article L. 8221-5 du code du travail, la mention sur un bulletin de paie, ou un document équivalent défini par voie réglementaire, d'un nombre d'heures de travail inférieur à celui réellement accompli, si cette mention ne résulte pas d'une convention ou d'un accord collectif d'aménagement du temps de travail conclu en application du titre II du livre Ier de la troisième partie du code du travail, s'apprécie à la date à laquelle le bulletin de paie ou le document équivalent aurait dû être délivré, peu important toute régularisation ultérieure",
  },
  {
    id: 'JURITEXT000055128044',
    url: lf('JURITEXT000055128044'),
    jurisdiction: 'cc',
    chamber: 'soc',
    number: '25-15.641',
    formation: 'FS-B',
    publication: ['b'],
    decision_date: '2026-11-18',
    solution: 'cassation_partielle',
    themes: ['Durée du travail', 'Forfait en jours', 'Accord collectif'],
    visa: [
      {
        title:
          "Alinéa 11 du préambule de la Constitution de 1946 ; article 151 TFUE ; article L. 3121-39 du code du travail (rédaction loi n° 2008-789) ; directive 2003/88/CE ; article 31 de la Charte des droits fondamentaux de l'UE",
      },
    ],
    summary:
      "Toute convention de forfait en jours doit être prévue par un accord collectif dont les stipulations assurent la garantie du respect de durées raisonnables de travail ainsi que des repos, journaliers et hebdomadaires. Aux termes de l'article 12, III, de la loi n° 2016-1088 du 8 août 2016, l'exécution d'une convention individuelle de forfait en jours conclue sur le fondement d'une convention ou d'un accord de branche ou d'un accord d'entreprise ou d'établissement qui, à la date de publication de cette loi, n'est pas conforme aux 1° à 3° du II de l'article L. 3121-64 du code du travail peut être poursuivie, sous réserve que l'employeur respecte l'article L. 3121-65 du même code. Sous ces mêmes réserves, l'accord collectif précité peut également servir de fondement à la conclusion de nouvelles conventions individuelles de forfait. Lorsque l'employeur, lequel doit conformément aux dispositions d'ordre public de l'article L. 3121-60 du code du travail s'assurer régulièrement que la charge de travail du salarié est raisonnable et permet une bonne répartition dans le temps de son travail, met en oeuvre, en application de l'article L. 3121-65 du code du travail, un dispositif qui, sans se substituer à l'accord collectif, permet d'en pallier les insuffisances, la conformité de cet accord aux 1° à 3° du II de l'article L. 3121-64 du code du travail doit être préalablement vérifiée",
  },
];
