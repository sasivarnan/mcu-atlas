export const mcuTimeline = [
  'eyes-wakanda', 'first-avenger', 'agent-carter-short', 'captain-marvel',
  'iron-man', 'iron-man-2', 'incredible-hulk', 'thor-hammer', 'thor', 'consultant',
  'avengers', 'item-47', 'dark-world', 'iron-man-3', 'all-hail-the-king', 'winter-soldier',
  'guardians', 'guardians-2', 'groot-1', 'groot-2', 'daredevil-1', 'jessica-1',
  'age-of-ultron', 'ant-man', 'daredevil-2', 'luke-cage-1', 'iron-fist-1', 'defenders',
  'civil-war', 'black-widow', 'black-panther', 'homecoming', 'punisher-1', 'doctor-strange',
  'jessica-2', 'luke-cage-2', 'iron-fist-2', 'daredevil-3', 'ragnarok', 'punisher-2', 'jessica-3',
  'ant-man-wasp', 'infinity-war', 'endgame', 'loki1', 'what-if-1', 'marvel-zombies',
  'wandavision', 'shang-chi', 'falcon', 'far-from-home', 'eternals', 'no-way-home',
  'multiverse-madness', 'hawkeye', 'moon-knight', 'wakanda', 'echo', 'she-hulk', 'ms-marvel',
  'love-thunder', 'ironheart', 'werewolf', 'guardians-holiday', 'quantumania', 'guardians-3',
  'secret-invasion', 'marvels', 'loki2', 'what-if-2', 'deadpool-wolverine', 'agatha', 'what-if-3',
  'born-again-1', 'brave', 'thunderbolts', 'first-steps', 'wonder-man', 'born-again-2',
  'punisher-one-last-kill', 'visionquest',
] as const;

export const additionalMcuReleases = ['brand-new-day', 'endgame-encore', 'brand-new-day-extended'] as const;
export const announcedMcuFilms = ['doomsday', 'secret-wars'] as const;
import type { Event } from './types.ts';


const storyRanks = new Map<string, number>([...mcuTimeline, 'brand-new-day'].map((title, index) => [title, index]));
storyRanks.set('endgame-encore', storyRanks.get('endgame')! + 0.5);
storyRanks.set('brand-new-day-extended', storyRanks.get('brand-new-day')! + 0.5);
const announced = new Set<string>(announcedMcuFilms);

function storyRank(event: Event) {
  if (event.id === 'escape') return storyRanks.get('avengers')! + 0.5;
  return storyRanks.get(event.title) ?? (announced.has(event.title) ? storyRanks.size + 1 : storyRanks.size);
}

export function compareStoryEvents(first: Event, second: Event) {
  return storyRank(first) - storyRank(second) || first.order - second.order || first.name.localeCompare(second.name);
}
