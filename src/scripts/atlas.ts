import { catalog } from '../data/catalog';
import { compareStoryEvents } from '../data/catalog/coverage';
import { groupEpisodes, hasWatchedTitle } from '../data/episode-progress';
import { bindDetailDialog } from './detail-dialog';
import { createGraphClient } from './graph-client';
import { changedWatch, readPreference, rememberWatch, savePreference, saveWatchedList, catalogWatchList, watchIntent } from './watch-state';
import type { Character, Event } from '../data/catalog';
import { crossoverQuery, pathQuery } from './queries';
import type { CharacterEvidence, Crossover, EventEvidence, StoryStop } from './queries';

type Panel = 'timeline' | 'characters' | 'watchlist';
type GraphRequest = Record<string, unknown>;

const get = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
const events = new Map(catalog.events.map(event => [event.id, event]));
const characters = new Map(catalog.characters.map(character => [character.id, character]));
const titles = new Map(catalog.titles.map(title => [title.id, title]));
const episodesByTitle = groupEpisodes(catalog.episodes);
const episodes = new Map(catalog.episodes.map(episode => [episode.id, episode]));
const watchableIds = [...titles.keys()].filter(id => !episodesByTitle.has(id)).concat([...episodes.keys()]);
const arcs = new Map(catalog.arcs.map(arc => [arc.id, arc]));
const search = get<HTMLInputElement>('search');
const catalogScrollRegions = all('[data-catalog-scroll]');
const storyDetails = bindDetailDialog('atlas-details');
const mobile = matchMedia('(max-width: 1023px)');
const spoilerKey = 'continuity:spoilers';
const selectionKey = 'continuity:selection';

const watched = catalogWatchList(titles.keys(), catalog.episodes);
let spoilers = readPreference<boolean>(spoilerKey, true) !== false;
let activeArc = catalog.arcs[0].id;
let activeEvent: string | undefined = catalog.events[0].id;
let activeCharacter: string | undefined;
let activePanel: Panel = 'timeline';
let activeOrder = 'story';
let activeStops: StoryStop[] | undefined;
let pathRequest = 0;
let evidenceRequest = 0;
let graph: ReturnType<typeof createGraphClient> | undefined;
let initialWatchSync: Promise<unknown>;

