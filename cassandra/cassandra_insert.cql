
-- 0.1 : Insert users & their listen history

-- Ahmed
INSERT INTO user_listen_history (user_id, month_bucket, listened_at, track_id, track_name, artist_name, duration_seconds, percentage_listened, device_type, country) 
VALUES (uuid(), '2026-01', '2026-01-28 10:00:00', 't1', 'Hello World', 'Ahmed El Marrouni', 180, 100.0, 'mobile', 'Morocco');

INSERT INTO user_listen_history (user_id, month_bucket, listened_at, track_id, track_name, artist_name, duration_seconds, percentage_listened, device_type, country) 
VALUES (uuid(), '2026-01', '2026-01-28 10:05:00', 't2', 'Stack Overflow', 'Ahmed El Marrouni', 200, 85.5, 'desktop', 'Morocco');

-- Hamza
INSERT INTO user_listen_history (user_id, month_bucket, listened_at, track_id, track_name, artist_name, duration_seconds, percentage_listened, device_type, country) 
VALUES (uuid(), '2026-01', '2026-01-28 11:30:00', 't3', 'Intro', 'Hamza Assad', 120, 100.0, 'mobile', 'Morocco');

INSERT INTO user_listen_history (user_id, month_bucket, listened_at, track_id, track_name, artist_name, duration_seconds, percentage_listened, device_type, country) 
VALUES (uuid(), '2026-01', '2026-01-28 11:35:00', 't4', 'B3 Life', 'Hamza Assad', 210, 95.0, 'mobile', 'Morocco');

-- Jinan
INSERT INTO user_listen_history (user_id, month_bucket, listened_at, track_id, track_name, artist_name, duration_seconds, percentage_listened, device_type, country) 
VALUES (uuid(), '2026-01', '2026-01-28 18:20:00', 't5', 'Snow', 'Xaartjee', 190, 100.0, 'smart_speaker', 'Netherlands');





-- 0.2 : Update Global Stats Counters

SELECT * FROM global_track_stats_daily WHERE day IN ('2026-01-28', '2026-01-27');
-- Update Global Track Stats
UPDATE global_track_stats_daily SET play_count = play_count + 15 WHERE day = '2026-01-28' AND track_id = 't1';
UPDATE global_track_stats_daily SET play_count = play_count + 10 WHERE day = '2026-01-28' AND track_id = 't3';
UPDATE global_track_stats_daily SET play_count = play_count + 20 WHERE day = '2026-01-27' AND track_id = 't5';

SELECT * FROM global_track_stats_daily WHERE day IN ('2026-01-28', '2026-01-27');


SELECT * FROM country_daily_stats WHERE country IN ('Morocco', 'Netherlands') AND day IN ('2026-01-28', '2026-01-27');
-- Update Country Stats
UPDATE country_daily_stats SET total_plays = total_plays + 30 WHERE country = 'Morocco' AND day = '2026-01-28' AND device_type = 'mobile';
UPDATE country_daily_stats SET total_plays = total_plays + 15 WHERE country = 'Morocco' AND day = '2026-01-28' AND device_type = 'desktop';
UPDATE country_daily_stats SET total_plays = total_plays + 25 WHERE country = 'Netherlands' AND day = '2026-01-27' AND device_type = 'smart_speaker';

SELECT * FROM country_daily_stats WHERE country IN ('Morocco', 'Netherlands') AND day IN ('2026-01-28', '2026-01-27');
