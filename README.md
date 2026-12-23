# CODE PÉNAL IMPERIVM — Bureau pénal

Calculateur de peines et générateur de procès-verbal (239 infractions : 101 contraventions, 86 délits, 52 crimes), complété par un espace **Formation** (27 fiches avec aperçus PDF), **Révision** (104 questions corrigées et corrigés formateur prévisualisables), un espace **Quart** (service, progression, notes, modèles et pilotage d'équipe), un **compteur PV d'équipe** sur l'accueil, la **reconnexion automatique** par code mémorisé, un **journal de connexion Discord 24/7** et une **synchronisation Supabase** active, avec l'habillage « Storm » (aurore WebGL, neige, bougies, guirlande), animations rapides et respect de `prefers-reduced-motion`.

## Fonctionnalités clés

- **Accueil en 4 espaces** : la barre de catégories de l'en-tête propose `Accueil` (retour instantané à `PV + GAV`, y compris depuis une fiche, un QCM, le Quart ou le bas de page), `PV + GAV` (calculateur et dossier), `Formation` (bibliothèque de fiches), `Révision` (questionnaires corrigés) et `Quart` (poste de service et commandement). En Formation, Révision et Quart, la recherche, les filtres et le panneau dossier s'effacent pour laisser toute la place au contenu ; le raccourci `/` reste actif uniquement dans `PV + GAV`.
- **Compteur PV de l'équipe** : dès qu'un agent est connecté, l'accueil `PV + GAV` affiche une carte « PV de l'équipe » avec le total des PV archivés par l'équipe (`PN_REPORTS`, tous rôles confondus), les rôles du profil connecté et la part du code courant (« dont X par vous » ou « Aucun PV de votre code pour l'instant »). Le compteur se met à jour à chaque PV copié ou exporté, sans rechargement.
- **Formation** : 27 fiches pédagogiques (`FORM-2026-0001` à `0027`, note minimale 10/20 ou 12/20) — les 6 fiches d'intervention (tir, CQB, contrôle routier, procédure judiciaire et garde à vue, enquête judiciaire, interpellation), les 7 fiches grades et commandement (brigadier-chef et major, lieutenant, capitaine, commandant, commissaires, haute direction, gardiens de la paix et brigadiers) et les 14 fiches spécialisées (police secours, BAC, brigade motocycliste, maintien de l'ordre, RAID, brigade cynophile, police judiciaire et OPJ, police technique et scientifique, accueil et prise de plainte, violences intrafamiliales, stupéfiants, accident de la route, premiers secours, communication radio). Chaque fiche est lisible intégralement dans l'application (objectifs, théorie ou grades et fonctions, déroulé, annonces radio, exercices, erreurs éliminatoires, matériel, rôles, cas pratiques) avec lien vers le PDF d'origine et bouton « Réviser cette fiche ». Chaque carte affiche la couverture du PDF et chaque fiche ouvre une galerie de ses pages en aperçu (3 pages pour les fiches 1 à 6, 2 pages pour les fiches 7 à 27).
- **Révision** : 104 questions à choix multiples (5 questions pour les fiches 1 à 12, 2 pour la fiche 13, 3 pour les fiches 14 à 27), filtrables par fiche ou toutes ensemble. La correction officielle s'affiche immédiatement après chaque réponse, le score se met à jour (message final à 5/5), et « Recommencer » réinitialise le questionnaire. Les corrigés formateur (tableaux questions/réponses complets et PDF corrigés) sont réservés au rôle **Formateur** (ou à l'administrateur `1252`) ; pour ces profils, un aperçu de la première page du corrigé PDF est affiché avant le tableau. Les profils non formateurs ne reçoivent aucun aperçu de corrigé dans la page.
  - **Aperçus PDF et visionneuse** : 87 images WebP légères (`assets/formation/previews/`, 720 px de large) — 3 pages pour les fiches 1 à 6, 2 pages pour les fiches 7 à 27 et 1 page par corrigé. Un clic sur une couverture ou une vignette ouvre une visionneuse `<dialog>` accessible (flèches précédent/suivant, touches ←/→, Échap, clic sur le fond), adaptée au mobile avec défilement horizontal des pages.
