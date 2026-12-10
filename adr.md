# Architecture Decision Record (ADR)

Journal des décisions d'architecture prises pendant le hackathon (dépendance nouvelle, stockage, pattern structurant).

Une entrée par décision, ajoutée à la fin, au format :

```
### AAAA-MM-JJ — <titre court>

- **Décision** : ce qui a été choisi
- **Contexte** : le problème à résoudre
- **Alternatives envisagées** : les autres options, et pourquoi elles sont écartées
- **Conséquences** : les compromis acceptés
```

Le fichier est un journal : on ajoute, on ne réécrit pas. Pour revenir sur une décision, une nouvelle entrée le dit explicitement.

---

## Décisions

### 2026-12-10 — Persistance réelle des financements (Postgres partagé de la plateforme)

- **Décision** : stocker les demandes de financement dans une table Postgres (`financements`), sur l'instance partagée de la plateforme (`postgres.internal`, base `team04`), via le client npm `pg` ajouté à `api/`. Le schéma se crée (et se peuple avec les exemples déjà affichés) au démarrage du service `api` (migration au boot), jamais à la main.
- **Contexte** : le développeur demande un CRUD réel sur l'écran « Mes financements » — jusqu'ici (itérations 7 et 8) les données sont en dur côté frontend, rien ne survit à un rechargement. Le contrat de déployabilité (règle 6) demande une persistance qui survit à un redémarrage.
- **Alternatives envisagées** :
  - Persistance uniquement côté client (`localStorage`) : écartée, ne survit pas à un changement de poste ou de navigateur, alors que la trésorière peut utiliser plusieurs appareils.
  - Une base Postgres dédiée, déclarée dans le `podman-compose.yml` de l'application (c'est ce que recommande génériquement le contrat de déployabilité, règle 6, pour un dépôt repris par la Forge après le hackathon) : écartée pour le déploiement sur cette machine, où le `/CLAUDE.md` du serveur fournit déjà un Postgres partagé par la plateforme et fait foi (voir `docs/guidelines-deploiement.md`). Rien n'empêche la Forge de migrer vers une base dédiée plus tard ; ce n'est pas réécrit ici, juste noté comme un choix propre à cette machine.
  - Un ORM (Prisma, Drizzle) : écarté, trop de poids pour une seule table dans le budget du hackathon ; du SQL direct via `pg` suffit.
- **Conséquences** : nouvelle dépendance `pg` dans `api/` (et `@types/pg` en dev) ; `api/Dockerfile` doit désormais installer les dépendances (`npm ci`) avant de démarrer, alors qu'il exécutait le TypeScript brut sans rien installer jusqu'ici ; `podman-compose.yml` doit porter les variables `DB_HOST`/`DB_PORT`/`DB_NAME`/`DB_USER`/`DB_PASSWORD` pour le service `api` ; les indicateurs agrégés de l'écran (objectif, obtenu, en attente, en préparation) restent en dur pour l'instant — seul le tableau des demandes devient réel, sur plusieurs itérations (lister + créer, puis modifier, puis supprimer).
