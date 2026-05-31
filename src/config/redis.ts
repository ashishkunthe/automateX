import { Redis } from "ioredis";

export const redis_client = new Redis({
  host: "localhost",
  port: 6379,
  maxRetriesPerRequest: null,
});
