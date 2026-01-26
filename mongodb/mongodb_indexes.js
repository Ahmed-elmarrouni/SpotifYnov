// use spotifynov;

// ! 01. Search Artists by Genre -----------------------------------------------------------------------------------------------
// ?Type: Multikey Index (because GENRE is an array)

// this makes filtering by music style much faster. 
// It is useful when a user wnats to filterby category like "Pop" or "Rock".

db.artistes.createIndex({ genres: 1 });

db.artistes.find({ genres: "Pop" });

// ! 02. Text Search (like a Search Bar) -----------------------------------------------------------------------------------------------

// ? Type: Text Index
// This enables the "Search" feature. 
// It allows users to find Artists or Albums by typing keywords instead of the exact full name.

// For Artist Names
db.artistes.createIndex({ name: "text" });

db.artistes.find({ $text: { $search: "Ahmed" } });

// For Album Titles
db.albums.createIndex({ title: "text" });

db.albums.find({ $text: { $search: "Vibes" } });

// ! 03. Album Release Dates -----------------------------------------------------------------------------------------------

// ? Type: Single Field Index (Descending Order -1)

// Users usually want to see the "New Releases" first.
// This index makes sorting albums from newest to oldest very fast.

db.albums.createIndex({ release_date: -1 });

db.albums.find().sort({ release_date: -1 });


// ! 04. Uniqueness Constraints -----------------------------------------------------------------------------------------------

// ? type: Unique Index
// Reason: This prevents creating two artists with the exact same name.
// It ensures that the database stays clean without duplicates.
db.artistes.createIndex({ name: 1 }, { unique: true });


db.artistes.insertOne({
"name": "Ahmed El Marrouni",
"country": "Morocco",
"genres": ["Test"]
});