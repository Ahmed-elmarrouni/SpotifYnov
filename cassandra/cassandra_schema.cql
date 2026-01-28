
> CREATE KEYSPACE spotifynov_analytics WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};
> USE spotifynov_analytics;

CREATE TABLE user_listen_history (
user_id UUID,
month_bucket text,
listened_at timestamp,
track_id text,
track_name text,
artist_name text,
duration_seconds int,
percentage_listened float,
device_type text,
country text,
PRIMARY KEY ((user_id, month_bucket), listened_at)
) WITH CLUSTERING ORDER BY (listened_at DESC);


CREATE TABLE global_track_stats_daily (
    day date,
    track_id text,
    play_count counter,
    PRIMARY KEY ((day), track_id)
);

CREATE TABLE country_daily_stats (
    country text,
    day date,
    device_type text,
    total_plays counter,
    PRIMARY KEY ((country, day), device_type)
);

DESCRIBE TABLES
