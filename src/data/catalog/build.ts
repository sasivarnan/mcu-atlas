import type { ArcExpansion, Chapter } from './arc.ts';
import type { Arc, Character, Episode, Event, Narrative, Source, Title } from './types.ts';

type CatalogContent = {
  sources: Record<string, Source>;
  titles: Title[];
  episodes: Episode[];
  characters: Character[];
  events: Event[];
  arcs: Arc[];
  narratives: Narrative[];
};

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join('').toUpperCase();
}

function openingEventId(title: string) {
  return `${title}-opening`;
}

function registerChapter(content: CatalogContent, charactersById: Map<string, Character>, arcId: string, chapter: Chapter) {
  const source = `release-${chapter.id}`;
  content.sources[source] = chapter.source;
  content.titles.push({
    id: chapter.id,
    name: chapter.title,
    year: Number(chapter.released.slice(0, 4)),
    releaseDate: chapter.released,
    format: chapter.format ?? 'Film',
    source,
    status: chapter.announced ? 'announced' : undefined,
  });
  for (const member of chapter.cast) {
    const characterId = typeof member === 'string' ? member : member.id;
    const character = charactersById.get(characterId);
    if (character) {
      if (!character.arcs.includes(arcId)) character.arcs = [...character.arcs, arcId];
    } else if (typeof member !== 'string') {
      const added = { id: member.id, name: member.name, subtitle: member.role, initials: initials(member.name),
        title: chapter.id, arcs: [arcId], source };
      charactersById.set(added.id, added);
      content.characters.push(added);
    }
  }
  content.events.push({
    id: openingEventId(chapter.id),
    name: chapter.event,
    title: chapter.id,
    era: chapter.when,
    order: chapter.order,
    location: chapter.location,
    scene: chapter.announced ? 'Studio announcement' : 'Opening premise',
    label: chapter.announced ? 'Officially announced' : 'Shown on screen',
    detail: chapter.summary,
    arcs: [arcId],
    characters: chapter.cast.map(member => typeof member === 'string' ? member : member.id),
    source,
  });
  const episodeSource = chapter.episodeSource ? `episodes-${chapter.id}` : source;
  if (chapter.episodeSource) content.sources[episodeSource] = chapter.episodeSource;
  for (const [index, name] of (chapter.episodes ?? []).entries()) {
    const number = index + 1;
    content.episodes.push({ id: `${chapter.id}-e${number}`, title: chapter.id, number, name, source: episodeSource });
  }
}

export function buildCatalog(founding: CatalogContent, expansions: ArcExpansion[], version: number) {
  const content: CatalogContent = {
    ...founding,
    sources: { ...founding.sources },
    titles: [...founding.titles],
    episodes: [...founding.episodes],
    characters: founding.characters.map(character => ({ ...character })),
    events: [...founding.events],
    arcs: founding.arcs.map(arc => ({ ...arc })),
  };
  const charactersById = new Map(content.characters.map(character => [character.id, character]));

  for (const expansion of expansions) {
    for (const chapter of expansion.chapters) registerChapter(content, charactersById, expansion.id, chapter);
    const existing = content.arcs.find(arc => arc.id === expansion.id);
    const steps = [...(existing?.steps ?? []), ...(expansion.sharedSteps ?? []), ...expansion.chapters.map(chapter => ({
      title: chapter.id, short: chapter.short, event: openingEventId(chapter.id), reason: chapter.reason ?? chapter.summary,
    }))];
    const byTitle = new Map(steps.map(step => [step.title, step]));
    const watchOrder = expansion.watchOrder ?? steps.map(step => step.title);
    const arc = { id: expansion.id, name: expansion.name, description: expansion.description,
      steps: watchOrder.map(title => {
        const step = byTitle.get(title);
        if (!step) throw new Error(`Unknown title ${title} in watch order for ${expansion.id}`);
        return step;
      }) };
    if (existing) Object.assign(existing, arc);
    else content.arcs.push(arc);
  }
  const watchArcsByEvent = new Map<string, string[]>();
  for (const arc of content.arcs) {
    for (const step of arc.steps) {
      const watchArcs = watchArcsByEvent.get(step.event) ?? [];
      watchArcs.push(arc.id);
      watchArcsByEvent.set(step.event, watchArcs);
    }
  }
  content.events = content.events.map(event => ({ ...event, arcs: [...new Set([...event.arcs, ...(watchArcsByEvent.get(event.id) ?? [])])] }));
  content.titles.sort((first, second) => first.releaseDate.localeCompare(second.releaseDate) || first.name.localeCompare(second.name));
  return { ...content, version };
}
