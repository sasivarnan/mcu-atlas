import type { Catalog } from './catalog.ts';

export function crossoverMap(catalog: Catalog) {
  const arcsByTitle = new Map<string, { id: string; name: string }[]>();
  for (const { id, name, steps } of catalog.arcs) {
    for (const title of new Set(steps.map(step => step.title))) {
      const arcs = arcsByTitle.get(title) ?? [];
      arcs.push({ id, name });
      arcsByTitle.set(title, arcs);
    }
  }

  return catalog.titles.flatMap(title => {
    const arcs = arcsByTitle.get(title.id) ?? [];
    return arcs.length > 1 ? [{ ...title, arcs: arcs.sort((a, b) => a.name.localeCompare(b.name)) }] : [];
  }).sort((a, b) => b.arcs.length - a.arcs.length || a.name.localeCompare(b.name));
}

export function crossoverLayout(arcCount: number) {
  const width = 720;
  const height = Math.max(220, arcCount * 66 + 36);
  const titlePosition = { x: width / 4, y: height / 2 };
  const arcPositions = Array.from({ length: arcCount }, (_, index) => ({
    x: width * .75,
    y: (height - arcCount * 66) / 2 + 66 * (index + .5),
  }));
  return { width, height, titlePosition, arcPositions };
}

type Point = { x: number; y: number };

export function mapLink(start: Point, end: Point) {
  const bend = (start.x + end.x) / 2;
  return `M${start.x} ${start.y} C${bend} ${start.y} ${bend} ${end.y} ${end.x} ${end.y}`;
}

export function mapPinStyle(point: Point, frame: { width: number; height: number }) {
  return `--pin-x:${point.x / frame.width * 100}%;--pin-y:${point.y / frame.height * 100}%`;
}
