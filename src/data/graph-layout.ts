import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY } from 'd3-force';
import type { SimulationLinkDatum, SimulationNodeDatum } from 'd3-force';
import { nodeKey } from './graph';
import type { GraphEdge, GraphNode } from './graph';
import { graphMarkers, isGraphReferenceEdge } from './graph-visuals';

type LayoutNode = SimulationNodeDatum & { id: string; radius: number };
type LayoutLink = SimulationLinkDatum<LayoutNode> & { distance: number; strength: number };

export function arrangeGraph(nodes: GraphNode[], edges: GraphEdge[]) {
  const points: LayoutNode[] = nodes.map(node => {
    const marker = graphMarkers[node.kind];
    return { id: nodeKey(node.kind, node.id), radius: Math.max(marker.width, marker.height) / 2 + 9 };
  });
  const links: LayoutLink[] = edges.map(edge => {
    const reference = isGraphReferenceEdge(edge);
    return {
      source: nodeKey(edge.fromKind, edge.fromId),
      target: nodeKey(edge.toKind, edge.toId),
      distance: edge.relation === 'CONNECTS' ? 103 : reference ? 47 : 65,
      strength: edge.relation === 'EPISODE_OF' ? .68 : reference ? .23 : .49,
    };
  });

  forceSimulation(points).stop()
    .force('links', forceLink<LayoutNode, LayoutLink>(links).id(node => node.id)
      .distance(edge => edge.distance).strength(edge => edge.strength))
    .force('charge', forceManyBody<LayoutNode>().strength(-104))
    .force('spacing', forceCollide<LayoutNode>().radius(node => node.radius).iterations(3))
    .force('horizontal', forceX<LayoutNode>().strength(.012))
    .force('vertical', forceY<LayoutNode>().strength(.027))
    .tick(360);

  const positions = Object.fromEntries(points.map(({ id, x, y }) => [
    id, { x: Math.round(x!), y: Math.round(y!) },
  ]));
  const xs = Object.values(positions).map(point => point.x);
  const ys = Object.values(positions).map(point => point.y);
  const padding = 34;
  const left = Math.min(...xs) - padding;
  const top = Math.min(...ys) - padding;
  const width = Math.max(...xs) - left + padding;
  const height = Math.max(...ys) - top + padding;
  return { positions, viewBox: `${left} ${top} ${width} ${height}` };
}
