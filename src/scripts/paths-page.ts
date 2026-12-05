import { catalog } from '../data/catalog';
import type { Event } from '../data/catalog';
import { groupEpisodes, hasWatchedTitle } from '../data/episode-progress';
import { catalogNodes, displayNode, kinds, nodeKey, projectCatalog, shareKey } from '../data/graph';
import { createGraphClient } from './graph-client';
import type { StoryRoute } from './queries';
import { changedWatch, readPreference, rememberWatch, savePreference, saveWatchedList, catalogWatchList } from './watch-state';

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const nodes = new Map(catalogNodes(projectCatalog(catalog).records).map(node => [nodeKey(node.kind, node.id), node]));
const events = new Map(catalog.events.map(event => [event.id, event]));
const titles = new Map(catalog.titles.map(title => [title.id, title]));
const episodesByTitle = groupEpisodes(catalog.episodes);
const byLink = new Map([...nodes.keys()].map(key => [shareKey(key), key]));
const from = get<HTMLSelectElement>('from');
const to = get<HTMLSelectElement>('to');
const output = get('path-result');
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

function render() {
  get('spoiler-toggle').setAttribute('aria-checked', String(shield));
  for (const select of [from, to]) {
    for (const option of Array.from(select.options)) option.textContent = label(byLink.get(option.value)!);
  }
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

function renderRoute(route: StoryRoute, options: StoryRoute[]) {
  const keys = keysFor(route);
  const list = tag('ol', 'space-y-1');
  for (const [index, step] of route.nodes.entries()) {
    const row = tag('li', 'relative border-l border-stone-300 pl-4 pb-3 last:border-transparent last:pb-0');
    row.append(tag('span', 'absolute top-1.5 -left-1.5 size-3 rounded-full border-2 border-white bg-amber-700'));
    const headline = tag('a', 'font-bold text-stone-950 hover:underline', label(keys[index]));
    headline.href = `/graph/?node=${encodeURIComponent(shareKey(keys[index]))}`;
    row.append(headline, tag('span', 'ml-2 text-xs text-stone-600', kinds[step.kind].singular));

    const edge = route.edges[index - 1];
    if (edge) {
      const previous = route.nodes[index - 1];
      const event = events.get(step.kind === 'Event' ? step.id : previous.id)!;
      const source = catalog.sources[(edge.source ?? event.source) as keyof typeof catalog.sources];
      const relation = edge.relation === 'PRESENTED_IN'
        ? titleEvidence[event.label]
        : 'This character is involved in the connected event.';
      row.append(tag('p', 'mt-1 text-xs font-semibold text-amber-900', edge.status ?? event.label));
      row.append(tag('p', 'mt-1 text-sm leading-relaxed text-stone-700', edge.note ?? relation));
      if (source) {
        const link = tag('a', 'mt-1 inline-flex min-h-9 items-center rounded-sm text-xs font-semibold text-amber-900 underline underline-offset-4', source.label);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        row.append(link);
      }
      if (!edge.note) row.append(tag('p', 'text-xs text-stone-500', event.scene));
    }
    list.append(row);
  }

  const titleIds = route.nodes.flatMap(step => step.kind === 'Title' ? [step.id]
    : step.kind === 'Event' ? [events.get(step.id)!.title] : []);
  const next = titleIds.map(id => titles.get(id)!).find(title => !title.status && !hasWatchedTitle(title.id, watched, episodesByTitle));
  const header = tag('div', 'mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-stone-200 pb-3');
  header.append(tag('p', 'text-sm text-stone-600', `${route.edges.length} ${route.edges.length === 1 ? 'connection' : 'connections'}`));
  if (next) {
    const watchNext = tag('div', 'flex flex-wrap items-center gap-2');
    const upcomingEpisode = episodesByTitle.get(next.id)?.find(episode => !watched.has(episode.id));
    watchNext.append(tag('p', 'text-sm font-semibold text-stone-900', `Watch next · ${next.name}${upcomingEpisode ? ` · E${upcomingEpisode.number}` : ''}`));
    if (!simulation) {
      const mark = tag('button', 'min-h-9 rounded-md border border-stone-300 px-2 text-xs font-semibold hover:border-amber-700', 'Mark watched');
      mark.type = 'button';
      mark.addEventListener('click', () => {
        const unit = upcomingEpisode?.id ?? next.id;
        rememberWatch(unit, true);
        watched.add(unit);
        saveWatchedList(watched);
        render();
        void findPath();
      });
      watchNext.append(mark);
    }
    header.append(watchNext);
  }
  output.replaceChildren(header, list);
  if (options.length > 1) {
    const choice = tag('details', 'disclosure mt-4');
    choice.open = route !== options[0];
    choice.append(tag('summary', '', `Compare ${options.length} paths`));
    for (const [index, option] of options.entries()) {
      const description = option.nodes.slice(1, -1).map(node => label(nodeKey(node.kind, node.id))).join(' → ');
      const button = tag('button', 'mb-1 block min-h-10 w-full rounded-md border border-stone-200 px-3 py-2 text-left text-sm hover:bg-stone-100',
        `${index === 0 ? 'Suggested' : 'Alternative'} · ${description || 'Direct connection'}`);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(route === option));
      button.dataset.routeOption = String(index);
      button.addEventListener('click', () => {
        renderRoute(option, options);
        simulationNote();
        output.querySelector<HTMLButtonElement>(`[data-route-option="${index}"]`)?.focus();
      });
      choice.append(button);
    }
    output.append(choice);
  }
}