function escape(value: string) {
  const element = document.createElement('span');
  element.textContent = value;
  return element.innerHTML.replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function href(url: string) {
  return url.startsWith('https://') ? escape(url) : '#';
}

function startGraph() {
  if (graph) return graph;

  graph = createGraphClient([...watched]);

  const client = graph;
  initialWatchSync = client.ready.then(async info => {
    const incoming = catalogWatchList(titles.keys(), catalog.episodes, info.watched);
    const stored = new Set(info.watched);
    await Promise.all(watchableIds.filter(id => incoming.has(id) !== stored.has(id))
      .map(id => client.query({ type: 'watch', id, watched: incoming.has(id) })));
    watched.clear();
    for (const id of incoming) watched.add(id);
    saveWatchedList(watched);
    get('graph-status').textContent = info.persistent
      ? `Relate WASM · persistent browser store · catalog v${info.version}`
      : `Relate WASM · session graph · catalog v${info.version}`;
    updateWatchedUI();
    if (activeEvent) void renderEvidence();
  });
  initialWatchSync.catch(error => {
    get('graph-status').textContent = 'The graph could not start. Reload to try again.';
    console.error(error);
  });

  return graph;
}

async function queryGraph<T>(request: GraphRequest) {
  const client = startGraph();
  await initialWatchSync;
  return client.query<T>(request);
}

function currentEventName(event: Event) {
  return isHidden(event) ? (event.teaser ?? 'Story event') : event.name;
}

function isHidden(event: Event) {
  return Boolean(spoilers && event.spoiler && !watched.has(event.episode ?? event.title));
}

function updateWatchedUI() {
  const count = [...titles.keys()].filter(id => hasWatchedTitle(id, watched, episodesByTitle)).length;
  const total = catalog.titles.filter(title => !title.status).length;
  get('nav-count').textContent = String(count);
  get('nav-count').classList.toggle('hidden', count === 0);
  get('watch-progress').textContent = `${count} of ${total} released titles watched`;

  for (const button of all<HTMLButtonElement>('[data-watch]')) {
    const id = button.dataset.watch!;
    const season = episodesByTitle.has(id);
    const episode = episodes.get(id);
    const marked = hasWatchedTitle(id, watched, episodesByTitle);
    button.setAttribute('aria-pressed', String(marked));
    button.textContent = marked ? (season ? '✓ Season watched' : '✓ Watched')
      : (season ? 'Mark season watched' : 'Mark watched');
    button.classList.toggle('bg-amber-100', marked);
    const name = episode ? `${titles.get(episode.title)?.name}, episode ${episode.number}` : titles.get(id)?.name;
    if (name) button.setAttribute('aria-label', `${marked ? 'Mark unwatched' : 'Mark watched'}: ${name}`);
  }
  for (const progress of all('[data-episode-progress]')) {
    const season = episodesByTitle.get(progress.dataset.episodeProgress!)!;
    progress.textContent = `${season.filter(episode => watched.has(episode.id)).length}/${season.length} watched`;
  }
  renderRows();
}

function renderRows() {
  const rows = all<HTMLLIElement>('#timeline-rows [data-row]');
  const orderedRows = [...rows].sort((a, b) => {
    const first = events.get(a.dataset.row!)!;
    const second = events.get(b.dataset.row!)!;
    return activeOrder === 'story' ? compareStoryEvents(first, second)
      : titles.get(first.title)!.releaseDate.localeCompare(titles.get(second.title)!.releaseDate) || first.order - second.order;
  });

  get('order-label').textContent = activeOrder === 'story' ? 'Story era' : 'Released';
  for (const button of all('[data-order]')) {
    button.setAttribute('aria-pressed', String(button.dataset.order === activeOrder));
  }
  for (const row of rows) {
    const event = events.get(row.dataset.row!)!;
    row.querySelector('[data-era]')!.textContent = activeOrder === 'story' ? event.era : String(titles.get(event.title)!.year);
    row.querySelector('[data-row-name]')!.textContent = currentEventName(event);
    row.querySelector('button')!.setAttribute('aria-pressed', String(event.id === activeEvent));
  }
  if (orderedRows.some((row, index) => row !== rows[index])) get('timeline-rows').replaceChildren(...orderedRows);
}

function fitCatalogLists() {
  for (const region of catalogScrollRegions) {
    if (!region.getClientRects().length) continue;
    const top = region.getBoundingClientRect().top + window.scrollY;
    const available = document.documentElement.clientHeight - top - 16;
    region.style.setProperty('--catalog-list-height', `${Math.max(144, Math.floor(available))}px`);
  }
}

function spoilerControls() {
  const toggle = get('spoiler-toggle');
  toggle.setAttribute('aria-checked', String(spoilers));
  const track = get('spoiler-track');
  track.classList.toggle('bg-amber-700', spoilers);
  track.classList.toggle('bg-stone-400', !spoilers);
  track.classList.toggle('justify-end', spoilers);
  track.classList.toggle('justify-start', !spoilers);
}

function showPanel(panel: Panel, updateUrl = true) {
  activePanel = panel;
  search.value = '';
  for (const element of all('[data-panel]')) element.hidden = element.dataset.panel !== panel;
  for (const nav of all('[data-nav]')) {
    if (nav.dataset.nav === panel) nav.setAttribute('aria-current', 'page');
    else nav.removeAttribute('aria-current');
  }
  fitCatalogLists();

  if (updateUrl && location.hash !== `#${panel}`) history.pushState(null, '', `#${panel}`);
}

function setPanelFromHash() {
  const current = location.hash.slice(1);
  if (current === 'atlas') return;
  showPanel(current === 'characters' || current === 'watchlist' ? current : 'timeline', false);
}

function renderPath(stops: { short: string; event: string }[]) {
  const list = get('story-path');
  const longArc = stops.length > 5;
  list.classList.toggle('long-arc', longArc);
  list.innerHTML = stops.map((step, index) => `
    <li class="relative flex min-w-0 flex-1 flex-col items-center">
      ${!longArc && index < stops.length - 1 ? '<span class="absolute top-3 left-1/2 h-px w-full bg-stone-300" aria-hidden="true"></span>' : ''}
      <button type="button" class="path-stop z-10 flex min-h-12 w-full flex-col items-center gap-2 px-1 text-center text-xs font-semibold text-stone-800 hover:text-amber-900" data-event-link="${escape(step.event)}" aria-pressed="${step.event === activeEvent}">
        <span class="path-dot mt-1.5 size-3.5 rounded-full border-2 border-stone-400 bg-white ring-2 ring-white"></span>
        <span>${escape(step.short)}</span>
      </button>
    </li>`).join('');
}

function renderRecommendation(stops: StoryStop[]) {
  const next = stops.find(stop => !stop.watched && stop.status === 'released');
  const resume = get('mobile-resume');
  resume.hidden = !next;
  get('mobile-next-title').textContent = next?.titleName ?? '';
  fitCatalogLists();
  if (!next) {
    get('recommendation').innerHTML = '<p class="font-semibold text-stone-900">You’re caught up.</p>';
    return;
  }

  const upcomingEpisode = episodesByTitle.get(next.title)?.find(episode => !watched.has(episode.id));
  get('recommendation').innerHTML = `
    <div class="flex items-center justify-between gap-3">
      <div class="min-w-0">
        <p class="text-xs font-semibold text-stone-600">Watch next</p>
        <p class="mt-0.5 font-bold text-stone-950">${escape(next.titleName)}</p>
        ${upcomingEpisode ? `<p class="mt-1 text-xs text-stone-600">Episode ${upcomingEpisode.number} · ${escape(upcomingEpisode.name)}</p>` : ''}
      </div>
      <div class="flex shrink-0 items-center gap-1">
        <button id="watch-reason-trigger" type="button" popovertarget="watch-reason" aria-label="Why this title?" class="grid size-10 place-items-center rounded-md text-stone-600 hover:bg-stone-100 hover:text-stone-950">
          <svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>
        </button>
        <button type="button" data-watch="${escape(upcomingEpisode?.id ?? next.title)}" aria-pressed="false" class="min-h-9 rounded-md bg-stone-900 px-2.5 text-xs font-semibold text-white hover:bg-stone-700">Mark watched</button>
      </div>
    </div>
    <div id="watch-reason" popover="auto" class="fixed inset-auto m-0 w-64 max-w-[calc(100vw-2rem)] rounded-lg border border-stone-200 bg-white px-4 pt-3.5 pb-2 text-sm text-stone-900 shadow-lg">
      <p class="font-bold">Why this title?</p>
      <p class="mt-1.5 leading-relaxed text-stone-700">${escape(next.reason)}</p>
      <button type="button" data-event-link="${escape(next.event)}" class="min-h-9 rounded-sm text-xs font-semibold text-amber-900 underline underline-offset-4">View source</button>
    </div>`;

  configureWatchReason();
}

function configureWatchReason() {
  const trigger = get<HTMLButtonElement>('watch-reason-trigger');
  const popup = get('watch-reason');
  let hover = false;
  let leaveTimer: number;

  popup.addEventListener('beforetoggle', event => {
    if ((event as ToggleEvent).newState !== 'open') {
      hover = false;
      return;
    }

    const anchor = trigger.getBoundingClientRect();
    const width = Math.min(256, window.innerWidth - 32);
    popup.style.left = `${Math.max(16, Math.min(anchor.right - width, window.innerWidth - width - 16))}px`;
    if (window.innerHeight - anchor.bottom < 164) {
      popup.style.top = 'auto';
      popup.style.bottom = `${window.innerHeight - anchor.top + 8}px`;
    } else {
      popup.style.bottom = 'auto';
      popup.style.top = `${anchor.bottom + 8}px`;
    }
  });

  const dismissHover = () => {
    clearTimeout(leaveTimer);
    leaveTimer = window.setTimeout(() => {
      if (hover && !trigger.matches(':hover') && !popup.matches(':hover')) popup.hidePopover();
    }, 180);
  };

  trigger.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || popup.matches(':popover-open')) return;
    hover = true;
    popup.showPopover();
  });
  trigger.addEventListener('pointerleave', dismissHover);
  popup.addEventListener('pointerleave', dismissHover);
  trigger.addEventListener('click', event => {
    if (hover && popup.matches(':popover-open')) {
      event.preventDefault();
      hover = false;
    }
  });
  popup.querySelector('button')?.addEventListener('click', () => popup.hidePopover());
}

