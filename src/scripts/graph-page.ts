import type cytoscape from 'cytoscape';
import { catalog } from '../data/catalog';
import { catalogNodes, displayEdgeTarget, displayNode, edgeKey, hidesNode, kinds, nodeKey, projectCatalog, relations, shareKey } from '../data/graph';
import type { GraphEdge, GraphNode, Kind } from '../data/graph';
import { graphPadding, spreadGraphPositions } from '../data/graph-viewport';
import { graphMarkers, isGraphLandmark, isGraphReferenceEdge, isSupportingNode, overviewNodeSizes } from '../data/graph-visuals';
import { bindDetailDialog } from './detail-dialog';
import { createGraphClient } from './graph-client';
import { graphLabelSize, graphLabelWidth, graphOverviewLabelSize, visibleGraphLabels } from './graph-labels';
import { arrangeNeighborhood } from './graph-neighborhood';
import { createMapMotion, reducedMotion } from './map-motion';
import { changedWatch, readPreference, savePreference, catalogWatchList } from './watch-state';

const element = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const catalogProjection = projectCatalog(catalog);
const nodes = new Map(catalogNodes(catalogProjection.records).map(node => [nodeKey(node.kind, node.id), node]));
const edgesByKey = new Map(catalogProjection.edges.map(edge => [edgeKey(edge), edge]));
const events = new Map(catalog.events.map(event => [event.id, event]));
const characters = new Map(catalog.characters.map(character => [character.id, character]));
const titles = new Map(catalog.titles.map(title => [title.id, title]));
const episodes = new Map(catalog.episodes.map(episode => [episode.id, episode]));
const arcs = new Map(catalog.arcs.map(arc => [arc.id, arc]));
const sharedKeys = new Map([...nodes.keys()].map(key => [shareKey(key), key]));
const graphDetails = bindDetailDialog('graph-details');
const searchField = element<HTMLInputElement>('graph-search');
const searchResults = element<HTMLUListElement>('graph-search-results');
const filter = element<HTMLSelectElement>('graph-filter');
const canvas = element('graph-canvas');
const viewport = element('graph-viewport');
const hoverCard = element('graph-hover');
const hoverName = element('graph-hover-name');
const hoverKind = element('graph-hover-kind');
const focusPanel = element('graph-focus');
const focusName = element('graph-focus-name');
const focusCount = element('graph-focus-count');
const focusDetails = element<HTMLButtonElement>('graph-open-details');
const focusLinks = element<HTMLDetailsElement>('graph-focus-links');
const focusBack = element<HTMLButtonElement>('graph-focus-back');
const focusList = element<HTMLUListElement>('graph-focus-neighbors');
const rings = document.querySelector<SVGSVGElement>('#graph-rings')!;
const innerRing = rings.querySelector<SVGEllipseElement>('#graph-ring-1')!;
const outerRing = rings.querySelector<SVGEllipseElement>('#graph-ring-2')!;
const wideInspector = window.matchMedia('(min-width: 64rem)');
const canHover = window.matchMedia('(hover: hover)');
const mapPanel = element('crossover-panel');
const crossoverViews = [...mapPanel.querySelectorAll<HTMLElement>('[data-crossover-view]')];
const crossoverChoices = [...mapPanel.querySelectorAll<HTMLButtonElement>('[data-crossover-title]')];
const crossoverSelect = element<HTMLSelectElement>('crossover-title-select');
const crossoverMotion = new WeakMap<HTMLElement, ReturnType<typeof createMapMotion>>();
const catalogPanel = element('catalog-panel');
const viewButtons = document.querySelectorAll<HTMLButtonElement>('[data-graph-view]');

let watched = catalogWatchList(titles.keys(), catalog.episodes);
let shield = readPreference<boolean>('continuity:spoilers', true) !== false;
let shownEdges = catalogProjection.edges;
let selectedKey: string | undefined;
let graph: cytoscape.Core | undefined;
let catalogLoad: Promise<void> | undefined;
let view: 'map' | 'catalog' = 'catalog';
let activeCrossover = crossoverViews[0]?.dataset.crossoverView;
let preserveViewport = false;
let hoveredNodeKey: string | undefined;
let hoveredMapKey: string | undefined;
let focusedMapKey: string | undefined;
let focusDepth = 1;
const nodeTrail: { key: string; depth: number }[] = [];
let mapSnapshot: {
  positions: Map<string, cytoscape.Position>;
  zoom: number;
  pan: cytoscape.Position;
  width: number;
  height: number;
  scrollTop: number | null;
} | undefined;
let ringRadii: { innerRadius: number; outerRadius: number } | undefined;
let overviewZoom = .45;
let zoomedIn = false;
const cameraMotion = { duration: 320, easing: 'ease-out-cubic' } as const;

function make<K extends keyof HTMLElementTagNameMap>(tag: K, classes: string, content?: string) {
  const node = document.createElement(tag);
  node.className = classes;
  if (content) node.textContent = content;
  return node;
}

function nodeName(node: GraphNode) {
  return displayNode(node, shield, watched);
}

function localName(name: string, centerName: string) {
  return name.startsWith(`${centerName} · `) ? name.slice(centerName.length + 3) : name;
}

