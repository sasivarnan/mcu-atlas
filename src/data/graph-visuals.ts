import type { GraphEdge, GraphNode, Kind } from './graph';

const circle = 'M5 .85a4.15 4.15 0 1 1 0 8.3 4.15 4.15 0 0 1 0-8.3Z';
const tile = 'M2.1 .5h5.8a1.6 1.6 0 0 1 1.6 1.6v5.8a1.6 1.6 0 0 1-1.6 1.6H2.1A1.6 1.6 0 0 1 .5 7.9V2.1A1.6 1.6 0 0 1 2.1 .5Z';

type Marker = { color: string; shape: string; path: string; width: number; height: number; ring?: boolean };

export const graphMarkers = {
  Arc: { color: '--graph-arc', shape: 'round-hexagon', path: 'M2.8 1h4.4l2 4-2 4H2.8l-2-4Z', width: 29, height: 28, ring: true },
  Title: { color: '--graph-title', shape: 'round-rectangle', path: tile, width: 27, height: 18 },
  Episode: { color: '--graph-episode', shape: 'round-rectangle', path: tile, width: 10, height: 16 },
  Character: { color: '--graph-character', shape: 'ellipse', path: circle, width: 17, height: 17 },
  Event: { color: '--graph-event', shape: 'round-diamond', path: 'M4.25 1.1a1.05 1.05 0 0 1 1.5 0l3.15 3.15a1.05 1.05 0 0 1 0 1.5L5.75 8.9a1.05 1.05 0 0 1-1.5 0L1.1 5.75a1.05 1.05 0 0 1 0-1.5Z', width: 20, height: 20 },
  Source: { color: '--graph-source', shape: 'ellipse', path: circle, width: 12, height: 12, ring: true },
  Step: { color: '--graph-step', shape: 'round-tag', path: 'M1.6 1h4l3.8 4-3.8 4h-4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z', width: 16, height: 12 },
} as const satisfies Record<Kind, Marker>;

export function markerPaint(marker: Marker) {
  const color = `var(${marker.color})`;
  return marker.ring
    ? { fill: 'none', stroke: color, 'stroke-width': 1.15, 'stroke-linejoin': 'round' }
    : { fill: color };
}

export const overviewNodeSizes: Record<Kind, number> = {
  Arc: 17,
  Title: 14,
  Character: 9,
  Event: 10,
  Episode: 7,
  Source: 6,
  Step: 7,
};

export function isSupportingNode(kind: Kind) {
  return kind === 'Episode' || kind === 'Source' || kind === 'Step';
}

export function isGraphReferenceEdge(edge: GraphEdge) {
  return edge.relation === 'SUPPORTED_BY' || edge.relation === 'DEPICTED_IN' || edge.relation === 'EPISODE_OF';
}

export function isGraphLandmark(node: GraphNode) {
  return node.kind === 'Arc' || (node.kind === 'Title' && ['doomsday', 'endgame', 'loki1'].includes(node.id));
}
