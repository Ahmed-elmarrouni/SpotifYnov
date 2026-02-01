const Redis = require("ioredis");
const redis = new Redis({ host: "localhost", port: 6379 });

const SESSION_TTL = 1800;

// 01. Create Session
async function createSession(userId, userData) {
    const sessionId = `session:${userId}`;

    // I used "" HSET. "" to store hash map of user data
    await redis.hset(sessionId, {
        userId: userId,
        username: userData.username,
        premium: userData.premium.toString(),
        lastActivity: new Date().toISOString(),
        currentTrack: "None"
    });

    // Set Expiration (TTL)
    await redis.expire(sessionId, SESSION_TTL);
    console.log(`[SESSION] Created session for ${userData.username}`);
    return sessionId;
}

// 02. Get Session & Extend TTL
async function getSession(userId) {
    const sessionId = `session:${userId}`;

    // AT 1st I checked if the session exists or not 
    const exists = await redis.exists(sessionId);
    if (!exists) {
        console.log(`[SESSION MISS] No active session for ${userId}`);
        return null;
    }

    const sessionData = await redis.hgetall(sessionId);

    await redis.expire(sessionId, SESSION_TTL);
    console.log(`[SESSION HIT] Retrieved and extended session for ${userId}`);

    return sessionData;
}


// 03. Update Current Track (Activity)
async function updateCurrentTrack(userId, trackName) {
    const sessionId = `session:${userId}`;
    await redis.hset(sessionId, "currentTrack", trackName);
    await redis.hset(sessionId, "lastActivity", new Date().toISOString());

    await redis.expire(sessionId, SESSION_TTL);
    console.log(`[SESSION UPDATE] User ${userId} is now listening to ${trackName}`);
}



// 04. Logout
async function deleteSession(userId) {
    await redis.del(`session:${userId}`);
    console.log(`[SESSION] Deleted session for ${userId}`);
}

module.exports = { createSession, getSession, updateCurrentTrack, deleteSession };