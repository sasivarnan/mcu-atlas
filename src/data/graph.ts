import type { Catalog, Narrative } from './catalog';

export const kinds = {
  Arc: { singular: 'Story arc', plural: 'Story arcs' },
  Title: { singular: 'Title', plural: 'Titles' },
  Episode: { singular: 'Episode', plural: 'Episodes' },
  Character: { singular: 'Character', plural: 'Characters' },
  Event: { singular: 'Event', plural: 'Events' },
  Source: { singular: 'Source', plural: 'Sources' },
  Step: { singular: 'Story step', plural: 'Story steps' },
} as const;

export const relations = {
  STARTS_AT: 'starts at',
  NEXT: 'continues to',
  RECOMMENDS: 'recommends',
  SHOWS: 'points to',
  SUPPORTED_BY: 'supported by',
  PRESENTED_IN: 'presented in',
  EPISODE_OF: 'episode of',
  DEPICTED_IN: 'shown in episode',
  INVOLVES: 'involves',
  CONNECTS: 'connects to',
} as const;

export type Kind = keyof typeof kinds;
export type Relation = keyof typeof relations;
export const routeRelations = ['PRESENTED_IN', 'INVOLVES', 'CONNECTS'] as const satisfies readonly Relation[];
const routeEdgeTypes = new Set<Relation>(routeRelations);
export type GraphEdge = {
  fromKind: Kind;
  fromId: string;
  relation: Relation;
  toKind: Kind;
  toId: string;
  proof?: Pick<Narrative, 'note' | 'status' | 'source'>;
};
export type GraphNode = {
  id: string;
  kind: Kind;
  name: string;
  teaser?: string;
  spoilerTitle?: string;
  spoilerTitles?: string[];
  url?: string;
};

export const catalogLabels = Object.keys(kinds).join('|');
export const catalogRelations = Object.keys(relations).join('|');
export const nodeKey = (kind: Kind, id: string) => `${kind}:${id}`;
export const edgeKey = (edge: GraphEdge) => `${nodeKey(edge.fromKind, edge.fromId)}>${edge.relation}>${nodeKey(edge.toKind, edge.toId)}`;

export function projectCatalog(catalog: Catalog) {
  const sources = Object.entries(catalog.sources).map(([id, source]) => ({ id, ...source }));
  const titles = catalog.titles.map(title => ({ ...title, status: title.status ?? 'released' }));
  const events = catalog.events.map(({ arcs, characters, ...event }) => event);
  const characters = catalog.characters.map(({ arcs, ...character }) => character);
  const arcs = catalog.arcs.map(({ steps, ...arc }) => arc);
  const steps = catalog.arcs.flatMap(arc => arc.steps.map((step, index) => ({
    ...step, id: `${arc.id}:${index}`, arc: arc.id, index,
  })));
  const episodes = catalog.episodes.map(episode => ({ ...episode, status: 'released' }));
  const records = { Arc: arcs, Title: titles, Episode: episodes, Character: characters, Event: events, Source: sources, Step: steps };
  const edges: GraphEdge[] = [];

  function connect(fromKind: Kind, fromId: string, relation: Relation, toKind: Kind, toId: string) {
    edges.push({ fromKind, fromId, relation, toKind, toId });
  }

  for (const event of catalog.events) {
    connect('Event', event.id, 'SUPPORTED_BY', 'Source', event.source);
    connect('Event', event.id, 'PRESENTED_IN', 'Title', event.title);
    if (event.episode) connect('Event', event.id, 'DEPICTED_IN', 'Episode', event.episode);
    for (const character of event.characters) connect('Event', event.id, 'INVOLVES', 'Character', character);
  }
  for (const episode of episodes) {
    connect('Episode', episode.id, 'EPISODE_OF', 'Title', episode.title);
    connect('Episode', episode.id, 'SUPPORTED_BY', 'Source', episode.source);
  }
  for (const character of characters) connect('Character', character.id, 'SUPPORTED_BY', 'Source', character.source);
  for (const step of steps) {
    connect('Step', step.id, 'RECOMMENDS', 'Title', step.title);
    connect('Step', step.id, 'SHOWS', 'Event', step.event);
    if (step.index === 0) connect('Arc', step.arc, 'STARTS_AT', 'Step', step.id);
    else connect('Step', `${step.arc}:${step.index - 1}`, 'NEXT', 'Step', step.id);
  }

  for (const { from, to, ...proof } of catalog.narratives) {
    edges.push({ fromKind: 'Event', fromId: from, relation: 'CONNECTS', toKind: 'Event', toId: to, proof });
  }
  return { records, edges };
}