function sourceLink(label: string, url: string) {
  const link = make('a', 'mt-2 inline-flex min-h-10 items-center rounded-sm text-sm font-semibold text-amber-900 underline underline-offset-4', label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function renderNodeFacts(node: GraphNode) {
  const facts = element('graph-selected-facts');
  facts.replaceChildren();
  facts.hidden = hidesNode(node, shield, watched);
  if (facts.hidden) return;

  if (node.kind === 'Event') {
    const event = events.get(node.id)!;
    const source = catalog.sources[event.source];
    facts.append(
      make('p', 'text-xs font-semibold text-stone-600', `${event.label} · ${titles.get(event.title)?.name ?? ''}`),
      make('p', 'mt-1.5 text-sm leading-relaxed text-stone-700', event.detail),
      sourceLink(source.label, source.url),
      make('p', 'text-xs text-stone-600', event.scene),
    );
  } else if (node.kind === 'Character') {
    const character = characters.get(node.id)!;
    const source = catalog.sources[character.source];
    facts.append(make('p', 'text-sm text-stone-600', character.subtitle), sourceLink(source.label, source.url));
  } else if (node.kind === 'Title') {
    const title = titles.get(node.id)!;
    facts.append(make('p', 'text-sm text-stone-600', `${title.format} · ${title.year}${title.status ? ' · Officially announced' : ''}`));
    if (title.source) {
      const source = catalog.sources[title.source];
      facts.append(sourceLink(source.label, source.url));
    }
  } else if (node.kind === 'Episode') {
    const episode = episodes.get(node.id)!;
    const source = catalog.sources[episode.source];
    facts.append(
      make('p', 'text-sm text-stone-600', watched.has(episode.id) ? 'Watched' : 'Unwatched'),
      sourceLink(source.label, source.url),
    );
  } else if (node.kind === 'Source' && node.url) {
    facts.append(sourceLink('Open source', node.url));
  } else if (node.kind === 'Arc') {
    const arc = arcs.get(node.id)!;
    facts.append(make('p', 'text-sm leading-relaxed text-stone-700', arc.description));
    const sequence = make('ol', 'mt-3 space-y-1 border-l border-stone-200 pl-3 text-sm');
    for (const step of arc.steps) {
      const item = make('li', 'relative');
      const button = make('button', 'min-h-9 text-left font-semibold text-stone-800 underline decoration-stone-300 underline-offset-4 hover:text-amber-900', titles.get(step.title)?.name);
      button.type = 'button';
      button.dataset.pickNode = nodeKey('Title', step.title);
      item.append(button);
      sequence.append(item);
    }
    facts.append(sequence);
  }
  facts.hidden = !facts.childElementCount;
}

function connectionRow(edge: GraphEdge, key: string, surface: 'details' | 'explorer') {
  const fromKey = nodeKey(edge.fromKind, edge.fromId);
  const toKey = nodeKey(edge.toKind, edge.toId);
  const outgoing = fromKey === key;
  const otherKey = outgoing ? toKey : fromKey;
  const first = nodes.get(fromKey)!;
  const last = nodes.get(toKey)!;
  const other = outgoing ? last : first;
  const hiddenFirst = hidesNode(first, shield, watched);
  const hiddenLast = hidesNode(last, shield, watched);
  const gated = (edge.relation === 'CONNECTS' && (hiddenFirst || hiddenLast))
    || (outgoing && hiddenFirst && (edge.relation === 'SUPPORTED_BY' || edge.relation === 'INVOLVES'));

  const explorer = surface === 'explorer';
  const row = make('li', explorer ? 'border-t border-slate-800' : 'py-1.5');
  const connectedName = gated && !outgoing ? 'Connection hidden'
    : outgoing ? displayEdgeTarget(edge, first, last, shield, watched) : nodeName(other);
  const name = explorer ? localName(connectedName, nodeName(outgoing ? first : last)) : connectedName;
  const text = make('span', 'min-w-0');
  const direction = outgoing ? relations[edge.relation] : `← ${relations[edge.relation]}`;
  text.append(make('span', `block text-xs ${explorer ? 'text-slate-400' : 'text-stone-600'}`, direction), make('span', 'block text-sm font-semibold', name));

  if (gated) {
    const maskedConnection = make('div', 'flex min-h-11 items-center');
    maskedConnection.append(text);
    row.append(maskedConnection);
    return row;
  }

  const button = make('button', `flex min-h-11 w-full items-center justify-between gap-2 rounded-sm py-1.5 text-left ${explorer ? 'text-slate-100 hover:text-amber-200' : 'hover:text-amber-900'}`);
  button.type = 'button';
  button.dataset.pickNode = otherKey;
  const next = make('span', explorer ? 'text-slate-400' : 'text-stone-500', '›');
  next.setAttribute('aria-hidden', 'true');
  button.append(text, next);
  row.append(button);
  return row;
}

function connectionsFor(key: string) {
  return shownEdges.filter(edge => nodeKey(edge.fromKind, edge.fromId) === key || nodeKey(edge.toKind, edge.toId) === key);
}

function renderNodeDetails(key: string) {
  const node = nodes.get(key)!;
  element('graph-selected-title').textContent = nodeName(node);
  element('graph-selected-kind').textContent = hidesNode(node, shield, watched)
    ? `${kinds[node.kind].singular} · Spoiler hidden` : kinds[node.kind].singular;
  renderNodeFacts(node);

  const connections = connectionsFor(key);
  element('graph-connection-count').textContent = `${connections.length} ${connections.length === 1 ? 'connection' : 'connections'}`;
  element('graph-neighbors').replaceChildren(...connections.map(edge => connectionRow(edge, key, 'details')));
}

function syncFocusUrl() {
  const url = new URL(location.href);
  if (selectedKey) url.searchParams.set('node', shareKey(selectedKey));
  else url.searchParams.delete('node');
  if (selectedKey && focusDepth === 2) url.searchParams.set('depth', '2');
  else url.searchParams.delete('depth');
  history.replaceState(null, '', url);
}

function selectNode(key: string, trigger?: HTMLElement, options?: { details?: boolean; previousDepth?: number }) {
  if (!nodes.has(key)) return;
  clearNodeHover();
  const changed = key !== selectedKey;
  if (changed) {
    if (selectedKey && view === 'catalog' && options?.previousDepth === undefined) nodeTrail.push({ key: selectedKey, depth: focusDepth });
    focusDepth = options?.previousDepth ?? 1;
  }
  selectedKey = key;
  syncFocusUrl();
  graph?.elements(':selected').unselect();
  graph?.getElementById(key).select();
  highlightMap(key);
  searchResults.hidden = true;
  if (view === 'catalog' && (changed || !mapSnapshot)) {
    searchField.value = '';
    filter.value = '';
    renderFocusConnections();
    void frameSelectedNode();
  }
  if (options?.details ?? view === 'map') {
    renderNodeDetails(key);
    graphDetails.open(trigger);
  }
}

function clearGraphFocus() {
  if (!selectedKey) return;
  selectedKey = undefined;
  focusDepth = 1;
  nodeTrail.length = 0;
  graph?.elements(':selected').unselect();
  syncFocusUrl();
  highlightMap(hoveredMapKey ?? focusedMapKey);
  setExplorerVisible(false);
  restoreMap();
  updateGraphHighlights();
}

function highlightMap(key?: string, replay = false) {
  if (view !== 'map') return;
  const diagram = crossoverViews.find(panel => !panel.hidden)?.querySelector<HTMLElement>('[data-crossover-diagram]');
  if (!diagram) return;
  let highlight = crossoverMotion.get(diagram);
  if (!highlight) {
    highlight = createMapMotion(diagram);
    crossoverMotion.set(diagram, highlight);
  }
  highlight(key, replay);
}

function previewMapFocus() {
  highlightMap(hoveredMapKey ?? focusedMapKey ?? selectedKey);
}

function selectCrossover(title: string) {
  if (!crossoverViews.some(panel => panel.dataset.crossoverView === title)) return;
  activeCrossover = title;
  crossoverSelect.value = title;
  for (const panel of crossoverViews) panel.hidden = panel.dataset.crossoverView !== title;
  for (const button of crossoverChoices) button.setAttribute('aria-pressed', String(button.dataset.crossoverTitle === title));
  hoveredMapKey = undefined;
  focusedMapKey = undefined;
  if (view === 'map') {
    const url = new URL(location.href);
    url.searchParams.set('shared', title);
    history.replaceState(null, '', url);
    previewMapFocus();
  }
}

async function showCatalog() {
  catalogLoad ??= initializeGraphCanvas().catch(error => {
    catalogLoad = undefined;
    console.error(error);
  });
  await catalogLoad;
  if (view === 'catalog') graph?.resize();
}

function setView(next: 'map' | 'catalog') {
  clearNodeHover();
  view = next;
  const isCatalog = view === 'catalog';
  mapPanel.hidden = isCatalog;
  catalogPanel.hidden = !isCatalog;
  filter.hidden = !isCatalog;
  for (const button of viewButtons) button.setAttribute('aria-pressed', String(button.dataset.graphView === view));
  const url = new URL(location.href);
  if (isCatalog) {
    url.searchParams.delete('view');
    url.searchParams.delete('shared');
  } else {
    url.searchParams.set('view', 'map');
    if (activeCrossover) url.searchParams.set('shared', activeCrossover);
  }
  history.replaceState(null, '', url);
  if (isCatalog) {
    if (selectedKey) {
      renderFocusConnections();
      void frameSelectedNode();
    } else void showCatalog();
  } else previewMapFocus();
  if (!searchResults.hidden) renderSearchResults();
}

function matchingNodes() {
  const term = searchField.value.trim().toLowerCase();
  const kind = view === 'catalog' ? filter.value : '';
  return [...nodes].filter(([, node]) => (!kind || node.kind === kind)
    && (!term || nodeName(node).toLowerCase().includes(term)
      || (node.kind === 'Character' && characters.get(node.id)?.subtitle.toLowerCase().includes(term))));
}

function renderSearchResults() {
  if (!searchField.value.trim()) {
    searchResults.hidden = true;
    return;
  }

  const results = matchingNodes().slice(0, 8).map(([key, node]) => {
    const row = make('li', 'border-b border-stone-100 last:border-0');
    const button = make('button', 'flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm hover:bg-stone-100');
    button.type = 'button';
    button.dataset.pickNode = key;
    button.append(
      make('span', 'min-w-0 font-semibold', nodeName(node)),
      make('span', 'shrink-0 text-xs text-stone-600', kinds[node.kind].singular),
    );
    row.append(button);
    return row;
  });
  searchResults.replaceChildren(...(results.length ? results : [make('li', 'p-3 text-sm text-stone-600', 'No matching nodes')]));
  searchResults.hidden = false;
}

function focusedNeighborhood(network: cytoscape.Core, key: string, depth: number) {
  const direct = network.getElementById(key).closedNeighborhood();
  return depth === 2 ? direct.union(direct.nodes().closedNeighborhood()) : direct;
}

function setExplorerVisible(visible: boolean) {
  focusPanel.hidden = !visible;
  canvas.closest('.graph-stage')!.classList.toggle('graph-focus-active', visible);
  element('graph-guide').classList.toggle('sm:block', !visible);
  element('graph-fit').textContent = visible ? 'Fit view' : 'Fit map';
  if (!visible) {
    rings.setAttribute('hidden', '');
    ringRadii = undefined;
  }
}

function renderFocusConnections() {
  if (!selectedKey) return;
  const key = selectedKey;
  const connections = connectionsFor(key);
  const rows = connections.map(edge => connectionRow(edge, key, 'explorer'));
  focusList.replaceChildren(...(rows.length ? rows : [make('li', 'py-2 text-sm text-slate-300', 'No direct connections')]));
  focusList.scrollTop = 0;
}

function renderFocusPanel(focus?: cytoscape.CollectionReturnValue) {
  if (!selectedKey || !focus?.length) return;
  const name = nodeName(nodes.get(selectedKey)!);
  if (focusName.textContent !== name) focusName.textContent = name;
  focusDetails.title = `Open details for ${name}`;
  const previous = nodeTrail.at(-1);
  focusBack.hidden = !previous;
  focusBack.title = previous ? nodeName(nodes.get(previous.key)!) : '';
  const count = focus.edges().length;
  const label = `${focus.nodes().length} nodes · ${count} ${count === 1 ? 'connection' : 'connections'}`;
  if (focusCount.textContent !== label) focusCount.textContent = label;
  for (const button of focusPanel.querySelectorAll<HTMLButtonElement>('[data-depth]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.depth) === focusDepth));
  }
}

function searchMatches() {
  return searchField.value.trim() || (view === 'catalog' && filter.value)
    ? new Set(matchingNodes().map(([key]) => key)) : undefined;
}

function renderGraphLabels(network: cytoscape.Core, matches: ReturnType<typeof searchMatches>) {
  const deepZoom = network.zoom() >= Math.max(.93, overviewZoom * 2.1);
  const centerName = selectedKey ? nodeName(nodes.get(selectedKey)!) : '';
  const labels = network.nodes().toArray().flatMap(element => {
    const key = element.id();
    const node = nodes.get(key)!;
    if (key === hoveredNodeKey) return [];
    if (key === selectedKey) return [{ node: element, name: nodeName(node), priority: 5 }];
    if (element.hasClass('outside-neighborhood') || element.hasClass('faded') || element.hasClass('hover-context')) return [];
    if (selectedKey && element.hasClass('focused')) {
      return [{ node: element, name: localName(nodeName(node), centerName),
        priority: isSupportingNode(node.kind) ? 2 : 4 }];
    }
    if (matches?.has(key) && matches.size <= 12) return [{ node: element, name: nodeName(node), priority: 4 }];
    if (!matches && !hoveredNodeKey && !zoomedIn && network.width() >= 680 && node.kind === 'Arc') {
      return [{ node: element, name: nodeName(node), priority: 3 }];
    }
    if (zoomedIn && (isGraphLandmark(node) || deepZoom)) {
      return [{ node: element, name: nodeName(node), priority: isGraphLandmark(node) ? 3 : isSupportingNode(node.kind) ? 1 : 2 }];
    }
    return [];
  });
  const visible = visibleGraphLabels(network, labels);
  network.nodes().forEach(node => {
    const label = visible.get(node.id()) ?? '';
    if (node.data('label') !== label) node.data('label', label);
  });
}

function updateGraphHighlights() {
  if (!graph) return;
  const network = graph;
  const matches = searchMatches();
  const focusKey = selectedKey ?? hoveredNodeKey;
  const focus = focusKey ? focusedNeighborhood(network, focusKey, selectedKey ? focusDepth : 1) : undefined;
  zoomedIn = network.zoom() >= Math.max(.53, overviewZoom * 1.43);

  network.batch(() => {
    network.elements().removeClass('faded focused direct-link outside-neighborhood hover-focus hover-context');
    network.elements().toggleClass('overview', !zoomedIn);
    if (focus?.length) {
      network.elements().difference(focus).addClass(selectedKey ? 'outside-neighborhood' : 'hover-context');
      focus.addClass('focused').removeClass('overview');
      if (selectedKey) network.getElementById(selectedKey).connectedEdges().addClass('direct-link');
      else focus.edges().addClass('hover-focus');
    }
    if (hoveredNodeKey) network.getElementById(hoveredNodeKey).addClass('hover-focus');
    if (matches) {
      network.nodes().filter(node => !matches.has(node.id()) && !node.hasClass('focused')).addClass('faded');
      network.edges().filter(edge => !matches.has(edge.source().id()) && !matches.has(edge.target().id()) && !edge.hasClass('focused')).addClass('faded');
    }
  });
  network.batch(() => renderGraphLabels(network, matches));
  if (selectedKey) renderFocusPanel(focus);
}

function showNodeHover(node: cytoscape.NodeSingular) {
  if (!canHover.matches || graphDetails.dialog.open) return;
  hoveredNodeKey = node.id();
  const record = nodes.get(hoveredNodeKey)!;
  hoverName.textContent = nodeName(record);
  hoverKind.textContent = kinds[record.kind].singular;
  const point = node.renderedPosition();
  const offset = node.renderedHeight() / 2 + 10;
  hoverCard.hidden = false;
  const above = point.y - hoverCard.offsetHeight - offset;
  hoverCard.style.left = `${Math.max(8, Math.min(canvas.clientWidth - hoverCard.offsetWidth - 8, point.x - hoverCard.offsetWidth / 2))}px`;
  hoverCard.style.top = `${above >= 8 ? above : Math.min(canvas.clientHeight - hoverCard.offsetHeight - 8, point.y + offset)}px`;
  updateGraphHighlights();
}

function clearNodeHover() {
  if (!hoveredNodeKey) return;
  hoveredNodeKey = undefined;
  hoverCard.hidden = true;
  updateGraphHighlights();
}

function graphStyles(): cytoscape.StylesheetJson {
  const theme = getComputedStyle(viewport);
  const pixel = document.createElement('canvas');
  pixel.width = pixel.height = 1;
  const context = pixel.getContext('2d', { willReadFrequently: true })!;
  const toRgb = (variable: string) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = theme.getPropertyValue(variable).trim();
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
    return `rgb(${red}, ${green}, ${blue})`;
  };

  return [
    {
      selector: 'node',
      style: {
        width: 'data(width)',
        height: 'data(height)',
        label: 'data(label)',
        color: toRgb('--graph-label'),
        'text-valign': 'bottom',
        'text-margin-y': 3,
        'text-wrap': 'ellipsis',
        'text-max-width': `${graphLabelWidth}px`,
        'text-outline-width': 2,
        'text-outline-color': toRgb('--graph-surface'),
        'font-size': graphLabelSize,
        'min-zoomed-font-size': 6,
        'font-weight': 600,
        'font-family': 'system-ui, sans-serif',
        'transition-property': 'opacity, underlay-opacity',
        'transition-duration': reducedMotion.matches ? 0 : 150,
      },
    },
    ...Object.entries(graphMarkers).map(([kind, marker]) => {
      const color = toRgb(marker.color);
      const outlined = 'ring' in marker && marker.ring;
      return {
        selector: `node[kind = "${kind}"]`,
        style: {
          shape: marker.shape,
          'background-color': color,
          'background-opacity': outlined ? 0 : 1,
          'border-color': color,
          'border-width': outlined ? (kind === 'Arc' ? 3.2 : 2) : 0,
          'underlay-color': color,
        },
      };
    }),
    { selector: 'node.overview', style: {
      width: 'data(dotSize)', height: 'data(dotSize)', shape: 'ellipse', 'border-width': 0,
      'background-color': toRgb('--graph-dot'), 'background-opacity': 1, 'font-size': graphOverviewLabelSize,
    } },
    { selector: 'node.label-above', style: { 'text-valign': 'top', 'text-margin-y': -3 } },
    { selector: 'node.overview[kind = "Arc"]', style: { 'background-color': toRgb('--graph-arc') } },
    { selector: 'node.overview.supporting', style: { 'background-opacity': .44 } },
    {
      selector: 'edge',
      style: {
        width: 1.5,
        'line-color': toRgb('--graph-edge'),
        'curve-style': 'straight',
        'transition-property': 'opacity, line-color',
        'transition-duration': reducedMotion.matches ? 0 : 150,
      },
    },
    { selector: 'edge.reference', style: { width: 1.1, 'line-color': toRgb('--graph-reference-edge') } },
    { selector: 'edge.overview', style: { width: 1.35, opacity: .66 } },
    { selector: 'edge.overview.reference', style: { width: .9, opacity: .20 } },
    { selector: '.hover-context', style: { opacity: .22 } },
    { selector: '.faded', style: { opacity: .13 } },
    { selector: 'edge.focused', style: { width: 1.65, 'line-color': toRgb('--graph-edge-active'), opacity: .48 } },
    { selector: 'edge.direct-link', style: { width: 2.5, opacity: 1 } },
    { selector: 'edge.hover-focus', style: { width: 2.3, 'line-color': toRgb('--graph-edge-hover'), opacity: 1 } },
    { selector: 'node.hover-focus, node:grabbed', style: { 'underlay-padding': 10, 'underlay-opacity': 0.23, 'underlay-shape': 'ellipse', 'z-index': 3 } },
    {
      selector: 'node:selected',
      style: { 'border-width': 4, 'border-color': toRgb('--graph-label'), 'z-index': 2, opacity: 1 },
    },
    { selector: '.outside-neighborhood', style: { display: 'none' } },
  ];
}

async function initializeGraphCanvas() {
  const { default: Cytoscape } = await import('cytoscape');
  const preview = document.getElementById('graph-preview')!;
  const positions = new Map([...preview.querySelectorAll<SVGGElement>('[data-graph-node]')].map(point => [
    point.dataset.graphNode!, { x: Number(point.dataset.x), y: Number(point.dataset.y) },
  ]));
  graph = Cytoscape({
    container: canvas,
    style: graphStyles(),
    elements: [
      ...[...nodes].map(([id, node]) => {
        const { width, height } = graphMarkers[node.kind];
        return {
          classes: isSupportingNode(node.kind) ? 'overview supporting' : 'overview',
          data: { id, kind: node.kind, width, height, dotSize: overviewNodeSizes[node.kind], label: '' },
          position: positions.get(id),
        };
      }),
      ...shownEdges.map(edge => ({
        classes: isGraphReferenceEdge(edge) ? 'overview reference' : 'overview',
        data: {
          id: edgeKey(edge),
          source: nodeKey(edge.fromKind, edge.fromId),
          target: nodeKey(edge.toKind, edge.toId),
        },
      })),
    ],
    layout: { name: 'preset', fit: false },
    minZoom: 0.15,
    maxZoom: 3.5,
  });

  const network = graph;
  let labelFrame: number | undefined;
  let fittedSize = '';
  function fitAndReveal() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height || fittedSize === `${width}:${height}`) return;
    fittedSize = `${width}:${height}`;
    const spread = spreadGraphPositions(positions, width, height);
    network.nodes().positions(node => spread.get(node.id())!);
    network.fit(undefined, graphPadding(width, height));
    overviewZoom = network.zoom();
  }

  network.one('render', () => {
    preview.setAttribute('hidden', '');
    for (const button of document.querySelectorAll<HTMLButtonElement>('[data-zoom]')) button.disabled = false;
  });
  fitAndReveal();
  if (selectedKey) network.getElementById(selectedKey).select();

  network.on('mouseover', 'node', event => showNodeHover(event.target));
  network.on('mouseout', 'node', event => {
    if (hoveredNodeKey === event.target.id()) clearNodeHover();
  });
  network.on('grab', 'node', event => {
    preserveViewport = true;
    network.stop(true);
    if (!canHover.matches) return;
    hoveredNodeKey = event.target.id();
    hoverCard.hidden = true;
    updateGraphHighlights();
  });
  network.on('free', 'node', clearNodeHover);
  bindLocalDrag(network);
  network.on('tap', 'node', event => {
    const key = event.target.id();
    selectNode(key, key === selectedKey ? focusDetails : canvas, { details: key === selectedKey });
  });
  network.on('dragpan scrollzoom pinchzoom', () => {
    preserveViewport = true;
    network.stop(true);
    clearNodeHover();
  });
  network.on('viewport', () => {
    if (labelFrame !== undefined) return;
    labelFrame = requestAnimationFrame(() => {
      labelFrame = undefined;
      const showDetail = network.zoom() >= Math.max(.53, overviewZoom * 1.43);
      if (showDetail !== zoomedIn) updateGraphHighlights();
      else network.batch(() => renderGraphLabels(network, searchMatches()));
      renderRings(network);
    });
  });
  reducedMotion.addEventListener('change', () => network.style(graphStyles()));
  new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height || width === network.width() && height === network.height()) return;
    network.resize();
    if (mapSnapshot && selectedKey && view === 'catalog') {
      layOutFocus(network, selectedKey);
      fitFocus(network);
    }
    else if (!preserveViewport) fitAndReveal();
    updateGraphHighlights();
  }).observe(canvas);
  updateGraphHighlights();
}

