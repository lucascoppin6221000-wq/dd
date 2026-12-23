# CODE PÉNAL IMPERIVM — Bureau pénal

Calculateur de peines et générateur de procès-verbal (239 infractions : 101 contraventions, 86 délits, 52 crimes), complété par un espace **Formation** (6 fiches avec aperçus PDF), **Révision** (30 questions corrigées et corrigés formateur prévisualisables), un **compteur PV d'équipe** sur l'accueil, la **reconnexion automatique** par code mémorisé et un **journal de connexion Discord 24/7**, avec l'habillage « Storm » (aurore WebGL, neige, bougies, guirlande), animations rapides et respect de `prefers-reduced-motion`.

## Fonctionnalités clés

- **Accueil en 3 espaces** : la barre de catégories de l'en-tête propose `Accueil` (retour instantané à `PV + GAV`, y compris depuis une fiche, un QCM ou le bas de page), `PV + GAV` (calculateur et dossier), `Formation` (bibliothèque de fiches) et `Révision` (questionnaires corrigés). En Formation et en Révision, la recherche, les filtres et le panneau dossier s'effacent pour laisser toute la place au contenu ; le raccourci `/` reste actif uniquement dans `PV + GAV`.
- **Compteur PV de l'équipe** : dès qu'un agent est connecté, l'accueil `PV + GAV` affiche une carte « PV de l'équipe » avec le total des PV archivés par l'équipe (`PN_REPORTS`, tous rôles confondus), les rôles du profil connecté et la part du code courant (« dont X par vous » ou « Aucun PV de votre code pour l'instant »). Le compteur se met à jour à chaque PV copié ou exporté, sans rechargement.
- **Formation** : 6 fiches pédagogiques (`FORM-2026-0001` à `0006`, note minimale 10/20) — Formation au tir, CQB, Contrôle routier, Procédure judiciaire et garde à vue, Enquête judiciaire, Interpellation. Chaque fiche est lisible intégralement dans l'application (objectifs, théorie, déroulé, annonces radio, exercices, erreurs éliminatoires, matériel, rôles, cas pratiques) avec lien vers le PDF d'origine et bouton « Réviser cette fiche ». Chaque carte affiche la couverture du PDF et chaque fiche ouvre une galerie de ses 3 pages en aperçu.
- **Révision** : 30 questions à choix multiples (6 fiches × 5 questions), filtrables par fiche ou toutes ensemble. La correction officielle s'affiche immédiatement après chaque réponse, le score se met à jour (message final à 5/5), et « Recommencer » réinitialise le questionnaire. Les corrigés formateur (tableaux questions/réponses complets et PDF corrigés) sont réservés au rôle **Formateur** (ou à l'administrateur `1252`) ; pour ces profils, un aperçu de la première page du corrigé PDF est affiché avant le tableau. Les profils non formateurs ne reçoivent aucun aperçu de corrigé dans la page.
- **Aperçus PDF et visionneuse** : 24 images WebP légères (`assets/formation/previews/`, 720 px de large) — 3 pages par fiche et 1 page par corrigé. Un clic sur une couverture ou une vignette ouvre une visionneuse `<dialog>` accessible (flèches précédent/suivant, touches ←/→, Échap, clic sur le fond), adaptée au mobile avec défilement horizontal des pages.
- **Grades & rôles** : depuis « Gestion des codes → Grades & rôles », les titulaires habilités modifient l'intitulé et le corps des 17 grades, cochent les rôles **Formateur**, **OPJ**, **RAID**, **BRAVM** et « Gestion des codes », ajoutent ou suppriment des grades personnalisés et peuvent rétablir les valeurs par défaut. Les modifications sont enregistrées dans le navigateur (`imperivm-pn-grades-v1`) ; l'écran de connexion (« Grades reconnus »), le sélecteur de grade et les codes générés s'adaptent automatiquement. Les codes générés suivent le grade et ses rôles (renommage compris) ; supprimer un grade personnalisé révoque ses codes. Les rôles obtenus s'affichent dans l'en-tête et sur l'écran de bienvenue.
- **Dossier guidé en 9 sections** : Identifiants (n° de PV, lieu, véhicule, fichier), Identité, Chronologie (boutons « Maintenant », fin de GAV maximale calculée automatiquement), Procédure & garanties (6 droits art. 63-1, sélecteur Oui/Non synchronisé, compteur 6/6), Description des faits, Chefs retenus, Agent & signature, Exports, Historique & JSON — avec navigation rapide par pastilles et badges de complétion.
- **Signature de l'agent** : tracé souris/tactile vectoriel (redessiné en haute définition, conservé dans le dossier) et restitué dans l'aperçu, le PDF et le Word.
- **Procès-verbal** : aperçu document ou texte brut, copie en un clic et **export PDF (A4 paginé), Word (`.docx`) et TXT** générés localement sans bibliothèque externe (fonctionne en `file://`).
- **Conversion IRL** : 1 heure de peine de prison = 1 minute dans la vie réelle (ex. 2 jours = 48 min IRL), affichée dans les totaux, l'aperçu, le PDF, le Word, le TXT et l'historique.
- **Historique & JSON** : bouton « Archiver », rechargement d'une archive, comparaison « Cmp » avec le dossier en cours, export/import JSON du dossier et des archives ; chaque copie ou export archive aussi le PV (sans doublon).
- **Accueil personnalisé** : lors de la création d'un code, le nom et prénom du titulaire sont obligatoires ; à la connexion, l'agent est accueilli par « Bienvenue, Nom Prénom » (codes statiques et administration : « Bienvenue » suivi du grade) et son nom reste affiché dans l'en-tête.
- **Connexion mémorisée sans ressaisie** : après une première connexion réussie, le code est conservé dans le navigateur (`imperivm-pn-remembered-code-v1`, complété par `sessionStorage` pour l'onglet courant). À la réouverture du site ou dans un nouvel onglet, l'agent est reconnu automatiquement (toast « Connexion automatique ») et retrouve directement son espace, sans remettre le code. Le bouton « Déconnexion » efface le code mémorisé et la session. Sur un appareil partagé, pensez à vous déconnecter avant de quitter.
- **Journal de connexion Discord 24/7** : à chaque connexion par code, reconnexion de session ou reconnaissance automatique, le site récupère l'IP publique et la localisation (pays, ville) via `api.ipapi.is` avec repli sur `freeipapi.com`, `ipwho.is`, `geolocation-db.com` et `ipinfo.io`, puis envoie un message sur le webhook Discord configuré dans `src/imperivm.ts`. Champs envoyés : code, grade, nom/prénom, rôles, type de connexion, adresse IP, pays/ville, navigateur et système, heure de connexion. À la déconnexion ou à la fermeture/au départ de la page, un second message ajoute l'heure de fin et le temps de visite. En cas de coupure réseau ou de blocage, le journal échoue silencieusement sans gêner l'application.
- **Documents professionnels** : PDF, Word et aperçu partagent la même mise en page (en-tête Police nationale, cartes d'identité, fiches d'infraction colorées par catégorie, mesures, récapitulatif à 4 cartes dont les droits art. 63-1, bloc signature, filigrane, pagination).
- **Confort mobile** : catégories Accueil et filtres en défilement horizontal, tiroir dossier avec poignée et verrouillage du défilement, totaux en 2×2, formulaires empilés, champs en 16 px (pas de zoom iOS), zones tactiles ≥ 44 px, prise en compte des encoches (safe-areas), barre de progression, mises en page adaptées aux tablettes et au mode paysage (fiches et QCM sur une colonne, éditeur de grades empilé).
- **Animations** : confettis, puces volantes vers le compteur de chefs, inclinaison 3D des cartes, scan de connexion, barre de progression de l'accueil et parallaxe céleste, avec respect de `prefers-reduced-motion` et des appareils tactiles.

## Contenu du dépôt

| Chemin | Rôle |
| --- | --- |
| `imperivm.html` | Page unique de l'application (point d'entrée) |
| `css/imperivm.css` | Habillage Storm |
| `css/imperivm-motion.css` | Couche d'animations |
| `js/imperivm.js` | Logique métier (compilée depuis `src/imperivm.ts`) |
| `js/imperivm-ambient.js` | Décor animé (compilé depuis `src/imperivm-ambient.ts`) |
| `js/imperivm-motion.js` | Animations (compilé depuis `src/imperivm-motion.ts`) |
| `src/` | Sources TypeScript strictes (`npm run build` → `js/`) |
| `assets/` | Favicon, fonds pré-floutés WebP, police Outfit, Three.js et licences |
| `assets/formation/` | 6 fiches de formation PDF et 6 corrigés formateur PDF (repris des documents d'origine) |
| `assets/formation/previews/` | 24 aperçus WebP des PDF (3 pages par fiche, 1 page par corrigé ; 720 px de large) |
| `supabase/schema.sql` | Schéma SQL prêt à exécuter pour le stockage Supabase (table `public.pn_store`, RLS) |
| `vercel.json` | Configuration Vercel (statique, `/` → `/imperivm.html`, en-têtes) |
| `.env.example` | Variables d'environnement documentées (aucune obligatoire) |

## Optimisations intégrées

- **Démarrage** : le catalogue (239 lignes) et le dossier ne sont construits qu'après la connexion ; l'écran de code s'affiche immédiatement.
- **Décor** : fonds d'hiver et bougies pré-floutés en WebP (~64 Ko au lieu de ~5 Mo), plus aucun `backdrop-filter` plein écran, WebGL sans antialiasing à résolution réduite (~560 k pixels sur ordinateur, ~320 k sur mobile) et 15 i/s, neige 2D à 124 flocons et 24 i/s.
- **Three.js** : chargé à la demande uniquement après déverrouillage du portail ; aucun calcul du décor tant que le portail est verrouillé ou l'onglet masqué.
- **Recherche** : index normalisé précalculé, cache de normalisation des caractères, rendu différé de 70 ms.
- **Saisie** : plus de reconstruction du PV ni d'écriture `localStorage` à chaque frappe ; aperçu différé (110 ms), sauvegarde différée (380 ms), totaux mis à jour uniquement quand ils changent.
- **Sélection** : retrait d'un chef sans reconstruire le catalogue, animations d'entrée des lignes non rejouées.
- **Aperçus PDF** : 24 images WebP 720 px (qualité 74, ~713 Ko au total) générées depuis les PDF d'origine ; couvertures des fiches chargées sans différé, vignettes de corrigés en différé, galerie de fiche limitée à 3 pages.
- **Animations** : halos et pings en `transform`/`opacity` (composés par le GPU), curseur limité à la cadence de l'écran, `prefers-reduced-motion` respecté.
- **Journal de connexion** : la géolocalisation IP est mise en cache pour la visite et n'est demandée qu'une fois ; les envois Discord sont faits en `keepalive` et n'empêchent jamais l'utilisation du site.

## Déployer sur Vercel

1. Décompresser le dossier et l'envoyer sur GitHub :
   ```bash
   git init
   git add .
   git commit -m "Code Pénal Imperivm — version Storm optimisée"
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
4. **Environment Variables : aucune n'est nécessaire.** Le site est entièrement statique (authentification par code, codes générés, grades, PV archivés et dossier stockés dans le navigateur ; synchronisation Supabase non activée dans ce build, voir ci-dessous). Ne pas ajouter de fichier `.env` sur GitHub.
5. **Deploy**. L'application est servie à la racine `/` (redirigée en interne vers `/imperivm.html`).

> **Webhook Discord** : l'URL du webhook de journalisation est embarquée dans le JavaScript public (`src/imperivm.ts` → `js/imperivm.js`), comme toute configuration d'un site statique. Toute personne consultant le code peut la voir ; pour un usage réel, protège le salon Discord et remplace le webhook s'il est compromis. Les données transmises (IP, pays/ville, navigateur, code, identité) doivent être conformes à tes obligations d'information et de durée de conservation.

## Stockage Supabase (schéma prêt, synchronisation à activer)

Le projet Supabase ciblé est `https://rwwjfwhqfqzyjydjatod.supabase.co` (clé publishable `sb_publishable_RFJ609WuJU3taL59o3hQLg_rJ-RSqGz`). Le fichier `supabase/schema.sql` crée la table `public.pn_store` (stockage clé/valeur JSON pour grades, codes générés, rapports PV, historique et dossiers) ainsi que ses droits et politiques RLS pour la clé publishable.

**État actuel :** les tables n'existent pas encore dans le projet distant (l'API REST répond `PGRST205`). Le site continue donc d'enregistrer dans le navigateur et la synchronisation distante n'est pas branchée dans ce build.

Pour activer le stockage distant :
1. Ouvrir [Supabase](https://supabase.com/dashboard) → projet `rwwjfwhqfqzyjydjatod` → **SQL Editor** → **New query**.
2. Coller tout le contenu de `supabase/schema.sql`, puis **Run**.
3. Demander le branchement de la synchro côté application (ou fournir un Personal Access Token `sbp_…` pour créer les tables et tester l'intégration).

Les politiques RLS fournies autorisent la clé publishable à lire et écrire `pn_store` : c'est le compromis nécessaire pour un site statique sans serveur d'authentification. Ne pas y stocker de secrets ; pour un déploiement sensible, remplacer ces politiques par une Edge Function ou une authentification Supabase.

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
- Administration `1252` : tous les rôles, la gestion des codes et des grades.
- Génération de codes et modification des grades réservées à l'administration et aux grades dotés de « Gestion des codes » ; chaque code créé est associé au nom et prénom saisis et au grade sélectionné (il suit ensuite les modifications de ce grade).
- Reconnexion automatique : le code du dernier agent connecté sur l'appareil est mémorisé jusqu'à la déconnexion ; « Déconnexion » l'efface. Le journal Discord enregistre les connexions et les fins de visite (IP, pays, navigateur, identité, durée).