function renderCrossovers(crossovers: Crossover[]) {
  const panel = get('crossover');
  panel.hidden = crossovers.length === 0;
  panel.innerHTML = crossovers.length === 0 ? '' : `
    <p class="text-xs font-semibold text-stone-600">Crossovers</p>
    <ul class="mt-1 space-y-1">${crossovers.map(item => `<li><button type="button" data-bridge="${escape(item.arc)}" data-bridge-event="${escape(item.event)}" class="flex min-h-10 w-full items-center justify-between gap-2 text-left text-sm font-semibold text-amber-900 hover:underline"><span>${escape(item.arcName)} <span class="font-normal text-stone-600">via ${escape(item.titleName)}</span></span><span aria-hidden="true">›</span></button></li>`).join('')}</ul>`;
}

async function refreshPath() {
  const request = ++pathRequest;
  try {
    const { stops, crossovers } = await queryGraph<{ stops: StoryStop[]; crossovers: Crossover[] }>({ type: 'path', arc: activeArc });
    if (request !== pathRequest) return;
    if (!stops.length) throw new Error('No story path found');
    activeStops = stops;
    renderPath(stops);
    renderRecommendation(stops);
    renderCrossovers(crossovers);
    if (activeCharacter) await refreshCharacter(activeCharacter);
  } catch (error) {
    if (request !== pathRequest) return;
    get('recommendation').textContent = 'Watch recommendations are unavailable. Reload to retry.';
    console.error(error);
  }
}

