const { Queue } = require("bullmq");

const redisConnection = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: process.env.REDIS_PORT || 6379,
};

const imdbQueue = new Queue("imdb-movie-queue", {
  connection: redisConnection,
});

module.exports = imdbQueue;
