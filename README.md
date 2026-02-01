# SpotifYnov

node redis_test.js  
docker exec -it spotifynov-redis redis-cli ZREVRANGE top_tracks 0 -1 WITHSCORES
docker exec -it spotifynov-redis redis-cli KEYS "\*"
