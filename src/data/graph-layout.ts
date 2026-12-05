import cytoscape from 'cytoscape';
import { edgeKey, nodeKey } from './graph';
import type { GraphEdge, GraphNode } from './graph';

export function arrangeGraph(nodes: GraphNode[], edges: GraphEdge[]) {
  const layoutGraph = cytoscape({
    headless: true,
    layout: { name: 'preset' },
    elements: [
      ...nodes.map((node, index) => {
        const angle = index * Math.PI * (3 - Math.sqrt(5));
        const radius = 24 * Math.sqrt(index + 1);
        return {
          data: { id: nodeKey(node.kind, node.id) },
          position: { x: radius * Math.cos(angle), y: radius * Math.sin(angle) },
        };
      }),
      ...edges.map(edge => ({
        data: {
          id: edgeKey(edge),
          source: nodeKey(edge.fromKind, edge.fromId),
          target: nodeKey(edge.toKind, edge.toId),
        },
      })),
    ],
  });
  layoutGraph.layout({
    name: 'cose',
    animate: false,
    randomize: false,
    fit: false,
    nodeRepulsion: 5500,
    idealEdgeLength: 75,
    gravity: 0.8,
    numIter: 700,
  }).run();

  const points = layoutGraph.nodes().map(node => ({ key: node.id(), ...node.position() }));
  layoutGraph.destroy();

  const span = (values: number[]) => Math.max(...values) - Math.min(...values);
  const rotate = span(points.map(point => point.x)) < span(points.map(point => point.y));
  const oriented = points.map(({ key, x, y }) => ({ key, x: rotate ? y : x, y: rotate ? -x : y }));
  const widthScale = Math.max(1, (span(oriented.map(point => point.y)) * 1.35) / span(oriented.map(point => point.x)));
  const positions = Object.fromEntries(oriented.map(({ key, x, y }) => [
    key, { x: Math.round(x * widthScale), y: Math.round(y) },
  ]));
  const xs = Object.values(positions).map(point => point.x);
  const ys = Object.values(positions).map(point => point.y);
  const padding = 48;
  const left = Math.min(...xs) - padding;
  const top = Math.min(...ys) - padding;
  const width = Math.max(...xs) - left + padding;
  const height = Math.max(...ys) - top + padding;
  return { positions, viewBox: `${left} ${top} ${width} ${height}` };
}
