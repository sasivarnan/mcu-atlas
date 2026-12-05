import { catalog } from '../data/catalog';
import { catalogNodes, displayEdgeTarget, displayNode, edgeKey, hidesNode, kinds, nodeKey, projectCatalog, relations, shareKey } from '../data/graph';
import type { GraphEdge, Kind } from '../data/graph';
import { createGraphClient } from './graph-client';
import { changedWatch, readPreference, savePreference, watchedList } from './watch-state';

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const { records, edges } = projectCatalog(catalog);
const nodes = new Map(catalogNodes(records).map(node => [nodeKey(node.kind, node.id), node]));
const byEdge = new Map(edges.map(edge => [edgeKey(edge), edge]));
const nodeRows = [...document.querySelectorAll<HTMLLIElement>('[data-graph-node]')];
const edgeRows = [...document.querySelectorAll<HTMLLIElement>('[data-graph-edge]')];
const viewButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-graph-view]')];
const filter = get<HTMLSelectElement>('graph-filter');
const search = get<HTMLInputElement>('graph-search');

let watched = watchedList(catalog.titles.map(title => title.id));
let shield = readPreference<boolean>('continuity:spoilers', true) !== false;
const sharedKeys = new Map([...nodes.keys()].map(key => [shareKey(key), key]));
let visibleEdges = edges;
let view = 'nodes';
let selected = 'Event:new-york';

function label(key: string) {
  return displayNode(nodes.get(key)!, shield, watched);
}

function updateList() {
  const term = search.value.trim().toLowerCase();
  const kind = filter.value;
  let count = 0;

  for (const row of nodeRows) {
    const key = row.dataset.graphNode!;
    const node = nodes.get(key)!;
    const name = label(key);
    row.querySelector('[data-node-name]')!.textContent = name;
    row.querySelector('button')!.setAttribute('aria-pressed', String(key === selected));
    row.hidden = Boolean((kind && node.kind !== kind) || !name.toLowerCase().includes(term));
    if (view === 'nodes' && !row.hidden) count++;
  }

  for (const row of edgeRows) {
    const edge = byEdge.get(row.dataset.graphEdge!)!;
    const first = nodes.get(nodeKey(edge.fromKind, edge.fromId))!;
    const last = nodes.get(nodeKey(edge.toKind, edge.toId))!;
    const from = displayNode(first, shield, watched);
    const to = displayEdgeTarget(edge, first, last, shield, watched);
    row.querySelector('[data-edge-from]')!.textContent = from;
    row.querySelector('[data-edge-to]')!.textContent = to;
    const haystack = `${from} ${relations[edge.relation]} ${to}`.toLowerCase();
    row.hidden = Boolean((kind && edge.fromKind !== kind && edge.toKind !== kind) || !haystack.includes(term));
    if (view === 'edges' && !row.hidden) count++;
  }

  get('graph-empty').hidden = count > 0;
  get('graph-nodes').hidden = view !== 'nodes';
  get('graph-edges').hidden = view !== 'edges';
  for (const button of viewButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.graphView === view));
  }
}