function renderHidden() {
  message('A connection exists, but it would reveal an event from an unwatched title.');
  const watch = tag('a', 'mt-2 inline-flex min-h-10 items-center rounded-sm text-xs font-semibold text-amber-900 underline underline-offset-4', 'Open watchlist');
  watch.href = '/#watchlist';
  output.append(watch);
  if (!simulation) {
    const example = tag('button', 'ml-4 min-h-10 rounded-sm text-xs font-semibold text-amber-900 underline underline-offset-4', 'Try a sample watch history');
    example.type = 'button';
    example.addEventListener('click', () => {
      simulation = true;
      watched = new Set([...catalogWatchList(titles.keys(), catalog.episodes), ...profile]);
      render();
      void findPath();
    });
    output.append(example);
  }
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
  const start = byLink.get(from.value);
  const end = byLink.get(to.value);
  if (!start || !end) return;
  if (start === end) {
    message('Choose two different entries.');
    return;
  }

  const url = new URL(location.href);
  url.searchParams.set('from', from.value);
  url.searchParams.set('to', to.value);
  history.replaceState(null, '', url);
  message('Finding a path…');

  graph ??= createGraphClient([], true);
  const blocked = shield ? catalog.events.filter(event => event.spoiler && !watched.has(event.episode ?? event.title)).map(event => event.id) : [];
  try {
    const { route, alternatives, hidden } = await graph.query<{ route?: StoryRoute; alternatives: StoryRoute[]; hidden: boolean }>({
      type: 'route', from: start, to: end, blocked,
    });
    if (id !== requestId) return;
    if (route) renderRoute(route, [route, ...alternatives]);
    else if (hidden) renderHidden();
    else message('No path within seven connections in the current catalog. Try another pair.');
  } catch (error) {
    if (id !== requestId) return;
    message('The graph could not load. Try again or browse the catalog.');
    console.error(error);
  }
  simulationNote();
}

get<HTMLFormElement>('path-form').addEventListener('submit', event => {
  event.preventDefault();
  void findPath();
});
get('swap-path').addEventListener('click', () => {
  [from.value, to.value] = [to.value, from.value];
  void findPath();
});
get('spoiler-toggle').addEventListener('click', () => {
  shield = !shield;
  savePreference('continuity:spoilers', shield);
  render();
  void findPath();
});
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-example-from]')) {
  button.addEventListener('click', () => {
    from.value = shareKey(button.dataset.exampleFrom!);
    to.value = shareKey(button.dataset.exampleTo!);
    void findPath();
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
for (const select of [from, to]) {
  const value = params.get(select.id);
  if (value && Array.from(select.options).some(option => option.value === value)) select.value = value;
}
render();
requestAnimationFrame(() => setTimeout(() => void findPath(), 0));