function bindLocalDrag(network: cytoscape.Core) {
  type Neighbor = { node: cytoscape.NodeSingular; origin: cytoscape.Position };
  let start: cytoscape.Position | undefined;
  let neighbors: Neighbor[] = [];
  let moved = false;

  network.on('grab', 'node', event => {
    if (reducedMotion.matches || mapSnapshot) return;
    const grabbed: cytoscape.NodeSingular = event.target;
    start = { ...grabbed.position() };
    neighbors = grabbed.neighborhood('node').nodes().toArray().filter(node => !node.locked()).map(node => {
      node.stop(true, true);
      return { node, origin: { ...node.position() } };
    });
  });
  network.on('drag', 'node', event => {
    if (!start || reducedMotion.matches) return;
    moved = true;
    const { x, y } = event.target.position();
    const dx = x - start.x;
    const dy = y - start.y;
    const tug = Math.min(.18, 22 / Math.max(1, Math.hypot(dx, dy)));
    network.batch(() => {
      for (const { node, origin } of neighbors) node.position({ x: origin.x + dx * tug, y: origin.y + dy * tug });
    });
  });
  network.on('free', 'node', () => {
    if (moved) {
      for (const { node, origin } of neighbors) {
        if (reducedMotion.matches) node.position(origin);
        else node.animate({ position: origin }, { duration: 210, easing: 'ease-out-cubic' });
      }
    }
    moved = false;
    neighbors = [];
    start = undefined;
  });
}

