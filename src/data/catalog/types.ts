export type SourceId = string;
export type Title = { id: string; name: string; year: number; releaseDate: string; format: string; source?: SourceId; status?: 'announced' };
export type Episode = { id: string; title: string; number: number; name: string; source: SourceId };
export type Character = { id: string; name: string; subtitle: string; initials: string; title: string; arcs: string[]; source: SourceId };
export type StoryLabel = 'Shown on screen' | 'Reported in dialogue' | 'Officially announced';
export type Event = { id: string; episode?: string; name: string; era: string; order: number; title: string; location: string; scene: string; label: StoryLabel; detail: string; teaser?: string; spoiler?: boolean; arcs: string[]; characters: string[]; source: SourceId };
export type Step = { title: string; short: string; event: string; reason: string };
export type Narrative = {
  from: string;
  to: string;
  note: string;
  status: StoryLabel | 'Editorial connection';
  source: SourceId;
};
export type Arc = { id: string; name: string; description: string; steps: Step[] };

export type Source = { label: string; url: string };