function selectArc(id: string, initialEvent?: string) {
  const arc = arcs.get(id);
  if (!arc) return;

  activeArc = id;
  savePreference(selectionKey, { arc: activeArc, event: initialEvent ?? activeEvent });
  activeStops = undefined;
  renderCrossovers([]);
  get<HTMLSelectElement>('story-arc').value = id;
  get('recommendation').innerHTML = '<p class="text-stone-600">Loading watchlist…</p>';
  if (initialEvent) {
    activeEvent = initialEvent;
    activeCharacter = undefined;
    clearCharacterSelection();
    renderRows();
    void renderEvidence();
  }
  renderPath(arc.steps);
  void refreshPath();
}

function clearCharacterSelection() {
  for (const button of all('[data-character]')) button.setAttribute('aria-pressed', 'false');
}

function selectEvent(id: string, trigger: HTMLElement) {
  const event = events.get(id);
  if (!event) return;

  activeEvent = id;
  activeCharacter = undefined;
  clearCharacterSelection();
  renderRows();
  if (!event.arcs.includes(activeArc)) selectArc(event.arcs[0]);
  else renderPath(activeStops ?? arcs.get(activeArc)!.steps);
  savePreference(selectionKey, { arc: activeArc, event: activeEvent });
  void renderEvidence();
  storyDetails.open(trigger);
}

function linkSource(label: string, url: string) {
  return `<a class="mt-1 inline-flex min-h-9 items-center text-sm font-semibold text-amber-900 underline underline-offset-4" href="${href(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} <svg aria-hidden="true" class="ml-1 size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></a>`;
}

function showEventEvidence(event: Event, evidence?: EventEvidence) {
  const title = titles.get(event.title)!;
  const source = catalog.sources[event.source];
  const hidden = isHidden(event);
  const panel = get('evidence-content');
  const expanded = panel.dataset.entry === event.id && panel.querySelector('details')?.open;
  panel.dataset.entry = event.id;
  panel.innerHTML = `
    <h3 class="font-bold tracking-tight">${escape(hidden ? currentEventName(event) : (evidence?.name ?? event.name))}</h3>
    <p class="mt-1 text-xs text-stone-600">${hidden ? 'Spoiler hidden' : escape(evidence?.label ?? event.label)} · ${escape(evidence?.titleName ?? title.name)}</p>
    ${hidden ? `
      <button type="button" data-watch="${escape(event.episode ?? title.id)}" aria-pressed="false" class="mt-2 min-h-9 rounded-md border border-stone-300 bg-white px-2.5 text-xs font-semibold hover:border-amber-700">${event.episode ? `Mark episode ${episodes.get(event.episode)?.number} watched` : 'Mark watched'}</button>` : `
      ${linkSource(evidence?.sourceLabel ?? source.label, evidence?.sourceUrl ?? source.url)}
      <details class="disclosure mt-2" ${expanded ? 'open' : ''}>
        <summary>Scene details</summary>
        <div class="disclosure-body">
          <p class="text-xs font-medium text-stone-600">${escape(evidence?.scene ?? event.scene)}</p>
          <p class="mt-1">${escape(evidence?.detail ?? event.detail)}</p>
        </div>
      </details>`}`;
}

async function renderEvidence() {
  const event = activeEvent && events.get(activeEvent);
  if (!event) return;
  const request = ++evidenceRequest;
  showEventEvidence(event);
  if (isHidden(event)) return;

  try {
    const result = await queryGraph<EventEvidence>({ type: 'event', id: event.id });
    if (request === evidenceRequest) showEventEvidence(event, result);
  } catch {
    return;
  }
}

