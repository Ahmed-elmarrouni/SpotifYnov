
// 01 Insert artistes ONE & MANY
db.artistes.insertOne({
    "name": "Ahmed El Marrouni",
    "country": "Morocco",
    "genres": ["Pop", "Electro"],
    "bio": "My biography : hello mongoDB",
    "formation_year": NumberInt(2024),
    "members": [{ "name": "Ahmed El Marrouni" }],
    "social_media": { "instagram": "aelmerrouni", "X": "ahmed_code" },
    "stats": 1000000
});



db.artistes.insertMany([
    {
        "name": "Hamza Assad",
        "country": "Morocco",
        "genres": ["Rap", "Trap"],
        "bio": "DB Prof",
        "formation_year": NumberInt(2023),
        "members": [{ "name": "Hamza Assad" }],
        "social_media": { "instagram": "essad_hamza" },
        "stats": 500000
    },
    {
        "name": "Jinan Elmerrouni",
        "country": "Denmark",
        "genres": ["Pop", "R&B"],
        "bio": "Voix douce et mélodies envoûtantes.",
        "formation_year": NumberInt(2023),
        "members": [{ "name": "Jinan Elmerrouni" }],
        "social_media": { "instagram": "jinan_elmerrouni" },
        "stats": 650000
    }
]);


// 02 Insert albums ONE & MANY
db.albums.insertOne({
    "title": "Tetouan Vibes",
    "artist": "Ahmed El Marrouni",
    "release_date": new Date("2024-01-15"),
    "total_duration": NumberInt(3200),
    "label": "Ynov Records",
    "tracks": [
        { "title": "Hello World", "duration": NumberInt(180) },
        { "title": "Stack Overflow", "duration": NumberInt(200) }
    ],
    "genres": ["Electro", "Synthwave"]
});


db.albums.insertMany([
    {
        "title": "Casablanca Drill",
        "artist": "Hamza Assad",
        "release_date": new Date("2023-11-20"),
        "total_duration": NumberInt(2400),
        "label": "Atlas Music",
        "tracks": [{ "title": "Intro", "duration": NumberInt(120) }, { "title": "B3 Life", "duration": NumberInt(210) }],
        "genres": ["Trap"]
    },
    {
        "title": "Copenhagen Nights",
        "artist": "Jinan Elmerrouni",
        "release_date": new Date("2023-12-05"),
        "total_duration": NumberInt(2800),
        "label": "Nordic Sound",
        "tracks": [{ "title": "Snow", "duration": NumberInt(190) }],
        "genres": ["Pop"]
    }
]);





// 03 Insert concerts ONE & MANY
db.playlists.insertOne({
    "name": "Debugging Mode",
    "description": "Music for coding sessions.",
    "creator": "Ahmed El Marrouni",
    "visibility": "Public",
    "created_at": new Date(),
    "updated_at": new Date(),
    "followers": NumberInt(150),
    "tracks": [
        { "title": "Hello World", "duration": NumberInt(180) },
        { "title": "Snow", "duration": NumberInt(190) }
    ]
});

db.playlists.insertMany([
    {
        "name": "Mongo Vibes",
        "description": "No pain no gain.",
        "creator": "Hamza Assad",
        "visibility": "Public",
        "created_at": new Date("2025-01-10"),
        "updated_at": new Date("2025-01-12"),
        "followers": NumberInt(500),
        "tracks": [{ "title": "B3 Life", "duration": NumberInt(210) }]
    },
    {
        "name": "Copenhill Vibes",
        "description": "Relaxing sunday.",
        "creator": "Jinan Elmerrouni",
        "visibility": "Private",
        "created_at": new Date("2025-01-05"),
        "updated_at": new Date("2025-01-05"),
        "followers": NumberInt(10),
        "tracks": [{ "title": "Snow", "duration": NumberInt(190) }]
    }
]);