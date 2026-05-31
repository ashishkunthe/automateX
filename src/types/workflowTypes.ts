import { z } from "zod";

export const workflowTypes = z.object({
  name: z.string(),
  nodes: z.array(z.any()),
  edges: z.array(z.any()),
});