function showCharacterEvidence(character: Character, evidence?: CharacterEvidence) {
  const source = catalog.sources[character.source];
  const related = evidence?.events.flatMap(id => {
    const event = events.get(id);
    return event ? [event] : [];
  }) ?? catalog.events.filter(event => event.characters.includes(character.id));
  const panel = get('evidence-content');
  const expanded = panel.dataset.entry === character.id && panel.querySelector('details')?.open;
  panel.dataset.entry = character.id;
  panel.innerHTML = `
    <h3 class="font-bold tracking-tight">${escape(character.name)}</h3>
    ${linkSource(evidence?.sourceLabel ?? source.label, evidence?.sourceUrl ?? source.url)}
    ${related.length ? `<details class="disclosure mt-2" ${expanded ? 'open' : ''}>
      <summary>Related events</summary>
      <ul class="divide-y divide-stone-200">
        ${related.map(event => `<li><button type="button" data-event-link="${escape(event.id)}" class="flex min-h-10 w-full items-center justify-between gap-2 text-left text-sm font-semibold text-stone-700 hover:text-amber-900">${escape(currentEventName(event))}<span aria-hidden="true">›</span></button></li>`).join('')}
      </ul>
    </details>` : ''}`;
}

async function refreshCharacter(id: string) {
  const character = characters.get(id);
  if (!character) return;
  const request = ++evidenceRequest;
  showCharacterEvidence(character);
  try {
    const result = await queryGraph<CharacterEvidence>({ type: 'character', id });
    if (request === evidenceRequest) showCharacterEvidence(character, result);
  } catch {
    return;
  }
}

function selectCharacter(id: string, trigger: HTMLElement) {
  const character = characters.get(id);
  if (!character) return;
  activeCharacter = id;
  activeEvent = undefined;
  for (const button of all('[data-character]')) {
    button.setAttribute('aria-pressed', String(button.dataset.character === id));
  }
  if (!character.arcs.includes(activeArc)) selectArc(character.arcs[0]);
  else renderPath(activeStops ?? arcs.get(activeArc)!.steps);
  renderRows();
  void refreshCharacter(id);
  storyDetails.open(trigger);
}

async function applyWatchIntent(id: string, next: boolean) {
  await queryGraph({ type: 'watch', id, watched: next });
  const latest = watchIntent(id) ?? next;
  if (latest !== next) return applyWatchIntent(id, latest);
  if (latest) watched.add(id);
  else watched.delete(id);
  saveWatchedList(watched);
}

window.addEventListener('storage', event => {
  const id = changedWatch(event);
  if (!id || (!titles.has(id) && !episodes.has(id))) return;
  const intent = watchIntent(id);
  if (intent === null) return;
  const units = episodesByTitle.get(id)?.map(episode => episode.id) ?? [id];
  void Promise.all(units.map(unit => applyWatchIntent(unit, watchIntent(unit) ?? intent))).then(() => {
    updateWatchedUI();
    if (activeEvent) void renderEvidence();
    void refreshPath();
  }, console.error);
});

const pendingWatches = new Set<string>();

async function toggleWatched(id: string) {
  const units = episodesByTitle.get(id)?.map(episode => episode.id) ?? [id];
  if (units.some(unit => pendingWatches.has(unit))) return;
  for (const unit of units) pendingWatches.add(unit);
  const affected = new Set([id, ...units]);
  const buttonList = () => all<HTMLButtonElement>('[data-watch]').filter(button => affected.has(button.dataset.watch!));
  for (const button of buttonList()) button.disabled = true;

  try {
    startGraph();
    await initialWatchSync;
    const next = !units.every(unit => watchIntent(unit) ?? watched.has(unit));
    for (const unit of units) rememberWatch(unit, next);
    await Promise.all(units.map(unit => applyWatchIntent(unit, next)));
    updateWatchedUI();
    if (activeEvent) void renderEvidence();
    void refreshPath();
  } catch (error) {
    get('graph-status').textContent = 'Watch progress could not be saved. Reload and try again.';
    get<HTMLDetailsElement>('query-details').open = true;
    console.error(error);
  } finally {
    for (const unit of units) pendingWatches.delete(unit);
    for (const button of buttonList()) button.disabled = false;
  }
}