function renderRings(network: cytoscape.Core) {
  if (!ringRadii) return;
  const { x, y } = network.pan();
  const { innerRadius, outerRadius } = ringRadii;
  const zoom = network.zoom();
  for (const [circle, radius] of [[innerRing, innerRadius], [outerRing, focusDepth === 2 ? outerRadius : 0]] as const) {
    circle.setAttribute('cx', String(x));
    circle.setAttribute('cy', String(y));
    circle.setAttribute('rx', String(radius * zoom * focusAspect(network)));
    circle.setAttribute('ry', String(radius * zoom));
  }
}

function frameGraph(network: cytoscape.Core, elements: cytoscape.CollectionArgument, padding: number, maxZoom = network.maxZoom()) {
  const bounds = elements.boundingBox({ includeLabels: false });
  const width = network.width();
  const height = network.height();
  const scale = Math.min((width - padding * 2) / bounds.w, (height - padding * 2) / bounds.h, maxZoom);
  const zoom = Math.max(network.minZoom(), scale);
  const pan = { x: (width - zoom * (bounds.x1 + bounds.x2)) / 2, y: (height - zoom * (bounds.y1 + bounds.y2)) / 2 };
  preserveViewport = true;
  network.stop(true);
  if (reducedMotion.matches) network.viewport({ zoom, pan });
  else network.animate({ zoom, pan }, cameraMotion);
}

