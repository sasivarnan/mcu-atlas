import type { GraphNode, Kind } from './graph';

export const graphColorVariables: Record<Kind, string> = {
  Arc: '--graph-arc',
  Title: '--graph-title',
  Episode: '--graph-episode',
  Character: '--graph-character',
  Event: '--graph-event',
  Source: '--graph-source',
  Step: '--graph-step',
};

export function graphNodeSize(node: GraphNode) {
  const sizes: Record<Kind, number> = { Arc: 26, Title: 22, Episode: 11, Character: 16, Event: 15, Source: 10, Step: 10 };
  return sizes[node.kind];
}

export function isGraphLandmark(node: GraphNode) {
  return node.kind === 'Arc' || (node.kind === 'Title' && ['doomsday', 'endgame', 'loki1'].includes(node.id));
}
