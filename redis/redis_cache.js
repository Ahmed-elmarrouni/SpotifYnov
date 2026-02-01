const Redis = require("ioredis");
const redis = new Redis({ host: "localhost", port: 6379 }); // Connect to Docker Redis

// 01. CACHE CATALOGUE (Cache-Aside Pattern)
async function fetchArtistFromMongo(artistId) {
    console.log(`[DB] Fetching artist ${artistId} from MongoDB...`);

    return {
        id: artistId,
        name: "Ahmed El Marrouni",
        genre: "Electro",
        bio: "Full Stack & Data Engineering Student",
    };
}

async function getArtist(artistId) {
    const cacheKey = `artist:${artistId}`;

    // I Checked Redis Cache first
    const cachedData = await redis.get(cacheKey);

    if (cachedData) {
        console.log(`[CACHE HIT] Artist ${artistId} found in Redis.`);
        return JSON.parse(cachedData);
    }

    // If Miss, fetch from DB
    console.log(`[CACHE MISS] Artist ${artistId} not found in Redis.`);
    const dbData = await fetchArtistFromMongo(artistId);

    // I Stored in Redis with TTL (1 hour = 3600s)
    if (dbData) {
        await redis.set(cacheKey, JSON.stringify(dbData), "EX", 3600);
    }

    return dbData;
}

// Invalidate Cache (examplee if artist updates profile)
async function invalidateArtistCache(artistId) {
    await redis.del(`artist:${artistId}`);
    console.log(`[CACHE INVALIDATION] Cleared cache for ${artistId}`);
}


// 02. CLASSEMENT (Leaderboard )

async function recordTrackPlay(trackId) {
    // Increment score of trackId by 1 in "top_tracks" || I used here ** zincrby **
    await redis.zincrby("top_tracks", 1, trackId);
    console.log(`[LEADERBOARD] Incremented play count for ${trackId}`);
}

async function getTopTracks(limit = 10) {
    // I used here ** ZREVRANGE ** to Get top scores with scores (desc)
    const topTracks = await redis.zrevrange("top_tracks", 0, limit - 1, "WITHSCORES");

    // Format result
    const result = [];
    for (let i = 0; i < topTracks.length; i += 2) {
        result.push({ track: topTracks[i], plays: topTracks[i + 1] });
    }
    return result;
}

module.exports = {
    getArtist,
    invalidateArtistCache,
    recordTrackPlay,
    getTopTracks,
    redis,
};