function fitFocus(network: cytoscape.Core) {
  if (!selectedKey) return;
  frameGraph(network, focusedNeighborhood(network, selectedKey, focusDepth), Math.min(76, canvas.clientWidth * .21), 1.3);
  renderRings(network);
}

function restoreMap() {
  if (!graph || !mapSnapshot) return;
  const { positions, zoom, pan, width, height, scrollTop } = mapSnapshot;
  graph.stop(true);
  graph.nodes().positions(node => positions.get(node.id())!);
  graph.nodes().removeClass('label-above').grabify();
  graph.elements().removeClass('outside-neighborhood');
  graph.resize();
  if (graph.width() === width && graph.height() === height) graph.viewport({ zoom, pan });
  else frameGraph(graph, graph.elements(), graphPadding(graph.width(), graph.height()));
  if (scrollTop !== null && !wideInspector.matches) window.scrollTo({ top: scrollTop, behavior: 'instant' });
  mapSnapshot = undefined;
}

function focusAspect(network: cytoscape.Core) {
  return Math.min(1.45, Math.max(1, network.width() / network.height() * .86));
}

function layOutFocus(network: cytoscape.Core, key: string) {
  const center = network.getElementById(key);
  const direct = focusedNeighborhood(network, key, 1);
  const second = focusedNeighborhood(network, key, 2);
  const layout = arrangeNeighborhood(center, direct.nodes().difference(center).nodes(), second.nodes().difference(direct.nodes()).nodes(), mapSnapshot!.positions);
  ringRadii = layout;
  const aspect = focusAspect(network);
  network.batch(() => {
    layout.positions.forEach(({ x, y }, id) => {
      network.getElementById(id).toggleClass('label-above', y < 0).position({ x: x * aspect, y });
    });
  });
}

