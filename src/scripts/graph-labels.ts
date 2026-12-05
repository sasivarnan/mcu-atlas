import type cytoscape from 'cytoscape';

type Label = { node: cytoscape.NodeSingular; name: string; priority: number };
type Bounds = { left: number; right: number; top: number; bottom: number };

export const graphLabelSize = 19;
export const graphLabelWidth = 210;
const measure = document.createElement('canvas').getContext('2d')!;
const widthCache = new Map<string, number>();
measure.font = `600 ${graphLabelSize}px system-ui, sans-serif`;

function labelWidth(name: string) {
  if (!widthCache.has(name)) widthCache.set(name, Math.min(graphLabelWidth, measure.measureText(name).width));
  return widthCache.get(name)!;
}

export function visibleGraphLabels(network: cytoscape.Core, candidates: Label[]) {
  const zoom = network.zoom();
  const margin = 5;
  const viewport = { left: margin, right: network.width() - margin, top: margin, bottom: network.height() - margin };
  const occupied: Bounds[] = [];
  const visible = new Map<string, string>();

  for (const { node, name } of candidates.sort((a, b) => b.priority - a.priority)) {
    const point = node.renderedPosition();
    const halfWidth = labelWidth(name) * zoom / 2 + 4;
    const top = point.y + node.renderedHeight() / 2 + 3 * zoom;
    const bounds = { left: point.x - halfWidth, right: point.x + halfWidth, top, bottom: top + graphLabelSize * zoom + 5 };
    if (bounds.left < viewport.left || bounds.right > viewport.right || bounds.top < viewport.top || bounds.bottom > viewport.bottom) continue;
    const overlaps = occupied.some(label => bounds.left < label.right && bounds.right > label.left
      && bounds.top < label.bottom && bounds.bottom > label.top);
    if (overlaps) continue;
    occupied.push(bounds);
    visible.set(node.id(), name);
  }
  return visible;
}
