import { executorRegistry } from "./executors";
import { findTriggerNode } from "./parser/findNodes";
import { buildAdjecenyList } from "./parser/graph.parser";
import { buildNodeMap } from "./parser/node.map";

export async function runWorkFlow(nodes: any[], edges: any[]) {
  const context = {
    nodeOutputs: {} as any,
    logs: [] as string[],
  };

  const graph = buildAdjecenyList(edges);

  const nodeMap = buildNodeMap(nodes);

  const triggerNode = findTriggerNode(nodes);

  if (!triggerNode) {
    throw new Error("No Trigger node found");
  }
  async function executeNode(nodeId: string) {
    // Get current node
    const node = nodeMap[nodeId];

    if (!node) {
      throw new Error(`Node ${nodeId} not found`);
    }

    const executor = executorRegistry[node.type];

    if (!executor) {
      throw new Error(`No executor found for ${node.type}`);
    }

    const result = await executor(node, context);

    context.nodeOutputs[node.id] = result;

    context.logs.push(`${node.type} node executed`);

    const nextNodes = graph[nodeId] || [];

    for (const nextNodeId of nextNodes) {
      await executeNode(nextNodeId);
    }
  }

  await executeNode(triggerNode.id);

  return context;
}