async function frameSelectedNode() {
  await showCatalog();
  if (!graph || view !== 'catalog' || !selectedKey) return;
  const network = graph;
  const opening = !mapSnapshot;
  const changedNode = opening || network.getElementById(selectedKey).position().x !== 0 || network.getElementById(selectedKey).position().y !== 0;
  mapSnapshot ??= {
    positions: new Map(network.nodes().map(node => [node.id(), { ...node.position() }] as const)),
    zoom: network.zoom(), pan: { ...network.pan() }, width: network.width(), height: network.height(),
    scrollTop: wideInspector.matches ? null : window.scrollY,
  };
  if (opening) focusLinks.open = wideInspector.matches;
  setExplorerVisible(true);
  network.resize();
  network.nodes().ungrabify();
  layOutFocus(network, selectedKey);
  rings.removeAttribute('hidden');
  updateGraphHighlights();
  if (changedNode) {
    network.stop(true);
    network.viewport({ zoom: Math.min(network.zoom(), .85), pan: { x: network.width() / 2, y: network.height() / 2 } });
  }
  fitFocus(network);
  if (opening && !wideInspector.matches) focusPanel.scrollIntoView({ block: 'start', behavior: 'instant' });
}

async function locateSelectedNode() {
  if (!selectedKey) return;
  graphDetails.dialog.close();
  searchField.value = '';
  filter.value = '';
  setView('catalog');
  await showCatalog();
  if (view === 'catalog') canvas.focus({ preventScroll: true });
}

