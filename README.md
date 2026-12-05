# Exercices NoSQL

Le projet reprend la marketplace du cours avec TypeScript, PostgreSQL, MongoDB et Valkey.

## Démarrer

Avec Docker Desktop lancé, exécuter les commandes suivantes à la racine du dépôt.

```sh
docker compose build app
docker compose up -d --wait postgres mongo valkey
docker compose run --rm app
```

Le dernier appel vérifie les trois connexions. Les données de départ sont chargées à la création des volumes.

## Lancer un exercice

Depuis la branche de l'exercice, donner le fichier TypeScript à la commande `exo`. Par exemple, pour l'exercice 1, exécuter ces commandes après le démarrage des bases.

```sh
git switch exo/01-mongo-filtre
docker compose run --rm app npm run exo -- src/exercices/01.ts
```

| Exercice | Page du support | Branche | Fichier |
|---|---:|---|---|
| 1. Filtre produit | 77 | `exo/01-mongo-filtre` | `src/exercices/01.ts` |
| 2. Variantes | 78–79 | `exo/02-mongo-variantes` | `src/exercices/02.ts` |
| 3. Mise à jour du stock | 80 | `exo/03-mongo-stock` | `src/exercices/03.ts` |
| 4. Index de catégorie | 93 | `exo/04-mongo-index` | `src/exercices/04.ts` |
| 5. Projection des commandes | 113 | `exo/05-mongo-commandes` | `src/exercices/05.ts` |
| 6. Chiffre d'affaires | 114 | `exo/06-mongo-chiffre-affaires` | `src/exercices/06.ts` |
| 7. Top 5 des produits | 115 | `exo/07-mongo-top-produits` | `src/exercices/07.ts` |
| 8. Structures Valkey | 158 | `exo/08-valkey-structures` | `src/exercices/08.md` |
| 9. Notification Pub/Sub | 195 | `exo/09-valkey-pubsub` | `src/exercices/09.ts` |
| 10. Stream Valkey | 208 | `exo/10-valkey-stream` | `src/exercices/10.ts` |

L'exercice 8 se lit directement dans le fichier Markdown. Chaque lancement de l'exercice 10 ajoute deux événements et relit le Stream complet.

Pour arrêter les services, exécuter `docker compose down`.
