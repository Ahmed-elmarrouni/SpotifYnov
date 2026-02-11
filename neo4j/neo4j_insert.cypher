// 01. Create Genres
CREATE (:Genre {name: "Pop"});
CREATE (:Genre {name: "Rock"});
CREATE (:Genre {name: "Rap"});
CREATE (:Genre {name: "Trap"});
CREATE (:Genre {name: "Electro"});
CREATE (:Genre {name: "Jazz"});
CREATE (:Genre {name: "Classical"});
CREATE (:Genre {name: "R&B"});

// 02. 20 Users// Users 1-10 (Morocco)
CREATE (:User {id: "user-1", username: "Ahmed_1", country: "Morocco", premium: true, joined_at: datetime()})    ;
CREATE (:User {id: "user-2", username: "Yassine_2", country: "Morocco", premium: false, joined_at: datetime()}) ;
CREATE (:User {id: "user-3", username: "Salma_3", country: "Morocco", premium: false, joined_at: datetime()})   ;
CREATE (:User {id: "user-4", username: "Karim_4", country: "Morocco", premium: true, joined_at: datetime()})    ;
CREATE (:User {id: "user-5", username: "Hajar_5", country: "Morocco", premium: false, joined_at: datetime()})   ;
CREATE (:User {id: "user-6", username: "Omar_6", country: "Morocco", premium: false, joined_at: datetime()})    ;
CREATE (:User {id: "user-7", username: "Noura_7", country: "Morocco", premium: true, joined_at: datetime()})    ;
CREATE (:User {id: "user-8", username: "Tarik_8", country: "Morocco", premium: false, joined_at: datetime()})   ;
CREATE (:User {id: "user-9", username: "Lina_9", country: "Morocco", premium: false, joined_at: datetime()})    ;
CREATE (:User {id: "user-10", username: "Mehdi_10", country: "Morocco", premium: true, joined_at: datetime()})  ;

CREATE (:User {id: "user-11", username: "Lars_11", country: "Netherlands", premium: false, joined_at: datetime()})  ;
CREATE (:User {id: "user-12", username: "Mette_12", country: "Netherlands", premium: true, joined_at: datetime()})  ;
CREATE (:User {id: "user-13", username: "Soren_13", country: "Netherlands", premium: false, joined_at: datetime()}) ;
CREATE (:User {id: "user-14", username: "Hanne_14", country: "Netherlands", premium: false, joined_at: datetime()}) ;
CREATE (:User {id: "user-15", username: "Jens_15", country: "Netherlands", premium: true, joined_at: datetime()})   ;
CREATE (:User {id: "user-16", username: "Anna_16", country: "Netherlands", premium: false, joined_at: datetime()})  ;
CREATE (:User {id: "user-17", username: "Niels_17", country: "Netherlands", premium: false, joined_at: datetime()}) ;
CREATE (:User {id: "user-18", username: "Eva_18", country: "Netherlands", premium: true, joined_at: datetime()})    ;
CREATE (:User {id: "user-19", username: "Mads_19", country: "Netherlands", premium: false, joined_at: datetime()})  ;
CREATE (:User {id: "user-20", username: "Ida_20", country: "Netherlands", premium: false, joined_at: datetime()})   ;

