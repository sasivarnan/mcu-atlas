import type { GraphEdge, GraphNode, Kind } from './graph';

const circle = 'M5 0a5 5 0 1 1 0 10A5 5 0 0 1 5 0Z';

export const graphMarkers = {
  Arc: { color: '--graph-arc', shape: 'hexagon', path: 'M2.5 0h5L10 5l-2.5 5h-5L0 5Z', size: 28 },
  Title: { color: '--graph-title', shape: 'round-rectangle', path: 'M2 0h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z', size: 23 },
  Episode: { color: '--graph-episode', shape: 'rectangle', path: 'M0 0h10v10H0Z', size: 12 },
  Character: { color: '--graph-character', shape: 'ellipse', path: circle, size: 18 },
  Event: { color: '--graph-event', shape: 'diamond', path: 'M5 0l5 5-5 5-5-5Z', size: 21 },
  Source: { color: '--graph-source', shape: 'ellipse', path: circle, size: 11 },
  Step: { color: '--graph-step', shape: 'triangle', path: 'M5 0l5 10H0Z', size: 14 },
} as const satisfies Record<Kind, { color: string; shape: string; path: string; size: number }>;

export function isGraphReferenceEdge(edge: GraphEdge) {
  return edge.relation === 'SUPPORTED_BY' || edge.relation === 'DEPICTED_IN' || edge.relation === 'EPISODE_OF';
}

export function isGraphLandmark(node: GraphNode) {
  return node.kind === 'Arc' || (node.kind === 'Title' && ['doomsday', 'endgame', 'loki1'].includes(node.id));
}
