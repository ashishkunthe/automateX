import { Worker } from "bullmq";
import { runWorkFlow } from "../engine/workflow.engine";
import { Execution } from "../models/executionModel";
import { redis_client } from "../config/redis";

const workflowWorker = new Worker(
  "workflow-execution",
  async (job) => {
    const { nodes, edges, workflowId, executionId } = job.data;

    try {
      const result = await runWorkFlow(nodes, edges);

      await Execution.findByIdAndUpdate(executionId, {
        status: "success",
        nodeOutputs: result.nodeOutputs,
        logs: result.logs,
      });

      console.log(`workflow ${workflowId} completed`);
    } catch (error: any) {
      console.log("Workflow execution failed", error.message);

      await Execution.findByIdAndUpdate(job.data.executionId, {
        status: "failed",
      });
    }
  },
  { connection: redis_client }
);

workflowWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

workflowWorker.on("failed", (job, err) => {
  console.log(`Job ${job?.id} failed`, err.message);
});
