# SpotifYnov - Plateforme de Streaming Musical

**Projet NoSQL - Examen Final**
**Auteur :** Ahmed El Marrouni
**Date :** 02/02/2026

---

## 1. Présentation du projet

Ce projet est la partie backend de **SpotifYnov**. C'est une application de musique qui utilise **4 bases de données NoSQL**. Chaque base de données a un rôle précis :

- **MongoDB :** Pour le catalogue musical (Artistes, Albums, Playlists).

- **Cassandra :** Pour l'historique des écoutes et les statistiques.

- **Redis :** Pour les sessions utilisateurs et le cache rapide.

- **Neo4j :** Pour le réseau social et les recommandations.

---

## 2. Pourquoi ces choix techniques ?

### MongoDB (Le Catalogue)

- **Pourquoi :** Les données comme les albums et les artistes sont complexes. Avec le format JSON (BSON), on peut facilement stocker une liste de pistes dans un album.

- **Avantage :** C'est flexible. On peut changer les informations sans casser la base de données.

### Cassandra (L'Historique)

- **Pourquoi :** Il y a beaucoup d'écritures quand les gens écoutent de la musique. Cassandra est très rapide pour écrire ces données temporelles.

- **Avantage :** C'est performant et cela gère bien les gros volumes.
- **Inconvénient :** On ne peut pas faire de requêtes complexes (comme des JOINs) facilement.

### Redis (Cache & Sessions)

- **Pourquoi :** On a besoin de vitesse pour vérifier si un utilisateur est connecté à chaque clic.

- **Avantage :** Tout est stocké dans la mémoire (RAM), c'est donc ultra-rapide. C'est parfait pour les classements (Top 100).

### Neo4j (Le Social)

- **Pourquoi :** C'est utile pour les recommandations, par exemple : "Écouter ce que mes amis écoutent".

- **Avantage :** Le langage Cypher est plus simple que le SQL pour trouver des chemins entre les amis.

---

## 3. Installation et Lancement

### Prérequis

- Docker
- Node.js (pour Redis)
- Clients pour les bases de données (MongoDB Compass, etc.)

### A. MongoDB

1. Lancer le serveur : `docker run -d -p 27017:27017 --name mongo-spotifynov mongo`
2. Importer les fichiers :

```bash
mongosh < mongodb/mongodb_schema.js
mongosh < mongodb/mongodb_insert.js
mongosh < mongodb/mongodb_indexes.js

```

3. Tester : `mongosh < mongodb/mongodb_queries.js`

### B. Cassandra

1. Lancer le serveur : `docker run -d -p 9042:9042 --name cassandra-spotifynov cassandra`
2. Créer les tables :

```bash
cqlsh -f cassandra/cassandra_schema.cql

```

3. Ajouter les données et tester :

```bash
cqlsh -f cassandra/cassandra_insert.cql
cqlsh -f cassandra/cassandra_queries.cql

```

### C. Redis

1. Lancer le serveur : `docker run -d -p 6379:6379 --name redis-spotifynov redis`
2. Installer le module :

```bash
cd redis
npm install ioredis

```

3. Lancer le test :

```bash
node redis_test.js

```

### D. Neo4j

1. Lancer le serveur : `docker run -d -p 7474:7474 -p 7687:7687 --env NEO4J_AUTH=neo4j/password neo4j`
2. Aller sur `http://localhost:7474` et exécuter les fichiers :

- `neo4j_schema.cypher`
- `neo4j_insert.cypher`
- `neo4j_queries.cypher`

---

## 4. Difficultés et Solutions

### 1. Créer des données cohérentes (Neo4j)

- **Problème :** C'était difficile de créer un graphe social réaliste (amis et écoutes) avec des scripts aléatoires.
- **Solution :** J'ai écrit le fichier `neo4j_insert.cypher` **manuellement**. J'ai défini moi-même qui suit qui pour être sûr d'avoir assez de relations (60+ follows et 200+ écoutes) pour l'examen.

### 2. Filtrer les données (Cassandra)

- **Problème :** Cassandra n'aime pas filtrer par "device" (mobile/desktop) si ce n'est pas dans la clé primaire.
- **Solution :** J'ai utilisé `ALLOW FILTERING` pour que la requête fonctionne pour l'examen. En production, il faudrait créer une autre table spécifique.

### 3. Le code Asynchrone (Redis)

- **Problème :** Connecter Node.js à Redis demande de bien gérer les actions qui prennent du temps (async).
- **Solution :** J'ai utilisé `async/await` dans mon code JavaScript (`redis_test.js`). Cela rend le code plus facile à lire et à comprendre, étape par étape.