- **Grades & rôles** : depuis « Gestion des codes → Grades & rôles », les titulaires habilités modifient l'intitulé et le corps des 17 grades, cochent les rôles **Formateur**, **OPJ**, **RAID**, **BRAVM**, « Gestion des codes », ajoutent ou suppriment des grades personnalisés et peuvent rétablir les valeurs par défaut. Chaque grade dispose aussi de **fonctionnalités** attribuables une par une : Corrigés, Gestion des codes, Consignes, Tableau d'équipe, Statistiques, Journal d'audit, Modèles d'équipe, Sauvegarde et Synchro cloud. Un grade peut ainsi publier des consignes ou voir le tableau d'équipe sans avoir tous les droits de commandement ; les grades managers et l'administration reçoivent tout par défaut. Les modifications sont enregistrées dans le navigateur (`imperivm-pn-grades-v1`) et synchronisées dans Supabase ; l'écran de connexion (« Grades reconnus »), le sélecteur de grade et les codes générés s'adaptent automatiquement. Les codes générés suivent le grade et ses rôles (renommage compris) ; supprimer un grade personnalisé révoque ses codes. Les rôles obtenus s'affichent dans l'en-tête et sur l'écran de bienvenue.

### Quart — espace joueur (8 fonctionnalités)

1. **Prise / fin de service avec minuteur live** : bouton « Prendre le service » / « Terminer le service », chronomètre en direct (HH:MM:SS), date de prise de service, cumul du temps de service, nombre de quarts et historique des 4 derniers services. Les services sont partagés via Supabase.
2. **Tableau de bord personnel** : PV archivés, total des amendes, GAV cumulée, peine cumulée, temps de service, révisions terminées et meilleur score, visites et favoris.
3. **Badges de progression** : 14 badges débloquables (premier PV, agent actif, plume prolifique, amende salée, trésor public, GAV maîtrisée, premier quiz, sans faute, assidu, premier quart, heure de service, étoile montante, mémoire vive, bibliothèque) avec barre de progression.
4. **Favoris d'infractions** : étoile ☆/★ sur chaque ligne du catalogue, compteur dans le filtre **★ Favoris** et carte « Mes favoris » dans le Quart (retrait ou ouverture directe du filtre). Stockage local par code agent.
5. **Modèles de faits** : barre de puces « Modèles de faits » au-dessus de la description des faits pour insérer un modèle d'équipe ou personnel en un clic ; création et suppression de modèles personnels depuis le Quart.
6. **Carnet de notes personnel** : notes privées (titre + contenu) avec création, modification et suppression, conservées localement par code agent.
7. **Annuaire de l'équipe** : liste des agents, grades, corps, rôles et statut « En service / Hors service », avec recherche instantanée, **sans jamais afficher les codes d'accès**.
8. **Chronomètre GAV live** : temps restant et barre de progression en direct dans la section Chronologie du dossier et dans une carte dédiée du Quart, calculés depuis l'heure de début de GAV et le chef le plus long du PV en cours (état « Reste », « Dépassée », alerte ≤ 30 min).

### Quart — zone commandement (8 fonctionnalités, grades « Gestion des codes » et admin `1252`)

9. **Consignes de service** : publication d'une consigne avec épinglage, suppression, auteur/date et affichage pour tous les agents (consignes épinglées en tête). Synchronisées via Supabase.
10. **Agents en service** : vue live des sessions en cours (agent, grade, heure de prise, temps écoulé).
11. **Statistiques d'équipe** : totaux PV, amendes, GAV, effectif, agents en service, événements d'audit, effectif par grade et tableau d'activité par agent (PV, amendes, GAV, service, visites, révision).
12. **Journal d’audit complet** : trace horodatée de **toutes les actions du site** — connexions, reconnexions, déconnexions et codes refusés, navigation entre les vues, recherches, filtres, sélection/désélection d’infractions, modifications du dossier, signature, favoris, notes, modèles personnels et d’équipe, consignes, prises/fins de service, codes créés/révoqués, grades ajoutés/supprimés/modifiés, copies et exports du PV (PDF, Word, TXT), imports/exports JSON et archivage de l’historique, sauvegardes, restauration et synchronisations, clics sur les commandes de l’interface. Les 1 000 derniers événements sont conservés et synchronisés via Supabase, avec filtre texte et code couleur par type.
13. **Modèles d'équipe** : ajout et suppression de modèles de faits partagés à tous les agents.
14. **Sauvegarde / restauration JSON** : export et restauration complète de la configuration d'équipe (grades, codes, PV archivés, consignes, modèles, services, audit) après confirmation. Un bouton **Effacer toutes les données** (double confirmation) vide le stockage local de l'application et la table Supabase `pn_store`.
15. **Synchronisation Supabase** : statut cloud visible dans le Quart (connecté / synchronisation / hors ligne), dernière synchro, dernière erreur éventuelle et bouton staff « Synchroniser maintenant ».
16. **Tableau général de l’équipe** : un seul tableau filtrable qui montre tout l’effectif — code, grade, rôles, statut en service, PV, amendes, GAV, prison, temps de service, visites, révision (essais et meilleur score), favoris, notes et dernière activité horodatée, avec ligne de totaux et colonne Agent figée.

