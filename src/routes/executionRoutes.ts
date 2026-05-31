import { Request, Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { Execution } from "../models/executionModel";

interface requestExtended extends Request {
  userId: string;
}

const route = Router();

route.get(
  "/executions",
  authMiddleware as any,
  //   @ts-ignore
  async (req: requestExtended, res) => {
    const userId = req.userId;
    try {
      if (!userId) {
        res.status(400).json({
          message: "No user id found",
        });
        return;
      }
      const executions = await Execution.find({ userId: userId });

      res.status(200).json({
        message: "Executions",
        executions: executions,
      });
    } catch (error) {
      console.log("Error in finding executions", error);
      res.status(500).json({
        message: "Something went wrong",
      });
    }
  }
);

route.get(
  "/executions/:executionId",
  authMiddleware as any,
  //   @ts-ignore
  async (req: requestExtended, res) => {
    const userId = req.userId;
    const executionId = req.params.executionId;
    try {
      const execution = await Execution.findOne({ _id: executionId, userId });

      if (!execution) {
        res.status(404).json({
          message: "No execution found",
        });
        return;
      }

      res.status(200).json({
        message: "execution found",
        execution: execution,
      });
    } catch (error) {
      console.log("Error in finding the execution", error);
      res.status(500).json({
        message: "Something went wrong",
      });
    }
  }
);

export default route;
