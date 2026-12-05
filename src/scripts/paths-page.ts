import { catalog } from '../data/catalog';
import type { Event } from '../data/catalog';
import { groupEpisodes, hasWatchedTitle } from '../data/episode-progress';
import { catalogNodes, displayNode, kinds, nodeKey, projectCatalog, shareKey, type Kind } from '../data/graph';
import { graphMarkers, markerPaint } from '../data/graph-visuals';
import { sitePath } from '../site-path';
import { bindDetailDialog } from './detail-dialog';
import { createGraphClient } from './graph-client';
import type { StoryRoute, StoryRouteResult } from './queries';
import { changedWatch, readPreference, rememberWatch, savePreference, saveWatchedList, catalogWatchList } from './watch-state';

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const nodes = new Map(catalogNodes(projectCatalog(catalog).records)
  .filter(node => node.kind === 'Title' || node.kind === 'Character' || node.kind === 'Event')
  .map(node => [nodeKey(node.kind, node.id), node]));
const events = new Map(catalog.events.map(event => [event.id, event]));
const titles = new Map(catalog.titles.map(title => [title.id, title]));
const episodes = new Map(catalog.episodes.map(episode => [episode.id, episode]));
const episodesByTitle = groupEpisodes(catalog.episodes);
const byLink = new Map([...nodes.keys()].map(key => [shareKey(key), key]));
const endpoints = { from: get('from-picker').dataset.initialNode!, to: get('to-picker').dataset.initialNode! };
type Endpoint = keyof typeof endpoints;
const endpointFields = ['from', 'to'] as const;
const picker = bindDetailDialog('endpoint-search');
const pickerQuery = get<HTMLInputElement>('endpoint-query');
const pickerMatches = get('endpoint-matches');
const output = get('path-result');
const resultHeading = get('path-result-title');
let shield = readPreference('continuity:spoilers', true);
let watched = catalogWatchList(titles.keys(), catalog.episodes);
let simulation = false;
let requestId = 0;
let graph: ReturnType<typeof createGraphClient> | undefined;

const profile = ['avengers', 'infinity-war', 'endgame', 'loki1-e1'];

function tag<K extends keyof HTMLElementTagNameMap>(name: K, classes: string, content?: string) {
  const element = document.createElement(name);
  element.className = classes;
  if (content) element.textContent = content;
  return element;
}

function message(text: string) {
  output.replaceChildren(tag('p', 'leading-relaxed', text));
}

function keysFor(route: StoryRoute) {
  return route.nodes.map(step => nodeKey(step.kind, step.id));
}

function label(key: string) {
  return displayNode(nodes.get(key)!, shield, watched);
}

function renderEndpoints() {
  for (const endpoint of endpointFields) get(`${endpoint}-value`).textContent = label(endpoints[endpoint]);
}

function searchWords(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function showEndpointMatches(endpoint: Endpoint) {
  const query = searchWords(pickerQuery.value);
  const terms = query ? query.split(' ') : [];
  const matches = terms.length ? [...nodes].flatMap(([key, node]) => {
    const name = label(key);
    const nameWords = searchWords(name);
    const kind = kinds[node.kind].singular;
    return terms.every(term => `${nameWords} ${kind.toLowerCase()}`.includes(term))
      ? [{ key, name, kind, rank: nameWords === query ? 0 : nameWords.startsWith(query) ? 1 : 2 }]
      : [];
  }).sort((first, second) => first.rank - second.rank || first.name.localeCompare(second.name)) : [];
  const visibleMatches = matches.slice(0, 12);
  get('endpoint-match-status').textContent = !terms.length ? 'Start typing to find a match.'
    : matches.length > visibleMatches.length ? `Showing ${visibleMatches.length} of ${matches.length} matches. Keep typing to narrow the list.`
    : matches.length === 1 ? '1 match.' : matches.length ? `${matches.length} matches.` : 'No matching titles, characters, or events.';
  pickerMatches.replaceChildren(...visibleMatches.map(({ key, name, kind }) => {
    const row = tag('li', '');
    const button = tag('button', 'flex min-h-11 w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left text-sm font-semibold hover:bg-stone-100');
    button.type = 'button';
    button.append(tag('span', 'min-w-0', name), tag('span', 'shrink-0 text-xs font-normal text-stone-600', kind));
    button.addEventListener('click', () => {
      endpoints[endpoint] = key;
      renderEndpoints();
      picker.dialog.close();
    });
    row.append(button);
    return row;
  }));
}

let activeEndpoint: Endpoint = 'from';
for (const endpoint of endpointFields) {
  const button = get<HTMLButtonElement>(`${endpoint}-picker`);
  button.addEventListener('click', () => {
    activeEndpoint = endpoint;
    get('endpoint-search-title').textContent = endpoint === 'from' ? 'Choose a starting point' : 'Choose a destination';
    pickerQuery.value = '';
    showEndpointMatches(endpoint);
    picker.open(button);
    pickerQuery.focus();
  });
}
pickerQuery.addEventListener('input', () => showEndpointMatches(activeEndpoint));
pickerQuery.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== 'ArrowDown') return;
  const firstMatch = pickerMatches.querySelector('button');
  if (!firstMatch) return;
  event.preventDefault();
  if (event.key === 'Enter') firstMatch.click();
  else firstMatch.focus();
});

