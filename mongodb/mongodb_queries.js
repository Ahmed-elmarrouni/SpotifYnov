// use spotifynov

// 01. Trouver tous les albums sortis après une date donnée, triés par date décroissante

// Find albums released after 01 jan 2020 & Sort desc order
db.albums.find(
    { release_date: { $gt: new Date("2020-01-01") } },
    { title: 1, artist: 1, release_date: 1 }
).sort({ release_date: -1 });


// 02. Mettre à jour les statistiques d'écoute d'un artiste

// I useed $inc to add to the existing number.

db.artistes.updateOne({ name: "Ahmed El Marrouni" }, { $inc: { stats: 5000 } });


// 03. Ajouter un nouveau membre à un groupe musical

// I used $push to add a new item to the "members" array.
db.artistes.updateOne({ name: "Hamza Assad" }, { $push: { members: { name: "Mohammed El marrouni" } } });


// 04. Supprimer les playlists inactives (critères à définir) // del Inactive Playlists
// I used $lt (Less Than) to find old dates.

db.playlists.deleteMany({ updated_at: { $lt: new Date("2016-01-01") } });


// 05. Trouver tous les albums contenant des pistes dépassant une durée spécifique // Find Albums with Long Tracks
//  ==> albums that have at least one song longer than 300s / 5 min.

db.albums.find({ "tracks.duration": { $gt: 290 } }, { title: 1, artist: 1, tracks: 1 });

