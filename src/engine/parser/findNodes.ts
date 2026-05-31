export function findTriggerNode(nodes: any[]) {
  const triggerNode = nodes.find((node) => node.type === "trigger");

  if (!triggerNode) {
    throw new Error("No triiger node found");
  }

  return triggerNode;
}

export function findNextNode(graph: any[], currentNodeId: any) {
  const nextNode = graph[currentNodeId];

  return nextNode || [];
}
