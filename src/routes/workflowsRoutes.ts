import { Request, Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware";
import { workflowTypes } from "../types/workflowTypes";
import { Workflow } from "../models/workflowsModel";
import { Execution } from "../models/executionModel";
import { workflowQueue } from "../queue/workflow.queue";

const route = Router();

interface requestExtended extends Request {
  userId: string;
}

route.post("/workflows", authMiddleware as any, async (req, res) => {
  const inputs = workflowTypes.safeParse(req.body);

  if (!inputs.success) {
    res.status(400).json({
      message: "inputs are required",
      error: inputs.error.issues,
    });
    return;
  }

  try {
    const request = req as requestExtended;
    const userId = request.userId;
    const { name, nodes, edges } = inputs.data;

    const workflow = await Workflow.create({ name, nodes, edges, userId });

    res.status(200).json({
      message: "workflow created",
      id: workflow._id,
    });
  } catch (error) {
    console.log("error creating workflow", error);
    res.status(500).json({
      message: "error in creating workflow",
    });
  }
});

route.get("/workflows", authMiddleware as any, async (req, res) => {
  const request = req as requestExtended;
  const userId = request.userId;

  try {
    const workflows = await Workflow.find({ userId });

    if (workflows.length === 0) {
      res.status(404).json({
        message: "no workflows created",
      });
      return;
    }

    res.json({
      message: "Workflows fetched successfuly",
      workflows: workflows,
    });
  } catch (error) {
    console.log("Error in fetching workflows", error);
    res.status(500).json({
      message: "Internal server error while fetching workflows",
    });
  }
});

route.get(
  "/workflows/:id",
  authMiddleware as any,
  async (req: Request, res) => {
    const id = req.params.id;
    const request = req as requestExtended;
    const userId = request.userId;

    try {
      const workflow = await Workflow.findOne({ _id: id, userId });

      if (!workflow) {
        res.status(404).json({
          message: "no workflow found",
        });
        return;
      }

      res.status(200).json({
        message: "workflow fetched ",
        workflow: workflow,
      });
    } catch (error) {
      console.log("Error in fetching the workflow with id");
      res.status(500).json({
        message: "internal server error in fetching workflow",
      });
    }
  }
);

route.patch(
  "/workflows/:id",
  authMiddleware as any,
  async (req: Request, res) => {
    const id = req.params.id;
    const request = req as requestExtended;
    const userId = request.userId;

    try {
      const inputs = workflowTypes.partial().safeParse(req.body);

      if (!inputs.success) {
        res.json({
          message: "invalid inputs",
        });
        return;
      }

      const { edges, name, nodes } = inputs.data;
      const findWorkflow = await Workflow.findOneAndUpdate(
        {
          _id: id,
          userId,
        },
        {
          $set: {
            ...(edges !== undefined && { edges }),
            ...(name !== undefined && { name }),
            ...(nodes !== undefined && { nodes }),
          },
        }
      );

      if (!findWorkflow) {
        res.status(404).json({
          message: "workflow not found or invalid inputs",
        });
        return;
      }

      res.status(200).json({
        message: "updation successful",
      });
    } catch (error) {
      console.log("error in updating workflow", error);
      res.status(500).json({
        message: "error in updation",
      });
    }
  }
);

route.delete(
  "/workflows/:id",
  authMiddleware as any,
  async (req: Request, res) => {
    const request = req as requestExtended;
    const userId = request.userId;
    const id = request.params.id;

    try {
      const workflow = await Workflow.findOneAndDelete({ _id: id, userId });

      if (!workflow) {
        res.status(404).json({
          message: "workflow not found",
        });
        return;
      }

      res.json({
        message: "delete successful",
      });
    } catch (error) {
      console.log("Error in deleting workflow", error);
      res.status(500).json({
        message: "something went wrong ",
      });
    }
  }
);

route.post(
  "/workflows/:workflowId/run",
  authMiddleware as any,
  async (req, res) => {
    // @ts-ignore
    const request = req as requestExtended;
    const userId = request.userId;
    const { workflowId } = req.params;

    try {
      const workflow = await Workflow.findOne({
        _id: workflowId,
        userId: userId,
      });

      if (!workflow) {
        res.status(404).json({
          message: "No workflow found",
        });
        return;
      }

      const execution = await Execution.create({
        workflowId,
        userId,
        status: "running",
      });

      await workflowQueue.add("run-workflow", {
        workflowId,
        executionId: execution._id,

        nodes: workflow.nodes,
        edges: workflow.edges,
      });

      res.status(200).json({
        message: "Workflow queued successfully",

        executionId: execution._id,
      });
    } catch (error) {
      console.log("Error in staring the execution");
      res.status(500).json({
        message: "Internal server error",
      });
    }
  }
);

route.get(
  "/workflows/:workflowId/executions",
  authMiddleware as any,
  async (req, res) => {
    //  @ts-ignore
    const request = req as requestExtended;
    const userId = request.userId;
    const workflowId = req.params.workflowId;

    try {
      const workflow = await Workflow.findOne({ _id: workflowId, userId });

      if (!workflow) {
        res.status(404).json({
          message: "no workflow found",
        });
        return;
      }

      res.status(200).json({
        message: "Workflow found",
        workflow: workflow,
      });
    } catch (error) {}
  }
);

export default route;