// 02. Create 50 Tracks (using range to generate data)
CREATE (:Track {isrc: "ISRC-1", title: "Sunset Vibes", duration: 180, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-2", title: "Night Drive", duration: 200, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-3", title: "Morning Coffee", duration: 150, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-4", title: "Gym Motivation", duration: 210, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-5", title: "Deep Focus", duration: 190, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-6", title: "Party Anthem", duration: 220, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-7", title: "Sad Hours", duration: 170, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-8", title: "Road Trip", duration: 240, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-9", title: "Summer Heat", duration: 185, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-10", title: "Winter Chill", duration: 195, artist: "Hamza Assad"});

CREATE (:Track {isrc: "ISRC-11", title: "Sunset Vibes", duration: 180, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-12", title: "Night Drive", duration: 200, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-13", title: "Morning Coffee", duration: 150, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-14", title: "Gym Motivation", duration: 210, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-15", title: "Deep Focus", duration: 190, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-16", title: "Party Anthem", duration: 220, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-17", title: "Sad Hours", duration: 170, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-18", title: "Road Trip", duration: 240, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-19", title: "Summer Heat", duration: 185, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-20", title: "Winter Chill", duration: 195, artist: "Hamza Assad"});

CREATE (:Track {isrc: "ISRC-21", title: "Sunset Vibes", duration: 180, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-22", title: "Night Drive", duration: 200, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-23", title: "Morning Coffee", duration: 150, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-24", title: "Gym Motivation", duration: 210, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-25", title: "Deep Focus", duration: 190, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-26", title: "Party Anthem", duration: 220, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-27", title: "Sad Hours", duration: 170, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-28", title: "Road Trip", duration: 240, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-29", title: "Summer Heat", duration: 185, artist: "Ahmed El Marrouni"});

CREATE (:Track {isrc: "ISRC-30", title: "Winter Chill", duration: 195, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-31", title: "Sunset Vibes", duration: 180, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-32", title: "Night Drive", duration: 200, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-33", title: "Morning Coffee", duration: 150, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-34", title: "Gym Motivation", duration: 210, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-35", title: "Deep Focus", duration: 190, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-36", title: "Party Anthem", duration: 220, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-37", title: "Sad Hours", duration: 170, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-38", title: "Road Trip", duration: 240, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-39", title: "Summer Heat", duration: 185, artist: "Ahmed El Marrouni"});

CREATE (:Track {isrc: "ISRC-40", title: "Winter Chill", duration: 195, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-41", title: "Sunset Vibes", duration: 180, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-42", title: "Night Drive", duration: 200, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-43", title: "Morning Coffee", duration: 150, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-44", title: "Gym Motivation", duration: 210, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-45", title: "Deep Focus", duration: 190, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-46", title: "Party Anthem", duration: 220, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-47", title: "Sad Hours", duration: 170, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-48", title: "Road Trip", duration: 240, artist: "Hamza Assad"});
CREATE (:Track {isrc: "ISRC-49", title: "Summer Heat", duration: 185, artist: "Ahmed El Marrouni"});
CREATE (:Track {isrc: "ISRC-50", title: "Winter Chill", duration: 195, artist: "Hamza Assad"});

//. Assign Genres to Tracks
MATCH (t:Track), (g:Genre)
WHERE t.title CONTAINS "Sunset" AND g.name = "Pop"
MERGE (t)-[:IN_GENRE]->(g)                         ;

MATCH (t:Track), (g:Genre)
WHERE t.artist = "Hamza Assad" AND g.name = "Rap"
MERGE (t)-[:IN_GENRE]->(g)                        ;

// I Make ALL users follow User-1, User-2, and User-3 to 60+ relations sociales (FOLLOWS)
MATCH (allUsers:User)
MATCH (target1:User {id: "user-1"})
MATCH (target2:User {id: "user-2"})
MATCH (target3:User {id: "user-3"})
MERGE (allUsers)-[:FOLLOWS]->(target1)
MERGE (allUsers)-[:FOLLOWS]->(target2)
MERGE (allUsers)-[:FOLLOWS]->(target3)                                                    ;

// to 200+ relations d'écoute (LISTENED_TO) I Make ALL users listen to all existing tracks
MATCH (u:User)
MATCH (t:Track)
MERGE (u)-[:LISTENED_TO {count: 5, last_listened: datetime()}]->(t)                         ;

// Relations de préférences de genres || everyone like "Pop" && "Electro"
MATCH (u:User), (g:Genre {name: "Pop"})
MERGE (u)-[:LIKES]->(g)                                                     ;
