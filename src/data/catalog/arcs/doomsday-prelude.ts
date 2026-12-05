import type { ArcExpansion } from '../arc.ts';
import type { Event, Narrative } from '../types.ts';

export const preludeSources = {
  brandNewDayCredits: {
    label: 'Entertainment Weekly · Brand New Day extended-cut credits',
    url: 'https://ew.com/avengers-doomsday-x-men-post-credits-scenes-spider-man-brand-new-day-extended-cut-12295922',
  },
  visionQuestCredits: {
    label: 'GamesRadar+ · VisionQuest finale credits',
    url: 'https://www.gamesradar.com/entertainment/marvel-tv-shows/visionquest-finale-wanda-doctor-doom/',
  },
};

export const doomsdayPrelude: ArcExpansion = {
  id: 'doomsday-prelude',
  name: 'The Road to Doomsday',
  description: 'Follow the released bonus scenes and credits that set up Avengers: Doomsday.',
  sharedSteps: [
    { title: 'endgame-encore', short: 'Endgame: Encore', event: 'endgame-encore-opening', reason: 'Watch the bonus footage in the 2026 cut.' },
    { title: 'visionquest', short: 'VisionQuest', event: 'vision-edinburgh', reason: 'Stay through the credits of the finale, “Forever.”' },
    { title: 'doomsday', short: 'Doomsday', event: 'crossover', reason: 'See the announced theatrical crossover after the setup.' },
  ],
  chapters: [{
    id: 'brand-new-day-extended', title: 'Spider-Man: Brand New Day · Extended Cut', released: '2026-12-04',
    format: 'Edition', short: 'Brand New Day Extended Cut', when: 'Doomsday prelude', order: 20289,
    event: 'The extended cut adds new credits scenes', location: 'New York City',
    summary: 'The December theatrical cut adds footage and new credits scenes. It has a separate watch entry from the July cut.',
    reason: 'Stay through the credits in the December theatrical cut.',
    cast: ['peter'], source: preludeSources.brandNewDayCredits,
  }],
  watchOrder: ['endgame-encore', 'visionquest', 'brand-new-day-extended', 'doomsday'],
};

const creditsScenes: Omit<Event, 'era' | 'spoiler' | 'arcs'>[] = [
  {
    id: 'doom-takes-banner', title: 'endgame-encore', order: 20232, name: 'Doctor Doom takes Bruce Banner',
    scene: 'Encore bonus footage · Banner encounter', location: 'Undisclosed',
    detail: 'Doctor Doom comes for Bruce Banner in the bonus footage. The scene leaves Doom’s purpose unanswered.',
    teaser: 'An encounter in the Encore bonus footage.', characters: ['doom', 'banner'], label: 'Shown on screen', source: 'crossover',
  },
  {
    id: 'tva-watches-incursions', title: 'endgame-encore', order: 20233, name: 'The TVA watches a chain of incursions',
    scene: 'Encore bonus footage · TVA', location: 'Time Variance Authority',
    detail: 'Mobius, Casey, and Ouroboros watch concurrent incursions destroy timelines. This scene leaves the cause open.',
    teaser: 'An update from the TVA in the Encore footage.', characters: ['mobius', 'casey', 'ouroboros'], label: 'Shown on screen', source: 'crossover',
  },
  {
    id: 'doom-awakens-wanda', title: 'visionquest', episode: 'visionquest-e8', order: 20281, name: 'Doctor Doom awakens Wanda at Wundagore',
    scene: 'S1 E8 · Forever · Post-credits scene', location: 'Ruins of Mount Wundagore',
    detail: 'Doom lifts rubble where Wundagore fell and calls on Wanda Maximoff to awaken. The scene leaves her next move open.',
    teaser: 'The VisionQuest finale includes a scene after the credits.', characters: ['doom', 'wanda'], label: 'Shown on screen', source: 'visionQuestCredits',
  },
  {
    id: 'strange-reports-carol-taken', title: 'brand-new-day-extended', order: 20290, name: 'Strange says Doom took Captain Marvel',
    scene: 'Extended cut · Doctor Strange post-credits scene', location: 'Reported at the Sanctum Sanctorum',
    detail: 'Stephen Strange tells Wong that Doom took Carol Danvers. The scene presents Carol’s capture through Strange’s account.',
    teaser: 'A conversation in the extended-cut credits.', characters: ['strange', 'wong', 'doom', 'carol'], label: 'Reported in dialogue', source: 'brandNewDayCredits',
  },
  {
    id: 'doom-attacks-strange', title: 'brand-new-day-extended', order: 20291, name: 'Doom pursues Doctor Strange to the Sanctum',
    scene: 'Extended cut · Doctor Strange post-credits scene', location: 'Sanctum Sanctorum, New York City',
    detail: 'Strange escapes through a mirror and warns Wong. A green portal breaches the Sanctum and an attack begins as the scene cuts away, leaving Strange’s fate unresolved.',
    teaser: 'An encounter in the extended-cut credits.', characters: ['strange', 'wong', 'doom'], label: 'Shown on screen', source: 'brandNewDayCredits',
  },
];

export const doomsdayPreludeEvents: Event[] = creditsScenes.map(scene => ({
  ...scene, era: 'Doomsday prelude', spoiler: true, arcs: [doomsdayPrelude.id],
}));

export const doomsdayPreludeConnections: Narrative[] = [
  { from: 'doom-takes-banner', to: 'strange-reports-carol-taken', note: 'Strange’s account links Banner’s encounter to other people Doom has targeted.', status: 'Reported in dialogue', source: 'brandNewDayCredits' },
  { from: 'strange-reports-carol-taken', to: 'doom-attacks-strange', note: 'Doom attacks at the Sanctum after Strange tells Wong what he has learned.', status: 'Shown on screen', source: 'brandNewDayCredits' },
  { from: 'doom-awakens-wanda', to: 'crossover', note: 'The VisionQuest credits scene sets up the announced Avengers crossover.', status: 'Editorial connection', source: 'visionQuestCredits' },
  { from: 'doom-attacks-strange', to: 'crossover', note: 'The extended-cut credits scene sets up the announced Avengers crossover.', status: 'Editorial connection', source: 'brandNewDayCredits' },
  { from: 'tva-watches-incursions', to: 'crossover', note: 'Disney included the TVA footage as a preview of the threats facing the next Avengers film.', status: 'Editorial connection', source: 'crossover' },
];
