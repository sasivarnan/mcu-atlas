const cacheKey = 'continuity:watched';
const titlePrefix = 'continuity:watched:';

export function readPreference<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
  } catch {
    return fallback;
  }
}

export function savePreference(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

export function watchIntent(id: string) {
  return readPreference<boolean | null>(titlePrefix + id, null);
}

export function rememberWatch(id: string, watched: boolean) {
  savePreference(titlePrefix + id, watched);
}

export function watchedList(known: Iterable<string>, fallback = readPreference<unknown>(cacheKey, [])) {
  const set = new Set<string>(Array.isArray(fallback) ? fallback.filter(id => typeof id === 'string') : []);
  return new Set([...known].filter(id => watchIntent(id) ?? set.has(id)));
}

export function saveWatchedList(watched: ReadonlySet<string>) {
  savePreference(cacheKey, [...watched]);
}

export function changedWatch(event: StorageEvent) {
  return event.key?.startsWith(titlePrefix) ? event.key.slice(titlePrefix.length) : null;
}

export function catalogWatchList(
  titleIds: Iterable<string>,
  episodes: { id: string; title: string }[],
  fallback = readPreference<unknown>(cacheKey, []),
) {
  const titles = watchedList(titleIds, fallback);
  const stored = watchedList(episodes.map(episode => episode.id), fallback);
  const episodesWatched = episodes.filter(episode =>
    watchIntent(episode.id) ?? (stored.has(episode.id) || titles.has(episode.title)));
  for (const episode of episodes) titles.delete(episode.title);
  return new Set([...titles, ...episodesWatched.map(episode => episode.id)]);
}