function render() {
  get('spoiler-toggle').setAttribute('aria-checked', String(shield));
  renderEndpoints();
  if (picker.dialog.open) showEndpointMatches(activeEndpoint);
  const track = get('spoiler-track');
  track.classList.toggle('bg-amber-700', shield);
  track.classList.toggle('bg-stone-400', !shield);
  track.classList.toggle('justify-end', shield);
  track.classList.toggle('justify-start', !shield);
}

const titleEvidence: Record<Event['label'], string> = {
  'Shown on screen': 'This event is shown in the connected title.',
  'Reported in dialogue': 'A character describes this event in the connected title.',
  'Officially announced': 'The studio announced this connection for the title.',
};

const routeAction = 'inline-flex min-h-11 items-center rounded-md border border-slate-600 px-2.5 text-sm font-semibold text-slate-100 hover:border-sky-300 hover:bg-slate-800';

function watchButton(id: string, description: string) {
  const button = tag('button', `${routeAction} shrink-0`, 'Mark watched');
  button.type = 'button';
  button.setAttribute('aria-label', `Mark watched: ${description}`);
  button.addEventListener('click', () => {
    rememberWatch(id, true);
    watched.add(id);
    saveWatchedList(watched);
    render();
    resultHeading.focus({ preventScroll: true });
    void findPath();
  });
  return button;
}

function routeMarker(kind: Kind) {
  const marker = graphMarkers[kind];
  const scale = 14 / Math.max(marker.width, marker.height);
  const symbol = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const path = document.createElementNS(symbol.namespaceURI!, 'path');
  symbol.setAttribute('viewBox', '0 0 10 10');
  symbol.setAttribute('preserveAspectRatio', 'none');
  symbol.setAttribute('width', String(marker.width * scale));
  symbol.setAttribute('height', String(marker.height * scale));
  path.setAttribute('d', marker.path);
  for (const [attribute, value] of Object.entries(markerPaint(marker))) symbol.setAttribute(attribute, String(value));
  symbol.append(path);
  const markerFrame = tag('span', 'absolute top-1/2 -left-9 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-slate-700 bg-slate-950');
  markerFrame.setAttribute('aria-hidden', 'true');
  markerFrame.append(symbol);
  return markerFrame;
}