graphDetails.dialog.addEventListener('close', () => {
  if (view === 'map') highlightMap(selectedKey, true);
});

function updateSpoilerState() {
  element('spoiler-toggle').setAttribute('aria-checked', String(shield));
  const track = element('spoiler-track');
  track.classList.toggle('bg-amber-700', shield);
  track.classList.toggle('bg-stone-400', !shield);
  track.classList.toggle('justify-end', shield);
  track.classList.toggle('justify-start', !shield);
  if (selectedKey && graphDetails.dialog.open) renderNodeDetails(selectedKey);
  if (selectedKey && view === 'catalog') renderFocusConnections();
  updateGraphHighlights();
  if (!searchResults.hidden) renderSearchResults();
}

document.addEventListener('click', event => {
  const target = (event.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (target?.dataset.pickNode) {
    const details = view === 'map' || graphDetails.dialog.open;
    selectNode(target.dataset.pickNode, target, { details });
    if (!details && event.detail === 0) void showCatalog().then(() => focusDetails.focus({ preventScroll: true }));
  }
  if (target?.dataset.graphView === 'map' || target?.dataset.graphView === 'catalog') setView(target.dataset.graphView);
  if (target?.dataset.crossoverTitle) selectCrossover(target.dataset.crossoverTitle);
  if (target?.id === 'locate-node') void locateSelectedNode();
  if (target === focusDetails && selectedKey) selectNode(selectedKey, focusDetails, { details: true });
  if (target?.id === 'graph-clear-focus') {
    clearGraphFocus();
    if (event.detail === 0) searchField.focus({ preventScroll: true });
  }
  if (target === focusBack) {
    const previous = nodeTrail.pop();
    if (previous) selectNode(previous.key, undefined, { previousDepth: previous.depth });
    if (!nodeTrail.length && event.detail === 0) focusDetails.focus({ preventScroll: true });
  }
  if (target?.dataset.depth && selectedKey) {
    focusDepth = Number(target.dataset.depth);
    syncFocusUrl();
    void frameSelectedNode();
  }
  if (target?.id === 'spoiler-toggle') {
    shield = !shield;
    savePreference('continuity:spoilers', shield);
    updateSpoilerState();
  }
  if (target?.dataset.zoom && graph) {
    preserveViewport = true;
    if (target.dataset.zoom === 'fit') {
      if (mapSnapshot && selectedKey) fitFocus(graph);
      else frameGraph(graph, graph.elements(), graphPadding(canvas.clientWidth, canvas.clientHeight));
      return;
    }
    const multiplier = target.dataset.zoom === 'in' ? 1.25 : 0.8;
    const zoom = {
      level: Math.min(graph.maxZoom(), Math.max(graph.minZoom(), graph.zoom() * multiplier)),
      renderedPosition: { x: canvas.clientWidth / 2, y: canvas.clientHeight / 2 },
    };
    graph.stop(true);
    if (reducedMotion.matches) graph.zoom(zoom);
    else graph.animate({ zoom }, cameraMotion);
  }
  if (!target?.dataset.pickNode && !(event.target as Element).closest('[role="search"]')) searchResults.hidden = true;
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !graphDetails.dialog.open && event.target !== searchField) clearGraphFocus();
});

