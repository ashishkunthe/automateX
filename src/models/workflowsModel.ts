import mongoose, { Schema } from "mongoose";

const workflowSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, required: true, ref: "User" },
  name: { type: String, required: true },
  nodes: { type: [Schema.Types.Mixed], required: true },
  edges: { type: [Schema.Types.Mixed], required: true },
  published: { type: Boolean, default: false },
});

export const Workflow = mongoose.model("Workflow", workflowSchema);
