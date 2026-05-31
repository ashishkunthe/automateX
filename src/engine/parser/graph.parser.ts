export function buildAdjecenyList(edges: any[]) {
  const graph: Record<string, string[]> = {};

  for (let edge of edges) {
    const source = edge.source;
    const target = edge.target;

    if (!graph[source]) {
      graph[source] = [];
    }

    graph[source]?.push(target);
  }

  return graph;
}
