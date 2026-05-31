import { Queue } from "bullmq";
import { redis_client } from "../config/redis";

export const workflowQueue = new Queue("workflow-execution", {
  connection: redis_client,
  defaultJobOptions: { attempts: 0 },
});