function renderRoute(route: StoryRoute, options: StoryRoute[], compareOpen = false) {
  const keys = keysFor(route);
  const list = tag('ol', 'relative space-y-2 before:absolute before:inset-y-5 before:left-[.9375rem] before:w-px before:bg-slate-600');
  list.setAttribute('aria-label', 'Steps in the path');
  for (const [index, step] of route.nodes.entries()) {
    const row = tag('li', 'pl-9');
    const edge = route.edges[index - 1];
    if (edge) {
      const previous = route.nodes[index - 1];
      const event = events.get(step.kind === 'Event' ? step.id : previous.id)!;
      const source = catalog.sources[(edge.source ?? event.source) as keyof typeof catalog.sources];
      const relation = edge.relation === 'PRESENTED_IN'
        ? titleEvidence[event.label]
        : 'This character is involved in the connected event.';
      const proof = tag('div', 'px-2.5 py-1 text-sm text-slate-300');
      proof.append(tag('p', 'text-xs font-semibold text-amber-300', edge.status ?? event.label));
      proof.append(tag('p', 'mt-1 leading-relaxed', edge.note ?? relation));
      if (source) {
        const link = tag('a', 'inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-sky-200 underline underline-offset-4 hover:text-white', source.label);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        proof.append(link);
      }
      if (!edge.note) proof.append(tag('p', 'text-xs text-slate-400', event.scene));
      row.append(proof);
    }
    const node = tag('a', 'relative flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-slate-50 hover:border-sky-300 hover:text-sky-200');
    node.href = sitePath(`graph/?node=${encodeURIComponent(shareKey(keys[index]))}`);
    node.append(
      routeMarker(step.kind),
      tag('span', 'min-w-0 font-bold', label(keys[index])),
      tag('span', 'text-xs text-slate-300', kinds[step.kind].singular),
    );
    row.append(node);
    list.append(row);
  }

  const titleIds = route.nodes.flatMap(step => step.kind === 'Title' ? [step.id]
    : step.kind === 'Event' ? [events.get(step.id)!.title] : []);
  const next = titleIds.map(id => titles.get(id)!).find(title => !title.status && !hasWatchedTitle(title.id, watched, episodesByTitle));
  const header = tag('div', 'mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-slate-700 pb-3');
  header.append(tag('p', 'text-sm text-slate-300', `${route.edges.length} ${route.edges.length === 1 ? 'connection' : 'connections'}`));
  if (next) {
    const watchNext = tag('div', 'flex flex-wrap items-center gap-2');
    const upcomingEpisode = episodesByTitle.get(next.id)?.find(episode => !watched.has(episode.id));
    watchNext.append(tag('p', 'text-sm font-semibold text-slate-100', `Watch next · ${next.name}${upcomingEpisode ? ` · E${upcomingEpisode.number}` : ''}`));
    if (!simulation) {
      const description = upcomingEpisode ? `${next.name}, episode ${upcomingEpisode.number}` : next.name;
      watchNext.append(watchButton(upcomingEpisode?.id ?? next.id, description));
    }
    header.append(watchNext);
  }
  output.replaceChildren(header, list);
  if (options.length > 1) {
    const choice = tag('details', 'disclosure path-disclosure mt-5');
    choice.open = compareOpen;
    choice.append(tag('summary', '', `Compare ${options.length} paths`));
    for (const [index, option] of options.entries()) {
      const description = option.nodes.slice(1, -1).map(node => label(nodeKey(node.kind, node.id))).join(' → ');
      const button = tag('button', `mb-1 w-full text-left aria-pressed:border-sky-300 aria-pressed:bg-slate-800 ${routeAction}`,
        `${index === 0 ? 'Suggested' : 'Alternative'} · ${description || 'Direct connection'}`);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(route === option));
      button.dataset.routeOption = String(index);
      button.addEventListener('click', () => {
        renderRoute(option, options, true);
        simulationNote();
        output.querySelector<HTMLButtonElement>(`[data-route-option="${index}"]`)?.focus();
      });
      choice.append(button);
    }
    output.append(choice);
  }
}

function renderCatchUp(watchUnits: string[]) {
  const steps = watchUnits.map(id => {
    const episode = episodes.get(id);
    return { id, episode, title: titles.get(episode?.title ?? id)! };
  }).sort((first, second) => first.title.releaseDate.localeCompare(second.title.releaseDate)
    || (first.episode?.number ?? 0) - (second.episode?.number ?? 0));

  const panel = tag('section', 'rounded-lg border border-slate-700 bg-slate-900 px-3 py-3 sm:px-4');
  const heading = tag('h3', 'text-base font-bold text-slate-50', 'Catch up to unlock a path');
  heading.id = 'catch-up-title';
  panel.setAttribute('aria-labelledby', heading.id);
  panel.append(heading, tag('p', 'mt-1 text-sm text-slate-300', 'The spoiler shield keeps story details hidden until you’ve watched these steps.'));

  const list = tag('ul', 'mt-3 divide-y divide-slate-700 border-t border-slate-700');
  for (const { id, episode, title } of steps) {
    const row = tag('li', 'flex flex-wrap items-center justify-between gap-2 py-2');
    const name = tag('div', 'min-w-0');
    name.append(tag('p', 'font-semibold text-slate-50', title.name));
    if (episode) name.append(tag('p', 'text-sm text-slate-300', `Episode ${episode.number}`));
    const description = episode ? `${title.name}, episode ${episode.number}` : title.name;
    row.append(name);
    if (!simulation) row.append(watchButton(id, description));
    list.append(row);
  }
  panel.append(list);
  const earlierEpisodes = steps.some(({ episode, title }) => episode && episodesByTitle.get(title.id)!.some(
    earlier => earlier.number < episode.number && !watched.has(earlier.id) && !watchUnits.includes(earlier.id),
  ));
  if (earlierEpisodes) {
    panel.append(tag('p', 'mt-2 text-sm text-slate-300', 'These episodes unlock the route. Watch earlier episodes first if you’re new to the season.'));
  }

  const actions = tag('div', 'mt-3 flex flex-wrap gap-2');
  const watch = tag('a', routeAction, 'Open watchlist');
  watch.href = sitePath('#watchlist');
  actions.append(watch);
  if (!simulation) {
    const example = tag('button', routeAction, 'Try a sample watch history');
    example.type = 'button';
    example.addEventListener('click', () => {
      simulation = true;
      watched = new Set([...catalogWatchList(titles.keys(), catalog.episodes), ...profile]);
      render();
      void findPath();
    });
    actions.append(example);
  }
  output.replaceChildren(panel, actions);
}

