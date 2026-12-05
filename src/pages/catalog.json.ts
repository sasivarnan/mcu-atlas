import type { APIRoute } from 'astro';
import { catalog } from '../data/catalog';
import { catalogNodes, edgeKey, nodeKey, projectCatalog, shareKey } from '../data/graph';

export const GET: APIRoute = () => {
  const { records, edges } = projectCatalog(catalog);
  const nodes = catalogNodes(records);
  const keys = new Set(nodes.map(node => nodeKey(node.kind, node.id)));
  if (keys.size !== nodes.length || new Set([...keys].map(shareKey)).size !== keys.size) {
    throw new Error('Catalog has duplicate node IDs or share keys');
  }
  if (new Set(edges.map(edgeKey)).size !== edges.length) throw new Error('Catalog has duplicate relationships');
  for (const edge of edges) {
    if (!keys.has(nodeKey(edge.fromKind, edge.fromId)) || !keys.has(nodeKey(edge.toKind, edge.toId))) {
      throw new Error(`Missing catalog reference on ${edgeKey(edge)}`);
    }
    if (edge.proof && !catalog.sources[edge.proof.source]) throw new Error(`Missing source on ${edgeKey(edge)}`);
  }
  for (const record of [...catalog.events, ...catalog.characters]) {
    if (!catalog.sources[record.source] || !keys.has(nodeKey('Title', record.title))) {
      throw new Error(`Missing source or title for ${record.id}`);
    }
  }

  const episodes = new Map(catalog.episodes.map(episode => [episode.id, episode]));
  for (const event of catalog.events) {
    if (event.episode && episodes.get(event.episode)?.title !== event.title) {
      throw new Error(`Episode does not belong to the event’s title: ${event.id}`);
    }
  }
  return new Response(JSON.stringify(catalog), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
