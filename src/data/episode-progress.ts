import type { Episode } from './catalog';

export function groupEpisodes(episodes: Episode[]) {
  const groups = new Map<string, Episode[]>();
  for (const episode of episodes) {
    const season = groups.get(episode.title) ?? [];
    season.push(episode);
    groups.set(episode.title, season);
  }
  return groups;
}

export function hasWatchedTitle(id: string, watched: ReadonlySet<string>, seasons: ReadonlyMap<string, Episode[]>) {
  const episodes = seasons.get(id);
  return episodes ? episodes.every(episode => watched.has(episode.id)) : watched.has(id);
}
