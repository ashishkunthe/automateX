import mongoose, { Schema } from "mongoose";

const ExecutionSchema = new Schema(
  {
    workflowId: {
      type: mongoose.Schema.ObjectId,
      required: true,
      ref: "Workflow",
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "running", "success", "failed"],
      default: "pending",
    },
    logs: { type: [String] },
    nodeOutputs: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Execution = mongoose.model("Execution", ExecutionSchema);
