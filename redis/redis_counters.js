const Redis = require("ioredis");
const redis = new Redis({ host: "localhost", port: 6379 });

// 01. Active Users Counter
async function incrementActiveUsers(userId) {
    // I Added user to a SET (handles uniqueness automatically)
    await redis.sadd("active_users_set", userId);
    console.log(`[REAL-TIME] User ${userId} marked as active.`);
}

async function getActiveUserCount() {
    const count = await redis.scard("active_users_set");
    console.log(`[REAL-TIME] Current active users: ${count}`);
    return count;
}



// 02. Daily Track Stats (Expires after 24h)
async function incrementDailyPlay(trackId) {
    const today = new Date().toISOString().split("T")[0];
    const key = `stats:${today}:${trackId}`;

    await redis.incr(key);
    // I addedd thil line to ensure it expires after 24 hours || TTL 86400 seconds / cleanup
    await redis.expire(key, 86400);

    console.log(`[STATS] Incremented daily play for ${trackId} on ${today}`);
}



// 03. Event Queue 
async function pushEvent(eventType, data) {
    const event = JSON.stringify({ type: eventType, data, timestamp: new Date() });

    await redis.lpush("event_queue", event);
    console.log(`[QUEUE] Pushed event: ${eventType}`);
}



module.exports = { incrementActiveUsers, getActiveUserCount, incrementDailyPlay, pushEvent };