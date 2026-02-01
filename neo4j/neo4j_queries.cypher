// 1. Filter Users: Premium users from Morocco who follow at least 2 people
// list all users, check their country/premium status, count their 'FOLLOWS' relationships, and filter.
MATCH (u:User)-[:FOLLOWS]->(friend)
WHERE u.country = "Morocco" AND u.premium = true
WITH u, count(friend) AS numberOfFollows
WHERE numberOfFollows >= 2
RETURN u.username, numberOfFollows                                                                      ;

// 2. Recommender System: Recommend tracks listened to by friends that I haven't listened to yet
// I tried to found my friends -> Find what they listen to -> Exclude what I already listen to.

// 3. Shortest Path: Find the quickest social connection between two users
// I used the shortestPath function to find the minimum number of 'FOLLOWS' between user-1 and user-10.
MATCH path = shortestPath( (:User {id: "user-1"})-[:FOLLOWS*..5]-(:User {id: "user-10"}) )
RETURN path                                                                                             ;

// 4. Genre Statistics: Popularity of each genre
// count how many users have a :LIKES relationship with each genre.

MATCH (u:User)-[:LIKES]->(g:Genre)
RETURN g.name AS Genre, count(u) AS TotalLikes
ORDER BY TotalLikes DESC                       ;

// 5. Influencers: Identify the most followed users
// I want to count how many incoming (<-) FOLLOWS relationships each user has.

MATCH (u:User)<-[:FOLLOWS]-(follower)
RETURN u.username, count(follower) AS FollowersCount
ORDER BY FollowersCount DESC
LIMIT 5                                              ;

// 6. Community Detection: Find "Social Triangles"
// I try to find a pattern where User A follows B, B follows C, and C follows A.

MATCH (a:User)-[:FOLLOWS]->(b:User)-[:FOLLOWS]->(c:User)-[:FOLLOWS]->(a:User)
RETURN a.username, b.username, c.username                                     ;
