# CODE PÉNAL IMPERIVM — Bureau pénal

Calculateur de peines et générateur de procès-verbal (239 infractions : 101 contraventions, 86 délits, 52 crimes), complété par un espace **Formation** (6 fiches) et **Révision** (30 questions corrigées), avec l'habillage « Storm » (aurore WebGL, neige, bougies, guirlande), animations rapides et respect de `prefers-reduced-motion`.

## Fonctionnalités clés

- **Accueil en 3 espaces** : la barre de catégories de l'en-tête propose `PV + GAV` (calculateur et dossier), `Formation` (bibliothèque de fiches) et `Révision` (questionnaires corrigés). En Formation et en Révision, la recherche, les filtres et le panneau dossier s'effacent pour laisser toute la place au contenu ; le raccourci `/` reste actif uniquement dans `PV + GAV`.
- **Formation** : 6 fiches pédagogiques (`FORM-2026-0001` à `0006`, note minimale 10/20) — Formation au tir, CQB, Contrôle routier, Procédure judiciaire et garde à vue, Enquête judiciaire, Interpellation. Chaque fiche est lisible intégralement dans l'application (objectifs, théorie, déroulé, annonces radio, exercices, erreurs éliminatoires, matériel, rôles, cas pratiques) avec lien vers le PDF d'origine et bouton « Réviser cette fiche ».
- **Révision** : 30 questions à choix multiples (6 fiches × 5 questions), filtrables par fiche ou toutes ensemble. La correction officielle s'affiche immédiatement après chaque réponse, le score se met à jour (message final à 5/5), et « Recommencer » réinitialise le questionnaire. Les corrigés formateur (tableaux questions/réponses complets et PDF corrigés) sont réservés au rôle **Formateur** (ou à l'administrateur `1252`).
- **Grades & rôles** : depuis « Gestion des codes → Grades & rôles », les titulaires habilités modifient l'intitulé et le corps des 17 grades, cochent les rôles **Formateur**, **OPJ**, **RAID**, **BRAVM** et « Gestion des codes », ajoutent ou suppriment des grades personnalisés et peuvent rétablir les valeurs par défaut. Les modifications sont enregistrées dans le navigateur (`imperivm-pn-grades-v1`) ; l'écran de connexion (« Grades reconnus »), le sélecteur de grade et les codes générés s'adaptent automatiquement. Les codes générés suivent le grade et ses rôles (renommage compris) ; supprimer un grade personnalisé révoque ses codes. Les rôles obtenus s'affichent dans l'en-tête et sur l'écran de bienvenue.
- **Dossier guidé en 9 sections** : Identifiants (n° de PV, lieu, véhicule, fichier), Identité, Chronologie (boutons « Maintenant », fin de GAV maximale calculée automatiquement), Procédure & garanties (6 droits art. 63-1, sélecteur Oui/Non synchronisé, compteur 6/6), Description des faits, Chefs retenus, Agent & signature, Exports, Historique & JSON — avec navigation rapide par pastilles et badges de complétion.
- **Signature de l'agent** : tracé souris/tactile vectoriel (redessiné en haute définition, conservé dans le dossier) et restitué dans l'aperçu, le PDF et le Word.
- **Procès-verbal** : aperçu document ou texte brut, copie en un clic et **export PDF (A4 paginé), Word (`.docx`) et TXT** générés localement sans bibliothèque externe (fonctionne en `file://`).
- **Conversion IRL** : 1 heure de peine de prison = 1 minute dans la vie réelle (ex. 2 jours = 48 min IRL), affichée dans les totaux, l'aperçu, le PDF, le Word, le TXT et l'historique.
- **Historique & JSON** : bouton « Archiver », rechargement d'une archive, comparaison « Cmp » avec le dossier en cours, export/import JSON du dossier et des archives ; chaque copie ou export archive aussi le PV (sans doublon).
- **Accueil personnalisé** : lors de la création d'un code, le nom et prénom du titulaire sont obligatoires ; à la connexion, l'agent est accueilli par « Bienvenue, Nom Prénom » (codes statiques et administration : « Bienvenue » suivi du grade) et son nom reste affiché dans l'en-tête.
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
| `vercel.json` | Configuration Vercel (statique, `/` → `/imperivm.html`, en-têtes) |
| `.env.example` | Variables d'environnement documentées (aucune obligatoire) |

## Optimisations intégrées

- **Démarrage** : le catalogue (239 lignes) et le dossier ne sont construits qu'après la connexion ; l'écran de code s'affiche immédiatement.
- **Décor** : fonds d'hiver et bougies pré-floutés en WebP (~64 Ko au lieu de ~5 Mo), plus aucun `backdrop-filter` plein écran, WebGL sans antialiasing à résolution réduite (~560 k pixels sur ordinateur, ~320 k sur mobile) et 15 i/s, neige 2D à 124 flocons et 24 i/s.
- **Three.js** : chargé à la demande uniquement après déverrouillage du portail ; aucun calcul du décor tant que le portail est verrouillé ou l'onglet masqué.
- **Recherche** : index normalisé précalculé, cache de normalisation des caractères, rendu différé de 70 ms.
- **Saisie** : plus de reconstruction du PV ni d'écriture `localStorage` à chaque frappe ; aperçu différé (110 ms), sauvegarde différée (380 ms), totaux mis à jour uniquement quand ils changent.
- **Sélection** : retrait d'un chef sans reconstruire le catalogue, animations d'entrée des lignes non rejouées.
- **Animations** : halos et pings en `transform`/`opacity` (composés par le GPU), curseur limité à la cadence de l'écran, `prefers-reduced-motion` respecté.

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
4. **Environment Variables : aucune n'est nécessaire.** Le site est entièrement statique (authentification par code, codes générés et PV archivés stockés dans le navigateur). Ne pas ajouter de fichier `.env` sur GitHub.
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
- Administration `1252` : tous les rôles, la gestion des codes et des grades.
- Génération de codes et modification des grades réservées à l'administration et aux grades dotés de « Gestion des codes » ; chaque code créé est associé au nom et prénom saisis et au grade sélectionné (il suit ensuite les modifications de ce grade).
