type Position = { x: number; y: number };

export function graphPadding(width: number, height: number) {
  return Math.min(42, Math.max(22, Math.min(width, height) * .075));
}

export function spreadGraphPositions(positions: ReadonlyMap<string, Position>, width: number, height: number) {
  const portrait = width / height < .92;
  const oriented = [...positions].map(([id, { x, y }]) => [id, portrait ? { x: y, y: -x } : { x, y }] as const);
  const xs = oriented.map(([, point]) => point.x);
  const ys = oriented.map(([, point]) => point.y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const spanX = Math.max(1, Math.max(...xs) - left);
  const spanY = Math.max(1, Math.max(...ys) - top);
  const padding = graphPadding(width, height);
  const targetHeight = portrait ? spanX : spanY;
  const targetWidth = targetHeight * Math.max(1, width - 2 * padding) / Math.max(1, height - 2 * padding);

  return new Map(oriented.map(([id, point]) => [id, {
    x: (point.x - left) / spanX * targetWidth,
    y: (point.y - top) / spanY * targetHeight,
  }]));
}
