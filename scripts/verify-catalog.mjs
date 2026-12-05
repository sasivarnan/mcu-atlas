import assert from 'node:assert/strict';
import { additionalMcuReleases, announcedMcuFilms, mcuTimeline } from '../src/data/catalog/coverage.ts';
import { edgeKey, nodeKey, projectCatalog, shareKey } from '../src/data/graph.ts';

function byUniqueId(kind, entries) {
  const byId = new Map();
  for (const entry of entries) {
    assert(entry.id && !byId.has(entry.id), `Duplicate or empty ${kind} ID: ${entry.id}`);
    byId.set(entry.id, entry);
  }
  return byId;
}

export function verifyCatalog(catalog) {
  const titles = byUniqueId('title', catalog.titles);
  const events = byUniqueId('event', catalog.events);
  const characters = byUniqueId('character', catalog.characters);
  const arcs = byUniqueId('arc', catalog.arcs);
  const episodes = byUniqueId('episode', catalog.episodes);
  const sources = Object.entries(catalog.sources);
  const titlesInArcs = new Set(catalog.arcs.flatMap(arc => arc.steps.map(step => step.title)));

  assert.equal(new Set(mcuTimeline).size, mcuTimeline.length);
  for (const id of [...mcuTimeline, ...additionalMcuReleases]) {
    assert(titles.has(id) && !titles.get(id).status, `Missing released MCU title: ${id}`);
  }
  for (const id of announcedMcuFilms) assert.equal(titles.get(id)?.status, 'announced', id);

  for (const [id, source] of sources) {
    assert(source.label.trim(), `Missing source label: ${id}`);
    assert.equal(new URL(source.url).protocol, 'https:', `Source must use HTTPS: ${id}`);
  }
  for (const title of titles.values()) {
    assert.match(title.releaseDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(title.releaseDate).toISOString().slice(0, 10), title.releaseDate);
    assert.equal(Number(title.releaseDate.slice(0, 4)), title.year);
    assert(title.source && catalog.sources[title.source], `Missing title source: ${title.id}`);
    assert(titlesInArcs.has(title.id), `Missing arc step for title: ${title.id}`);
    const guide = [...episodes.values()].filter(episode => episode.title === title.id);
    if (title.format === 'Series' && !title.status) assert(guide.length, `Missing episode guide: ${title.id}`);
    assert.deepEqual(guide.map(episode => episode.number), Array.from({ length: guide.length }, (_, index) => index + 1), title.id);
  }
  for (const episode of episodes.values()) {
    assert(titles.has(episode.title) && catalog.sources[episode.source] && episode.name.trim(), episode.id);
    assert.equal(episode.id, `${episode.title}-e${episode.number}`);
  }
  for (const event of events.values()) {
    assert(titles.has(event.title) && catalog.sources[event.source], event.id);
    assert(event.arcs.length && event.arcs.every(id => arcs.has(id)), `Unknown arc in ${event.id}`);
    assert(event.characters.every(id => characters.has(id)), `Unknown character in ${event.id}`);
    assert.equal(new Set(event.characters).size, event.characters.length, event.id);
    if (event.episode) assert.equal(episodes.get(event.episode)?.title, event.title, event.id);
    if (event.spoiler) {
      assert(event.teaser?.trim(), `Missing spoiler-safe wording for ${event.id}`);
      const title = titles.get(event.title);
      assert(!title.status, `Spoiler gate must have a watchable release: ${event.id}`);
      if (title.format === 'Series') assert(event.episode, `Spoiler gate must name a watchable episode: ${event.id}`);
    }
    if (titles.get(event.title).status) assert.equal(event.label, 'Officially announced', event.id);
  }
  for (const character of characters.values()) {
    assert(titles.has(character.title) && catalog.sources[character.source], character.id);
    assert(character.arcs.length && character.arcs.every(id => arcs.has(id)), character.id);
  }
  for (const arc of arcs.values()) {
    assert(arc.steps.length, `Empty story arc: ${arc.id}`);
    const steps = new Set();
    for (const step of arc.steps) {
      assert(!steps.has(step.title), `Duplicate watch step: ${arc.id}/${step.title}`);
      assert.equal(events.get(step.event)?.title, step.title, `${arc.id}/${step.event}`);
      steps.add(step.title);
    }
  }
  for (const edge of catalog.narratives) {
    assert(events.has(edge.from) && events.has(edge.to) && catalog.sources[edge.source], `${edge.from} → ${edge.to}`);
  }
  const projection = projectCatalog(catalog);
  const graphKeys = new Set(Object.entries(projection.records).flatMap(([kind, rows]) => rows.map(row => nodeKey(kind, row.id))));
  const graphShares = new Set([...graphKeys].map(shareKey));
  assert.equal(graphShares.size, graphKeys.size, 'Graph node deep links must be unique');
  assert.equal(new Set(projection.edges.map(edgeKey)).size, projection.edges.length, 'Graph edges must be unique');
  console.log(`Verified ${titles.size} titles, ${episodes.size} episodes, and all references across ${arcs.size} arcs.`);
}
