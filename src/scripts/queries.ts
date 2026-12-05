export const pathQuery = `MATCH (:Arc {id: $arc})-[:STARTS_AT]->(first:Step)
MATCH path = (first)-[:NEXT*0..8]->(step:Step)
MATCH (step)-[:RECOMMENDS]->(title:Title)
MATCH (step)-[:SHOWS]->(event:Event)-[:SUPPORTED_BY]->(source:Source)
OPTIONAL MATCH (:Viewer {id: 'local'})-[view:WATCHED]->(title)
OPTIONAL MATCH (episode:Episode)-[:EPISODE_OF]->(title)
OPTIONAL MATCH (:Viewer {id: 'local'})-[episodeView:WATCHED]->(episode)
WITH length(path) AS position, step.short AS short, step.reason AS reason,
     title.id AS title, title.name AS titleName, title.status AS status,
     event.id AS event, source.label AS sourceLabel, source.url AS sourceUrl,
     view IS NOT NULL AS titleWatched, count(episode) AS episodeCount, count(episodeView) AS episodesWatched
RETURN position, short, reason, title, titleName, status, event, sourceLabel, sourceUrl,
       (titleWatched OR (episodeCount > 0 AND episodeCount = episodesWatched)) AS watched
ORDER BY position`;

export const eventQuery = `MATCH (event:Event {id: $id})-[:SUPPORTED_BY]->(source:Source)
MATCH (event)-[:PRESENTED_IN]->(title:Title)
RETURN event.name AS name, event.detail AS detail, event.label AS label,
       event.scene AS scene, title.name AS titleName, title.id AS title,
       source.label AS sourceLabel, source.url AS sourceUrl`;

export const characterQuery = `MATCH (character:Character {id: $id})-[:SUPPORTED_BY]->(source:Source)
OPTIONAL MATCH (event:Event)-[:INVOLVES]->(character)
RETURN source.label AS sourceLabel, source.url AS sourceUrl, collect(event.id) AS events`;

export type StoryStop = {
  position: number;
  short: string;
  reason: string;
  title: string;
  titleName: string;
  status: string;
  event: string;
  sourceLabel: string;
  sourceUrl: string;
  watched: boolean;
};

export type EventEvidence = {
  name: string;
  detail: string;
  label: string;
  scene: string;
  titleName: string;
  title: string;
  sourceLabel: string;
  sourceUrl: string;
};

export type CharacterEvidence = {
  sourceLabel: string;
  sourceUrl: string;
  events: string[];
};

export const crossoverQuery = `MATCH (current:Arc {id: $arc})-[:STARTS_AT]->(start:Step)
MATCH (start)-[:NEXT*0..8]->(:Step)-[:RECOMMENDS]->(shared:Title)
MATCH (other:Arc)-[:STARTS_AT]->(otherStart:Step)
MATCH (otherStart)-[:NEXT*0..8]->(step:Step)-[:RECOMMENDS]->(shared)
MATCH (step)-[:SHOWS]->(event:Event)-[:SUPPORTED_BY]->(:Source)
WHERE other.id <> current.id
RETURN DISTINCT other.id AS arc, other.name AS arcName,
       shared.name AS titleName, event.id AS event
ORDER BY arcName, titleName`;

export type Crossover = {
  arc: string;
  arcName: string;
  titleName: string;
  event: string;
};

export const storyRouteQuery = `MATCH (first {id: $fromId}), (last {id: $toId})
WHERE labels(first)[0] = $fromKind AND labels(last)[0] = $toKind AND first <> last
MATCH path = (first)-[:PRESENTED_IN|INVOLVES|CONNECTS*1..7]-(last)
WHERE all(n IN nodes(path) WHERE NOT (n:Event AND n.id IN $blocked)
          AND single(other IN nodes(path) WHERE other = n))
RETURN [n IN nodes(path) | {kind: labels(n)[0], id: n.id}] AS nodes,
       [r IN relationships(path) | {relation: type(r), source: r.source, note: r.note, status: r.status}] AS edges,
       length(path) AS hops,
       size([r IN relationships(path) WHERE type(r) = 'INVOLVES' | r]) AS appearances,
       reduce(key = '', n IN nodes(path) | key + ':' + n.id) AS routeKey
ORDER BY hops, appearances, routeKey
LIMIT 3`;

export type StoryRoute = {
  nodes: {kind: 'Title' | 'Event' | 'Character'; id: string}[];
  edges: {relation: 'PRESENTED_IN' | 'INVOLVES' | 'CONNECTS'; source: string | null; note: string | null; status: string | null}[];
};