### Autres fonctionnalités

- **Dossier guidé en 9 sections** : Identifiants (n° de PV, lieu, véhicule, fichier), Identité, Chronologie (boutons « Maintenant », fin de GAV maximale calculée automatiquement, chronomètre GAV live), Procédure & garanties (6 droits art. 63-1, sélecteur Oui/Non synchronisé, compteur 6/6), Description des faits, Chefs retenus, Agent & signature, Exports, Historique & JSON — avec navigation rapide par pastilles et badges de complétion.
- **Signature de l'agent** : tracé souris/tactile vectoriel (redessiné en haute définition, conservé dans le dossier) et restitué dans l'aperçu, le PDF et le Word.
- **Procès-verbal** : aperçu document ou texte brut, copie en un clic et **export PDF (A4 paginé), Word (`.docx`) et TXT** générés localement sans bibliothèque externe (fonctionne en `file://`).
- **Conversion IRL** : 1 heure de peine de prison = 1 minute dans la vie réelle (ex. 2 jours = 48 min IRL), affichée dans les totaux, l'aperçu, le PDF, le Word, le TXT et l'historique.
- **Historique & JSON** : bouton « Archiver », rechargement d'une archive, comparaison « Cmp » avec le dossier en cours, export/import JSON du dossier et des archives ; chaque copie ou export archive aussi le PV (sans doublon) avec ses métriques (amende, prison, GAV, mis en cause, n° de PV) pour les statistiques.
- **Accueil personnalisé** : lors de la création d'un code, le nom et prénom du titulaire sont obligatoires ; à la connexion, l'agent est accueilli par « Bienvenue, Nom Prénom » (codes statiques et administration : « Bienvenue » suivi du grade) et son nom reste affiché dans l'en-tête.
- **Connexion mémorisée sans ressaisie** : après une première connexion réussie, le code est conservé dans le navigateur (`imperivm-pn-remembered-code-v1`, complété par `sessionStorage` pour l'onglet courant). À la réouverture du site ou dans un nouvel onglet, l'agent est reconnu automatiquement (toast « Connexion automatique ») et retrouve directement son espace, sans remettre le code. Si le code est un code généré présent uniquement dans Supabase, la synchro au démarrage le restaure puis connecte l'agent. Le bouton « Déconnexion » efface le code mémorisé et la session. Sur un appareil partagé, pensez à vous déconnecter avant de quitter.
- **Journal de connexion Discord 24/7** : à chaque connexion par code, reconnexion de session ou reconnaissance automatique, le site récupère l'IP publique et la localisation (pays, ville) via `api.ipapi.is` avec repli sur `freeipapi.com`, `ipwho.is`, `geolocation-db.com` et `ipinfo.io`, puis envoie un message sur le webhook Discord configuré dans `src/imperivm.ts`. Champs envoyés : code, grade, nom/prénom, rôles, type de connexion, adresse IP, pays/ville, navigateur et système, heure de connexion. À la déconnexion ou à la fermeture/au départ de la page, un second message ajoute l'heure de fin et le temps de visite. En cas de coupure réseau ou de blocage, le journal échoue silencieusement sans gêner l'application.
- **Documents professionnels** : PDF, Word et aperçu partagent la même mise en page (en-tête Police nationale, cartes d'identité, fiches d'infraction colorées par catégorie, mesures, récapitulatif à 4 cartes dont les droits art. 63-1, bloc signature, filigrane, pagination).
- **Confort mobile** : catégories Accueil et filtres en défilement horizontal, Quart en une colonne, tableaux défilables, tiroir dossier avec poignée et verrouillage du défilement, totaux en 2×2, formulaires empilés, champs en 16 px (pas de zoom iOS), zones tactiles ≥ 44 px, prise en compte des encoches (safe-areas), barre de progression, mises en page adaptées aux tablettes et au mode paysage (fiches et QCM sur une colonne, éditeur de grades empilé).
- **Animations** : confettis, puces volantes vers le compteur de chefs, inclinaison 3D des cartes, scan de connexion, barre de progression de l'accueil et parallaxe céleste, avec respect de `prefers-reduced-motion` et des appareils tactiles.

## Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `imperivm.html` | Page unique de l'application (point d'entrée) |
| `css/imperivm.css` | Habillage Storm + styles Quart / staff / favoris / modèles |
| `css/imperivm-motion.css` | Couche d'animations |
| `js/imperivm.js` | Logique métier (compilée depuis `src/imperivm.ts`) |
| `js/imperivm-ambient.js` | Décor animé (compilé depuis `src/imperivm-ambient.ts`) |
| `js/imperivm-motion.js` | Animations (compilé depuis `src/imperivm-motion.ts`) |
| `src/` | Sources TypeScript strictes (`npm run build` → `js/`) |
| `assets/` | Favicon, fonds pré-floutés WebP, police Outfit, Three.js et licences |
| `assets/formation/` | 27 fiches de formation PDF et 27 corrigés formateur PDF (repris des documents d'origine) |
| `assets/formation/previews/` | 87 aperçus WebP des PDF (24 existants + 63 nouveaux : 3 pages pour les fiches 1 à 6, 2 pages pour les fiches 7 à 27, 1 page par corrigé ; 720 px de large) |
| `supabase/schema.sql` | Schéma SQL de la table `public.pn_store` (RLS, trigger `updated_at`) — déjà appliqué côté Supabase |
| `vercel.json` | Configuration Vercel (statique, `/` → `/imperivm.html`, en-têtes) |
| `.env.example` | Variables d'environnement documentées (aucune obligatoire) |

## Optimisations intégrées

- **Démarrage** : le catalogue (239 lignes) et le dossier ne sont construits qu'après la connexion ; l'écran de code s'affiche immédiatement.
- **Décor** : fonds d'hiver et bougies pré-floutés en WebP (~64 Ko au lieu de ~5 Mo), plus aucun `backdrop-filter` plein écran, WebGL sans antialiasing à résolution réduite (~560 k pixels sur ordinateur, ~320 k sur mobile) et 15 i/s, neige 2D à 124 flocons et 24 i/s.
- **Three.js** : chargé à la demande uniquement après déverrouillage du portail ; aucun calcul du décor tant que le portail est verrouillé ou l'onglet masqué.
- **Recherche** : index normalisé précalculé, cache de normalisation des caractères, rendu différé de 70 ms.
- **Saisie** : plus de reconstruction du PV ni d'écriture `localStorage` à chaque frappe ; aperçu différé (110 ms), sauvegarde différée (380 ms), totaux mis à jour uniquement quand ils changent.
- **Sélection** : retrait d'un chef sans reconstruire le catalogue, animations d'entrée des lignes non rejouées.
- **Aperçus PDF** : 87 images WebP 720 px (qualité 74) générées depuis les PDF d'origine ; couvertures des fiches chargées sans différé, vignettes de corrigés en différé, galerie de fiche limitée à 3 pages.
- **Quart** : un seul minuteur global (1 s) met à jour les chronos de service et de GAV sans reconstruire le DOM ; les listes ne sont réaffichées qu'après une action.
- **Animations** : halos et pings en `transform`/`opacity` (composés par le GPU), curseur limité à la cadence de l'écran, `prefers-reduced-motion` respecté.
- **Journal de connexion** : la géolocalisation IP est mise en cache pour la visite et n'est demandée qu'une fois ; les envois Discord sont faits en `keepalive` et n'empêchent jamais l'utilisation du site.
- **Synchronisation** : envois différés (350 ms) après chaque mutation, fusion au démarrage / retour au premier plan / retour du réseau, et repli local silencieux si Supabase est injoignable.

## Synchronisation Supabase (active)

Le projet Supabase ciblé est `https://rwwjfwhqfqzyjydjatod.supabase.co` (clé publishable `sb_publishable_RFJ609WuJU3taL59o3hQLg_rJ-RSqGz`). La table `public.pn_store` existe et la synchronisation est branchée dans l'application ; le schéma de référence reste dans `supabase/schema.sql` (table clé/valeur `key`, `value jsonb`, `updated_at`, `updated_by`, politiques RLS et trigger `updated_at`).

**Clés synchronisées** : `grades`, `generated_codes`, `pv_reports`, `consignes`, `templates_team`, `audit_log`, `duty_sessions`.

**Stratégie de fusion** :
- `pv_reports`, `audit_log`, `duty_sessions` : union par identifiant (les PV et événements des différents appareils s'additionnent ; pour un service, la fin de service est conservée).
- `grades`, `generated_codes`, `consignes`, `templates_team` : dernière écriture horodatée gagnante (`updated_at` Supabase comparé à l'horodatage local `imperivm-pn-cloud-meta-v1`).
- **Restent locaux** : notes personnelles, favoris, modèles personnels, brouillons et dossier en cours (non envoyés dans `pn_store`).

**Déclencheurs** : après chaque modification (grades, codes, PV archivé, consignes, modèles d'équipe, audit, service), la clé concernée est poussée vers Supabase ; un pull/fusion est fait au démarrage, au retour sur l'onglet (au plus une fois toutes les 15 s), au retour de la connexion réseau et via le bouton staff « Synchroniser maintenant ». Un code généré sur un autre appareil est restauré depuis le cloud lors de la reconnexion mémorisée. En cas d'échec réseau, l'application continue de fonctionner sur le stockage local et réessaie plus tard.

**Sécurité** : la clé publishable est visible dans le JavaScript public et les politiques RLS fournies autorisent la lecture et l'écriture de `pn_store` avec cette clé. Toute personne disposant du site et de la clé peut donc lire ou modifier les données d'équipe (codes, PV, grades, audit). C'est le compromis d'un site statique sans serveur d'authentification : **ne pas y stocker de secrets ni de données sensibles réelles**, et pour un déploiement en production, remplacer ces politiques par une Edge Function Supabase ou une authentification Supabase. Aucune clé `service_role` n'est utilisée dans le site.

> **Webhook Discord** : l'URL du webhook de journalisation est embarquée dans le JavaScript public (`src/imperivm.ts` → `js/imperivm.js`), comme toute configuration d'un site statique. Toute personne consultant le code peut la voir ; pour un usage réel, protège le salon Discord et remplace le webhook s'il est compromis. Les données transmises (IP, pays/ville, navigateur, code, identité) doivent être conformes à tes obligations d'information et de durée de conservation.

## Déployer sur Vercel

1. Décompresser le dossier et l'envoyer sur GitHub :
   ```bash
   git init
   git add .
   git commit -m "Code Pénal Imperivm — version Storm + Quart + synchro Supabase"
   git branch -M main
   git remote add origin https://github.com/<ton-compte>/<ton-depot>.git
   git push -u origin main
   ```
2. Sur [vercel.com](https://vercel.com) : **Add New… → Project → Import Git Repository**, choisis le dépôt.
3. Réglages détectés depuis `vercel.json` (rien à changer) :
   - Framework Preset : **Other**
   - Build Command : `npm run build`
   - Output Directory : `.`
   - Install Command : `npm install`
4. **Environment Variables : aucune n'est nécessaire.** Le site est statique ; l'URL et la clé publishable Supabase ainsi que le webhook Discord sont embarqués dans le JavaScript public (voir les avertissements de sécurité ci-dessus). Ne pas ajouter de fichier `.env` sur GitHub.
5. **Deploy**. L'application est servie à la racine `/` (redirigée en interne vers `/imperivm.html`).

## Développement local

- Ouverture directe : double-cliquer sur `imperivm.html` (fonctionne aussi en `file://`).
- Recompiler le TypeScript après modification de `src/` :
  ```bash
  npm install
  npm run build
  npm run check
  ```

## Accès

- Codes statiques : `PN-1001` à `PN-3006` (un grade par code ; rôles et « Gestion des codes » modifiables dans l'application).
- Rôles par défaut : Formateur pour `PN-3001` à `PN-3006` (accès aux corrigés et aux PDF corrigés) ; OPJ, RAID et BRAVM selon le grade ; « Gestion des codes » pour `PN-3002` à `PN-3006`.
- Administration `1252` : tous les rôles, la gestion des codes, des grades et la zone commandement du Quart.
- **Quart** : les 8 fonctions joueur sont accessibles à tout agent connecté ; les 7 fonctions de commandement (consignes, agents en service, statistiques, audit, modèles d'équipe, sauvegarde, synchronisation manuelle) sont réservées à l'administration et aux grades dotés de « Gestion des codes ».
- Génération de codes et modification des grades réservées à l'administration et aux grades dotés de « Gestion des codes » ; chaque code créé est associé au nom et prénom saisis et au grade sélectionné (il suit ensuite les modifications de ce grade).
- Reconnexion automatique : le code du dernier agent connecté sur l'appareil est mémorisé jusqu'à la déconnexion ; « Déconnexion » l'efface. Le journal Discord enregistre les connexions et les fins de visite (IP, pays, navigateur, identité, durée).
