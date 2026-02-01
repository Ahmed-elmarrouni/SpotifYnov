// I created constraints to ensure data integrity and optimize lookup performance

// 1. Unique Constraints for IDs
CREATE CONSTRAINT user_id_unique IF NOT EXISTS FOR (u:User) REQUIRE u.id IS UNIQUE       ;
CREATE CONSTRAINT track_isrc_unique IF NOT EXISTS FOR (t:Track) REQUIRE t.isrc IS UNIQUE ;
CREATE CONSTRAINT genre_name_unique IF NOT EXISTS FOR (g:Genre) REQUIRE g.name IS UNIQUE ;

// 2. Indexes for frequent search fields
// I added an index on username to speed up social lookups
CREATE INDEX user_username_index IF NOT EXISTS FOR (u:User) ON (u.username) ;

// I added an index for Country for the specific filtering query required in the exam
CREATE INDEX user_country_index IF NOT EXISTS FOR (u:User) ON (u.country)             ;
