import IORedis from "ioredis";
import { env } from "./env";

const redisConnection = new IORedis({
  host: env.redis.host,
  port: env.redis.port,
  maxRetriesPerRequest: null,
});

export async function connectRedis(): Promise<void> {
  return new Promise((resolve, reject) => {
    redisConnection.on("connect", () => {
      console.log("Redis connected successfully");
      resolve();
    });

    redisConnection.on("error", (err) => {
      console.error("Redis connection failed:", err.message);
      reject(err);
    });
  });
}

export { redisConnection };
