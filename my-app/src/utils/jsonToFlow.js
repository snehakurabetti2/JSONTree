// src/utils/jsonToFlow.js
let idCounter = 0;
const nextId = () => `node_${idCounter++}`;

/**
 * Builds tree structure from JSON with x/y coordinates.
 */
export function buildTree(obj, path = "$", depth = 0, index = 0, parentX = 0) {
  const nodes = [];
  const edges = [];

  const id = nextId();
  const label = path.split(".").pop() || "root";

  // Node type color
  let bg = "#6366f1"; // default purple
  if (Array.isArray(obj)) bg = "#059669"; // green
  else if (typeof obj !== "object" || obj === null) bg = "#f97316"; // orange for value

  const node = {
    id,
    data: { label, path },
    position: { x: parentX + index * 180, y: depth * 100 },
    style: {
      background: bg,
      color: "white",
      borderRadius: 8,
      padding: 8,
      fontSize: 12,
      minWidth: 60,
      textAlign: "center",
    },
  };
  nodes.push(node);

  if (typeof obj === "object" && obj !== null) {
    const entries = Array.isArray(obj)
      ? obj.map((v, i) => [i, v])
      : Object.entries(obj);

    entries.forEach(([key, value], i) => {
      const childPath = `${path}.${key}`;
      const { nodes: cNodes, edges: cEdges } = buildTree(value, childPath, depth + 1, i, node.position.x);
      nodes.push(...cNodes);
      edges.push({ id: `${id}-${cNodes[0].id}`, source: id, target: cNodes[0].id });
      edges.push(...cEdges);
    });
  } else if (typeof obj !== "object") {
    // leaf value
    const leafId = nextId();
    const leaf = {
      id: leafId,
      data: { label: String(obj), path },
      position: { x: node.position.x, y: node.position.y + 100 },
      style: {
        background: "#f97316",
        color: "white",
        padding: 8,
        borderRadius: 6,
        fontSize: 12,
      },
    };
    nodes.push(leaf);
    edges.push({ id: `${id}-${leafId}`, source: id, target: leafId });
  }

  return { nodes, edges };
}
