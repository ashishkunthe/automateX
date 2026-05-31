export function buildNodeMap(nodes: any[]) {
  const nodeMap: Record<string, any> = {};

  for (const node of nodes) {
    nodeMap[node.id] = node;
  }

  return nodeMap;
}
