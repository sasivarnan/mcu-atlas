import init, { RelateDb } from '@relate/relate-wasm';
import wasmUrl from '@relate/relate-wasm/relate_bg.wasm?url';
import type { Catalog } from '../data/catalog';
import { catalogLabels, catalogRelations, catalogStatements } from '../data/graph';
import { sitePath } from '../site-path';
import type { GraphMode } from './graph-client';
import { catchUpQuery, characterQuery, crossoverQuery, eventQuery, pathQuery, storyRouteQuery, type StoryRoute, type StoryRouteResult } from './queries';

type Request =
  | { type: 'init'; watched: string[]; mode: GraphMode }
  | { type: 'catalogGraph' }
  | { type: 'route'; from: string; to: string; blocked: string[] }
  | { type: 'path'; arc: string }
  | { type: 'event' | 'character'; id: string }
  | { type: 'watch'; id: string; watched: boolean };

const scope = self as unknown as DedicatedWorkerGlobalScope;
let db: RelateDb;
let persistent = false;

function run<T = Record<string, unknown>>(statement: string, params: object = {}): T[] {
  const result = JSON.parse(db.execute(statement, JSON.stringify(params)));
  if (result.error) {
    throw new Error(typeof result.error === 'string' ? result.error : JSON.stringify(result.error));
  }
  return result.rows;
}

function upsertCatalog(catalog: Catalog, mode: GraphMode) {
  if (mode === 'watch') {
    const saved = run<{ version: number }>("MATCH (c:Catalog {id: 'continuity'}) RETURN c.version AS version");
    if (saved[0]?.version >= catalog.version) return;
  }

  for (const { cypher, params } of catalogStatements(catalog, mode === 'routes' ? 'routes' : 'full')) run(cypher, params);
}

function watch(id: string, watched: boolean) {
  if (watched) {
    run(`MATCH (t:Title|Episode {id: $id, status: 'released'})
         MERGE (v:Viewer {id: 'local'})
         MERGE (v)-[:WATCHED]->(t)`, { id });
  } else {
    run(`MATCH (:Viewer {id: 'local'})-[w:WATCHED]->(:Title|Episode {id: $id}) DELETE w`, { id });
  }
}

async function connect(watched: string[], mode: GraphMode) {
  const catalogRequest = fetch(new URL(sitePath('catalog.json'), scope.location.origin), { cache: 'no-cache' }).then(response => {
    if (!response.ok) throw new Error(`Catalog request failed (${response.status})`);
    return response.json() as Promise<Catalog>;
  });

  const [, catalog] = await Promise.all([init({ module_or_path: wasmUrl }), catalogRequest]);
  persistent = false;
  if (mode !== 'watch') {
    db = new RelateDb();
  } else {
    try {
      db = await RelateDb.open('opfs://continuity');
      persistent = true;
    } catch {
      db = new RelateDb();
    }
  }

  upsertCatalog(catalog, mode);
  if (!persistent && mode === 'watch') for (const id of watched) watch(id, true);

  return {
    persistent,
    version: catalog.version,
    watched: run<{ id: string }>("MATCH (:Viewer {id: 'local'})-[:WATCHED]->(t:Title|Episode) RETURN t.id AS id").map(row => row.id),
  };
}

scope.addEventListener('message', async ({ data }: MessageEvent<{ id: number; request: Request }>) => {
  const { id, request } = data;
  try {
    let value;
    switch (request.type) {
      case 'init':
        value = await connect(request.watched, request.mode);
        break;
      case 'catalogGraph':
        value = {
          nodes: run(`MATCH (node:${catalogLabels}) RETURN labels(node)[0] AS kind, node.id AS id`),
          edges: run(`MATCH (first)-[edge:${catalogRelations}]->(last)
                      RETURN labels(first)[0] AS fromKind, first.id AS fromId, type(edge) AS relation,
                             labels(last)[0] AS toKind, last.id AS toId`),
        };
        break;
      case 'route': {
        const fromIndex = request.from.indexOf(':');
        const toIndex = request.to.indexOf(':');
        const args = {
          fromKind: request.from.slice(0, fromIndex),
          fromId: request.from.slice(fromIndex + 1),
          toKind: request.to.slice(0, toIndex),
          toId: request.to.slice(toIndex + 1),
          blocked: request.blocked,
        };
        const [route, ...alternatives] = run<StoryRoute>(storyRouteQuery, args);
        const catchUp = !route && request.blocked.length > 0
          ? run<{ watchUnits: string[] }>(catchUpQuery, args)[0]?.watchUnits ?? []
          : [];
        value = { route, alternatives, catchUp } satisfies StoryRouteResult;
        break;
      }
      case 'path':
        value = {
          stops: run(pathQuery, { arc: request.arc }),
          crossovers: run(crossoverQuery, { arc: request.arc }),
        };
        break;
      case 'event':
        value = run(eventQuery, { id: request.id })[0];
        break;
      case 'character':
        value = run(characterQuery, { id: request.id })[0];
        break;
      case 'watch':
        watch(request.id, request.watched);
        value = true;
        break;
    }
    scope.postMessage({ id, value });
  } catch (error) {
    scope.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
});
