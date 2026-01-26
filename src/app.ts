import express from "express";
import { env } from "./config/env";
import { connectDatabase } from "./config/prisma.config";
import { connectRedis } from "./config/queue.config";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

async function bootstrap() {
  await connectDatabase();
  await connectRedis();

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
