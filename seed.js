
import { redis } from "./leaderboard.js";

async function seed() {
  await redis.del("trending:posts");

  // Create one pipeline
  const pipeline = redis.pipeline();

  // Create 100 posts
  for (let i = 1; i <= 100; i++) {
    const postId = `post:${i}`;

    // Generate random score between 0 and 49
    const score = Math.floor(Math.random() * 50);

    // Store post metadata in a hash
    pipeline.hset(
      `${postId}:meta`,
      "title",
      `Post number ${i}`,
      "author",
      `@user${i}`
    );

    // Add post to sorted set
    pipeline.zadd(
      "trending:posts",
      score,
      postId
    );
  }

  // Execute all 200 commands together
  await pipeline.exec();

  console.log("Seeded 100 posts.");

  redis.disconnect();
}

seed();
