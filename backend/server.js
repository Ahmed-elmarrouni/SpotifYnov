const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const cassandra = require('cassandra-driver');
const Redis = require('ioredis');
const neo4j = require('neo4j-driver');

const app = express();
app.use(cors());
app.use(express.json());

// --- Database Connections ---

// 1. MongoDB Connection (Catalogue)
const mongoUrl = 'mongodb://localhost:27017';
const mongoClient = new MongoClient(mongoUrl);
let dbMongo;

async function connectMongo() {
    try {
        await mongoClient.connect();
        dbMongo = mongoClient.db('spotifynov');
        console.log("MongoDB Connected");
    } catch (e) {
        console.error("Mongo Error:", e.message);
    }
}

// 2. Cassandra Connection (History)
const cassandraClient = new cassandra.Client({
    contactPoints: ['localhost'],
    localDataCenter: 'datacenter1',
    keyspace: 'spotifynov_analytics'
});

// 3. Redis Connection (Cache & Real-time)
const redis = new Redis({ host: "localhost", port: 6379 });

redis.on('connect', () => console.log("Redis Connected"));
redis.on('error', (err) => console.error("Redis Error:", err.message));

// 4. Neo4j Connection (Social Graph)
const neo4jDriver = neo4j.driver(
    'bolt://localhost:7687',
    neo4j.auth.basic('neo4j', 'password')
);

// --- API Endpoints ---

// Get Albums from MongoDB
app.get('/api/catalogue', async (req, res) => {
    try {
        if (!dbMongo) {
            return res.status(500).json({ error: "MongoDB not connected" });
        }
        const albums = await dbMongo.collection('albums').find().limit(20).toArray();
        res.json(albums);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Get Listening History from Cassandra
app.get('/api/history', async (req, res) => {
    try {
        const query = "SELECT * FROM user_listen_history LIMIT 20";
        const result = await cassandraClient.execute(query);
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Get Dashboard Stats from Redis
app.get('/api/stats', async (req, res) => {
    try {
        // Get count of active users from the set
        const activeUsers = await redis.scard("active_users_set");

        // Get Top 5 tracks with scores
        const topTracksRaw = await redis.zrevrange("top_tracks", 0, 4, "WITHSCORES");

        // Format the flat array [track, score, track, score] into objects
        const leaderboard = [];
        for (let i = 0; i < topTracksRaw.length; i += 2) {
            leaderboard.push({
                rank: (i / 2) + 1,
                title: topTracksRaw[i],
                plays: topTracksRaw[i + 1]
            });
        }

        res.json({ activeUsers: activeUsers || 0, leaderboard });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Get Social Recommendations from Neo4j
app.get('/api/social', async (req, res) => {
    const session = neo4jDriver.session();
    try {
        // Find tracks that friends are listening to (collaborative filtering)
        const query = `
            MATCH (u:User)-[:FOLLOWS]->(friend)-[:LISTENED_TO]->(t:Track)
            RETURN t.title AS track, t.artist AS artist, count(friend) AS score
            ORDER BY score DESC LIMIT 5
        `;

        const result = await session.run(query);

        const recommendations = result.records.map((r, index) => ({
            id: index,
            title: r.get('track'),
            artist: r.get('artist'),
            reason: `Popular among ${r.get('score').toInt()} friends`
        }));

        res.json(recommendations);
    } catch (e) {
        res.status(500).json({ error: e.message });
    } finally {
        await session.close();
    }
});

// Start the Server
connectMongo().then(() => {
    app.listen(3001, () => {
        console.log("Backend Server running on http://localhost:3001");
    });
});