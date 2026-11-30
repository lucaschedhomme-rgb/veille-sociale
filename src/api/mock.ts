import type { Decision } from './types';

/**
 * Jeu de données hors ligne (mode démo, sans clé PISTE) : les 5 derniers arrêts de la
 * chambre sociale diffusés sur Légifrance, relevés le 30/11/2026. Les sommaires (`summary`)
 * sont reproduits tels que publiés. Les champs `headline` et `digest` sont un résumé rédigé
 * à partir du texte intégral de chaque arrêt, à vérifier avant tout usage client.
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
    headline: "Préjudice d'anxiété : la prescription passe de deux à dix ans",
    digest: {
          "faits": "Un salarié a travaillé de 1968 à 2014 sur le site sidérurgique de Gandrange, exposé à l'amiante. Il saisit le conseil de prud'hommes le 22 juin 2021 au titre du préjudice d'anxiété. La cour d'appel de Metz déclare l'action prescrite en appliquant la prescription de deux ans de l'article L. 1471-1 du code du travail.",
          "question": "Quel délai de prescription s'applique à l'action en réparation du préjudice d'anxiété lié à l'exposition à une substance toxique ?",
          "solution": "Annulation. Alignée sur la chambre mixte (29 mai 2026, n° 24-17.384), la chambre sociale juge que ce préjudice est consécutif à un dommage corporel : l'action se prescrit par dix ans à compter de la consolidation (art. 2226 C. civ.). La consolidation est acquise quand la victime connaît l'exposition, le responsable et les risques, et le délai ne peut courir avant la fin de l'exposition. L'action engagée en 2021, moins de dix ans après la fin de l'exposition en 2014, n'était pas prescrite.",
          "portee": "Fin de la prescription biennale retenue jusqu'ici (Soc., 12 nov. 2020, n° 19-18.490, cité par l'arrêt). Pour l'employeur, le risque contentieux court désormais jusqu'à dix ans après la fin de l'exposition, et la solution vise toute substance toxique ou nocive, pas seulement l'amiante. Il faut conserver la traçabilité des expositions et la preuve de leur fin, par exemple un désamiantage : faute de justification, la cour d'appel avait retenu une exposition jusqu'au départ du salarié."
    },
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
    headline: "CDI intérimaire : inapplicable à un contrat conclu avant le 6 mars 2014",
    digest: {
          "faits": "Une infirmière de bloc opératoire est engagée le 2 janvier 2014 par une entreprise de travail temporaire, par un contrat présenté comme un CDI intérimaire. Licenciée en 2020, elle réclame des heures complémentaires et un rappel de salaire à temps complet. La cour d'appel d'Aix-en-Provence juge le contrat conforme aux articles L. 1251-58-1 et suivants du code du travail.",
          "question": "Le régime du CDI intérimaire peut-il régir un contrat conclu avant l'extension de l'accord du 10 juillet 2013 et avant la loi du 5 septembre 2018 ?",
          "solution": "Cassation partielle. La loi ne dispose que pour l'avenir (art. 2 C. civ.). La loi de 2018 ne présume conformes que les CDI intérimaires conclus entre le 6 mars 2014 et le 19 août 2015 : le régime n'est donc pas applicable à un contrat conclu avant le 6 mars 2014. La cassation s'étend aux chefs requalifiant les contrats de mission de 2020 et rejetant l'indemnité de requalification.",
          "portee": "Pour les entreprises de travail temporaire : les CDI dits intérimaires signés avant le 6 mars 2014 ne bénéficient pas du régime dérogatoire. Ils exposent à des demandes fondées sur le droit commun du contrat de travail (ici, durée du travail et temps partiel). Il faut auditer les contrats anciens encore en cours ou récemment rompus."
    },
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
    headline: "Forfait en jours : la délégation de pouvoirs au salarié n'exonère pas l'employeur",
    digest: {
          "faits": "Un directeur de site et directeur administratif et financier, engagé en 2014 en forfait en jours sur la base d'accords de 2000 et 2006, est licencié en 2018. Il demande la nullité du forfait et des heures supplémentaires. La cour d'appel de Colmar valide le forfait : titulaire d'une délégation de pouvoirs et chargé du respect des obligations sociales, il ne pouvait invoquer des manquements relevant de ses propres attributions.",
          "question": "L'employeur peut-il opposer au salarié sa délégation de pouvoirs pour échapper aux garanties du forfait en jours ?",
          "solution": "Cassation partielle. Avant le 10 août 2016, les accords, insuffisants, rendaient le forfait nul (moyen relevé d'office). Après cette date, l'accord ne répondant pas à l'article L. 3121-64, II, 1° et 2°, l'employeur devait avoir effectivement mis en oeuvre les garanties de l'article L. 3121-65 et contrôlé la charge de travail (art. L. 3121-60, d'ordre public). La délégation de pouvoirs est un motif impropre à écarter la nullité.",
          "portee": "Une délégation de pouvoirs à un DAF, DRH ou directeur de site ne protège pas l'employeur pour le forfait du délégataire lui-même. Le suivi de la charge de travail, le document de contrôle et l'entretien annuel de ces cadres doivent être organisés et tracés par leur hiérarchie. À lire avec l'arrêt n° 25-15.641 du même jour."
    },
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
    headline: "Travail dissimulé : une régularisation tardive des heures ne l'efface pas",
    digest: {
          "faits": "Une assistante principale accomplit 546,25 heures supplémentaires en 2018 et jusqu'en octobre 2019, non mentionnées sur ses bulletins de paie. L'employeur les porte ensuite sur les bulletins des mois où elle est en arrêt maladie, ce qui lui évite de payer les majorations. La cour d'appel de Besançon le condamne à l'indemnité forfaitaire pour travail dissimulé.",
          "question": "La mention ultérieure des heures sur des bulletins de paie fait-elle disparaître l'élément matériel du travail dissimulé (art. L. 8221-5, 2°) ?",
          "solution": "Rejet. La mention d'un nombre d'heures inférieur à celui réellement accompli s'apprécie à la date à laquelle le bulletin aurait dû être délivré, peu important toute régularisation ultérieure. L'intention est caractérisée par l'imputation des heures sur les mois d'arrêt maladie pour éviter les majorations.",
          "portee": "Régulariser après coup ne purge pas le risque. Les heures supplémentaires doivent figurer, avec leurs majorations, sur le bulletin du mois où elles sont accomplies. Il ne faut jamais les reporter ni les lisser sur des périodes d'absence : la manoeuvre sert elle-même de preuve de l'intention."
    },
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
    headline: "Forfait en jours : vérifier d'abord l'accord collectif, même si le suivi est réel",
    digest: {
          "faits": "Une déléguée à la protection des données, engagée en 2019 en forfait en jours sur la base d'un accord d'entreprise de 2011, prend acte de la rupture et réclame des heures supplémentaires. La cour d'appel de Versailles la déboute, relevant que le suivi de son temps et de sa charge de travail avait été effectué, et même au-delà de l'accord.",
          "question": "Un suivi effectif de la charge de travail suffit-il à valider le forfait lorsque l'accord collectif est insuffisant ?",
          "solution": "Cassation partielle (moyen relevé d'office). Le juge doit d'abord vérifier la conformité de l'accord aux 1° à 3° du II de l'article L. 3121-64. Un dispositif de l'employeur ne peut que pallier les insuffisances de l'accord, dans le cadre de l'article L. 3121-65. L'accord de 2011, qui ne permettait pas de remédier en temps utile à une charge excessive, rendait le forfait nul, sous réserve de l'article 12 de la loi du 8 août 2016.",
          "portee": "Un bon suivi en pratique ne sauve pas à lui seul un forfait adossé à un accord lacunaire. Il faut auditer les accords de forfait en jours antérieurs à 2016 et, à défaut de conformité, appliquer formellement et documenter les trois garanties de l'article L. 3121-65 (document de contrôle, contrôle de la charge et des repos, entretien annuel) ou renégocier l'accord."
    },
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