export function catalogNodes(records: ReturnType<typeof projectCatalog>['records']): GraphNode[] {
  const titles = new Map(records.Title.map(title => [title.id, title.name]));
  const arcs = new Map(records.Arc.map(arc => [arc.id, arc.name]));

  const duplicateCharacters = new Set(records.Character.filter((character, index) =>
    records.Character.findIndex(other => other.name === character.name) !== index).map(character => character.name));
  const sourceSpoilers = new Map(records.Source.map(({ id }) => {
    const events = records.Event.filter(event => event.source === id);
    const publicReference = records.Character.some(character => character.source === id)
      || records.Episode.some(episode => episode.source === id) || events.some(event => !event.spoiler);
    return [id, publicReference ? [] : [...new Set(events.map(event => event.episode ?? event.title))]];
  }));

  return [
    ...records.Arc.map(({ id, name }) => ({ id, name, kind: 'Arc' as const })),
    ...records.Title.map(({ id, name }) => ({ id, name, kind: 'Title' as const })),
    ...records.Episode.map(({ id, name, number, title }) => ({
      id, name: `${titles.get(title)} · E${number} ${name}`, kind: 'Episode' as const,
    })),
    ...records.Character.map(({ id, name, subtitle }) => ({
      id, name: duplicateCharacters.has(name) ? `${name} · ${subtitle}` : name, kind: 'Character' as const,
    })),
    ...records.Event.map(({ id, name, teaser, spoiler, title, episode }) => ({
      id, name, teaser, spoilerTitle: spoiler ? (episode ?? title) : undefined, kind: 'Event' as const,
    })),
    ...records.Source.map(({ id, label, url }) => ({ id, name: label, url, spoilerTitles: sourceSpoilers.get(id), kind: 'Source' as const })),
    ...records.Step.map(({ id, title, arc }) => ({
      id, name: `${titles.get(title)} · ${arcs.get(arc)}`, kind: 'Step' as const,
    })),
  ];
}

export function hidesNode(node: GraphNode, shield: boolean, watched: ReadonlySet<string>) {
  return shield && (Boolean(node.spoilerTitle && !watched.has(node.spoilerTitle))
    || Boolean(node.spoilerTitles?.some(title => !watched.has(title))));
}

export function displayNode(node: GraphNode, shield: boolean, watched: ReadonlySet<string>) {
  return hidesNode(node, shield, watched) ? (node.teaser ?? (node.kind === 'Source' ? 'Source hidden' : 'Story event')) : node.name;
}

export function displayEdgeTarget(edge: GraphEdge, from: GraphNode, to: GraphNode, shield: boolean, watched: ReadonlySet<string>) {
  if (edge.relation === 'CONNECTS' && (hidesNode(from, shield, watched) || hidesNode(to, shield, watched))) return 'Connection hidden';
  if (hidesNode(from, shield, watched)) {
    if (edge.relation === 'INVOLVES') return 'Character hidden';
    if (edge.relation === 'SUPPORTED_BY') return 'Source hidden';
  }
  return displayNode(to, shield, watched);
}

export function shareKey(key: string) {
  if (!key.startsWith('Event:') && !key.startsWith('Source:')) return key;
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return `${key.startsWith('Event:') ? 'e' : 's'}-${(hash >>> 0).toString(16)}`;
}

export function catalogStatements(catalog: Catalog, scope: 'full' | 'routes' = 'full') {
  const catalogGraph = projectCatalog(catalog);
  const { Title, Character, Event } = catalogGraph.records;
  const records = scope === 'routes' ? { Title, Character, Event } : catalogGraph.records;
  const edges = scope === 'routes' ? catalogGraph.edges.filter(edge => routeEdgeTypes.has(edge.relation)) : catalogGraph.edges;
  const statements: { cypher: string; params?: object }[] = [];

  for (const [label, rows] of Object.entries(records)) {
    statements.push({
      cypher: `UNWIND $rows AS row MERGE (node:${label} {id: row.id}) SET node += row`,
      params: { rows },
    });
    if (scope === 'full') statements.push({
      cypher: `MATCH (node:${label}) WHERE NOT node.id IN $ids DETACH DELETE node`,
      params: { ids: rows.map(row => row.id) },
    });
  }
  if (scope === 'full') statements.push({ cypher: `MATCH ()-[edge:${catalogRelations}]->() DELETE edge` });

  const groups = new Map<string, GraphEdge[]>();
  for (const edge of edges) {
    const key = `${edge.fromKind}:${edge.relation}:${edge.toKind}`;
    const rows = groups.get(key) ?? [];
    rows.push(edge);
    groups.set(key, rows);
  }
  for (const rows of groups.values()) {
    const { fromKind, relation, toKind } = rows[0];
    statements.push({
      cypher: `UNWIND $rows AS row
               MATCH (first:${fromKind} {id: row.fromId}), (last:${toKind} {id: row.toId})
               MERGE (first)-[edge:${relation}]->(last)
               ${relation === 'CONNECTS' ? 'SET edge += row.proof' : ''}`,
      params: { rows },
    });
  }
  if (scope === 'routes') return statements;
  statements.push({
    cypher: `MATCH (viewer:Viewer)-[:WATCHED]->(:Title)<-[:EPISODE_OF]-(episode:Episode)
             MERGE (viewer)-[:WATCHED]->(episode)`,
  }, {
    cypher: `MATCH (:Viewer)-[legacy:WATCHED]->(:Title)<-[:EPISODE_OF]-(:Episode)
             WITH DISTINCT legacy DELETE legacy`,
  });
  statements.push({
    cypher: "MERGE (c:Catalog {id: 'continuity'}) SET c.version = $version",
    params: { version: catalog.version },
  });
  return statements;
}
