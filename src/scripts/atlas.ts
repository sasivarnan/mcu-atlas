import { catalog } from '../data/catalog';
import { compareStoryEvents } from '../data/catalog/coverage';
import { groupEpisodes, hasWatchedTitle } from '../data/episode-progress';
import { bindDetailDialog } from './detail-dialog';
import { createGraphClient } from './graph-client';
import { changedWatch, readPreference, rememberWatch, savePreference, saveWatchedList, catalogWatchList, watchIntent } from './watch-state';
import type { Character, Event } from '../data/catalog';
import { pathQuery } from './queries';
import type { CharacterEvidence, EventEvidence, StoryStop } from './queries';

type Panel = 'timeline' | 'characters' | 'watchlist';
type GraphRequest = Record<string, unknown>;
type SheetView = { kind: 'order' } | { kind: 'character' | 'event'; id: string };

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
const quickTourButton = get<HTMLButtonElement>('open-quick-tour');
const timelineOrder = get<HTMLSelectElement>('timeline-order');
const catalogScrollRegions = all('[data-catalog-scroll]');
const storyDetails = bindDetailDialog('atlas-details');
const sheetHeading = get('atlas-details-title');
const sheetBody = storyDetails.dialog.querySelector<HTMLElement>('[data-detail-body]')!;
const watchOrder = get('watch-order-panel');
const evidencePanel = get('evidence-content');
const sheetBack = get<HTMLButtonElement>('atlas-sheet-back');
const arcSelect = get<HTMLSelectElement>('story-arc');
const spoilerKey = 'continuity:spoilers';
const selectionKey = 'continuity:selection';

