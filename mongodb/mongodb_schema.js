// use spotifynov


// 01 - Artistes Collection
db.createCollection("artistes", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "country", "genres"],
            properties: {
                name: { bsonType: "string" },
                country: { bsonType: "string" },
                genres: { bsonType: "array", items: { bsonType: "string" } },
                bio: { bsonType: "string" },
                formation_year: { bsonType: "int" },
                members: { bsonType: "array" },
                social_media: { bsonType: "object" },
                stats: { bsonType: ["int", "double"] }
            }
        }
    }
});

// 02 - Albums Collection
db.createCollection("albums", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["title", "artist", "release_date", "tracks"],
            properties: {
                title: { bsonType: "string" },
                artist: { bsonType: "string" },
                release_date: { bsonType: "date" },
                total_duration: { bsonType: "int" },
                label: { bsonType: "string" },
                tracks: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["title", "duration"],
                        properties: {
                            title: { bsonType: "string" },
                            duration: { bsonType: "int" }
                        }
                    }
                },
                genres: { bsonType: "array" }
            }
        }
    }
});


// 03 - Playlists Collection
db.createCollection("playlists", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "creator", "created_at"],
            properties: {
                name: { bsonType: "string" },
                description: { bsonType: "string" },
                creator: { bsonType: "string" },
                visibility: { enum: ["Public", "Private"] },
                created_at: { bsonType: "date" },
                updated_at: { bsonType: "date" },
                followers: { bsonType: "int" },
                tracks: { bsonType: "array" }
            }
        }
    }
});