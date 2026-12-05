import type cytoscape from 'cytoscape';

const fullTurn = Math.PI * 2;

function ringAngles(order: { id: string; angle: number }[]) {
  if (order.length === 0) return new Map<string, number>();
  const step = fullTurn / order.length;
  const preferred = order.map(({ angle }, index) => angle - index * step);
  const phase = Math.atan2(
    preferred.reduce((sum, angle) => sum + Math.sin(angle), 0),
    preferred.reduce((sum, angle) => sum + Math.cos(angle), 0),
  );
  return new Map(order.map(({ id }, index) => [id, phase + index * step]));
}

export function arrangeNeighborhood(
  center: cytoscape.NodeSingular,
  direct: cytoscape.NodeCollection,
  outer: cytoscape.NodeCollection,
  mapPositions: ReadonlyMap<string, cytoscape.Position>,
) {
  const origin = mapPositions.get(center.id())!;
  const mapAngle = (id: string) => {
    const { x, y } = mapPositions.get(id)!;
    return Math.atan2(y - origin.y, x - origin.x);
  };
  const directAngles = ringAngles(direct.toArray().map(node => ({ id: node.id(), angle: mapAngle(node.id()) }))
    .sort((a, b) => a.angle - b.angle));
  const outerAngles = ringAngles(outer.toArray().map(node => {
    const angle = mapAngle(node.id());
    const parentAngles = node.neighborhood('node').nodes().toArray().flatMap(neighbor => {
      const parent = directAngles.get(neighbor.id());
      return parent === undefined ? [] : [parent];
    });
    const groupAngle = parentAngles.length ? Math.atan2(
      parentAngles.reduce((sum, parent) => sum + Math.sin(parent), 0),
      parentAngles.reduce((sum, parent) => sum + Math.cos(parent), 0),
    ) : angle;
    return { id: node.id(), angle: groupAngle, mapAngle: angle };
  }).sort((a, b) => a.angle - b.angle || a.mapAngle - b.mapAngle));

  const innerRadius = Math.max(144, direct.length * 72 / fullTurn);
  const outerRadius = Math.max(innerRadius + 132, outer.length * 66 / fullTurn);
  const positions = new Map([[center.id(), { x: 0, y: 0 }]]);
  for (const [angles, radius] of [[directAngles, innerRadius], [outerAngles, outerRadius]] as const) {
    for (const [id, angle] of angles) positions.set(id, { x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
  }
  return { positions, innerRadius: direct.length ? innerRadius : 0, outerRadius: outer.length ? outerRadius : 0 };
}