const watched = catalogWatchList(titles.keys(), catalog.episodes);
let spoilers = readPreference<boolean>(spoilerKey, true) !== false;
let activeArc = catalog.arcs[0].id;
let activeEvent: string | undefined = catalog.events[0].id;
let sheetView: SheetView | undefined;
let sheetReturn: { view: SheetView; scrollTop: number; event: string; fromReason: boolean } | undefined;
let activePanel: Panel = 'timeline';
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
    void refreshSheetEvidence();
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
  const storyOrder = timelineOrder.value === 'story';
  const rows = all<HTMLLIElement>('#timeline-rows [data-row]');
  const orderedRows = [...rows].sort((a, b) => {
    const first = events.get(a.dataset.row!)!;
    const second = events.get(b.dataset.row!)!;
    return storyOrder ? compareStoryEvents(first, second)
      : titles.get(first.title)!.releaseDate.localeCompare(titles.get(second.title)!.releaseDate) || first.order - second.order;
  });

  get('order-label').textContent = storyOrder ? 'Story era' : 'Released';
  for (const row of rows) {
    const event = events.get(row.dataset.row!)!;
    row.querySelector('[data-era]')!.textContent = storyOrder ? event.era : String(titles.get(event.title)!.year);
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

function renderPath(stops: { title: string; event: string }[]) {
  const list = get('story-path');
  const focusedEvent = list.contains(document.activeElement) && (document.activeElement as HTMLElement).dataset.eventLink;
  list.innerHTML = stops.map(step => {
    const title = titles.get(step.title)!;
    const status = title.status ? 'Announced' : hasWatchedTitle(title.id, watched, episodesByTitle) ? 'Watched' : '';
    return `<li>
      <button type="button" class="flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-1.5 text-left text-sm font-semibold hover:bg-stone-50" data-event-link="${escape(step.event)}">
        <span class="min-w-0 flex-1">${escape(title.name)}</span>
        ${status ? `<span class="shrink-0 text-xs font-medium text-stone-600">${status}</span>` : ''}
        <span class="text-stone-500" aria-hidden="true">›</span>
      </button>
    </li>`;
  }).join('');
  if (focusedEvent) findSheetEvent(focusedEvent)?.focus({ preventScroll: true });
}

function renderRecommendation() {
  const arc = arcs.get(activeArc)!;
  const steps = activeStops ?? arc.steps;
  const next = steps.find(step => !titles.get(step.title)?.status && !hasWatchedTitle(step.title, watched, episodesByTitle));
  const episode = next && episodesByTitle.get(next.title)?.find(episode => !watched.has(episode.id));
  const episodeText = episode ? `Episode ${episode.number} · ${episode.name}` : '';
  const name = next ? titles.get(next.title)!.name : 'You’re caught up.';
  const cardEpisode = get('watch-next-episode');
  get('watch-next-arc').textContent = arc.name;
  get('watch-next-title').textContent = name;
  cardEpisode.textContent = episodeText;
  cardEpisode.hidden = !episode;
  fitCatalogLists();

  const recommendation = get('watch-order-recommendation');
  const mark = get<HTMLButtonElement>('watch-order-mark');
  if (!next) {
    if (recommendation.contains(document.activeElement)) arcSelect.focus({ preventScroll: true });
    recommendation.hidden = true;
    delete mark.dataset.watch;
    return;
  }
  recommendation.hidden = false;
  get('watch-order-next-label').textContent = episode ? `${name} · E${episode.number}` : name;
  mark.dataset.watch = episode?.id ?? next.title;
  mark.disabled = pendingWatches.has(mark.dataset.watch);
  mark.setAttribute('aria-label', `Mark watched: ${episode ? `${name}, episode ${episode.number}` : name}`);
  mark.setAttribute('aria-pressed', 'false');
  mark.textContent = 'Mark watched';
  get('watch-reason-text').textContent = next.reason;
  get('watch-reason-source').dataset.eventLink = next.event;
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

async function refreshPath() {
  const request = ++pathRequest;
  try {
    const { stops } = await queryGraph<{ stops: StoryStop[] }>({ type: 'path', arc: activeArc });
    if (request !== pathRequest) return;
    if (!stops.length) throw new Error('No story path found');
    activeStops = stops;
    renderPath(stops);
    renderRecommendation();
  } catch (error) {
    if (request !== pathRequest) return;
    get('graph-status').textContent = 'Live watch order could not load.';
    console.error(error);
  }
}

function selectArc(id: string) {
  const arc = arcs.get(id);
  if (!arc) return;

  activeArc = id;
  savePreference(selectionKey, { arc: activeArc, event: activeEvent });
  activeStops = undefined;
  arcSelect.value = id;
  renderPath(arc.steps);
  renderRecommendation();
  void refreshPath();
}

function findSheetEvent(id: string) {
  const list = sheetView?.kind === 'order' ? get('story-path') : evidencePanel;
  return [...list.querySelectorAll<HTMLButtonElement>('[data-event-link]')]
    .find(button => button.dataset.eventLink === id);
}

function showSheet(view: SheetView, trigger?: HTMLElement) {
  sheetView = view;
  watchOrder.hidden = view.kind !== 'order';
  evidencePanel.hidden = view.kind === 'order';
  sheetBack.hidden = !sheetReturn;
  sheetBack.textContent = sheetReturn?.view.kind === 'character' ? 'Back to character' : 'Back to watch order';
  get('sheet-feedback').hidden = true;
  for (const button of all('[data-character]')) {
    button.setAttribute('aria-pressed', String(view.kind === 'character' && button.dataset.character === view.id));
  }
  if (view.kind === 'order') {
    ++evidenceRequest;
    sheetHeading.textContent = 'Watch order';
  } else {
    void refreshSheetEvidence();
  }
  storyDetails.open(trigger);
  sheetBody.scrollTop = 0;
  sheetHeading.focus({ preventScroll: true });
}

function selectEvent(id: string, trigger: HTMLElement) {
  if (!events.has(id)) return;
  if (trigger.closest('#timeline-rows')) {
    activeEvent = id;
    renderRows();
    savePreference(selectionKey, { arc: activeArc, event: activeEvent });
  }
  if (storyDetails.dialog.open && sheetView && sheetView.kind !== 'event') {
    sheetReturn = { view: sheetView, scrollTop: sheetBody.scrollTop, event: id, fromReason: trigger.id === 'watch-reason-source' };
  }
  showSheet({ kind: 'event', id }, trigger);
}

function returnInSheet() {
  const previous = sheetReturn;
  if (!previous) return;
  sheetReturn = undefined;
  showSheet(previous.view);
  const target = previous.fromReason ? get('watch-reason-trigger') : findSheetEvent(previous.event);
  target?.focus({ preventScroll: true });
  sheetBody.scrollTop = previous.scrollTop;
}

function linkSource(label: string, url: string) {
  return `<a class="mt-1 inline-flex min-h-9 items-center text-sm font-semibold text-amber-900 underline underline-offset-4" href="${href(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} <svg aria-hidden="true" class="ml-1 size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M7 7h10v10"/></svg></a>`;
}

function showEventEvidence(event: Event, evidence?: EventEvidence) {
  const title = titles.get(event.title)!;
  const source = catalog.sources[event.source];
  const hidden = isHidden(event);
  const expanded = evidencePanel.dataset.entry === event.id && evidencePanel.querySelector('details')?.open;
  sheetHeading.textContent = hidden ? currentEventName(event) : (evidence?.name ?? event.name);
  showEvidenceContent(event.id, `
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
      </details>`}`);
}

function showEvidenceContent(id: string, markup: string) {
  const focused = document.activeElement as HTMLElement | null;
  const event = evidencePanel.contains(focused) ? focused?.dataset.eventLink : undefined;
  const focusInPanel = evidencePanel.contains(focused);
  const sameEntry = evidencePanel.dataset.entry === id;
  const scrollTop = sheetBody.scrollTop;
  evidencePanel.dataset.entry = id;
  evidencePanel.innerHTML = markup;
  if (event) findSheetEvent(event)?.focus({ preventScroll: true });
  else if (focusInPanel && focused?.tagName === 'SUMMARY') evidencePanel.querySelector<HTMLElement>('summary')?.focus({ preventScroll: true });
  else if (focusInPanel) sheetHeading.focus({ preventScroll: true });
  if (sameEntry) sheetBody.scrollTop = scrollTop;
}

function showCharacterEvidence(character: Character, evidence?: CharacterEvidence) {
  const source = catalog.sources[character.source];
  const related = evidence?.events.flatMap(id => {
    const event = events.get(id);
    return event ? [event] : [];
  }) ?? catalog.events.filter(event => event.characters.includes(character.id));
  sheetHeading.textContent = character.name;
  showEvidenceContent(character.id, `
    <p class="text-sm text-stone-600">${escape(character.subtitle)}</p>
    ${linkSource(evidence?.sourceLabel ?? source.label, evidence?.sourceUrl ?? source.url)}
    ${related.length ? `<section class="mt-4 border-t border-stone-200 pt-3" aria-labelledby="related-events-title">
      <h3 id="related-events-title" class="text-sm font-bold">Related events</h3>
      <ul class="divide-y divide-stone-200">
        ${related.sort(compareStoryEvents).map(event => `<li><button type="button" data-event-link="${escape(event.id)}" class="flex min-h-11 w-full items-center justify-between gap-2 text-left text-sm font-semibold text-stone-700 hover:text-amber-900">${escape(currentEventName(event))}<span aria-hidden="true">›</span></button></li>`).join('')}
      </ul>
    </section>` : ''}`);
}

async function refreshSheetEvidence() {
  const view = sheetView;
  if (!view || view.kind === 'order') return;
  const request = ++evidenceRequest;
  try {
    if (view.kind === 'event') {
      const event = events.get(view.id)!;
      showEventEvidence(event);
      if (isHidden(event)) return;
      const result = await queryGraph<EventEvidence>({ type: 'event', id: event.id });
      if (request === evidenceRequest) showEventEvidence(event, result);
    } else {
      const character = characters.get(view.id)!;
      showCharacterEvidence(character);
      const result = await queryGraph<CharacterEvidence>({ type: 'character', id: character.id });
      if (request === evidenceRequest) showCharacterEvidence(character, result);
    }
  } catch { return; }
}

function selectCharacter(id: string, trigger: HTMLElement) {
  if (characters.has(id)) showSheet({ kind: 'character', id }, trigger);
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
    renderRecommendation();
    void refreshSheetEvidence();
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
  get('watch-feedback').hidden = true;
  get('sheet-feedback').hidden = true;

  try {
    startGraph();
    await initialWatchSync;
    const next = !units.every(unit => watchIntent(unit) ?? watched.has(unit));
    for (const unit of units) rememberWatch(unit, next);
    await Promise.all(units.map(unit => applyWatchIntent(unit, next)));
    updateWatchedUI();
    renderRecommendation();
    void refreshSheetEvidence();
    void refreshPath();
  } catch (error) {
    const feedback = get(storyDetails.dialog.open ? 'sheet-feedback' : 'watch-feedback');
    feedback.textContent = 'Watch progress could not be saved. Try again.';
    feedback.hidden = false;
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
  const { nav, eventLink, watch, character, characterResult, titleResult } = target.dataset;

  if (nav) {
    event.preventDefault();
    showPanel(nav as Panel);
  } else if (target.id === 'open-watch-order') {
    showSheet({ kind: 'order' }, target);
  } else if (target === sheetBack) {
    returnInSheet();
  } else if (eventLink) {
    selectEvent(eventLink, target);
  } else if (watch) {
    void toggleWatched(watch);
  } else if (character || characterResult) {
    selectCharacter((character ?? characterResult)!, target);
  } else if (titleResult) {
    showPanel('watchlist');
    all('[data-title-row]').find(row => row.dataset.titleRow === titleResult)?.scrollIntoView({ block: 'center' });
  } else if (target.id === 'spoiler-toggle') {
    spoilers = !spoilers;
    savePreference(spoilerKey, spoilers);
    spoilerControls();
    renderRows();
    void refreshSheetEvidence();
    if (search.value) runSearch();
  } else if (target.id === 'clear-search') {
    showPanel(activePanel, false);
    search.focus();
  }
});

timelineOrder.addEventListener('change', () => {
  renderRows();
  get('timeline-scroll').scrollTop = 0;
});
arcSelect.addEventListener('change', () => selectArc(arcSelect.value));
storyDetails.dialog.addEventListener('close', () => {
  sheetView = undefined;
  sheetReturn = undefined;
  ++evidenceRequest;
  for (const button of all('[data-character][aria-pressed="true"]')) button.setAttribute('aria-pressed', 'false');
});

get<HTMLFormElement>('search-form').addEventListener('submit', event => {
  event.preventDefault();
  runSearch();
});
search.addEventListener('input', runSearch);
quickTourButton.addEventListener('click', async () => {
  if (quickTourButton.ariaBusy === 'true' || quickTourButton.ariaExpanded === 'true') return;
  const status = get('quick-tour-status');
  status.hidden = true;
  quickTourButton.ariaBusy = 'true';
  try {
    const { startQuickTour } = await import('./quick-tour');
    if (!storyDetails.dialog.open) startQuickTour(quickTourButton);
  } catch (error) {
    quickTourButton.ariaExpanded = 'false';
    status.hidden = false;
    status.textContent = 'The tour couldn’t load. Try again.';
    console.error(error);
  } finally {
    quickTourButton.removeAttribute('aria-busy');
  }
});
document.addEventListener('keydown', event => {
  if (storyDetails.dialog.open || quickTourButton.ariaExpanded === 'true') return;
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
const selection = readPreference<{ arc?: string; event?: string }>(selectionKey, {});
if (selection.arc && arcs.has(selection.arc)) activeArc = selection.arc;
if (selection.event && events.has(selection.event)) activeEvent = selection.event;
arcSelect.value = activeArc;
updateWatchedUI();
renderPath(arcs.get(activeArc)!.steps);
renderRecommendation();
get('query-text').textContent = pathQuery;
configureWatchReason();
requestAnimationFrame(() => setTimeout(() => void refreshPath(), 0));
