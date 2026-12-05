import assert from 'node:assert/strict';
import { readFile, readdir, mkdtemp, rm } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { Database } from '@relate/relate';
import { catalog } from '../src/data/catalog.ts';
import { catalogNodes, catalogStatements, hidesNode, projectCatalog } from '../src/data/graph.ts';
import { crossoverMap } from '../src/data/crossover-map.ts';
import { catalogWatchList, rememberWatch, watchedList } from '../src/scripts/watch-state.ts';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { verifyCatalog } from './verify-catalog.mjs';

verifyCatalog(catalog);

const astroRoot = resolve('node_modules/astro');
const astroPackage = JSON.parse(await readFile(resolve(astroRoot, 'package.json'), 'utf8'));
const astro = resolve(astroRoot, typeof astroPackage.bin === 'string' ? astroPackage.bin : astroPackage.bin.astro);
const build = spawnSync(process.execPath, [astro, 'build'], {
  env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  stdio: 'inherit',
});
if (build.status !== 0) process.exit(build.status ?? 1);

const root = resolve('dist');
const base = (process.env.MCU_ATLAS_BASE_PATH ?? '/').replace(/\/?$/, '/');
const home = await readFile(resolve(root, 'index.html'), 'utf8');
const graph = await readFile(resolve(root, 'graph/index.html'), 'utf8');
const pathPage = await readFile(resolve(root, 'paths/index.html'), 'utf8');
const demo = await readFile(resolve(root, 'demo/index.html'), 'utf8');
const updates = await readFile(resolve(root, 'updates/index.html'), 'utf8');
assert(pathPage.includes('id="path-form"') && pathPage.includes('aria-label="Example paths"'));
assert(!home.includes(`href="${base}paths/"`) && !home.includes('id="inspector"'));
const timelinePanel = home.slice(home.indexOf('<section id="timeline"'), home.indexOf('<section id="characters"'));
assert(timelinePanel.includes('id="open-watch-order"') && timelinePanel.includes('id="watch-next-title"'));
assert.equal((home.match(/<dialog /g) ?? []).length, 1);
assert(home.includes('id="watch-order-panel"') && home.includes('id="atlas-sheet-back"'));
assert(graph.includes('aria-label="Graph tools"') && graph.includes(`href="${base}paths/"`));
assert(pathPage.includes('aria-label="Graph tools"') && pathPage.includes(`href="${base}graph/?view=map"`));
for (const page of [home, graph, pathPage, demo, updates]) {
  for (const [, url] of page.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) assert(url.startsWith(base), url);
}
assert(demo.includes(`src="${base}demo.mp4?v=devpost"`));
assert(demo.includes(`src="${base}demo.en.vtt"`));
assert((await readFile(resolve(root, 'demo.en.vtt'), 'utf8')).startsWith('WEBVTT'));
assert(updates.includes(`href="${base}catalog.rl"`));
for (const page of [graph, pathPage]) {
  assert(page.includes('>Story graph</h1>') && page.includes('aria-label="Story graph workspace"'));
}
const manifest = await readdir(resolve(root, '_astro'));
const worker = manifest.find(name => /^graph\.worker-.*\.js$/.test(name));
assert(worker);
assert(home.includes('id="open-quick-tour" type="button" aria-label="Quick tour"'));
assert(manifest.some(name => /^quick-tour\..*\.js$/.test(name)));
assert(!home.includes(`${base}_astro/quick-tour.`));
assert(home.includes(`href="${base}graph/"`));
assert(home.includes('alt=""') && home.includes(`src="${base}favicon.svg"`));
assert(graph.includes('aria-current="page">Graph'));
assert(graph.includes('id="graph-canvas"') && graph.includes('<svg id="graph-preview"'));
assert(graph.includes('<dialog id="graph-details"') && home.includes('<dialog id="atlas-details"'));
assert(home.includes('<title>MCU atlas · Story tracker</title>'));
assert(home.includes('https://sasivarnan.com') && graph.includes('https://sasivarnan.com'));
assert(!graph.includes('id="graph-nodes"') && !graph.includes('id="graph-edges"'));
const sharedTitles = crossoverMap(catalog);
assert.deepEqual([...graph.matchAll(/data-crossover-view="([^"]+)"/g)].map(match => match[1]), sharedTitles.map(title => title.id));
assert.equal((graph.match(/data-map-from="Title:/g) ?? []).length, sharedTitles.reduce((total, title) => total + title.arcs.length, 0));
assert(home.includes('id="timeline-scroll"') && (home.match(/data-catalog-scroll/g) ?? []).length === 4);
const nodes = [...graph.matchAll(/data-graph-node="([^"]+)"/g)].map(match => match[1]);
const edges = [...graph.matchAll(/data-graph-edge="([^"]+)"/g)].map(match => match[1].replaceAll('&gt;', '>'));

let handle;
let receive;
globalThis.self = {
  performance: globalThis.performance,
  location: { origin: 'https://continuity.test' },
  addEventListener(type, callback) {
    assert.equal(type, 'message');
    handle = callback;
  },
  postMessage(data) {
    receive(data);
  },
};
globalThis.fetch = async resource => {
  const pathname = new URL(resource, self.location.origin).pathname;
  assert(pathname.startsWith(base), pathname);
  const asset = pathname.slice(base.length);
  assert(asset === 'catalog.json' || asset.startsWith('_astro/'), asset);
  const file = await readFile(resolve(root, asset));
  return new Response(file, { headers: { 'Content-Type': pathname.endsWith('.wasm') ? 'application/wasm' : 'application/json' } });
};
await import(pathToFileURL(resolve(root, '_astro', worker)).href);
async function request(request) {
  let reply;
  receive = value => { reply = value; };
  await handle({ data: { id: 1, request } });
  if (reply.error) throw new Error(reply.error);
  return reply.value;
}

const info = await request({ type: 'init', mode: 'catalog', watched: [] });
assert.equal(info.persistent, false);
const result = await request({ type: 'catalogGraph' });
assert.deepEqual(new Set(result.nodes.map(({kind, id}) => `${kind}:${id}`)), new Set(nodes));
assert.deepEqual(new Set(result.edges.map(({fromKind, fromId, relation, toKind, toId}) =>
  `${fromKind}:${fromId}>${relation}>${toKind}:${toId}`)), new Set(edges));
assert(!result.nodes.some(node => node.kind === 'Viewer'));
assert(!result.edges.some(edge => edge.relation === 'WATCHED'));
assert.equal((await request({ type: 'path', arc: 'loki' })).stops[0].title, 'avengers');
for (const arc of catalog.arcs) {
  const path = await request({ type: 'path', arc: arc.id });
  assert.deepEqual(path.stops.map(stop => [stop.title, stop.event]), arc.steps.map(step => [step.title, step.event]), arc.id);
  const mapped = sharedTitles.filter(title => title.arcs.some(other => other.id === arc.id))
    .flatMap(title => title.arcs.filter(other => other.id !== arc.id).map(other => [other.id, title.name].join(':')));
  assert.deepEqual(new Set(path.crossovers.map(crossover => [crossover.arc, crossover.titleName].join(':'))), new Set(mapped), arc.id);
}
await request({ type: 'init', mode: 'watch', watched: ['avengers'] });
assert.equal((await request({ type: 'path', arc: 'loki' })).stops[0].watched, true);
await request({ type: 'watch', id: 'endgame', watched: true });
assert.equal((await request({ type: 'path', arc: 'loki' })).stops[1].watched, true);
assert((await request({ type: 'path', arc: 'fantastic' })).crossovers.some(({ arc }) => arc === 'xmen'));
assert.equal((await request({ type: 'event', id: 'new-york' })).name, 'Battle of New York');
const lokiEpisodes = catalog.episodes.filter(episode => episode.title === 'loki1');
await request({ type: 'watch', id: lokiEpisodes[0].id, watched: true });
assert.equal((await request({ type: 'path', arc: 'loki' })).stops[2].watched, false);
for (const episode of lokiEpisodes.slice(1)) await request({ type: 'watch', id: episode.id, watched: true });
assert.equal((await request({ type: 'path', arc: 'loki' })).stops[2].watched, true);
await request({ type: 'watch', id: lokiEpisodes[0].id, watched: false });
assert.equal((await request({ type: 'path', arc: 'loki' })).stops[2].watched, false);
console.log(`Verified all ${nodes.length} nodes and ${edges.length} relationships against live Relate WASM, plus watch and source queries.`);
const carolInCredits = await request({ type: 'event', id: 'strange-reports-carol-taken' });
assert.equal(carolInCredits.label, 'Reported in dialogue');
await request({ type: 'init', mode: 'routes', watched: [] });
const routeGraph = await request({ type: 'catalogGraph' });
assert.deepEqual(new Set(routeGraph.nodes.map(node => node.kind)), new Set(['Title', 'Character', 'Event']));
assert.deepEqual(new Set(routeGraph.edges.map(edge => edge.relation)), new Set(['PRESENTED_IN', 'INVOLVES', 'CONNECTS']));
const crossover = await request({ type: 'route', from: 'Title:first-steps', to: 'Title:doomsday', blocked: [] });
assert.deepEqual(crossover.catchUp, []);
assert.deepEqual(crossover.route.nodes.map(node => node.id), ['first-steps', 'fantastic-team', 'crossover', 'doomsday']);
assert.equal(crossover.route.edges[1].status, 'Officially announced');
const streetLevel = await request({ type: 'route', from: 'Title:hawkeye', to: 'Title:echo', blocked: [] });
assert.deepEqual(streetLevel.route.nodes.map(node => node.id), ['hawkeye', 'hawkeye-opening', 'echo-opening', 'echo']);
assert.equal(streetLevel.route.edges[1].source, 'release-echo');
const doomNodes = new Map(catalogNodes(projectCatalog(catalog).records).filter(node => node.kind === 'Event').map(node => [node.id, node]));
assert(hidesNode(doomNodes.get('doom-takes-banner'), true, new Set(['endgame'])));
assert(!hidesNode(doomNodes.get('doom-takes-banner'), true, new Set(['endgame-encore'])));
assert(hidesNode(doomNodes.get('doom-awakens-wanda'), true, new Set(['visionquest-e7'])));
assert(!hidesNode(doomNodes.get('doom-awakens-wanda'), true, new Set(['visionquest-e8'])));
assert(hidesNode(doomNodes.get('doom-attacks-strange'), true, new Set(['brand-new-day'])));
assert(!hidesNode(doomNodes.get('doom-attacks-strange'), true, new Set(['brand-new-day-extended'])));
const carolSpoiler = await request({ type: 'route', from: 'Character:carol', to: 'Event:strange-reports-carol-taken', blocked: ['strange-reports-carol-taken'] });
assert.deepEqual(carolSpoiler, { route: undefined, alternatives: [], catchUp: ['brand-new-day-extended'] });
const spoilers = catalog.events.filter(event => event.spoiler);
const blockedBy = watched => spoilers.filter(event => !watched.includes(event.episode ?? event.title)).map(event => event.id);
const lokiRoute = { type: 'route', from: 'Title:endgame', to: 'Title:loki1' };
assert.deepEqual(await request({ ...lokiRoute, blocked: blockedBy([]) }),
  { route: undefined, alternatives: [], catchUp: ['endgame', 'loki1-e1'] });
assert.deepEqual(await request({ ...lokiRoute, blocked: blockedBy(['endgame']) }),
  { route: undefined, alternatives: [], catchUp: ['loki1-e1'] });
const unlocked = await request({ ...lokiRoute, blocked: blockedBy(['endgame', 'loki1-e1']) });
assert(unlocked.route);
assert.deepEqual(unlocked.catchUp, []);

const sameCut = await request({
  type: 'route', from: 'Event:strange-reports-carol-taken', to: 'Event:doom-attacks-strange', blocked: blockedBy([]),
});
assert.deepEqual(sameCut, { route: undefined, alternatives: [], catchUp: ['brand-new-day-extended'] });
const longerRoute = { type: 'route', from: 'Title:endgame', to: 'Title:visionquest' };
const shortestRoute = await request({ ...longerRoute, blocked: [] });
assert(shortestRoute.route.nodes.some(node => node.id === 'doom-awakens-wanda'));
assert.deepEqual(await request({ ...longerRoute, blocked: blockedBy([]) }),
  { route: undefined, alternatives: [], catchUp: ['endgame'] });
const longerUnlocked = await request({ ...longerRoute, blocked: blockedBy(['endgame']) });
assert(longerUnlocked.route.edges.length > shortestRoute.route.edges.length);
assert.deepEqual(await request({ type: 'route', from: 'Title:captain-marvel', to: 'Title:loki2', blocked: blockedBy([]) }),
  { route: undefined, alternatives: [], catchUp: [] });
console.log('Relate verified sourced paths and minimum-watch catch-up plans without returning hidden events.');

const watchedRoute = await request({ type: 'route', from: 'Title:endgame', to: 'Title:loki1', blocked: ['tva-2'] });
assert(watchedRoute.route);
assert(watchedRoute.route.edges.some(edge => edge.source === 'loki'));
assert(!watchedRoute.route.nodes.some(node => node.id === 'tva-2'));
assert(watchedRoute.alternatives.length > 0 && watchedRoute.alternatives.length <= 2);
assert(watchedRoute.alternatives.every(route => route.edges.length >= watchedRoute.route.edges.length
  && !route.nodes.some(node => node.id === 'tva-2')
  && new Set(route.nodes.map(node => `${node.kind}:${node.id}`)).size === route.nodes.length));

const browserStorage = new Map();
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: key => browserStorage.get(key) ?? null,
    setItem: (key, value) => browserStorage.set(key, value),
  },
});
rememberWatch('avengers', true);
rememberWatch('endgame', false);
assert.deepEqual([...watchedList(['avengers', 'endgame'], ['endgame'])], ['avengers']);
assert.deepEqual([...watchedList(['avengers', 'endgame'], ['endgame', 'avengers'])], ['avengers']);
rememberWatch('loki1-e2', false);
assert.deepEqual([...catalogWatchList(['loki1'], lokiEpisodes, ['loki1'])],
  lokiEpisodes.filter(episode => episode.id !== 'loki1-e2').map(episode => episode.id));

const snapshot = Database.open(resolve('examples/mcu-atlas.rl'), { readOnly: true }).connect();
assert.equal(Number(snapshot.query('MATCH (n) RETURN count(n) AS n').single().n), nodes.length + 1);
assert.equal(Number(snapshot.query('MATCH ()-[r]->() RETURN count(r) AS n').single().n), edges.length);
assert.equal(Number(snapshot.query('MATCH (:Viewer) RETURN count(*) AS n').single().n), 0);

const directory = await mkdtemp(resolve(tmpdir(), 'continuity-migration-'));
try {
  const destination = resolve(directory, 'migration.rl');
  const legacy = {
    ...catalog,
    version: 2,
    episodes: [],
    titles: [...catalog.titles, { id: 'retired-test', name: 'Retired test title', format: 'Film', year: 2000, releaseDate: '2000-01-01' }],
    narratives: [],
  };
  const migration = Database.open(destination).connect();
  for (const { cypher, params } of catalogStatements(legacy)) migration.query(cypher, params);
  migration.query("CREATE (:Viewer {id: 'local'})");
  migration.query("MATCH (v:Viewer {id: 'local'}), (t:Title) WHERE t.id IN ['endgame', 'loki1', 'visionquest'] CREATE (v)-[:WATCHED]->(t)");
  for (const { cypher, params } of catalogStatements(catalog)) migration.query(cypher, params);
  assert.equal(Number(migration.query("MATCH (:Title {id: 'retired-test'}) RETURN count(*) AS n").single().n), 0);
  assert.equal(migration.query("MATCH (:Viewer {id: 'local'})-[:WATCHED]->(title:Title) RETURN title.id AS id").single().id, 'endgame');
  assert.equal(Number(migration.query("MATCH (:Viewer {id: 'local'})-[:WATCHED]->(episode:Episode)-[:EPISODE_OF]->(:Title {id: 'loki1'}) RETURN count(episode) AS n").single().n), lokiEpisodes.length);
  assert.equal(Number(migration.query("MATCH (:Viewer {id: 'local'})-[:WATCHED]->(episode:Episode)-[:EPISODE_OF]->(:Title {id: 'visionquest'}) RETURN count(episode) AS n").single().n), 8);
  assert.equal(Number(migration.query("MATCH (c:Catalog) RETURN c.version AS version").single().version), catalog.version);
  console.log('Verified persisted native snapshot, catalog migration, and watch preference reconciliation.');
} finally {
  await rm(directory, { recursive: true, force: true });
}