function renderSelected() {
  const node = nodes.get(selected);
  if (!node) return;
  get('graph-selected-title').textContent = label(selected);
  get('graph-selected-kind').textContent = hidesNode(node, shield, watched)
    ? `${kinds[node.kind].singular} · Spoiler hidden`
    : kinds[node.kind].singular;

  const source = get<HTMLAnchorElement>('graph-selected-source');
  const hasSource = Boolean(node.url && !hidesNode(node, shield, watched));
  source.hidden = !hasSource;
  if (hasSource && node.url) source.href = node.url;
  else source.removeAttribute('href');

  const connections = visibleEdges.filter(edge => nodeKey(edge.fromKind, edge.fromId) === selected
    || nodeKey(edge.toKind, edge.toId) === selected);
  get('graph-connection-count').textContent = `${connections.length} ${connections.length === 1 ? 'connection' : 'connections'}`;

  const links = connections.map(edge => {
    const fromKey = nodeKey(edge.fromKind, edge.fromId);
    const toKey = nodeKey(edge.toKind, edge.toId);
    const outgoing = fromKey === selected;
    const otherKey = outgoing ? toKey : fromKey;
    const from = nodes.get(fromKey)!;
    const to = nodes.get(toKey)!;
    const gated = (edge.relation === 'CONNECTS' && (hidesNode(from, shield, watched) || hidesNode(to, shield, watched)))
      || (outgoing && hidesNode(from, shield, watched)
      && (edge.relation === 'SUPPORTED_BY' || edge.relation === 'INVOLVES'));

    const row = document.createElement('li');
    row.className = 'py-1.5';
    const control = document.createElement(gated ? 'div' : 'button');
    control.className = 'graph-neighbor flex min-h-10 w-full items-center justify-between gap-2 rounded-sm text-left';
    if (control instanceof HTMLButtonElement) {
      control.type = 'button';
      control.dataset.pickNode = otherKey;
      control.classList.add('hover:text-amber-900');
    }

    const title = document.createElement('span');
    title.className = 'min-w-0';
    const relation = document.createElement('span');
    relation.className = 'block text-xs text-stone-600';
    relation.textContent = outgoing ? relations[edge.relation] : `← ${relations[edge.relation]}`;
    const name = document.createElement('span');
    name.className = 'block text-sm font-semibold';
    name.textContent = gated && !outgoing ? 'Connection hidden'
      : outgoing ? displayEdgeTarget(edge, from, to, shield, watched) : label(otherKey);
    title.append(relation, name);
    control.append(title);

    if (!gated) {
      const chevron = document.createElement('span');
      chevron.className = 'text-stone-500';
      chevron.setAttribute('aria-hidden', 'true');
      chevron.textContent = '›';
      control.append(chevron);
    }
    row.append(control);
    return row;
  });

  get('graph-neighbors').replaceChildren(...links);
}

function select(key: string, scroll = false, updateUrl = false) {
  if (!nodes.has(key)) return;
  selected = key;
  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('node', shareKey(key));
    history.replaceState(null, '', url);
  }
  updateList();
  renderSelected();

  if (scroll && matchMedia('(max-width: 1023px)').matches) {
    get('graph-inspector').scrollIntoView({ block: 'start', behavior: 'instant' });
    get('graph-selected-title').focus({ preventScroll: true });
  }
}

function renderSpoilers() {
  get('spoiler-toggle').setAttribute('aria-checked', String(shield));
  const track = get('spoiler-track');
  track.classList.toggle('bg-amber-700', shield);
  track.classList.toggle('bg-stone-400', !shield);
  track.classList.toggle('justify-end', shield);
  track.classList.toggle('justify-start', !shield);
}

document.addEventListener('click', event => {
  const target = (event.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (!target) return;
  if (target.dataset.pickNode) select(target.dataset.pickNode, true, true);
  if (target.dataset.graphView) {
    view = target.dataset.graphView;
    updateList();
  }
  if (target.id === 'spoiler-toggle') {
    shield = !shield;
    savePreference('continuity:spoilers', shield);
    renderSpoilers();
    updateList();
    renderSelected();
  }
});
search.addEventListener('input', updateList);
filter.addEventListener('change', updateList);

renderSpoilers();
const linked = new URL(location.href).searchParams.get('node');
select(linked ? (sharedKeys.get(linked) ?? (nodes.has(linked) ? linked : selected)) : selected);
window.addEventListener('storage', event => {
  if (event.key === 'continuity:spoilers' || changedWatch(event)) {
    watched = watchedList(catalog.titles.map(title => title.id));
    shield = readPreference<boolean>('continuity:spoilers', true) !== false;
    renderSpoilers();
    updateList();
    renderSelected();
  }
});

requestAnimationFrame(() => setTimeout(async () => {
  try {
    const graph = createGraphClient([], true);
    const snapshot = await graph.query<{ nodes: { kind: Kind; id: string }[]; edges: GraphEdge[] }>({ type: 'catalogGraph' });
    const engineKeys = new Set(snapshot.nodes.map(node => nodeKey(node.kind, node.id)));
    const engineEdges = new Set(snapshot.edges.map(edgeKey));
    if (engineKeys.size !== nodes.size || ![...nodes.keys()].every(key => engineKeys.has(key))
      || engineEdges.size !== edges.length || !edges.every(edge => engineEdges.has(edgeKey(edge)))) {
      throw new Error('Browser graph differs from the pre-rendered catalog');
    }

    visibleEdges = snapshot.edges;
    get('graph-status').textContent = 'Powered by Relate WASM';
    get('graph-node-count').textContent = String(snapshot.nodes.length);
    get('graph-edge-count').textContent = String(snapshot.edges.length);
    renderSelected();
  } catch (error) {
    console.error(error);
  }
}, 0));
