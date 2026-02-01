const cache = require("./redis_cache");
const session = require("./redis_sessions");
const counters = require("./redis_counters");

async function runTest() {
    console.log(" STARTING REDIS DEMO \n");

    const userId = "user_123";
    const artistId = "artist_001";
    const trackId = "track_t1";

    // 01. SESSIONS DEMO 
    console.log(" 01. Testing sessions \n\n");
    await session.createSession(userId, { username: "Ahmed", premium: true });
    await session.updateCurrentTrack(userId, "Tetouan Vibes");
    const mySession = await session.getSession(userId);
    console.log("Session Data:", mySession);
    console.log("\n");

    // 02. CACHE DEMO 
    console.log(" 02. Testing cache aside  \n\n");

    // 1st call : will MISS (fetch from MongoDB)
    await cache.getArtist(artistId);
    console.log("\n");

    // 2nd call: will HIT (fetch from Redis)
    await cache.getArtist(artistId);
    console.log("\n");

    // --- 3. COUNTERS & LEADERBOARD DEMO ---
    console.log(" 03. Testing Counters & Leaderboard \n\n");
    await counters.incrementActiveUsers(userId);
    await counters.getActiveUserCount();

    await counters.incrementDailyPlay(trackId);
    await counters.pushEvent("LISTEN_COMPLETE", { userId, trackId });

    // I Simulated here multiple plays for leaderboard
    await cache.recordTrackPlay("track_A");
    await cache.recordTrackPlay("track_A");
    await cache.recordTrackPlay("track_B");

    const top = await cache.getTopTracks(3);
    console.log("Leaderboard:", top);

    console.log("\n TEST COMPLETE ");
    process.exit(0);
}

runTest();