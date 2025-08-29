import ELK from "elkjs/lib/elk.bundled.js";

const elk = new ELK();

export async function autoLayoutWithELK(nodes, edges) {
  const width = 180;
  const height = 80;

  const elkGraph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.layered.spacing.nodeNodeBetweenLayers": "50",
      "elk.layered.spacing.nodeNode": "30",
      "elk.layered.spacing.edgeNodeBetweenLayers": "30",
    },
    children: nodes.map((n) => ({
      id: n.id,
      width,
      height,
    })),
    edges: edges.map((e, i) => ({
      id: e.id || "edge-" + i,
      sources: [e.source],
      targets: [e.target],
    })),
  };

  try {
    const layout = await elk.layout(elkGraph);
    return layout.children.map((c) => ({
      id: c.id,
      x: Math.max(0, c.x || 0),
      y: Math.max(0, c.y || 0),
      width: c.width,
      height: c.height,
    }));
  } catch (err) {
    console.error("ELK layout failed:", err);
    return null;
  }
}