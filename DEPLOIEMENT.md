# Déploiement

Application pour l'association **Phénix** (sport adapté, Pays d'Aix) : aide sa trésorière à
qualifier rapidement un appel à projets et à structurer la recherche de financements.

## Services

- `frontend/` : Next.js en export statique, servi par nginx, port 80 du conteneur (8080 publié).
  **C'est le service exposé au public.**
- `api/` : Node sans dépendance, port 8081 du conteneur (8081 publié). Routes `/health` et
  `/sante` seulement pour l'instant ; les routes métier viendront sous `/api/v1/...`.

## Services externes appelés

Aucun pour l'instant (itération 1 : données d'exemple en dur, pas d'appel à une base de
données, à OpenBao, à Valkey ni à la passerelle LLM). Rien ne casse si un service de la
plateforme est indisponible.

## Connu comme fragile ou inachevé

- Seul l'écran « Tableau de bord » existe ; les 5 autres entrées de la navigation
  (Qualifier un appel, Financeurs, Rétroplanning, Blocs de texte, Kit de pièces) sont des
  libellés sans page derrière.
- Aucune donnée réelle : tout ce qui s'affiche (objectif, montants) est en dur dans
  `frontend/src/app/page.tsx`, à remplacer par l'API à mesure que les écrans se construisent.

## Contact

- Équipe : équipe 04 (hackathon eXaltemps Solidaire).
- Association : Phénix — voir `passation/contexte/association.md` (non commité, document de
  l'association).
