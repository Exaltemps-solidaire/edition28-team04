# Plan d'itérations — Phénix (équipe Z35MY6)

**Plan validé le 2026-12-10** (confirmé par le développeur au début de l'itération 1, sans détail du retour des cadreurs).

- **Source du plan** : proposé par l'agent (aucun plan d'itérations trouvé dans la passation — `2-idees-priorisees.md` et `6-plan-de-livraison.md` sont marqués « Pas encore produit »).
- **Temps restant annoncé** : 60 minutes (demandé le 2026-12-10).
- **Durée du tour de test PM Lab** : 10 minutes (valeur par défaut, le développeur ne la connaissait pas précisément).
- **Capacité** : chaque itération coûte au plus 10 min de codage + ~5 min de publication + 10 min de tour de test = **~25 minutes**. Avec 60 minutes, **2 itérations complètes tiennent confortablement** (50 min), avec 10 min de marge. Une 3ᵉ itération avec son propre tour de test ne tient pas ; la marge sert plutôt à stabiliser si besoin.
- **Hors périmètre de ce build** (✂️, à confirmer par le développeur avec les cadreurs) : les écrans **Financeurs**, **Rétroplanning**, **Blocs de texte** et **Kit de pièces** vus dans la photo de l'écran 1 ne tiennent pas dans les 60 minutes — ils passent en liste « À venir » pour une session suivante.
- **Hors périmètre durable** (contraintes de l'association, cf. `passation/contexte/association.md`) : toute donnée réelle de santé ou de personne accompagnée, tout financeur réellement contacté, toute éligibilité affirmée (seulement un score et des points à vérifier), facturation, paiement en ligne, planification des éducateurs.
- **Fiche de spec reçue le 2026-12-10** (« PHÉNIX × eXalt — Roadmap de transformation », décembre 2026 → mars 2027) : c'est le cadrage complet du consultant eXalt pour l'accompagnement de Phénix, pas une passation hackathon. ✂️ Son périmètre (3 MVP, 10 ateliers, 4 mois) dépasse très largement les ~60 minutes de ce build — ce hackathon ne livre qu'une esquisse d'un seul écran du MVP2. Elle sert ici de **contexte de confirmation**, pas de nouvelle source d'itérations à coder telle quelle :
  - confirme l'alignement de l'Itération 2 (« Qualifier un appel ») avec le MVP2 « Qualifier et anticiper » de la roadmap (idées « Assistant IA d'éligibilité », « Indicateur visuel de qualification », jamais d'éligibilité affirmée) ;
  - contient des idées hors budget hackathon à garder pour une session suivante : assistant IA réel (nécessite `llm.internal`, hors budget de cette itération), profil Phénix préenregistré, matching financeurs, calendrier/rétroplanning automatique ;
  - confirme l'ordre de priorité déjà choisi dans « À venir » ci-dessous (Financeurs ≈ MVP1 « annuaire », Rétroplanning ≈ MVP2, Blocs de texte/Kit de pièces ≈ MVP3).
- **Fiche de spec reçue le 2026-12-10** (« Roadmap des prochaines étapes du hackathon », même consultant) : celle-ci parle bien du hackathon, pas des 4 mois. Elle fixe **six écrans maximum** pour la maquette : Accueil (transverse), Trouver un financement (MVP1), Vérifier une opportunité (MVP2), Mon calendrier (MVP2), Mes dossiers (MVP3), Mes financements (MVP3) — et donne une proposition de contenu pour l'écran Accueil (actions rapides, « Mes prochaines actions » avec échéances, objectif 12 000 €/40 000 € = 30 %, « données fictives de démonstration »). Elle dit explicitement : « la priorité maintenant est donc la maquette fonctionnelle ».
  - ⚠️ **Écart avec la nav déjà codée** : `SECTIONS` dans `frontend/src/app/page.tsx` liste Tableau de bord / Qualifier un appel / Financeurs / Rétroplanning / Blocs de texte / Kit de pièces — 6 items, mais des noms et un découpage différents des 6 écrans canoniques ci-dessus (notamment : pas d'écran « Mes financements » distinct, « Blocs de texte » et « Kit de pièces » que la fiche regroupe dans un seul « Mes dossiers »). À clarifier avec les cadreurs avant de renommer : je ne renomme pas la nav sans confirmation, pour ne pas désaligner la démo déjà signalée à PM Lab.
  - **Tension largeur/profondeur tranchée le 2026-12-10** : le développeur confirme la démarche imposée par eXalTemps — Maquette → PRD → Développement → Tests, les trois MVP déclinés à chaque étape. « La priorité maintenant est donc la maquette fonctionnelle. » Je bascule donc le plan vers la **largeur** : esquisser les 6 écrans canoniques en mode vitrine (visuel, données fictives, sans logique métier), avant d'approfondir une règle de gestion (scoring, rétroplanning...) à l'étape PRD/Développement. L'Itération 2 « Qualifier un appel » (scoring réel) est donc revue ci-dessous : elle devient une itération de renommage de la nav + enrichissement de l'écran Accueil, et le scoring réel passe après, à l'étape Développement.
  - ✂️ Les 6 écrans ne tiennent pas dans une seule itération (règle : un écran nouveau au plus par itération). Découpage proposé : Itération 2 = nav renommée + Accueil enrichi (écran transverse, déjà existant) ; Itérations 3+ = les 5 écrans MVP restants, un ou deux par itération, en vitrine (titre, structure, données fictives, pas de logique), dans l'ordre MVP1 → MVP2 → MVP3 de la fiche.
- **Fiche de spec reçue le 2026-12-10** (« Phénix — Mes financements », prototype interactif de référence réalisé par les cadreurs, document complet avec les 6 écrans détaillés, données de démo, mode test, charte visuelle) : c'est la **maquette cible** du hackathon côté cadrage, pas une passation à coder telle quelle — elle confirme des choix déjà faits et en révèle d'autres bien au-delà du budget :
  - **Confirme** : les 6 libellés de nav canoniques (déjà alignés depuis l'Itération 2), le contenu de l'Accueil (6 actions rapides, « Mes prochaines actions », objectif 12 000 €/40 000 € = 30 %) — déjà codé à l'identique.
  - ⚠️ **Écart de charte visuelle** : la fiche fixe des couleurs et polices précises (orange flamme `#EF5B25`, bleu nuit `#16324F`, jaune soleil `#FFC23C`, titres en Baloo 2, texte en Nunito), alors que notre `globals.css` (Itération 1) utilise des couleurs approchées et la police Arial — elle-même déjà marquée dans la fiche comme non confirmée avec l'association (`assophenix.fr` pas encore relevé). À ne pas retoucher sans décision du développeur/cadreurs : ce serait un changement visible pour un gain non garanti tant que la charte réelle n'est pas confirmée.
  - ✂️ **Écart majeur sur « Vérifier une opportunité »** : la fiche décrit un modèle bien plus riche que notre Itération 3 — un assistant IA avec verdict à 3 états (éligible / à vérifier / non éligible), critères bloquants listés individuellement, questions à poser au financeur, **et** une vérification guidée de secours à 8 questions dont 6 bloquantes, contre un profil Phénix détaillé (FFSA, activités, partenaires, champs « non renseigné » explicites). Notre scoring actuel (3 facteurs, score en %) reste une esquisse simplifiée du même besoin — le modèle complet demanderait `llm.internal` (hors budget, cf. règles du serveur) et une logique de questionnaire bien plus longue qu'une itération de 10 minutes. Je ne le reprends pas sans arbitrage.
  - ✂️ Les écrans **Trouver un financement**, **Mon calendrier**, **Mes dossiers**, **Mes financements** sont décrits avec un niveau de détail (filtres multiples, recherche, feuille de route générée automatiquement, tableau de bord financier avec graphiques) très supérieur à une vitrine de 10 minutes chacune. Le plan « À venir » reste donc des esquisses très simplifiées (titre, structure, données d'exemple), pas des versions conformes à cette fiche, sauf si le développeur réoriente le budget restant dessus.
  - **Mode test** (chronométrage de scénarios avec la trésorière) est une méthodologie de validation pour les cadreurs, pas un écran applicatif — hors périmètre de code.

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

## Itération 2 : L'Accueil montre mes prochaines actions, et la nav porte les 6 écrans canoniques de la fiche eXalTemps

- **Révisée le 2026-12-10** : remplace l'ancienne Itération 2 (« Qualifier un appel » avec scoring réel), reportée à l'étape Développement — cf. décision « largeur d'abord » ci-dessus.
- **Temps restant au début** : 60 minutes (annoncé le 2026-12-10, à l'ouverture de l'itération 2) — largement suffisant pour une itération (~25 min de capacité), marge pour une itération 3 courte si le temps de codage réel le permet.
- **Dans le périmètre** :
  - Renommer `SECTIONS` (nav) selon les 6 écrans canoniques : Accueil, Trouver un financement, Vérifier une opportunité, Mon calendrier, Mes dossiers, Mes financements (tous inactifs sauf Accueil, comme avant).
  - Enrichir l'écran Accueil (ex-Tableau de bord) : bloc « Que souhaitez-vous faire aujourd'hui ? » avec les 6 actions rapides (libellés seulement, pas de lien fonctionnel), bloc « Mes prochaines actions » (3 échéances en dur), mise à jour de l'objectif en données d'exemple fournies par la fiche (12 000 € sur 40 000 €, 30 %).
- **Hors périmètre** : toute logique métier (scoring, rétroplanning réel, actions cliquables), les 5 autres écrans (vitrine en Itérations 3+), connexion à une vraie base de financeurs.
- **Critères d'acceptation** :
  - Étant donné la page d'accueil, quand elle se charge, alors la nav affiche les 6 libellés canoniques de la fiche (Accueil actif, les 5 autres visibles non fonctionnels).
  - Étant donné l'objectif 12 000 €/40 000 €, quand la page se charge, alors la barre de progression affiche 30 % (calculé par `pourcentageObjectif`, pas en dur).
  - Étant donné le bloc « Mes prochaines actions », quand on le lit, alors les 3 échéances d'exemple de la fiche sont visibles avec leur délai.
- **Hypothèse de l'équipe couverte** : aucune hypothèse formalisée dans la passation ; répond à la demande explicite du consultant de prioriser la maquette visuelle avant la logique métier.
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx`, `frontend/src/app/page.module.css` (ajustements), `frontend/src/lib/objectif.test.ts` (cas 30 %).
- **Tests unitaires prévus** : 1, cas `12000/40000 → 30 %` sur `pourcentageObjectif` (déjà testée à 0/50/100 %, on ajoute ce cas).
- **Étapes ajoutées à la démo** : vérifier que les 6 libellés de nav et le bloc « Mes prochaines actions » sont visibles sur l'accueil.
- **Bilan** :
  - Durée de codage réelle : 1 minute (budget de 10 min non atteint, pas de dépassement).
  - Critères d'acceptation : les 3 satisfaits. Nav avec les 6 libellés canoniques (Accueil actif), objectif 12 000 €/40 000 € = 30 % calculé par `pourcentageObjectif` (pas en dur), bloc « Mes prochaines actions » avec les 3 échéances d'exemple de la fiche. Vérifié par `npm test` (4 tests, dont le nouveau cas 30 %), `npm run build` (export statique), et visuellement depuis la machine (`curl localhost:8080/`).
  - Rien de reporté : tout ce qui était « Dans le périmètre » est fait.
  - Le harnais n'a rien bloqué ni refusé : `./scripts/verifier-deployabilite.sh` ne signale aucune borne.
  - **Modifications** :
    - `frontend/src/lib/objectif.test.ts` — ajout du cas `12000/40000 → 30 %` — critère 2.
    - `frontend/src/app/page.tsx` — nav renommée aux 6 écrans canoniques, bloc « Que souhaitez-vous faire aujourd'hui ? » (actions rapides en libellés), bloc « Mes prochaines actions » (3 échéances), objectif remplacé par 12 000 €/40 000 € — critères 1, 2 et 3.
    - `frontend/src/app/page.module.css` — styles des actions rapides (puces arrondies) et de la liste de prochaines actions — critère 1.
    - `e2e/demo.spec.ts` — étape « Tableau de bord » corrigée pour coller au nouveau contenu de l'Accueil (ancien texte « dossiers déposés »/« sécurisés sur » disparu), et nouvelle étape sur « Mes prochaines actions » + nav 6 sections (hors DoD).
  - **Provisoire, à reprendre** : les actions rapides et les 5 autres entrées de nav restent des libellés sans page (vitrine) ; les 3 échéances et l'objectif 12 000 €/40 000 € sont en dur, à remplacer par une vraie source à l'étape Développement.
  - **Déploiement** : image frontend reconstruite et publiée (`localhost:5000/team04/frontend:dev`, l'api n'a pas changé), `podman compose up -d --force-recreate` effectué. Vérifié depuis la machine : `localhost:8080/` affiche l'Accueil (nav 6 sections, 12 000 €/40 000 € = 30 %, prochaines actions), `/health` et `/sante` (8080 et 8081) répondent tous 200. `$URL_PUBLIQUE/health` et `/sante` restent à vérifier par le développeur dans son navigateur (demandé, non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 2` exécuté avec succès (`moteur_avance: false`).
  - **Démo** (`e2e/demo.spec.ts`, hors DoD) : étape 2 corrigée (contenu changé depuis l'itération 1), étape 3 ajoutée. `npx playwright test e2e/demo.spec.ts` passe en headless contre `localhost:8080`.
  - **Commit** : à faire juste après ce bilan.

---

## Itération 3 : La trésorière peut vérifier une opportunité avec un vrai score, sur un seul écran

- **Temps restant au début** : 60 minutes (annoncé le 2026-12-10, à l'ouverture de l'itération 3).
- **⚠️ Changement de priorité, décidé par le développeur le 2026-12-10** : après la demande d'un « prototype fonctionnel des MVP » (trop grosse pour le hackathon, cf. échange précédent), le développeur choisit de basculer **un seul écran** en profondeur plutôt que les 3 MVP en largeur. Les autres écrans vitrine (Trouver un financement, Mon calendrier, Mes dossiers, Mes financements) restent en attente — à confirmer avec les cadreurs que ce choix ne change pas l'ordre validé de la maquette.
- **Dans le périmètre** : reprend le contenu détaillé de l'ancienne Itération 2 (« Qualifier un appel »), renommé à l'écran canonique **Vérifier une opportunité** (MVP2) :
  - une page dédiée (`frontend/src/app/verifier-une-opportunite/page.tsx`), liée depuis la nav (qui devient le premier lien fonctionnel) ;
  - un petit formulaire (public visé, territoire, type d'aide) et un résultat sous forme de score + liste de points à vérifier — jamais une éligibilité affirmée (contrainte de l'association) ;
  - logique de scoring en dur (règles simples, pas d'IA ni d'appel à `llm.internal` dans le budget de cette itération).
- **Hors périmètre** : connexion à une vraie base de financeurs, sauvegarde du résultat, les 4 autres écrans vitrine, l'assistant IA réel et le profil Phénix préenregistré.
- **Critères d'acceptation** :
  - Étant donné un appel à projets dont le public et le territoire correspondent à Phénix, quand la trésorière remplit le formulaire, alors le score affiché est élevé et les points à vérifier sont listés (jamais « éligible » tout court).
  - Étant donné un appel hors critères (ex. autre région), quand elle le qualifie, alors le score affiché est bas, avec la raison.
  - Étant donné le résultat affiché, quand on le lit, alors le texte renvoie explicitement à « vérifier sur la source officielle ».
- **Hypothèse de l'équipe couverte** : aucune hypothèse formalisée dans la passation ; répond au premier point du job-to-be-done (« savoir vite si Phénix entre dans les critères »).
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/app/verifier-une-opportunite/page.tsx`, un module de scoring pur testable (`frontend/src/lib/scoring.ts`), lien de nav dans `page.tsx`.
- **Tests unitaires prévus** : 2 à 3, sur la fonction de scoring (cas favorable, cas défavorable, cas limite).
- **Étapes ajoutées à la démo** : depuis l'Accueil, ouvrir « Vérifier une opportunité », remplir le formulaire avec un cas passant, vérifier le score affiché.
- **Bilan** :
  - Durée de codage réelle : environ 10 minutes (budget atteint, pas franchement dépassé — le développeur n'a pas été interrompu pour une décision de dépassement).
  - Critères d'acceptation : les 3 satisfaits. Cas favorable (public « correspond », territoire « Pays d'Aix », aide « financière ») → score 100 %, aucun point bloquant. Cas défavorable (public « autre », territoire « autre », aide « autre ») → score 0 %, 2 points bloquants listés avec leur raison. Le résultat affiche toujours « Ceci n'est pas une éligibilité confirmée » et un point générique « vérifier sur la source officielle ». Vérifié par `npm test` (3 tests sur `qualifierOpportunite`) et par `e2e/demo.spec.ts` rejoué en vrai navigateur (Playwright, headless) contre le conteneur déployé — pas seulement un `curl`.
  - Rien de reporté côté scoring : les 3 critères sont couverts. Reste hors périmètre comme prévu : les 4 autres écrans vitrine, la connexion à une vraie base de financeurs, l'IA réelle.
  - **Deux bugs de déploiement trouvés et corrigés pendant la vérification** (non prévus au plan, découverts seulement maintenant car les itérations 1 et 2 n'avaient aucun JavaScript interactif à exécuter côté client) :
    - ⚠️ La CSP posée en itération 1 (`script-src 'self'`) bloquait les scripts inline d'hydratation de Next.js (`__next_f.push(...)`), donc React ne s'hydratait sur **aucune** page (erreur #412) et le formulaire ne répondait jamais au clic. Corrigé en ajoutant `'unsafe-inline'` à `script-src` dans `frontend/nginx.conf` — un affaiblissement sciemment choisi faute de temps pour une alternative plus sûre (hashes CSP calculés au build, ou un serveur Node avec nonce au lieu de l'export statique), documenté en commentaire dans le fichier pour une itération future.
    - `frontend/public/logo.png` était en permissions `600` sur l'hôte, copiées telles quelles dans l'image (403 chez nginx, qui tourne avec un utilisateur non-root). Corrigé par `chmod 644` sur le fichier source et par un `RUN chmod -R a+rX /usr/share/nginx/html` ajouté à `frontend/Dockerfile`, pour que le build soit robuste même si l'umask de l'hôte change.
  - Le harnais n'a rien bloqué ni refusé : `./scripts/verifier-deployabilite.sh` ne signale aucune borne ; `npm test` passe (2 + 7 tests).
  - **Modifications** :
    - `frontend/src/lib/scoring.ts` — fonction pure `qualifierOpportunite` (points par public/territoire/type d'aide, liste de points à vérifier dont des points bloquants) — sert les 3 critères.
    - `frontend/src/lib/scoring.test.ts` — 3 tests (favorable, défavorable, limite) — DoD point 2.
    - `frontend/src/app/verifier-une-opportunite/page.tsx` — nouvel écran : formulaire + résultat (score, barre, points à vérifier, avertissement) — critères 1 à 3.
    - `frontend/src/app/verifier-une-opportunite/page.module.css` — mise en page du formulaire et de la carte résultat.
    - `frontend/src/app/page.tsx` — le lien de nav « Vérifier une opportunité » devient fonctionnel (`href` au lieu de `null`).
    - `e2e/demo.spec.ts` — étape 4 ajoutée : ouvrir l'écran, soumettre le cas favorable, vérifier le score 100 % et l'avertissement.
    - `frontend/nginx.conf` — CSP `script-src` élargie à `'unsafe-inline'` — corrige le bug d'hydratation ci-dessus, condition de fonctionnement du formulaire.
    - `frontend/Dockerfile` — `RUN chmod -R a+rX /usr/share/nginx/html` ajouté après la copie des fichiers statiques — corrige le 403 sur `logo.png`.
    - `frontend/public/logo.png` — permissions hôte corrigées (`644`) en complément du fix Dockerfile.
  - **Provisoire, à reprendre** : le scoring est un barème en dur (pas de pondération configurable), pas de persistance du résultat, pas de lien vers une vraie fiche financeur. La CSP affaiblie (`'unsafe-inline'`) est à durcir dans une itération dédiée si le temps du hackathon le permet.
  - **Déploiement** : image frontend reconstruite et publiée (`localhost:5000/team04/frontend:dev`), `podman compose up -d --force-recreate frontend` effectué (un message `pod already exists` est apparu mais sans conséquence : le conteneur a bien redémarré avec la nouvelle image, vérifié par `podman ps`). Vérifié depuis la machine : `localhost:8080/verifier-une-opportunite` répond 200, `logo.png` répond 200, `/health` et `/sante` (8080 et 8081) répondent 200, et `e2e/demo.spec.ts` rejoué en vrai navigateur confirme le scénario complet (nav → formulaire → score 100 %). `$URL_PUBLIQUE/health` et `/sante` restent à vérifier par le développeur dans son navigateur (demandé, non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 3` exécuté avec succès (`moteur_avance: false`).
  - **Démo** (`e2e/demo.spec.ts`, hors DoD) : étape 4 ajoutée et vérifiée en vrai navigateur (pas seulement un rendu serveur) — c'est ce test qui a révélé les deux bugs de déploiement ci-dessus.
  - **Commit** : à faire juste après ce bilan.

---

## Itération 4 : La trésorière trouve un financement dans l'annuaire, avec une recherche simple

- **Temps restant au début** : 60 minutes (annoncé le 2026-12-10, pour enchaîner les 4 écrans vitrine restants). ⚠️ Capacité serrée : ~15 min/écran (codage + déploiement) si on veut les 4 ; je vise une itération compacte et je redemande le temps restant si un écran dérape.
- **Dans le périmètre** : nouvelle page `/trouver-un-financement` (MVP1) : les 8 opportunités d'exemple de la fiche (nom, organisme, montant max, date de clôture), un champ de recherche texte qui filtre en direct (nom/organisme/thème), un compteur « X opportunités sur 8 ». Lien de nav devient fonctionnel.
- **Hors périmètre** : filtres par thème/type/disponibilité, bouton « Ajouter une opportunité » (assistant IA), lien direct vers « Vérifier une opportunité », vraie base de financeurs.
- **Critères d'acceptation** :
  - Étant donné la page, quand elle charge, alors les 8 opportunités d'exemple s'affichent (nom, organisme, montant, date de clôture).
  - Étant donné un terme de recherche (ex. « vélo »), quand on le saisit, alors seules les opportunités correspondantes restent visibles.
  - Étant donné le filtre actif, quand on lit le compteur, alors il affiche le nombre de résultats sur 8.
- **Hypothèse de l'équipe couverte** : aucune formalisée ; répond au besoin « base partagée des financeurs » de la fiche.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/lib/opportunites.ts` (données + fonction de filtre pure), `frontend/src/lib/opportunites.test.ts`, `frontend/src/app/trouver-un-financement/page.tsx`, `frontend/src/app/trouver-un-financement/page.module.css`, `frontend/src/app/page.tsx` (lien nav).
- **Tests unitaires prévus** : 2, sur la fonction de filtre (terme trouvé, terme absent).
- **Étapes ajoutées à la démo** : depuis l'Accueil, ouvrir « Trouver un financement », taper un terme, vérifier que la liste se filtre.
- **Bilan** :
  - Durée de codage réelle : 1 minute (budget non atteint).
  - Critères d'acceptation : les 3 satisfaits. Les 8 opportunités s'affichent (nom, organisme, montant, clôture), la recherche « vélo » ne laisse qu'une carte, le compteur affiche « 1 opportunité sur 8 ». Vérifié par `npm test` (2 tests sur `filtrerOpportunites`), `npm run build`, `curl` sur le conteneur déployé, et `e2e/demo.spec.ts` rejoué en vrai navigateur.
  - Rien de reporté : tout ce qui était « Dans le périmètre » est fait.
  - Le harnais n'a rien bloqué : `./scripts/verifier-deployabilite.sh` ne signale aucune borne ; `npm test` passe (2 + 9 tests).
  - **Modifications** :
    - `frontend/src/lib/opportunites.ts` — données d'exemple (8 opportunités de la fiche) + fonction pure `filtrerOpportunites` — sert les 3 critères.
    - `frontend/src/lib/opportunites.test.ts` — 2 tests (terme trouvé, terme absent) — DoD point 2.
    - `frontend/src/app/trouver-un-financement/page.tsx` — nouvel écran : champ de recherche, compteur, liste de cartes — critères 1 à 3.
    - `frontend/src/app/trouver-un-financement/page.module.css` — mise en page des cartes et du champ de recherche.
    - `frontend/src/app/page.tsx` — lien de nav « Trouver un financement » devient fonctionnel.
    - `e2e/demo.spec.ts` — étape 5 ajoutée (recherche « vélo », compteur).
  - **Provisoire, à reprendre** : pas de filtres thème/type/disponibilité, pas de bouton « Ajouter une opportunité », pas de lien direct vers « Vérifier une opportunité » depuis une carte.
  - **Déploiement** : image frontend reconstruite et publiée, `podman compose up -d --force-recreate frontend` effectué (même message bénin `pod already exists` qu'en itération 3, sans conséquence). Vérifié : `localhost:8080/trouver-un-financement` répond 200 avec les données attendues, démo e2e complète passe. `$URL_PUBLIQUE` reste à vérifier par le développeur (non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 4` exécuté avec succès (`moteur_avance: false`).
  - **Commit** : à faire juste après ce bilan.

## Itération 5 : La trésorière voit ses prochaines échéances, classées par type

- **Dans le périmètre** : nouvelle page `/mon-calendrier` (MVP2), vitrine simplifiée (pas de grille mensuelle) : liste chronologique des échéances d'exemple de la fiche (clôtures de financeurs, dates limites de dossiers, tâches), triées par date, chacune avec une pastille de couleur selon son type (orange = clôture, bleu = date limite, jaune = tâche) et une légende. Lien de nav devient fonctionnel.
- **Hors périmètre** : vue mensuelle en grille avec navigation, alertes e-mail, cases à cocher sur les tâches, rétroplanning détaillé par dossier.
- **Critères d'acceptation** :
  - Étant donné la page, quand elle charge, alors les échéances d'exemple s'affichent triées par date croissante.
  - Étant donné une échéance, quand on la lit, alors sa pastille de couleur correspond à son type.
  - Étant donné la légende, quand on la lit, alors elle explique les 3 couleurs.
- **Hypothèse de l'équipe couverte** : aucune formalisée ; répond au besoin « alertes et rétroplanning » de la fiche, en version vitrine.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/lib/echeances.ts` (données + tri), `frontend/src/lib/echeances.test.ts`, `frontend/src/app/mon-calendrier/page.tsx`, `frontend/src/app/mon-calendrier/page.module.css`, `frontend/src/app/page.tsx` (lien nav).
- **Tests unitaires prévus** : 1 à 2, sur la fonction de tri par date.
- **Étapes ajoutées à la démo** : depuis l'Accueil, ouvrir « Mon calendrier », vérifier la première échéance affichée.
- **Bilan** :
  - Durée de codage réelle : 1 minute (budget non atteint).
  - Critères d'acceptation : les 3 satisfaits. Les échéances s'affichent triées par date croissante (tâches de décembre 2026 avant les clôtures/dates limites de janvier-février 2027), chaque ligne porte une pastille colorée selon son type, une légende explique les 3 couleurs. Vérifié par `npm test` (2 tests sur `trierParDate`), `npm run build`, `curl` sur le conteneur déployé, et `e2e/demo.spec.ts` rejoué en vrai navigateur.
  - Rien de reporté : tout ce qui était « Dans le périmètre » est fait.
  - Le harnais n'a rien bloqué : `./scripts/verifier-deployabilite.sh` ne signale aucune borne ; `npm test` passe (2 + 11 tests).
  - **Modifications** :
    - `frontend/src/lib/echeances.ts` — données d'exemple + fonction pure `trierParDate` — sert les 3 critères.
    - `frontend/src/lib/echeances.test.ts` — 2 tests (tri mixte, non-mutation du tableau d'origine) — DoD point 2.
    - `frontend/src/app/mon-calendrier/page.tsx` — nouvel écran (composant serveur, pas de `useState`) : légende + liste triée avec pastilles de couleur — critères 1 à 3.
    - `frontend/src/app/mon-calendrier/page.module.css` — pastilles, légende, lignes de la liste.
    - `frontend/src/app/page.tsx`, `frontend/src/app/trouver-un-financement/page.tsx`, `frontend/src/app/verifier-une-opportunite/page.tsx` — lien de nav « Mon calendrier » devient fonctionnel partout (cohérence inter-écrans).
    - `e2e/demo.spec.ts` — étape 6 ajoutée.
  - **Provisoire, à reprendre** : pas de vue mensuelle en grille, pas de navigation d'un mois à l'autre, pas de cases à cocher sur les tâches, pas d'alertes e-mail.
  - **Déploiement** : image frontend reconstruite et publiée, `podman compose up -d --force-recreate frontend` effectué (même message bénin `pod already exists`, sans conséquence). Vérifié : `localhost:8080/mon-calendrier` répond 200 avec les données attendues, démo e2e complète passe. `$URL_PUBLIQUE` reste à vérifier par le développeur (non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 5` exécuté avec succès (`moteur_avance: false`).
  - **Commit** : à faire juste après ce bilan.

## Itération 6 : La trésorière voit l'état de ses dossiers, étapes et documents

- **Dans le périmètre** : nouvelle page `/mes-dossiers` (MVP3), vitrine simplifiée (pas d'édition, pas de dépôt de fichier, pas d'aide à la rédaction) : les 2 dossiers d'exemple de la fiche (Séjour vélo, Fonctionnement sport 2027), chacun avec titre, financeur, date limite, barre de progression (étapes faites/total), liste des étapes (cochées ou non) et liste des documents avec leur statut (Prêt / À mettre à jour / Manquant). Lien de nav devient fonctionnel partout.
- **Hors périmètre** : sélection d'un dossier (les 2 sont affichés en continu, pas de navigation maître-détail), ajout/édition d'étape, dépôt de fichier, blocs de texte réutilisables, notes de passation.
- **Critères d'acceptation** :
  - Étant donné la liste des dossiers, quand elle charge, alors les 2 dossiers d'exemple s'affichent avec leur date limite et une barre de progression.
  - Étant donné un dossier, quand on lit ses étapes, alors chacune affiche son état (faite ou à faire).
  - Étant donné les documents d'un dossier, quand on les lit, alors chacun affiche son statut (Prêt / À mettre à jour / Manquant).
- **Hypothèse de l'équipe couverte** : aucune formalisée ; répond au besoin « feuille de route et textes réutilisables » de la fiche, en version vitrine (sans les textes réutilisables).
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/lib/dossiers.ts` (données + calcul de progression), `frontend/src/lib/dossiers.test.ts`, `frontend/src/app/mes-dossiers/page.tsx`, `frontend/src/app/mes-dossiers/page.module.css`, liens de nav dans les écrans existants.
- **Tests unitaires prévus** : 2, sur la fonction de calcul de progression (0 %, pourcentage intermédiaire).
- **Étapes ajoutées à la démo** : depuis Mon calendrier, ouvrir « Mes dossiers », vérifier le détail du dossier Séjour vélo.
- **Bilan** :
  - Durée de codage réelle : 2 minutes (budget non atteint).
  - Critères d'acceptation : les 3 satisfaits. Les 2 dossiers s'affichent avec date limite et barre de progression (0 % pour Séjour vélo, 25 % pour Fonctionnement sport 2027), chaque étape affiche son état (✅ ou ☐), chaque document affiche son statut avec une couleur (vert/orange/rouge). Vérifié par `npm test` (2 tests sur `progression`), `npm run build`, `curl` sur le conteneur déployé, et `e2e/demo.spec.ts` rejoué en vrai navigateur.
  - Rien de reporté : tout ce qui était « Dans le périmètre » est fait.
  - Le harnais n'a rien bloqué : `./scripts/verifier-deployabilite.sh` ne signale aucune borne ; `npm test` passe (2 + 13 tests).
  - **Modifications** :
    - `frontend/src/lib/dossiers.ts` — données des 2 dossiers d'exemple + fonction pure `progression` — sert les 3 critères.
    - `frontend/src/lib/dossiers.test.ts` — 2 tests (0 %, 25 %) — DoD point 2.
    - `frontend/src/app/mes-dossiers/page.tsx` — nouvel écran (composant serveur) : les 2 dossiers avec étapes et documents — critères 1 à 3.
    - `frontend/src/app/mes-dossiers/page.module.css` — mise en page des cartes dossier, étapes, badges de statut documents.
    - `frontend/src/app/page.tsx`, `frontend/src/app/trouver-un-financement/page.tsx`, `frontend/src/app/verifier-une-opportunite/page.tsx`, `frontend/src/app/mon-calendrier/page.tsx` — lien de nav « Mes dossiers » devient fonctionnel partout.
    - `e2e/demo.spec.ts` — étape 7 ajoutée.
  - **Provisoire, à reprendre** : pas de sélection de dossier (vue unique avec tous les dossiers listés), pas d'aide à la rédaction, pas de dépôt de fichier, pas de notes de passation.
  - **Déploiement** : image frontend reconstruite et publiée, `podman compose up -d --force-recreate frontend` effectué (même message bénin `pod already exists`, sans conséquence). Vérifié : `localhost:8080/mes-dossiers` répond 200 avec les données attendues, démo e2e complète passe. `$URL_PUBLIQUE` reste à vérifier par le développeur (non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 6` exécuté avec succès (`moteur_avance: false`).
  - **Commit** : à faire juste après ce bilan.

## Itération 7 : La trésorière voit où en est son objectif de financement annuel

- **Dans le périmètre** : nouvelle page `/mes-financements` (MVP3), vitrine simplifiée (pas de graphique, pas d'édition) : les 4 indicateurs de la fiche (objectif, obtenu, en attente, en préparation, reste à financer) et le tableau des demandes d'exemple (financeur, projet, étape, montant demandé, montant obtenu). Lien de nav devient fonctionnel partout.
- **Hors périmètre** : graphique en barres par financeur, objectif modifiable, édition du tableau, ajout d'une demande.
- **Critères d'acceptation** :
  - Étant donné la page, quand elle charge, alors les indicateurs (obtenu, en attente, en préparation, reste à financer) s'affichent, avec le reste à financer calculé (objectif − obtenu), pas en dur.
  - Étant donné le tableau des demandes, quand on le lit, alors les 6 demandes d'exemple s'affichent avec leur étape (À qualifier, En préparation, Déposé ou Accordé).
  - Étant donné une demande accordée, quand on la lit, alors son montant obtenu est visible (pas seulement le montant demandé).
- **Hypothèse de l'équipe couverte** : aucune formalisée ; répond au besoin « savoir où on en est par rapport à l'objectif » de la fiche.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/lib/financements.ts` (données + calcul du reste à financer), `frontend/src/lib/financements.test.ts`, `frontend/src/app/mes-financements/page.tsx`, `frontend/src/app/mes-financements/page.module.css`, liens de nav dans les écrans existants.
- **Tests unitaires prévus** : 2, sur la fonction de calcul du reste à financer.
- **Étapes ajoutées à la démo** : depuis Mes dossiers, ouvrir « Mes financements », vérifier l'indicateur de reste à financer.
- **Bilan** : Codage réel : 3 minutes, sans dépassement. Les 3 critères d'acceptation sont satisfaits : les 4 indicateurs s'affichent (objectif, obtenu, en attente, en préparation) plus le reste à financer calculé par `resteAFinancer(objectif, obtenu)` (pas en dur) ; les 6 demandes d'exemple s'affichent avec leur étape (À qualifier, En préparation, Déposé, Accordé) ; les 3 demandes « Accordé » montrent leur montant obtenu, les autres un tiret. Provisoire : pas de graphique par financeur, objectif et montants non modifiables, pas d'ajout de demande — conforme au hors périmètre annoncé. Point de vigilance corrigé en cours de plan : les 4 montants (obtenu/en attente/en préparation/reste à financer) de la fiche ne sont pas une partition de l'objectif (leur somme ne fait pas 40 000 €) ; le reste à financer n'est donc calculé qu'à partir de objectif et obtenu, comme documenté dans le critère d'acceptation.
  - **Modifications** :
    - `frontend/src/lib/financements.ts` : types `EtapeDemande`/`Demande`, données d'exemple `DEMANDES` (6 demandes de la fiche), constantes `OBJECTIF_EUROS`/`OBTENU_EUROS`/`EN_ATTENTE_EUROS`/`EN_PREPARATION_EUROS`, fonction pure `resteAFinancer`. Sert le critère 1.
    - `frontend/src/lib/financements.test.ts` : 2 tests sur `resteAFinancer` (calcul normal, plancher à 0). Sert le point 2 de la DoD.
    - `frontend/src/app/mes-financements/page.tsx` : nouvelle page, bandeau des 5 indicateurs puis tableau des demandes avec pastille d'étape colorée et montant obtenu conditionnel. Sert les 3 critères.
    - `frontend/src/app/mes-financements/page.module.css` : styles des indicateurs et du tableau, pastilles d'étape par couleur.
    - `frontend/src/app/page.tsx`, `trouver-un-financement/page.tsx`, `verifier-une-opportunite/page.tsx`, `mon-calendrier/page.tsx`, `mes-dossiers/page.tsx` : lien de nav « Mes financements » activé (`href: "/mes-financements"`) sur les 5 écrans existants.
    - `e2e/demo.spec.ts` : étape « Je consulte mes financements » ajoutée à la suite du cas passant.
  - **Déploiement** : build + push `localhost:5000/team04/frontend:dev`, `podman compose up -d --force-recreate frontend` ; `curl localhost:8080/mes-financements` renvoie 200 avec le contenu attendu. Contrat de déployabilité : aucune borne franchie. Démo Playwright (6 étapes, tout l'écran) : passe.
  - **Signal PM Lab** : version 7 enregistrée (`moteur_avance: false`).
  - **Commit** : à la fin de ce lot d'itérations (4 à 7).

---

Toutes les itérations détaillées ci-dessus (4 à 7) ont été codées, déployées et signalées à la demande du développeur, qui a confirmé un temps restant d'1h pour ce lot. Les 6 écrans de la fiche prototype sont maintenant en ligne, dans une version vitrine simplifiée par rapport au prototype complet des cadreurs — voir les écarts ⚠️/✂️ notés en tête de ce fichier (charte visuelle, assistant IA de Vérifier une opportunité, calendrier sans grille mensuelle, absence de dépôt de documents et d'édition des montants).

## Note : demande du développeur le 2026-12-10 (après l'itération 7)

Le développeur a demandé en un seul message : plus d'éléments cliquables sur les écrans existants, un CRUD complet (ajouter/modifier/supprimer un financement), et une refonte graphique complète du site façon commelesautres.org en orange/noir. ✂️ Trop gros pour une itération, et les trois chantiers n'ont pas la même taille : signalé au développeur, qui a confirmé qu'il reste plus d'1h et choisi de prioriser le premier chantier (interactivité sur l'existant, dans la charte Phénix actuelle). Le CRUD financements est noté en « À venir » : il demande une vraie persistance (API + Postgres), donc une entrée `adr.md` et plusieurs itérations, pas un ajout en mémoire qui donnerait une fausse impression de sauvegarde. La refonte graphique façon commelesautres.org est écartée : site vitrine public pour association (dons, newsletter, mega-menus) sans rapport avec l'outil interne de suivi de financements de la passation, et qui écraserait la charte déjà validée par les cadreurs.

## Itération 8 : La trésorière peut cocher une étape de dossier et repérer une opportunité

- **Dans le périmètre** : rendre interactifs deux écrans déjà en ligne, sans toucher à la charte visuelle ni à la structure de page. Sur Mes dossiers : cliquer sur une étape bascule son état (faite ↔ à faire), la barre de progression et le % se recalculent immédiatement. Sur Trouver un financement : cliquer sur une carte la marque comme « repérée » (mise en avant visuelle), un reclic annule.
- **Hors périmètre** : toute sauvegarde réelle (état remis à zéro au rechargement, clairement assumé comme démonstratif) ; CRUD financements ; refonte graphique.
- **Critères d'acceptation** :
  - Étant donné le dossier « Fonctionnement sport 2027 » (1/4 étape faite, 25 %), quand je clique sur une étape « à faire », alors elle passe « faite » et la progression affiche 50 %, puis un reclic revient à 25 %.
  - Étant donné la liste des opportunités, quand je clique sur une carte, alors elle s'affiche comme repérée (style distinct), et un reclic annule l'état.
  - Étant donné ces interactions, quand je recharge la page, alors tout revient à l'état d'origine (pas de fausse persistance).
- **Hypothèse de l'équipe couverte** : aucune formalisée ; répond à la demande du développeur d'une meilleure « vision fonctionnelle » sur les écrans déjà livrés.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/lib/dossiers.ts` (fonction pure de bascule d'étape), `frontend/src/lib/dossiers.test.ts`, `frontend/src/app/mes-dossiers/page.tsx` (passage en composant client), `frontend/src/app/mes-dossiers/page.module.css`, `frontend/src/app/trouver-un-financement/page.tsx` (état de repérage), `frontend/src/app/trouver-un-financement/page.module.css`.
- **Tests unitaires prévus** : 2, sur la fonction pure de bascule d'étape (bascule faite→à-faire et inverse, n'affecte pas les autres étapes).
- **Étapes ajoutées à la démo** : sur Mes dossiers, cocher une étape et vérifier que le % change.
- **Bilan** : Codage réel : 1 minute, sans dépassement. Les 3 critères sont satisfaits : cliquer sur « Mettre à jour les comptes approuvés » (faite) du dossier « Fonctionnement sport 2027 » la repasse « à faire » et la progression passe de 25 % à 0 %, un reclic revient à 25 % ; cliquer sur une carte d'opportunité la marque « repérée » (étoile + contour orange), un reclic annule ; un rechargement de page remet tout à l'état d'origine (state React non persisté, assumé comme démonstratif).
  - **Modifications** :
    - `frontend/src/lib/dossiers.ts` : nouvelle fonction pure `basculerEtape(dossier, index)`, immuable (retourne un nouveau dossier). Sert le critère 1.
    - `frontend/src/lib/dossiers.test.ts` : 2 tests ajoutés (bascule à-faire→faite, bascule faite→à-faire, sans effet sur les autres étapes). Sert le point 2 de la DoD.
    - `frontend/src/app/mes-dossiers/page.tsx` : passage en composant client (`"use client"`), état local `dossiers`, chaque étape devient un `<button aria-pressed>` qui appelle `basculerEtape`. Sert les critères 1 et 3.
    - `frontend/src/app/mes-dossiers/page.module.css` : styles du bouton d'étape (hover, focus-visible orange), sans changer la charte.
    - `frontend/src/app/trouver-un-financement/page.tsx` : état local `reperees` (Set de noms), chaque carte devient un `<button aria-pressed>` qui bascule le repérage (étoile + style). Sert les critères 2 et 3.
    - `frontend/src/app/trouver-un-financement/page.module.css` : la carte passe de `<li>` à `<button>` stylé (reset des styles natifs), classe `.carteReperee` (contour + ombre orange).
    - `e2e/demo.spec.ts` : étape « Je coche une étape et je vois la progression changer » ajoutée.
  - **Provisoire, à reprendre** : aucune des deux interactions n'est sauvegardée (ni en base, ni en `localStorage`) — assumé explicitement dans le plan, pas une omission. Le CRUD financements avec vraie persistance reste en « À venir ».
  - **Déploiement** : build + push `localhost:5000/team04/frontend:dev`, `podman compose up -d --force-recreate frontend` (message bénin habituel `pod already exists`, sans conséquence). Vérifié : `localhost:8080/mes-dossiers` répond 200 et contient la classe `etapeBouton`. Contrat de déployabilité : aucune borne franchie. Démo Playwright (8 étapes) : passe.
  - **Signal PM Lab** : version 8 enregistrée (`moteur_avance: false`).
  - **Commit** : à faire juste après ce bilan.

## Note : CRUD financements demandé le 2026-12-10 — sizing révisé

Le développeur a choisi le CRUD financements comme priorité suivante, temps restant « plus d'1h ». Entrée `adr.md` ajoutée avant de coder (nouvelle dépendance `pg`, persistance sur le Postgres partagé de la plateforme). ⚠️ Révision par rapport à l'annonce initiale de 3 itérations (ajouter/modifier/supprimer) : un CRUD réel touche trop de fichiers à la fois (base + API + frontend) pour tenir le budget d'une itération si « ajouter » inclut le formulaire visible. Découpage retenu, en 4 itérations :

- **Itération 9** : plomberie backend seule — Postgres branché, migration au boot, route `GET /api/v1/financements` (liste) et `POST /api/v1/financements` (créer) réellement persistées. Pas de changement visible côté écran : démonstration par l'API (`curl`), pas par l'interface.
- **Itération 10** : le formulaire « Ajouter un financement » sur `/mes-financements` appelle l'API réelle ; le tableau se recharge depuis l'API au lieu des données en dur. C'est l'itération où « ajouter un financement » devient visible et persisté pour l'équipe.
- **Itération 11** : modifier une demande existante (étape, montant obtenu).
- **Itération 12** : supprimer une demande.

Les indicateurs agrégés (objectif, obtenu, en attente, en préparation) restent en dur à travers ces 4 itérations : seul le tableau des demandes devient réel, comme noté dans l'ADR.

## Itération 9 : Les demandes de financement sont réellement sauvegardées en base (plomberie)

- **Dans le périmètre** : brancher `api/` sur Postgres (`postgres.internal`, base `team04`), créer la table `financements` au démarrage (migration au boot), la peupler avec les 6 demandes d'exemple déjà affichées si elle est vide, exposer `GET /api/v1/financements` (liste) et `POST /api/v1/financements` (créer, avec validation). Aucun écran ne change : vérification par appel direct à l'API.
- **Hors périmètre** : formulaire visible sur `/mes-financements` (itération 10), modifier/supprimer (itérations 11/12), recalcul des indicateurs agrégés depuis la base.
- **Critères d'acceptation** :
  - Étant donné l'API qui démarre pour la première fois, quand j'appelle `GET /api/v1/financements`, alors je reçois les 6 demandes d'exemple (migration + seed effectués).
  - Étant donné un corps JSON valide, quand j'appelle `POST /api/v1/financements`, alors la demande est créée (201, visible ensuite dans `GET /api/v1/financements`) et persiste après un redémarrage du conteneur `api`.
  - Étant donné un corps JSON invalide (financeur vide, étape inconnue, montant non numérique), quand j'appelle `POST /api/v1/financements`, alors je reçois 400 avec un message d'erreur, rien n'est créé.
- **Hypothèse de l'équipe couverte** : aucune ; répond à la demande du développeur d'une vraie persistance.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `adr.md` (fait), `api/package.json` (dépendance `pg` + `@types/pg`, ❗️ signalée), `api/Dockerfile` (ajoute `npm ci`), `api/src/db.ts` (connexion, migration, requêtes), `api/src/financements.ts` (validation pure, testable), `api/src/routes.ts` (routes async), `api/src/server.ts` (lecture du corps, démarrage asynchrone), `podman-compose.yml` (variables `DB_*` du service `api`), `.env.example` (documente les nouvelles variables).
- **Tests unitaires prévus** : 2 à 3, sur la fonction pure de validation (`financements.ts`) : accepte une demande valide, rejette un financeur vide, rejette une étape inconnue.
- **Étapes ajoutées à la démo** : aucune (pas de changement visible côté écran cette fois) ; la démo Playwright n'est pas affectée.
- **Bilan** :
  - Codage réel : 5 minutes, dans le budget. Pas de dépassement, pas de question au développeur nécessaire.
  - Les 3 critères d'acceptation sont satisfaits, vérifiés par `curl` :
    - `GET /api/v1/financements` sur une base fraîchement migrée renvoie les 6 demandes d'exemple.
    - `POST /api/v1/financements` avec un corps valide renvoie 201 et la demande créée ; après `--force-recreate` du conteneur `api`, un second `GET` renvoie les 7 lignes (les 6 d'origine + la nouvelle), sans doublon de seed.
    - `POST /api/v1/financements` avec un financeur vide renvoie 400 et `{"erreur":"financeur requis"}`, rien n'est créé.
  - `npm test` (racine, api + frontend) passe : 2+6 fichiers, 23 tests. `./scripts/verifier-deployabilite.sh` : aucune borne franchie.
  - **Modifications** :
    - `adr.md` : entrée du 2026-12-10 — décision d'utiliser `pg` + le Postgres partagé de la plateforme (`postgres.internal`/`team04`) plutôt qu'un Postgres applicatif dédié, migration au démarrage.
    - `api/package.json`, `api/package-lock.json` : ajout de la dépendance `pg` et du type `@types/pg`.
    - `api/src/financements.ts` : logique métier pure, `validerFinancement`, sert les 3 critères (validation côté création).
    - `api/src/financements.test.ts` : 3 tests unitaires sur `validerFinancement` (demande valide, financeur vide, étape inconnue) — critère 3.
    - `api/src/db.ts` : pool `pg`, `migrer()` (création de table + seed idempotent), `listerFinancements()`, `ajouterFinancement()` — critères 1 et 2.
    - `api/src/routes.ts` : routes `GET`/`POST /api/v1/financements`, router devenu async — critères 1, 2, 3.
    - `api/src/routes.test.ts` : ajout d'un test 400 sur corps invalide (sans toucher la base) — critère 3.
    - `api/src/server.ts` : lecture du corps de requête, migration non bloquante au démarrage (le `/health` reste rapide même si la base est lente), gestion d'erreur 500.
    - `api/Dockerfile` : ajoute `npm ci --omit=dev` avant de copier `src/` (nécessaire maintenant que l'api a une dépendance réelle).
    - `podman-compose.yml` : variables `DB_HOST`/`DB_PORT`/`DB_NAME`/`DB_USER`/`DB_PASSWORD` du service `api`.
    - `.env.example` : documente les nouvelles variables `DB_*`.
  - Déploiement vérifié : build + push + `--force-recreate api`, `curl localhost:8081/health` → 200, `curl localhost:8081/api/v1/financements` → les 6 puis 7 lignes, persistance confirmée après redémarrage du conteneur.
  - Signal PM Lab : `./scripts/signaler-version.sh 9` → succès (`moteur_avance: false`).
  - Rien de reporté : les 3 critères sont pleinement remplis. Les indicateurs agrégés restent en dur, comme prévu et noté dans l'ADR.

## Note : identité graphique finale reçue le 2026-12-10 — ✂️ sizing et ⚠️ renumérotation

Le développeur a transmis un prototype HTML complet déclaré comme « design graphique final attendu » (palette flamme/nuit/soleil, Baloo 2 + Nunito, 6 écrans). Trop gros pour une itération (refonte de 6 écrans + nouvelles fonctionnalités) : découpé après deux questions au développeur.

- **Temps restant annoncé** : 30 à 60 minutes — une itération coûte au moins codage + publication (~5 min) + tour de test (~10 min), donc 1 à 2 itérations possibles avant la fin du build, pas plus.
- **Périmètre retenu** : identité visuelle seulement (palette, typographie, formes). Écarté explicitement : l'assistant IA du prototype (`claude.use("sample")`, qui n'existe pas dans notre pile — un vrai assistant passerait par `llm.internal` côté API), le mode test chronométré, et l'état en `localStorage` (qui ferait doublon avec la persistance Postgres branchée en itération 9).
- **Priorité confirmée** : la refonte visuelle passe avant la suite du CRUD financements. ⚠️ Le plan en 4 itérations de la note précédente est donc décalé d'un cran : l'ancienne itération 10 (formulaire branché à l'API) devient l'**itération 11**, l'ancienne 11 (modifier) devient l'**itération 12**, l'ancienne 12 (supprimer) devient l'**itération 13**. Compte tenu du temps restant, il est probable qu'une seule de ces itérations CRUD soit encore atteignable d'ici la fin du build — à réévaluer au début de la itération 11.

## Itération 10 : L'application adopte l'identité visuelle finale (flamme / nuit / soleil, Baloo 2 + Nunito)

- **Dans le périmètre** : remplacer les 4 variables de couleur de la charte dans `globals.css` par la palette finale (flamme `#ef5b25`, nuit `#16324f`, soleil `#ffc23c`), charger Baloo 2 (titres) et Nunito (texte courant) via `next/font/google` (auto-hébergées, donc aucune requête externe ni changement de CSP nécessaire) et les appliquer globalement.
- **Hors périmètre** : restructuration des layouts de page, nouveaux composants, assistant IA, mode test, `localStorage` ; les teintes neutres déjà codées en dur par écran (gris, pastels de badges) ne sont pas reprises cette fois.
- **Critères d'acceptation** :
  - Étant donné n'importe quel écran, les couleurs de marque affichées (en-tête, onglets, accents) sont la palette flamme/nuit/soleil, plus l'ancienne jaune/orange/rouge/encre.
  - Étant donné n'importe quel écran, les titres s'affichent en Baloo 2 et le texte courant en Nunito, sans requête réseau externe (polices auto-hébergées par Next.js).
  - Étant donné `npm test` et `./scripts/verifier-deployabilite.sh`, aucune régression : tous les tests passent, aucune borne franchie.
- **Hypothèse de l'équipe couverte** : aucune ; répond à la demande du développeur d'adopter l'identité graphique finale.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/app/globals.css` (palette + typographie), `frontend/src/app/layout.tsx` (import des polices `next/font/google`).
- **Tests unitaires prévus** : aucun (changement purement visuel, pas de logique métier ajoutée).
- **Étapes ajoutées à la démo** : aucune (le script Playwright ne dépend pas des couleurs ni des polices).
- **Bilan** :
  - Codage réel : moins d'1 minute, largement dans le budget.
  - Les 3 critères sont satisfaits : vérifié que les variables de couleur publiées dans le CSS déployé contiennent `#16324f`/`#ef5b25`/`#ffc23c`, et que `Baloo 2` est livrée en `@font-face` auto-hébergée (fichiers `.woff2` sous `/_next/static/media/`, aucune requête vers `fonts.googleapis.com`). `npm test` : 2+6 fichiers, 23 tests, tous verts. Contrat de déployabilité : aucune borne franchie.
  - **Modifications** :
    - `frontend/src/app/globals.css` : les 4 variables `--phenix-*` reprennent la palette finale ; ajout d'une règle `h1,h2,h3{font-family:var(--font-titres)}` et `body{font-family:var(--font-texte)...}` — sert les 2 premiers critères.
    - `frontend/src/app/layout.tsx` : import de `Baloo_2` et `Nunito` depuis `next/font/google`, exposées en variables CSS `--font-titres`/`--font-texte` sur `<html>` — sert le 2e critère.
  - Déploiement vérifié : build + push `frontend`, `--force-recreate`, `curl localhost:8080/` sert bien le CSS avec la nouvelle palette et les polices auto-hébergées.
  - Signal PM Lab : `./scripts/signaler-version.sh 10` → succès (`moteur_avance: false`).
  - **Reporté** : les teintes neutres codées en dur par écran (badges, fonds pastel) ne reprennent pas encore la palette finale — à traiter si le temps le permet, sinon ça reste un écart mineur (couleurs de statut, pas l'identité de marque). Reporté aussi : tout le périmètre exclu plus haut (assistant IA, mode test, localStorage) qui n'a jamais été dans cette itération.

## Itération 11 : Le formulaire « Ajouter un financement » enregistre réellement une demande

- **Temps restant au début** : plus de 45 minutes (annoncé le 2026-12-10, pour enchaîner les itérations CRUD 11 à 13).
- **Dans le périmètre** : `/mes-financements` devient un écran client : le tableau se charge via `GET /api/v1/financements` (plus de données en dur), un formulaire (financeur, projet, étape, montant demandé) appelle `POST /api/v1/financements` et ajoute la ligne créée à la liste affichée sans recharger la page.
- **Hors périmètre** : modifier/supprimer une demande (itérations 12/13), recalcul des indicateurs agrégés depuis la base (restent en dur), validation front au-delà des attributs HTML natifs (`required`, `type="number"`) — la validation métier reste côté API (itération 9).
- **Critères d'acceptation** :
  - Étant donné la page `/mes-financements`, quand elle charge, alors le tableau affiche les demandes renvoyées par `GET /api/v1/financements` (pas les données en dur).
  - Étant donné le formulaire rempli avec des champs valides, quand je le soumets, alors un `POST /api/v1/financements` est envoyé et la nouvelle demande apparaît dans le tableau sans recharger la page.
  - Étant donné une erreur de l'API (validation ou réseau), quand elle survient, alors un message d'erreur est affiché, sans donnée inventée pour la masquer.
- **Hypothèse de l'équipe couverte** : aucune ; suite directe de la plomberie backend de l'itération 9, à la demande du développeur (« fait la prochaine itération avec le reste du CRUD restant »).
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `frontend/src/app/mes-financements/page.tsx`, `frontend/src/app/mes-financements/page.module.css`, `frontend/src/lib/financements.ts`.
- **Tests unitaires prévus** : aucun. Le fetch/submit est de la plomberie d'E/S, pas de la logique métier ; la validation réelle (`validerFinancement`) est déjà testée côté API depuis l'itération 9, et `resteAFinancer` reste couvert par ses tests existants.
- **Étapes ajoutées à la démo** : aucune cette fois (pas de temps dédié ce tour-ci ; le scénario d'ajout reste à ajouter à `e2e/demo.spec.ts` dans une itération suivante si le temps le permet).
- **Bilan** :
  - Codage réel : 2 minutes, largement dans le budget.
  - Les 3 critères sont satisfaits :
    - Le tableau de `/mes-financements` est alimenté par `GET /api/v1/financements` (état `demandes`, plus d'import de `DEMANDES`).
    - Un `POST` de vérification (`financeur: "Test Iteration 11"`) déployé en réel a renvoyé 201 avec la ligne créée, visible immédiatement dans un `GET` suivant — puis retiré de la base après vérification pour ne pas polluer la démo.
    - Les erreurs (chargement et envoi) sont affichées via `erreurChargement`/`erreurEnvoi`, sans repli silencieux sur de fausses données.
  - `npm test` (racine) : 2+6 fichiers, 23 tests, tous verts (aucun test retiré : `resteAFinancer` et `validerFinancement` restent couverts ; aucun nouveau test ajouté, conformément au plan). `./scripts/verifier-deployabilite.sh` : aucune borne franchie.
  - **Modifications** :
    - `frontend/src/app/mes-financements/page.tsx` : passage en composant client (`"use client"`), état `demandes`/`erreurChargement`/`erreurEnvoi`/`envoiEnCours` + champs de formulaire contrôlés, `useEffect` de chargement (`GET`), gestionnaire `ajouterDemande` (`POST`) avec ajout optimiste à la liste locale en cas de succès — sert les 3 critères.
    - `frontend/src/app/mes-financements/page.module.css` : classes `.formulaire`, `.champ`, `.bouton` (fond `var(--phenix-orange)`), `.bouton:disabled`, `.erreur`, `.chargement` — support visuel du formulaire et des états de chargement/erreur.
    - `frontend/src/lib/financements.ts` : suppression du tableau `DEMANDES` (données en dur), devenu mort puisque le tableau est maintenant alimenté par l'API ; les constantes d'indicateurs et `resteAFinancer` restent inchangées.
  - ⚠️ **Flakiness de build repérée** : `podman build` sur `frontend/` a échoué une première fois sur un module introuvable pendant la compilation des polices Google (`next/font/google`, posées en itération 10) — probablement un aléa réseau pendant le téléchargement des `.woff2` au build, pas un défaut de code. Un second `podman build` identique a réussi sans changement. À surveiller si ça se reproduit : signalerait un besoin de builder avec retry, ou de vendorer les polices en local plutôt que de les laisser se télécharger à chaque build.
  - Déploiement vérifié : build + push `localhost:5000/team04/frontend:dev` (réussi au 2ᵉ essai, cf. ci-dessus), `podman compose up -d --force-recreate frontend` (message bénin habituel `pod already exists`, sans conséquence). `curl localhost:8080/mes-financements` contient bien « Ajouter une demande » ; cycle `GET`/`POST`/`GET` vérifié en direct contre l'API déployée (voir critères ci-dessus) ; ligne de test retirée de la base après vérification. `$URL_PUBLIQUE/health` et `/sante` restent à vérifier par le développeur dans son navigateur (demandé, non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 11` → à exécuter juste après ce bilan.
  - **Reporté** : modifier une demande (itération 12), supprimer une demande (itération 13), étape de démo Playwright pour le nouveau formulaire, teintes neutres par écran non reprises depuis l'itération 10.

## Itération 12 : La trésorière modifie l'étape et le montant obtenu d'une demande

- **Temps restant au début** : plus de 45 minutes (annoncé au début du lot d'itérations 11-13, non redemandé entre 11 et 12 sur décision du développeur).
- **Dans le périmètre** : route `PUT /api/v1/financements/:id` (valide étape + montant obtenu, 400 si invalide, 404 si id inconnu), bouton « Modifier » par ligne du tableau qui bascule la ligne en édition (select étape + champ montant obtenu), boutons « Enregistrer »/« Annuler ».
- **Hors périmètre** : modifier financeur/projet/montant demandé (seuls étape et obtenu changent après création, cohérent avec le cycle de vie d'une demande), suppression (itération 13), validation front au-delà du natif.
- **Critères d'acceptation** :
  - Étant donné une demande existante, quand je clique « Modifier » puis change l'étape et le montant obtenu et « Enregistrer », alors un `PUT /api/v1/financements/:id` est envoyé et la ligne du tableau reflète la mise à jour sans recharger la page.
  - Étant donné un corps invalide (étape inconnue), quand `PUT` est appelé, alors je reçois 400 et rien n'est modifié.
  - Étant donné un id inconnu, quand `PUT` est appelé, alors je reçois 404.
- **Hypothèse de l'équipe couverte** : aucune ; suite du CRUD demandé par le développeur.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `api/src/financements.ts`, `api/src/financements.test.ts`, `api/src/db.ts`, `api/src/routes.ts`, `frontend/src/app/mes-financements/page.tsx`.
- **Tests unitaires prévus** : 3, sur `validerMiseAJourFinancement` (valide avec obtenu, valide sans obtenu, étape inconnue).
- **Étapes ajoutées à la démo** : aucune cette fois (reporté, comme l'étape d'ajout de l'itération 11).
- **Bilan** :
  - Codage réel : 1 minute, largement dans le budget.
  - Les 3 critères sont satisfaits, vérifiés en direct contre l'API déployée : `PUT /api/v1/financements/4` avec `{"etape":"accorde","obtenu":2500}` → 200 et la ligne mise à jour (puis repassée à son état d'origine `depose`/`null` pour ne pas polluer la démo) ; `PUT` avec `{"etape":"inconnue"}` → 400 ; `PUT /api/v1/financements/9999` → 404. Le bouton « Modifier », le select d'étape et les boutons « Enregistrer »/« Annuler » sont confirmés présents dans le bundle JS déployé (`frontend/out/_next/static/chunks/*.js`) — pas visibles par un simple `curl` du HTML, puisque le tableau est rendu côté client après le fetch (comportement déjà établi depuis l'itération 11, pas une régression).
  - `npm test` (racine) : 2+6 fichiers, 9+17 = 26 tests, tous verts (3 nouveaux tests sur `validerMiseAJourFinancement`). `./scripts/verifier-deployabilite.sh` : aucune borne franchie.
  - **Modifications** :
    - `api/src/financements.ts` : `MiseAJourFinancement` + `validerMiseAJourFinancement` (étape obligatoire, obtenu optionnel) — sert les critères 1 et 2.
    - `api/src/financements.test.ts` : 3 tests sur `validerMiseAJourFinancement` — DoD point 2.
    - `api/src/db.ts` : `mettreAJourFinancement(id, f)` — `UPDATE ... RETURNING`, renvoie `null` si aucune ligne touchée — sert les critères 1 et 3.
    - `api/src/routes.ts` : route `PUT /api/v1/financements/:id` (extraction de l'id par expression régulière sur le chemin, 400/404/200 selon le cas) — sert les 3 critères.
    - `frontend/src/app/mes-financements/page.tsx` : état d'édition par ligne (`enEdition`/`etapeEdition`/`obtenuEdition`/`erreurEdition`), fonctions `demarrerEdition`/`enregistrerEdition`, ligne de tableau conditionnelle (affichage normal ou formulaire d'édition inline) — sert le critère 1.
  - Déploiement vérifié : build + push de `api` et `frontend` (les deux images ont changé), `podman compose up -d --force-recreate` (sans argument de service, les deux redéployés ensemble), `curl localhost:8081/health` → 200. `$URL_PUBLIQUE/health` et `/sante` restent à vérifier par le développeur dans son navigateur (demandé, non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 12` → à exécuter juste après ce bilan.
  - **Reporté** : supprimer une demande (itération 13), étapes de démo Playwright pour l'ajout (itération 11) et la modification (celle-ci), teintes neutres par écran non reprises depuis l'itération 10.

## Itération 13 : La trésorière supprime une demande

- **Temps restant au début** : plus de 45 minutes (annoncé au début du lot 11-13, non redemandé depuis, sur décision du développeur).
- **Dans le périmètre** : route `DELETE /api/v1/financements/:id` (204 si supprimée, 404 si id inconnu), bouton « Supprimer » par ligne du tableau avec confirmation (`window.confirm`) avant l'appel.
- **Hors périmètre** : suppression groupée, corbeille/annulation après coup, archivage.
- **Critères d'acceptation** :
  - Étant donné une demande existante, quand je clique « Supprimer » et confirme, alors un `DELETE /api/v1/financements/:id` est envoyé et la ligne disparaît du tableau sans recharger la page.
  - Étant donné un id inconnu, quand `DELETE` est appelé, alors je reçois 404.
  - Étant donné la confirmation refusée, quand je clique « Supprimer » puis annule la boîte de dialogue, alors aucun appel n'est envoyé et la ligne reste affichée.
- **Hypothèse de l'équipe couverte** : aucune ; dernière étape du CRUD demandé par le développeur.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : `api/src/db.ts`, `api/src/routes.ts`, `frontend/src/app/mes-financements/page.tsx`.
- **Tests unitaires prévus** : aucun. `supprimerFinancement` est un accès base pur (comme `ajouterFinancement`/`mettreAJourFinancement`, déjà non testés unitairement par convention depuis l'itération 9) ; pas de nouvelle logique métier pure à couvrir.
- **Étapes ajoutées à la démo** : aucune cette fois (reporté, comme l'ajout et la modification des itérations précédentes).
- **Bilan** :
  - Codage réel : moins d'1 minute, largement dans le budget.
  - Les 3 critères sont satisfaits : vérifié en direct contre l'API déployée avec une ligne jetable créée pour le test (`POST` puis `DELETE /api/v1/financements/9` → 204, `GET` suivant confirme son absence) ; `DELETE /api/v1/financements/999999` → 404 ; le troisième critère (confirmation annulée) est garanti par construction (`window.confirm` bloque l'exécution de `supprimerDemande` avant tout appel réseau si l'utilisateur annule) — non reproductible par `curl`, vérifié par lecture du code.
  - `npm test` (racine) : 2+6 fichiers, 9+17 = 26 tests, tous verts (aucun changement, conforme au plan de ne pas ajouter de test). `./scripts/verifier-deployabilite.sh` : aucune borne franchie.
  - **Modifications** :
    - `api/src/db.ts` : `supprimerFinancement(id)` — `DELETE ... ` et renvoie si une ligne a été touchée — sert les critères 1 et 2.
    - `api/src/routes.ts` : route `DELETE /api/v1/financements/:id` (204/404 selon le résultat) — sert les critères 1 et 2.
    - `frontend/src/app/mes-financements/page.tsx` : fonction `supprimerDemande` (confirmation puis `DELETE`, retrait local de la ligne en cas de succès, message d'erreur sinon), bouton « Supprimer » ajouté à côté de « Modifier » — sert les 3 critères.
  - Déploiement vérifié : build + push de `api` et `frontend`, `podman compose up -d --force-recreate` (les deux services), `curl localhost:8081/health` → 200. `$URL_PUBLIQUE/health` et `/sante` restent à vérifier par le développeur dans son navigateur (demandé, non bloquant).
  - **Signal PM Lab** : `./scripts/signaler-version.sh 13` → à exécuter juste après ce bilan.
  - **Reporté** : le CRUD financements est maintenant complet (créer/lister/modifier/supprimer, les 4 itérations 9/11/12/13) ; restent en attente les étapes de démo Playwright pour ajout/modification/suppression (jamais ajoutées faute de temps dédié dans ces 3 itérations), et les teintes neutres par écran non reprises depuis l'itération 10.

Le développeur valide ce plan avec les cadreurs avant `/iteration 1`.
