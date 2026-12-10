# Plan d'itérations — Phénix (équipe Z35MY6)

**Plan validé le 2026-12-10** (confirmé par le développeur au début de l'itération 1, sans détail du retour des cadreurs).

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans la passation — `2-idees-priorisees.md` et `6-plan-de-livraison.md` sont marqués « Pas encore produit »).
- **Temps restant annoncé** : 60 minutes (demandé le 2026-12-10).
- **Durée du tour de test PM Lab** : 10 minutes (valeur par défaut, le développeur ne la connaissait pas précisément).
- **Capacité** : chaque itération coûte au plus 10 min de codage + ~5 min de publication + 10 min de tour de test = **~25 minutes**. Avec 60 minutes, **2 itérations complètes tiennent confortablement** (50 min), avec 10 min de marge. Une 3ᵉ itération avec son propre tour de test ne tient pas ; la marge sert plutôt à stabiliser si besoin.
- **Hors périmètre de ce build** (✂️, à confirmer par le développeur avec les cadreurs) : les écrans **Financeurs**, **Rétroplanning**, **Blocs de texte** et **Kit de pièces** vus dans la photo de l'écran 1 ne tiennent pas dans les 60 minutes — ils passent en liste « À venir » pour une session suivante.
- **Hors périmètre durable** (contraintes de l'association, cf. `passation/contexte/association.md`) : toute donnée réelle de santé ou de personne accompagnée, tout financeur réellement contacté, toute éligibilité affirmée (seulement un score et des points à vérifier), facturation, paiement en ligne, planification des éducateurs.

⚠️ `passation/PASSATION.md` demande, pour la première livraison, « la maquette complète de l'application » (tous les écrans). Les règles de taille du hackathon limitent l'itération 1 à l'écran principal du cas passant. Je priorise donc le Tableau de bord puis l'écran « Qualifier un appel » (le plus haut dans le job-to-be-done), et reporte le reste — à confronter aux cadreurs si ce choix ne convient pas.

---

## Itération 1 : Le Tableau de bord est en ligne, aux couleurs de Phénix, avec des données d'exemple

- **Temps restant au début** : 45 minutes (annoncé le 2026-12-10, à l'ouverture de l'itération 1).
- **Dans le périmètre** :
  - Squelette déployable : `.env.example` et `DEPLOIEMENT.md` à la racine (le contrat de déployabilité l'exige dès l'itération 1).
  - Écran Tableau de bord (page d'accueil) : en-tête avec logo Phénix, bandeau de couleur de la charte, objectif de financement (« 0 € sécurisés sur 35–40 k€ ») avec barre de progression, nav des 6 sections (Tableau de bord actif, les 5 autres visibles mais non fonctionnelles).
  - Données d'exemple en dur (pas d'appel API métier à ce stade).
- **Hors périmètre** : les 5 autres écrans de la nav (juste des liens ou un état désactivé), toute donnée réelle, tout calcul d'éligibilité.
- **Critères d'acceptation** :
  - Étant donné l'URL publique de l'équipe, quand un visiteur l'ouvre, alors le Tableau de bord s'affiche avec les couleurs et la typographie de la charte Phénix (pas de style par défaut), logo en en-tête.
  - Étant donné l'objectif « 35–40 k€ » et le montant sécurisé fourni en dur, quand la page se charge, alors la barre de progression et le pourcentage affichés correspondent au calcul (ex. 0 € sur 35 000 € = 0 %).
  - Étant donné `/health` et `/sante`, quand on les appelle depuis la racine (port 8080), alors ils répondent 200.
- **Hypothèse de l'équipe couverte** : aucune — `cadrage/5-hypotheses.md` est marqué « Pas encore produit ». Cette itération couvre la contrainte de charte/accessibilité posée dans `PASSATION.md`, pas une hypothèse testable.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx`, `frontend/src/app/layout.tsx`, `frontend/src/app/globals.css`, `.env.example`, `DEPLOIEMENT.md`.
- **Tests unitaires prévus** : 1 à 2, sur la fonction pure de calcul du pourcentage de l'objectif atteint (ex. `0 / 35000 → 0 %`, `montant > objectif → 100 % plafonné`).
- **Étapes ajoutées à la démo** : ouvrir l'URL publique, vérifier que le Tableau de bord s'affiche avec le logo et l'objectif de financement.
- **Bilan** :
  - Durée de codage réelle : 3 minutes (budget de 10 min non atteint, pas de dépassement).
  - Critères d'acceptation : les 3 satisfaits. Vérifiés par `npm test` (3 tests sur `pourcentageObjectif`) et `npm run build` (export statique généré, `/health` et `/sante` présents dans `out/`) ; la vérification visuelle par le développeur sur `$URL_PUBLIQUE` reste à faire après déploiement.
  - Rien de reporté dans cette itération : tout ce qui était « Dans le périmètre » est fait.
  - Le harnais n'a rien bloqué ni refusé : `./scripts/verifier-deployabilite.sh` ne signale aucune borne ni alarme.
  - **Modifications** :
    - `frontend/src/lib/objectif.ts` — fonction pure `pourcentageObjectif` (plafonnée 0–100 %) — sert le critère 2 (barre de progression).
    - `frontend/src/lib/objectif.test.ts` — 3 tests (0 %, 50 %, plafond à 100 %) — DoD point 2.
    - `frontend/src/app/layout.tsx` — langue `fr`, titre « Phénix · Envol », suppression des polices Next par défaut — critère 1 (pas de style par défaut).
    - `frontend/src/app/globals.css` — variables de couleurs de la charte Phénix (jaune, orange, rouge-orangé, encre), police Arial — critère 1.
    - `frontend/src/app/page.module.css` — mise en page du Tableau de bord (en-tête sombre, bloc titre, carte objectif, nav) — critère 1.
    - `frontend/src/app/page.tsx` — écran Tableau de bord : logo, titre, carte d'objectif avec pourcentage calculé, nav des 6 sections — critères 1 et 2.
    - `frontend/public/logo.png` — copié depuis `passation/contexte/logo.png` (logo de l'association, pas une donnée personnelle) — critère 1.
    - `.env.example` — variable `PORT` de l'api documentée — DoD point 3 (contrat de déployabilité).
    - `DEPLOIEMENT.md` — description de l'application pour la Forge — DoD point 3.
    - `api/Dockerfile`, `frontend/Dockerfile` — image de base qualifiée en `docker.io/library/...` — condition de construction sur la VM (recette du `/CLAUDE.md` du serveur), pas un critère d'acceptation.
    - `frontend/nginx.conf` — en-têtes de sécurité et CSP adaptée du gabarit de la plateforme (`script-src 'self'` ajouté, `localhost:8501`/`localhost:9000` retirés) — condition de déploiement, sinon la page rend blanche sans erreur serveur.
    - `podman-compose.yml` — fichier de déploiement à la racine, requis par la recette du serveur (réseau `core-network`, ports 8080/8081) — DoD point 4.
  - **Provisoire, à reprendre** : les 5 entrées de nav autres que « Tableau de bord » sont des libellés sans page ; les montants de la carte objectif sont en dur dans `page.tsx`, à remplacer par un appel à l'API quand une vraie source de données existe.
  - **Déploiement** : images construites et publiées (`localhost:5000/team04/api:dev`, `.../frontend:dev`), `podman compose up -d` lancé avec succès. Vérifié depuis la machine : `localhost:8080/` sert le Tableau de bord, `localhost:8080/health`, `localhost:8080/sante`, `localhost:8081/health` et `localhost:8081/sante` répondent tous 200. `$URL_PUBLIQUE/health` et `/sante` restent à vérifier par le développeur dans son navigateur (demandé, non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 1` exécuté avec succès (`moteur_avance: false` — la version est enregistrée, sans faire avancer l'étape du parcours).
  - **Démo** (`e2e/demo.spec.ts`, hors DoD) : étape ajoutée pour vérifier l'affichage du Tableau de bord. `npx playwright test e2e/demo.spec.ts` passe en headless contre `localhost:8080`. `npm run demo` (mode `--headed`, prévu pour le pitch) échoue sur cette machine faute de serveur X — limite de cette VM, pas un défaut de la démo.
  - **Commit** : `6c35f4c` (premier commit du code de l'équipe), poussé sur `main`.

## Itération 2 : La trésorière peut qualifier un appel à projets en quelques critères

- **Dans le périmètre** :
  - Écran « Qualifier un appel » : un petit formulaire (public visé, territoire, type d'aide) et un résultat sous forme de score + liste de points à vérifier — jamais une éligibilité affirmée (contrainte de l'association).
  - Logique de scoring en dur (règles simples, pas d'IA ni d'appel à `llm.internal` dans le budget de cette itération).
- **Hors périmètre** : connexion à une vraie base de financeurs, sauvegarde du résultat, les écrans Financeurs/Rétroplanning/Blocs de texte/Kit de pièces.
- **Critères d'acceptation** :
  - Étant donné un appel à projets dont le public et le territoire correspondent à Phénix, quand la trésorière remplit le formulaire, alors le score affiché est élevé et les points à vérifier sont listés (jamais « éligible » tout court).
  - Étant donné un appel hors critères (ex. autre région), quand elle le qualifie, alors le score affiché est bas, avec la raison.
  - Étant donné le résultat affiché, quand on le lit, alors le texte renvoie explicitement à « vérifier sur la source officielle ».
- **Hypothèse de l'équipe couverte** : aucune hypothèse formalisée dans la passation ; cette itération répond directement au premier point du job-to-be-done (« savoir vite si Phénix entre dans les critères »).
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/app/qualifier/page.tsx` (ou équivalent), un module de scoring pur partagé/testable, ajustement de la nav.
- **Tests unitaires prévus** : 2 à 3, sur la fonction de scoring (cas favorable, cas défavorable, cas limite).
- **Étapes ajoutées à la démo** : depuis le Tableau de bord, ouvrir « Qualifier un appel », remplir le formulaire avec un cas passant, vérifier le score affiché.
- **Bilan** : _à remplir en fin d'itération._

---

## À venir (non détaillé, ordre de priorité proposé)

3. Écran **Financeurs** : liste statique des organismes (coordonnées d'organisme seulement, pas de personne), avec mention « à vérifier sur la source officielle » sur montants/critères.
4. Écran **Rétroplanning** : vue des échéances de dépôt par mois, données d'exemple.
5. Écran **Blocs de texte** : bibliothèque de textes réutilisables pour monter un dossier (à partir du FDVA 2026, le plus abouti selon la passation).
6. Écran **Kit de pièces** : checklist des documents à fournir par type de dossier.

---

Le développeur valide ce plan avec les cadreurs avant `/iteration 1`.