function runSearch() {
  const term = search.value.trim().toLowerCase();
  if (!term) {
    showPanel(activePanel, false);
    return;
  }

  for (const element of all('[data-panel]')) element.hidden = element.dataset.panel !== 'search-results';
  const match = (...pieces: string[]) => pieces.some(piece => piece.toLowerCase().includes(term));
  const eventResults = catalog.events.filter(event => match(currentEventName(event), titles.get(event.title)!.name))
    .map(event => ({ name: currentEventName(event), meta: titles.get(event.title)!.name, id: event.id, type: 'event-link' }));
  const characterResults = catalog.characters.filter(character => match(character.name, character.subtitle))
    .map(character => ({ name: character.name, meta: character.subtitle, id: character.id, type: 'character-result' }));
  const titleResults = catalog.titles.filter(title => match(title.name))
    .map(title => ({ name: title.name, meta: String(title.year), id: title.id, type: 'title-result' }));
  const groups = [['Events', eventResults], ['Characters', characterResults], ['Titles', titleResults]] as const;

  get('search-items').innerHTML = groups.filter(([, items]) => items.length).map(([name, items]) => `
    <section class="mb-4 rounded-lg border border-stone-200 bg-white px-4 py-2">
      <h3 class="my-2 text-xs font-semibold text-stone-600">${name}</h3>
      <ul class="divide-y divide-stone-200">${items.map(item => `<li><button type="button" data-${item.type}="${escape(item.id)}" class="flex min-h-11 w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 text-left text-sm font-semibold hover:text-amber-900">${escape(item.name)}<span class="text-xs font-normal text-stone-600">${escape(item.meta)}</span></button></li>`).join('')}</ul>
    </section>`).join('') || '<p class="text-sm text-stone-600">No results found.</p>';
  get('search-items').scrollTop = 0;
  requestAnimationFrame(fitCatalogLists);
}

document.addEventListener('click', event => {
  const target = (event.target as HTMLElement).closest<HTMLElement>('a,button');
  if (!target) return;
  const { nav, order, bridge, bridgeEvent, eventLink, watch, character, characterResult, titleResult } = target.dataset;

  if (nav) {
    event.preventDefault();
    showPanel(nav as Panel);
  } else if (order) {
    activeOrder = order;
    renderRows();
    get('timeline-scroll').scrollTop = 0;
    target.focus();
  } else if (bridge) {
    selectArc(bridge, bridgeEvent);
    if (bridgeEvent) storyDetails.open(target);
  } else if (eventLink) {
    selectEvent(eventLink, target);
  } else if (watch) {
    void toggleWatched(watch);
  } else if (character || characterResult) {
    if (characterResult) showPanel('characters');
    selectCharacter((character ?? characterResult)!, target);
  } else if (titleResult) {
    showPanel('watchlist');
    all('[data-title-row]').find(row => row.dataset.titleRow === titleResult)?.scrollIntoView({ block: 'center' });
  } else if (target.id === 'spoiler-toggle') {
    spoilers = !spoilers;
    savePreference(spoilerKey, spoilers);
    spoilerControls();
    renderRows();
    if (activeEvent) void renderEvidence();
    if (activeCharacter) void refreshCharacter(activeCharacter);
    if (search.value) runSearch();
  } else if (target.id === 'clear-search') {
    showPanel(activePanel, false);
    search.focus();
  }
});

get<HTMLSelectElement>('story-arc').addEventListener('change', event => {
  const id = (event.currentTarget as HTMLSelectElement).value;
  selectArc(id, arcs.get(id)?.steps[0].event);
});

get<HTMLFormElement>('search-form').addEventListener('submit', event => {
  event.preventDefault();
  runSearch();
});
search.addEventListener('input', runSearch);
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !(event.target instanceof HTMLInputElement)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape' && search.value) showPanel(activePanel, false);
});
window.addEventListener('hashchange', setPanelFromHash);
window.addEventListener('popstate', setPanelFromHash);
window.addEventListener('resize', fitCatalogLists);

setPanelFromHash();
spoilerControls();
updateWatchedUI();
get('query-text').textContent = `${pathQuery}\n\n${crossoverQuery}`;
const selection = readPreference<{ arc?: string; event?: string }>(selectionKey, {});
requestAnimationFrame(() => setTimeout(() => {
  if (selection.arc && arcs.has(selection.arc)) {
    const event = selection.event && events.get(selection.event);
    selectArc(selection.arc, event && event.arcs.includes(selection.arc) ? event.id : arcs.get(selection.arc)?.steps[0].event);
  } else void refreshPath();
}, 0));
