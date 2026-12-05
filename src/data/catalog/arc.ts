import type { Source, Step, Title } from './types.ts';

export type CharacterCredit = string | { id: string; name: string; role: string };

export type Chapter = {
  id: string;
  title: string;
  released: string;
  format?: Title['format'];
  announced?: true;
  source: Source;
  short: string;
  event: string;
  summary: string;
  when: string;
  order: number;
  location: string;
  cast: CharacterCredit[];
  episodes?: string[];
  episodeSource?: Source;
  reason?: string;
};

export type ArcExpansion = {
  id: string;
  name: string;
  description: string;
  chapters: Chapter[];
  sharedSteps?: Step[];
  watchOrder?: string[];
};

export function credit(id: string, name: string, role: string): CharacterCredit {
  return { id, name, role };
}
