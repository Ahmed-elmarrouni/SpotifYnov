-- USE spotifynov_analytics;

-- 1. Historique complet d'un utilisateur pour un jour spécifique

SELECT * FROM user_listen_history WHERE user_id = 550e8400-e29b-41d4-a716-446655440002 
  AND month_bucket = '2026-01' 
  AND listened_at >= '2026-01-28 00:00:00' 
  AND listened_at <= '2026-01-28 23:59:59';

-- 2. Les N dernières écoutes d'un utilisateur

SELECT * FROM user_listen_history WHERE user_id = 550e8400-e29b-41d4-a716-446655440002 
  AND month_bucket = '2026-01' LIMIT 5;

-- 3. Mise à jour des compteurs de popularité
SELECT * FROM global_track_stats_daily 
WHERE day = '2026-01-28' AND track_id = 't1';

UPDATE global_track_stats_daily 
SET play_count = play_count + 1 
WHERE day = '2026-01-28' AND track_id = 't1';


SELECT * FROM global_track_stats_daily 
WHERE day = '2026-01-28' AND track_id = 't1';


-- 4. Filtrage par type de device (LIMITATION CASSANDRA)

SELECT * FROM user_listen_history 
WHERE user_id = 550e8400-e29b-41d4-a716-446655440002 
  AND month_bucket = '2026-01' AND device_type = 'mobile' 
ALLOW FILTERING;

-- 5. Statistiques agrégées par pays

SELECT * FROM country_daily_stats WHERE country = 'Sweden' AND day = '2026-01-18';