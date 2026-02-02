# SpotifYnov - Plateforme de Streaming Musical

**Projet NoSQL - Examen Final**
**Auteur :** Ahmed El Marrouni
**Date :** 02/02/2026
**Github :** [SpotifYnov](https://github.com/Ahmed-elmarrouni/SpotifYnov)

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

### 1. Problème de synchronisation (Redis)

- **Problème :** Node.js est asynchrone. Mon script de test s'arrêtait trop vite. Le programme essayait de lire les données avant de les écrire dans Redis. J'avais donc des résultats vides.
- **Solution :** J'ai utilisé `async/await`. Cela force le programme à attendre la réponse de la base de données à chaque étape.

### 2. Graphe déconnecté (Neo4j)

- **Problème :** Au début, j'ai utilisé des données aléatoires. Mais les utilisateurs n'étaient pas connectés entre eux. La requête "Plus court chemin" ne marchait pas car il n'y avait pas de chemin.
- **Solution :** J'ai créé les relations manuellement dans le fichier d'insertion. Maintenant, tout le monde suit les utilisateurs 1, 2 et 3. Je suis sûr que les algorithmes fonctionnent pour l'examen.

### 3. Filtres impossibles (Cassandra)

- **Problème :** Je voulais filtrer l'historique par type d'appareil (`device_type`). Cassandra a refusé car ce n'est pas une clé primaire.
- **Solution :** Pour l'examen, j'ai ajouté `ALLOW FILTERING` dans la requête. J'ai appris qu'en entreprise, il faut créer une table spéciale pour chaque type de recherche.

### Apprentissages clés

J'ai compris que le NoSQL est très différent du SQL. Il faut réfléchir à **comment on va lire** les données avant de créer les tables (surtout avec Cassandra et Redis).
