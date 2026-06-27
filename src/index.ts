import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { redis_client } from "./config/redis";
import cors from "cors";

import authRoutes from "./routes/authRoutes";
import workflowRoutes from "./routes/workflowsRoutes";
import executionRoutes from "./routes/executionRoutes";

import "./worker/workflow.worker";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", authRoutes);
app.use("/", workflowRoutes);
app.use("/", executionRoutes);

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("DB connection successful");
    app.listen(process.env.PORT, () => {
      console.log("server running successfully");
    });
  })
  .catch((err) => {
    console.error("error in DB connection", err);
  });

redis_client.on("connect", () => {
  console.log("Redis connected");
});

redis_client.on("error", (err) => {
  console.log("error in redis connection", err);
});
