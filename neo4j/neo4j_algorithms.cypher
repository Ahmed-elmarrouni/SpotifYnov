// Analysis 1: Influence Calculation (Direct + Indirect Followers)

// Analysis 2: Recommendation by Similarity (Users with common tastes)
==> I want here here to find other users who like the same Genres as 'user-1'for examle
==> me : ahmed == user-1

MATCH (me:User {id: "user-1"})-[:LIKES]->(g:Genre)<-[:LIKES]-(other:User)
RETURN other.username, collect(g.name) AS CommonGenres, count(g) AS SimilarityScore
ORDER BY SimilarityScore DESC                                                       ;

// Analysis 3: Discovery of New Genres
==> I looked at genres my friends(other users ) like. If I don't like that genre yet, suggest it to me
==> me : ahmed == user-1

MATCH (me:User {id: "user-1"})-[:FOLLOWS]->(friend)-[:LIKES]->(g:Genre)
WHERE NOT (me)-[:LIKES]->(g)
RETURN g.name AS NewGenreToDiscover, count(friend) AS FriendEndorsements ORDER BY FriendEndorsements DESC ;
