# Veille Sociale

Application mobile Expo (iPhone et Android) de veille sur les nouveaux arrêts de la **chambre sociale de la Cour de cassation**, alimentée par l'API publique **Judilibre** (diffusée via PISTE).

## Fonctionnalités (V1)

| Écran | Contenu |
|---|---|
| **Fil** | Arrêts de la chambre sociale des 90 derniers jours, du plus récent au plus ancien : date, n° de pourvoi, solution, publication (Bulletin, Rapport, Lettre de chambre). Tirer pour rafraîchir, défilement infini. |
| **Recherche** | Recherche plein texte (mots-clés, article, n° de pourvoi) limitée à la chambre sociale, triée par date. |
| **Filtres** | « Publiés au Bulletin » et thèmes rapides (licenciement, durée du travail, CSE, harcèlement…), sur le fil et la recherche. |
| **Détail** | Thèmes, sommaire, visa, texte intégral sélectionnable, partage de la référence, lien vers courdecassation.fr, ajout aux favoris. |
| **Favoris** | Arrêts conservés sur le téléphone. |
| **Réglages** | Notifications des nouveaux arrêts (option « Bulletin uniquement »), bouton « Vérifier maintenant », source des données. |

Sans clé PISTE, l'app démarre en **mode démo** avec 4 exemples **fictifs**, clairement signalés.

## Mise en route

```bash
npm install
cp .env.example .env        # puis renseigner EXPO_PUBLIC_JUDILIBRE_KEY
npx expo start              # aperçu rapide (Expo Go ou navigateur)
```

Pour les notifications en arrière-plan sur iPhone, il faut un **build de développement** (Expo Go ne les prend pas en charge) :

```bash
npx eas-cli@latest build --profile development --platform ios
```

Un compte Apple Developer (99 €/an) est nécessaire pour installer l'app sur un iPhone hors Expo Go.

### Obtenir la clé PISTE

1. Créer un compte sur piste.gouv.fr.
2. Accepter les CGU de l'API **Judilibre** (production, et éventuellement bac à sable).
3. Créer une application, l'abonner à Judilibre, et récupérer la **clé d'API** (mode « API Key »).

## Hypothèses à valider

1. **Authentification** : la clé est envoyée dans l'en-tête `KeyId` (mode « API Key » de PISTE). Si votre application PISTE est en OAuth (client id / secret), il faudra un serveur relais qui obtient le jeton.
2. **Sécurité de la clé** : les variables `EXPO_PUBLIC_*` sont intégrées dans l'app. Acceptable pour un usage personnel ; pour diffuser l'app (clients, cabinet), passer par un serveur relais qui détient la clé (`EXPO_PUBLIC_JUDILIBRE_BASE_URL` pointe alors vers ce relais).
3. **Points d'accès Judilibre** : `/export` (flux par date, fil et détection des nouveautés), `/search` (recherche), `/decision` (texte intégral), filtrés par `jurisdiction=cc` et `chamber=soc`. Les paramètres n'ont pas pu être testés en direct depuis l'environnement de développement (accès réseau à PISTE bloqué) : premier test à faire avec votre clé.
4. **Filtre par thème** : appliqué côté application sur le champ `themes` et le sommaire des arrêts chargés (et non par la nomenclature officielle Judilibre). Les libellés exacts sont à ajuster après un premier appel réel.
5. **Fréquence de rafraîchissement** : vérification demandée toutes les 6 h au minimum (`BACKGROUND_INTERVAL_MINUTES` dans `src/config.ts`). iOS décide seul du moment réel (souvent la nuit, téléphone en charge) : une notification peut arriver avec plusieurs heures de décalage. Pour des alertes à heure fixe, prévoir une V2 avec serveur + notifications push.
6. **Nouveautés** : un arrêt est « nouveau » quand il est mis en ligne dans Judilibre (date d'intégration), pas à sa date de prononcé. Le délai de diffusion varie.
7. **Quotas PISTE** : chaque ouverture du fil consomme un appel ; en cas de dépassement, l'app affiche « Quota PISTE dépassé ».

## Structure

```
src/
  config.ts              Clé, URL, fréquence, profondeur du fil
  api/judilibre.ts       Client Judilibre (export, search, decision)
  api/mock.ts            Exemples fictifs du mode démo
  lib/background.ts      Tâche de fond + notifications locales
  lib/storage.ts         Favoris, arrêts déjà vus, réglages
  app/(tabs)/            Fil, Recherche, Favoris, Réglages
  app/decision/[id].tsx  Détail d'un arrêt
```

## Pistes V2

- Serveur relais (clé protégée, push à heure fixe, historique partagé cabinet).
- Résumé IA de chaque arrêt et « portée pratique côté employeur ».
- Alertes par mot-clé (ex. « forfait jours », « CSE »).
- Export d'une sélection d'arrêts en note de veille Word pour les clients.
