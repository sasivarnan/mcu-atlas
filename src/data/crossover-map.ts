import type { Catalog } from './catalog';

export const mapFrames = {
  wide: { width: 920, height: 474 },
  compact: { width: 360, height: 550 },
};

const arcPins = {
  fantastic: { wide: [112, 88], compact: [65, 390] },
  xmen:      { wide: [112, 181], compact: [180, 417] },
  wakanda:   { wide: [112, 278], compact: [295, 390] },
  thunderbolts: { wide: [330, 328], compact: [75, 307] },
  loki:      { wide: [800, 86], compact: [66, 75] },
  avengers:  { wide: [800, 208], compact: [180, 145] },
  quantum:   { wide: [800, 335], compact: [295, 75] },
  vision:    { wide: [142, 408], compact: [94, 493] },
};

const titlePins = {
  doomsday:    { wide: [340, 179], compact: [256, 310], label: 'Doomsday', color: 'amber' },
  endgame:     { wide: [574, 112], compact: [180, 57], label: 'Endgame', color: 'sky' },
  falcon:      { wide: [555, 275], compact: [158, 223], label: 'Falcon & Winter Soldier', color: 'violet' },
  wandavision: { wide: [372, 408], compact: [272, 493], label: 'WandaVision', color: 'teal' },
} as const;

export function crossoverMap(catalog: Catalog) {
  const arcs = catalog.arcs.flatMap(arc => {
    const position = arcPins[arc.id as keyof typeof arcPins];
    return position ? [{ key: `Arc:${arc.id}`, title: arc.name, ...position }] : [];
  });
  const titles = catalog.titles.flatMap(title => {
    const pin = titlePins[title.id as keyof typeof titlePins];
    if (!pin) return [];
    const arcIds = catalog.arcs.filter(arc => arc.steps.some(step => step.title === title.id)).map(arc => arc.id);
    return [{
      key: `Title:${title.id}`, title: pin.label, wide: pin.wide, compact: pin.compact,
      color: pin.color, arcIds, shared: arcIds.length > 1, announced: title.status === 'announced',
    }];
  });

  const links = titles.flatMap(title => arcs
    .filter(arc => title.arcIds.some(id => arc.key === `Arc:${id}`))
    .map(arc => ({ arc, title })));
  return { arcs, titles, links };
}

export function mapLink(start: readonly number[], end: readonly number[]) {
  const [x1, y1] = start;
  const [x2, y2] = end;
  if (Math.abs(x2 - x1) < Math.abs(y2 - y1) * 0.8) {
    const bend = Math.round((y1 + y2) / 2);
    return `M${x1} ${y1} C${x1} ${bend} ${x2} ${bend} ${x2} ${y2}`;
  }
  const bend = Math.round((x1 + x2) / 2);
  return `M${x1} ${y1} C${bend} ${y1} ${bend} ${y2} ${x2} ${y2}`;
}

export function mapPinStyle(pin: { wide: readonly number[]; compact: readonly number[] }) {
  return Object.entries(mapFrames).map(([size, frame]) => {
    const [x, y] = pin[size as keyof typeof mapFrames];
    return `--${size}-x:${x / frame.width * 100}%;--${size}-y:${y / frame.height * 100}%`;
  }).join(';');
}