function simulationNote() {
  if (!simulation) return;
  const reset = tag('button', 'min-h-9 rounded-sm text-xs font-semibold underline underline-offset-4', 'Use my watch history');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    simulation = false;
    watched = catalogWatchList(titles.keys(), catalog.episodes);
    render();
    void findPath();
  });
  const note = tag('div', 'mb-4 flex flex-wrap items-center justify-between gap-2 rounded-md bg-amber-50 px-3 py-1.5 text-sm text-amber-950');
  note.append(tag('p', 'font-semibold', 'Sample watch history'), reset);
  output.prepend(note);
}

async function findPath() {
  const id = ++requestId;
  const { from: start, to: end } = endpoints;
  if (start === end) {
    message('Choose two different entries.');
    return;
  }

  const url = new URL(location.href);
  url.searchParams.set('from', shareKey(start));
  url.searchParams.set('to', shareKey(end));
  history.replaceState(null, '', url);
  message(graph ? 'Finding a path…' : 'Loading the story graph…');
  const blocked = shield ? catalog.events.filter(event => event.spoiler && !watched.has(event.episode ?? event.title)).map(event => event.id) : [];
  try {
    graph ??= createGraphClient([], 'routes');
    await graph.ready;
    if (id !== requestId) return;
    message('Finding a path…');
    const { route, alternatives, catchUp } = await graph.query<StoryRouteResult>({
      type: 'route', from: start, to: end, blocked,
    });
    if (id !== requestId) return;
    if (route) renderRoute(route, [route, ...alternatives]);
    else if (catchUp.length) renderCatchUp(catchUp);
    else message('No path within seven connections in the current catalog. Try another pair.');
  } catch (error) {
    if (id !== requestId) return;
    message('The graph could not load. Try again or browse the catalog.');
    console.error(error);
  }
  simulationNote();
}

function findFromControls() {
  void findPath();
  if (output.getBoundingClientRect().top < document.documentElement.clientHeight) return;
  resultHeading.focus({ preventScroll: true });
  resultHeading.scrollIntoView({ block: 'start', behavior: 'instant' });
}

get<HTMLFormElement>('path-form').addEventListener('submit', event => {
  event.preventDefault();
  findFromControls();
});
get('swap-path').addEventListener('click', () => {
  [endpoints.from, endpoints.to] = [endpoints.to, endpoints.from];
  renderEndpoints();
  findFromControls();
});
get('spoiler-toggle').addEventListener('click', () => {
  shield = !shield;
  savePreference('continuity:spoilers', shield);
  render();
  void findPath();
});
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-example-from]')) {
  button.addEventListener('click', () => {
    endpoints.from = button.dataset.exampleFrom!;
    endpoints.to = button.dataset.exampleTo!;
    renderEndpoints();
    findFromControls();
  });
}
window.addEventListener('storage', event => {
  if (event.key === 'continuity:spoilers' || changedWatch(event)) {
    shield = readPreference('continuity:spoilers', true);
    watched = catalogWatchList(titles.keys(), catalog.episodes);
    if (simulation) for (const title of profile) watched.add(title);
    render();
    void findPath();
  }
});

const params = new URLSearchParams(location.search);
for (const endpoint of endpointFields) {
  endpoints[endpoint] = byLink.get(params.get(endpoint) ?? '') ?? endpoints[endpoint];
}
render();
void findPath();