for (const pin of mapPanel.querySelectorAll<HTMLButtonElement>('[data-map-node]')) {
  const key = pin.dataset.mapNode;
  pin.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hoveredMapKey = key;
    previewMapFocus();
  });
  pin.addEventListener('pointerleave', () => {
    hoveredMapKey = undefined;
    previewMapFocus();
  });
  pin.addEventListener('focus', () => {
    focusedMapKey = key;
    previewMapFocus();
  });
  pin.addEventListener('blur', () => {
    focusedMapKey = undefined;
    previewMapFocus();
  });
}

searchField.addEventListener('input', () => {
  renderSearchResults();
  updateGraphHighlights();
});
crossoverSelect.addEventListener('change', () => selectCrossover(crossoverSelect.value));
searchField.addEventListener('focus', renderSearchResults);
searchField.addEventListener('keydown', event => {
  if (event.key === 'Escape') searchResults.hidden = true;
  if (event.key === 'Enter' && searchField.value.trim()) {
    event.preventDefault();
    const match = matchingNodes()[0];
    if (match) {
      selectNode(match[0], searchField);
      if (view === 'catalog') void showCatalog().then(() => focusDetails.focus({ preventScroll: true }));
    }
  }
});
wideInspector.addEventListener('change', () => { focusLinks.open = wideInspector.matches; });
filter.addEventListener('change', () => {
  updateGraphHighlights();
  if (!searchResults.hidden) renderSearchResults();
});

window.addEventListener('storage', event => {
  if (event.key === 'continuity:spoilers' || changedWatch(event)) {
    watched = catalogWatchList(titles.keys(), catalog.episodes);
    shield = readPreference<boolean>('continuity:spoilers', true) !== false;
    updateSpoilerState();
  }
});

async function confirmLiveGraph() {
  try {
    const graphClient = createGraphClient([], 'catalog');
    const snapshot = await graphClient.query<{ nodes: { kind: Kind; id: string }[]; edges: GraphEdge[] }>({ type: 'catalogGraph' });
    const engineKeys = new Set(snapshot.nodes.map(node => nodeKey(node.kind, node.id)));
    const engineEdges = new Set(snapshot.edges.map(edgeKey));
    if (engineKeys.size !== nodes.size || ![...nodes.keys()].every(key => engineKeys.has(key))
      || engineEdges.size !== edgesByKey.size || ![...edgesByKey.keys()].every(key => engineEdges.has(key))) {
      throw new Error('Browser graph differs from the pre-rendered catalog');
    }

    shownEdges = snapshot.edges;
    element('graph-status').textContent = 'Powered by Relate WASM';
    if (selectedKey && graphDetails.dialog.open) renderNodeDetails(selectedKey);
    if (selectedKey && view === 'catalog') renderFocusConnections();
  } catch (error) {
    console.error(error);
  }
}

updateSpoilerState();
const params = new URL(location.href).searchParams;
const sharedTitle = params.get('shared');
if (sharedTitle) selectCrossover(sharedTitle);
if (params.get('view') === 'map') setView('map');
const linked = params.get('node');
if (linked) selectNode(sharedKeys.get(linked) ?? linked, undefined, { previousDepth: params.get('depth') === '2' ? 2 : 1 });

requestAnimationFrame(() => setTimeout(() => {
  if (view === 'catalog') void showCatalog();
  void confirmLiveGraph();
}, 0));
