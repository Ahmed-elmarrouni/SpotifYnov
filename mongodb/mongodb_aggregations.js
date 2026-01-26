// use spotifynov

// 01. Top Artists by album 

db.albums.aggregate([

    {
        $group: {
            _id: "$artist",
            albumCount: { $sum: 1 }
        }
    },
    {
        $sort: { albumCount: -1 }
    },
    {
        $limit: 5
    }
]);


// 02. Statistics by Genre/Hour (Durée totale de musique par genre musical (en heures))

db.albums.aggregate([
    {
        $unwind: "$genres"
    },

    {
        $group: {
            _id: "$genres",
            totalDurationSeconds: { $sum: "$total_duration" }
        }
    },

    {
        $project: {
            _id: 1,
            totalDurationHours: { $divide: ["$totalDurationSeconds", 3600] }
        }
    }
]);


// 03. Geographic Analysis (Artists per Country & Average Group Size). 


db.artistes.aggregate([
    {
        $group: {
            _id: "$country",
            artistCount: { $sum: 1 },
            avgMembers: { $avg: { $size: "$members" } }
        }
    },
    {
        $sort: { _id: 1 }
    }
]);





// 04. Complex Pipeline with Join (Enriched Playlists) _------------------------------------------
// ==> Pipeline complexe avec jointure : Créer une vue enrichie des playlists incluant les informations des artistes des pistes
db.createView("enriched_playlists", "playlists", [
    // I made Join 'playlists' collection with 'artistes' collection
    {
        $lookup: {
            from: "artistes",
            localField: "creator",
            foreignField: "name",
            as: "creatorDetails"
        }
    },
    // I Keeped only necessary fields for projection
    {
        $project: {
            name: 1,
            description: 1,
            followers: 1,
            creatorCountry: { $arrayElemAt: ["$creatorDetails.country", 0] }
        }
    }
]);

db.enriched_playlists.find()