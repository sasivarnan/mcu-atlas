export const sources = {
  avengers: { label: 'Disney D23 · The Avengers and the Battle of New York', url: 'https://d23.com/lokis-mcu-origins-explained/' },
  endgame: { label: 'Disney D23 · Loki’s MCU origins', url: 'https://d23.com/lokis-mcu-origins-explained/' },
  loki: { label: 'Marvel Studios · Loki production brief', url: 'https://lumiere-a.akamaihd.net/v1/documents/loki_production_brief_6-1-21_e2911727.pdf#page=6' },
  loki2: { label: 'The Walt Disney Company · Loki, Season 2', url: 'https://thewaltdisneycompany.com/news/loki-premiere-disney-marvel-studios/' },
  fantastic: { label: 'Disney Movies · The Fantastic Four: First Steps', url: 'https://movies.disney.com/the-fantastic-four-first-steps' },
  cosmic: { label: 'The Walt Disney Company · First Steps cast interview', url: 'https://thewaltdisneycompany.com/news/fantastic-four-first-steps-cast/' },
  xmen: { label: '20th Century Studios · X-Men', url: 'https://www.20thcenturystudios.com/movies/x-men' },
  days: { label: '20th Century Studios · Days of Future Past', url: 'https://www.20thcenturystudios.com/movies/x-men-days-of-future-past' },
  doomsday: { label: 'Disney Movies · Avengers: Doomsday', url: 'https://movies.disney.com/avengers-doomsday' },
  civil: { label: 'Disney Movies · Captain America: Civil War', url: 'https://movies.disney.com/captain-america-civil-war' },
  infinity: { label: 'D23 · What to know before Endgame', url: 'https://d23.com/everything-you-need-to-know-before-seeing-marvel-studios-avengers-endgame/' },
  heist: { label: 'D23 · Sam and Bucky’s MCU origins', url: 'https://d23.com/the-falcon-and-the-winter-soldiers-mcu-origins-explained/' },
  widow: { label: 'Disney Movies · Black Widow', url: 'https://movies.disney.com/black-widow' },
  falcon: { label: 'Disney+ · The Falcon and The Winter Soldier', url: 'https://thewaltdisneycompany.com/news/new-trailer-debuts-for-the-falcon-and-the-winter-soldier/' },
  wakanda: { label: 'Marvel Studios · Wakanda Forever', url: 'https://thewaltdisneycompany.com/news/marvel-studios-debuts-black-panther-wakanda-forever-trailer/' },
  brave: { label: 'Disney · Brave New World cast interview', url: 'https://thewaltdisneycompany.com/news/captain-america-brave-new-world-cast/' },
  thunderbolts: { label: 'Disney Movies · Thunderbolts*', url: 'https://movies.disney.com/thunderbolts' },
  void: { label: 'Disney · Lewis Pullman on Thunderbolts*', url: 'https://thewaltdisneycompany.com/news/bob-thunderbolts-lewis-pullman/' },
  crossover: { label: 'The Walt Disney Company · Doomsday director interview', url: 'https://thewaltdisneycompany.com/news/russo-brothers-avengers-endgame-doomsday/' },
} as const;

export type SourceId = keyof typeof sources;
type Title = { id: string; name: string; year: number; releaseDate: string; format: string; status?: 'announced' };
type Character = { id: string; name: string; subtitle: string; initials: string; title: string; arcs: string[]; source: SourceId };
type Event = { id: string; name: string; era: string; order: number; title: string; location: string; scene: string; label: 'Shown on screen' | 'Officially announced'; detail: string; teaser?: string; spoiler?: boolean; arcs: string[]; characters: string[]; source: SourceId };
type Step = { title: string; short: string; event: string; reason: string };
export type Narrative = {
  from: string;
  to: string;
  note: string;
  status: 'Shown on screen' | 'Officially announced' | 'Editorial connection';
  source: SourceId;
};
type Arc = { id: string; name: string; description: string; steps: Step[] };

const titles: Title[] = [
  { id: 'xmen', name: 'X-Men', year: 2000, releaseDate: '2000-07-14', format: 'Film' },
  { id: 'avengers', name: 'The Avengers', year: 2012, releaseDate: '2012-05-04', format: 'Film' },
  { id: 'days', name: 'X-Men: Days of Future Past', year: 2014, releaseDate: '2014-05-23', format: 'Film' },
  { id: 'endgame', name: 'Avengers: Endgame', year: 2019, releaseDate: '2019-04-26', format: 'Film' },
  { id: 'loki1', name: 'Loki · Season 1', year: 2021, releaseDate: '2021-06-09', format: 'Series' },
  { id: 'loki2', name: 'Loki · Season 2', year: 2023, releaseDate: '2023-10-05', format: 'Series' },
  { id: 'first-steps', name: 'The Fantastic Four: First Steps', year: 2025, releaseDate: '2025-07-25', format: 'Film' },
  { id: 'civil-war', name: 'Captain America: Civil War', year: 2016, releaseDate: '2016-05-06', format: 'Film' },
  { id: 'infinity-war', name: 'Avengers: Infinity War', year: 2018, releaseDate: '2018-04-27', format: 'Film' },
  { id: 'black-widow', name: 'Black Widow', year: 2021, releaseDate: '2021-07-09', format: 'Film' },
  { id: 'falcon', name: 'The Falcon and The Winter Soldier', year: 2021, releaseDate: '2021-03-19', format: 'Series' },
  { id: 'wakanda', name: 'Black Panther: Wakanda Forever', year: 2022, releaseDate: '2022-11-11', format: 'Film' },
  { id: 'brave', name: 'Captain America: Brave New World', year: 2025, releaseDate: '2025-02-14', format: 'Film' },
  { id: 'thunderbolts', name: 'Thunderbolts*', year: 2025, releaseDate: '2025-05-02', format: 'Film' },
  { id: 'doomsday', name: 'Avengers: Doomsday', year: 2026, releaseDate: '2026-12-18', format: 'Film', status: 'announced' },
];

const characters: Character[] = [
  { id: 'loki', name: 'Loki', subtitle: '2012 variant', initials: 'L', title: 'loki1', arcs: ['loki'], source: 'loki' },
  { id: 'loki-original', name: 'Loki', subtitle: 'Main timeline', initials: 'L', title: 'avengers', arcs: ['loki', 'avengers'], source: 'avengers' },
  { id: 'mobius', name: 'Mobius', subtitle: 'Time Variance Authority', initials: 'M', title: 'loki1', arcs: ['loki'], source: 'loki' },
  { id: 'xavier', name: 'Charles Xavier', subtitle: 'Professor X', initials: 'CX', title: 'xmen', arcs: ['xmen'], source: 'xmen' },
  { id: 'magneto', name: 'Erik Lehnsherr', subtitle: 'Magneto', initials: 'EL', title: 'xmen', arcs: ['xmen'], source: 'xmen' },
  { id: 'wolverine', name: 'Logan', subtitle: 'Wolverine', initials: 'W', title: 'days', arcs: ['xmen'], source: 'days' },
  { id: 'reed', name: 'Reed Richards', subtitle: 'Mister Fantastic', initials: 'RR', title: 'first-steps', arcs: ['fantastic'], source: 'cosmic' },
  { id: 'sue', name: 'Sue Storm', subtitle: 'Invisible Woman', initials: 'SS', title: 'first-steps', arcs: ['fantastic'], source: 'cosmic' },
  { id: 'johnny', name: 'Johnny Storm', subtitle: 'Human Torch', initials: 'JS', title: 'first-steps', arcs: ['fantastic'], source: 'cosmic' },
  { id: 'ben', name: 'Ben Grimm', subtitle: 'The Thing', initials: 'BG', title: 'first-steps', arcs: ['fantastic'], source: 'cosmic' },
  { id: 'steve', name: 'Steve Rogers', subtitle: 'Captain America', initials: 'SR', title: 'civil-war', arcs: ['avengers'], source: 'civil' },
  { id: 'tony', name: 'Tony Stark', subtitle: 'Iron Man', initials: 'TS', title: 'civil-war', arcs: ['avengers'], source: 'civil' },
  { id: 'thanos', name: 'Thanos', subtitle: 'The Infinity Gauntlet', initials: 'T', title: 'infinity-war', arcs: ['avengers'], source: 'infinity' },
  { id: 'natasha', name: 'Natasha Romanoff', subtitle: 'Black Widow', initials: 'NR', title: 'black-widow', arcs: ['thunderbolts'], source: 'widow' },
  { id: 'yelena', name: 'Yelena Belova', subtitle: 'Black Widow', initials: 'YB', title: 'black-widow', arcs: ['thunderbolts'], source: 'widow' },
  { id: 'alexei', name: 'Alexei Shostakov', subtitle: 'Red Guardian', initials: 'AS', title: 'black-widow', arcs: ['thunderbolts'], source: 'widow' },
  { id: 'bucky', name: 'Bucky Barnes', subtitle: 'Winter Soldier', initials: 'BB', title: 'falcon', arcs: ['avengers', 'thunderbolts'], source: 'falcon' },
  { id: 'sam', name: 'Sam Wilson', subtitle: 'Falcon and Captain America', initials: 'SW', title: 'falcon', arcs: ['avengers'], source: 'falcon' },
  { id: 'walker', name: 'John Walker', subtitle: 'U.S. Agent', initials: 'JW', title: 'falcon', arcs: ['thunderbolts'], source: 'falcon' },
  { id: 'shuri', name: 'Shuri', subtitle: 'Wakanda', initials: 'S', title: 'wakanda', arcs: ['wakanda'], source: 'wakanda' },
  { id: 'namor', name: 'Namor', subtitle: 'Talokan', initials: 'N', title: 'wakanda', arcs: ['wakanda'], source: 'wakanda' },
  { id: 'mbaku', name: 'M’Baku', subtitle: 'Jabari', initials: 'M', title: 'wakanda', arcs: ['wakanda'], source: 'wakanda' },
  { id: 'bob', name: 'Bob Reynolds', subtitle: 'Thunderbolts*', initials: 'BR', title: 'thunderbolts', arcs: ['thunderbolts'], source: 'thunderbolts' },
];

const events: Event[] = [
  { id: 'new-york', name: 'Battle of New York', era: '2012', order: 20120, title: 'avengers', scene: 'New York finale', location: 'New York City', label: 'Shown on screen', detail: 'The Avengers unite in New York City to fight the invasion Loki brings through a portal.', arcs: ['loki', 'avengers'], characters: ['loki-original', 'steve', 'tony', 'natasha'], source: 'avengers' },
  { id: 'escape', name: 'Loki takes the Tesseract', era: '2012', order: 20121, title: 'endgame', scene: 'The New York time heist', location: '2012 branch', label: 'Shown on screen', detail: 'While the Avengers revisit 2012, Loki gets hold of the Tesseract and uses it to escape custody.', teaser: 'A detour during the Avengers’ New York time heist.', spoiler: true, arcs: ['loki'], characters: ['loki'], source: 'endgame' },
  { id: 'tva', name: 'The TVA intervenes', era: 'Outside time', order: 20122, title: 'loki1', scene: 'S1 E1 · Glorious Purpose', location: 'Time Variance Authority', label: 'Shown on screen', detail: 'After the 2012 variant escapes, the Time Variance Authority takes him into custody and brings him before its court.', teaser: 'The next chapter after the 2012 branch.', spoiler: true, arcs: ['loki'], characters: ['loki', 'mobius'], source: 'loki' },
  { id: 'tva-2', name: 'A changing TVA', era: 'Outside time', order: 20123, title: 'loki2', scene: 'Season 2 premise', location: 'Time Variance Authority', label: 'Shown on screen', detail: 'Loki and Mobius try to understand what is happening to the TVA and its timelines.', teaser: 'The TVA’s story continues in the second season.', spoiler: true, arcs: ['loki'], characters: ['loki', 'mobius'], source: 'loki2' },
  { id: 'fantastic-team', name: 'A family of four', era: '1960s setting', order: 19601, title: 'first-steps', scene: 'Opening premise', location: 'Retro-futurist Earth', label: 'Shown on screen', detail: 'Reed, Sue, Johnny and Ben are already established as the Fantastic Four when the film begins in a retro-futurist world.', arcs: ['fantastic'], characters: ['reed', 'sue', 'johnny', 'ben'], source: 'cosmic' },
  { id: 'galactus', name: 'Galactus approaches Earth', era: '1960s setting', order: 19602, title: 'first-steps', scene: 'Galactus and the Silver Surfer', location: 'Retro-futurist Earth', label: 'Shown on screen', detail: 'The Fantastic Four face Galactus, who threatens their Earth, and his herald, the Silver Surfer.', teaser: 'The team faces a threat to its world.', spoiler: true, arcs: ['fantastic'], characters: ['reed', 'sue', 'johnny', 'ben'], source: 'fantastic' },
  { id: 'rival-groups', name: 'Xavier and Magneto divide', era: 'Undated', order: 20000, title: 'xmen', scene: 'X-Men and the Brotherhood', location: 'Legacy X-Men continuity', label: 'Shown on screen', detail: 'Professor Xavier’s X-Men face Magneto and his Brotherhood as tensions between humans and mutants rise.', arcs: ['xmen'], characters: ['xavier', 'magneto'], source: 'xmen' },
  { id: 'wolverine-1973', name: 'Wolverine goes back in time', era: '1973', order: 19730, title: 'days', scene: 'The mission to the past', location: 'Legacy X-Men continuity', label: 'Shown on screen', detail: 'The X-Men send Wolverine to the past so he can work with younger versions of the team and change their future.', teaser: 'The X-Men attempt to change their future.', spoiler: true, arcs: ['xmen'], characters: ['xavier', 'magneto', 'wolverine'], source: 'days' },
  { id: 'crossover', name: 'Heroes from three universes', era: 'Announced', order: 99990, title: 'doomsday', scene: 'Studio announcement', location: 'Avengers: Doomsday', label: 'Officially announced', detail: 'The directors confirmed that the Avengers, Fantastic Four, X-Men, Wakandans, Talokan and Thunderbolts are among the teams coming together in the film.', arcs: ['fantastic', 'xmen', 'wakanda', 'thunderbolts'], characters: [], source: 'crossover' },
  { id: 'accords', name: 'The Avengers split', era: 'Post-Sokovia', order: 20160, title: 'civil-war', scene: 'The Avengers debate oversight', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'Pressure to oversee the Avengers splits the team. Steve Rogers and Tony Stark end up on opposing sides.', arcs: ['avengers'], characters: ['steve', 'tony'], source: 'civil' },
  { id: 'snap', name: 'Thanos snaps', era: 'Infinity War', order: 20180, title: 'infinity-war', scene: 'Battle of Wakanda finale', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'Thanos completes the Infinity Gauntlet and snaps away half of all life.', teaser: 'The Battle of Wakanda reaches its climax.', spoiler: true, arcs: ['avengers'], characters: ['thanos', 'steve', 'bucky'], source: 'infinity' },
  { id: 'time-heist', name: 'The Avengers plan the Time Heist', era: 'After the Snap', order: 20231, title: 'endgame', scene: 'The team plans to recover the Stones', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'The surviving Avengers plan to borrow the Infinity Stones from the past to undo what Thanos did.', teaser: 'The surviving Avengers decide on their next move.', spoiler: true, arcs: ['avengers', 'loki'], characters: ['steve', 'tony', 'natasha'], source: 'heist' },
  { id: 'widow-family', name: 'Natasha reunites with her family', era: 'After Civil War', order: 20161, title: 'black-widow', scene: 'Natasha reconnects with Yelena and Alexei', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'Natasha confronts her history as a spy and reunites with Yelena, Alexei and Melina.', arcs: ['thunderbolts'], characters: ['natasha', 'yelena', 'alexei'], source: 'widow' },
  { id: 'falcon-team', name: 'Sam Wilson and Bucky Barnes team up', era: 'After Endgame', order: 20240, title: 'falcon', scene: 'Series premise', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'Sam and Bucky work together following the events of Endgame. John Walker is part of the series’ story about the Captain America mantle.', arcs: ['avengers', 'thunderbolts'], characters: ['sam', 'bucky', 'walker'], source: 'falcon' },
  { id: 'talokan', name: 'Wakanda encounters Talokan', era: 'After Endgame', order: 20250, title: 'wakanda', scene: 'The conflict with Namor’s nation', location: 'Wakanda and Talokan', label: 'Shown on screen', detail: 'Shuri and the Wakandans face a threat from Talokan, an underwater nation led by Namor.', arcs: ['wakanda'], characters: ['shuri', 'mbaku', 'namor'], source: 'wakanda' },
  { id: 'brave-mantle', name: 'Sam takes on a new mission', era: 'After The Falcon and The Winter Soldier', order: 20260, title: 'brave', scene: 'Film premise', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'Sam Wilson takes on an international crisis as Captain America.', arcs: ['avengers'], characters: ['sam'], source: 'brave' },
  { id: 'thunderbolts-team', name: 'An unlikely team assembles', era: 'Multiverse Saga', order: 20270, title: 'thunderbolts', scene: 'The team comes together', location: 'Main MCU timeline', label: 'Shown on screen', detail: 'Yelena, Bucky, John Walker, Red Guardian and Ghost are brought together in an unconventional team-up.', arcs: ['thunderbolts'], characters: ['yelena', 'bucky', 'walker', 'alexei'], source: 'thunderbolts' },
  { id: 'void-emerges', name: 'The Void emerges', era: 'Multiverse Saga', order: 20271, title: 'thunderbolts', scene: 'Bob’s alter ego emerges', location: 'New York City', label: 'Shown on screen', detail: 'Bob’s alter ego, the Void, threatens the team and New York.', teaser: 'The team faces a threat in New York.', spoiler: true, arcs: ['thunderbolts'], characters: ['bob', 'yelena', 'bucky'], source: 'void' },
];

const arcs: Arc[] = [
  { id: 'loki', name: 'Loki and the TVA', description: 'How a detour in the Time Heist leads to the TVA.', steps: [
    { title: 'avengers', short: 'The Avengers', event: 'new-york', reason: 'See the original New York battle that the Time Heist later revisits.' },
    { title: 'endgame', short: 'Endgame', event: 'escape', reason: 'The Avengers return to 2012 during the Time Heist.' },
    { title: 'loki1', short: 'Loki S1', event: 'tva', reason: 'Follow the 2012 branch into the TVA.' },
    { title: 'loki2', short: 'Loki S2', event: 'tva-2', reason: 'Continue the TVA story from Season 1.' },
  ] },
  { id: 'fantastic', name: 'The Fantastic Four', description: 'Meet the team on its own Earth before the announced crossover.', steps: [
    { title: 'first-steps', short: 'First Steps', event: 'fantastic-team', reason: 'Meet the four heroes in their own world before the crossover.' },
    { title: 'doomsday', short: 'Doomsday', event: 'crossover', reason: 'The directors have confirmed the Fantastic Four for the crossover.' },
  ] },
  { id: 'xmen', name: 'The X-Men', description: 'Explore the legacy films behind the returning characters.', steps: [
    { title: 'xmen', short: 'X-Men', event: 'rival-groups', reason: 'Meet Xavier and Magneto in the first live-action team film.' },
    { title: 'days', short: 'Days of Future Past', event: 'wolverine-1973', reason: 'Follow how the legacy films connect two generations of X-Men.' },
    { title: 'doomsday', short: 'Doomsday', event: 'crossover', reason: 'The X-Men are among the teams officially announced for the crossover.' },
  ] },
  { id: 'avengers', name: 'The Avengers', description: 'Follow the team from Civil War through Sam Wilson’s Captain America.', steps: [
    { title: 'civil-war', short: 'Civil War', event: 'accords', reason: 'See the disagreement that splits the team.' },
    { title: 'infinity-war', short: 'Infinity War', event: 'snap', reason: 'Follow the Avengers when Thanos arrives.' },
    { title: 'endgame', short: 'Endgame', event: 'time-heist', reason: 'Continue the story after Infinity War.' },
    { title: 'falcon', short: 'Falcon & Winter Soldier', event: 'falcon-team', reason: 'Follow Sam and Bucky after Endgame.' },
    { title: 'brave', short: 'Brave New World', event: 'brave-mantle', reason: 'See Sam lead his own film as Captain America.' },
  ] },
  { id: 'thunderbolts', name: 'Thunderbolts', description: 'Trace the team back to Black Widow and The Falcon and The Winter Soldier.', steps: [
    { title: 'black-widow', short: 'Black Widow', event: 'widow-family', reason: 'Meet Yelena and Alexei before the new team forms.' },
    { title: 'falcon', short: 'Falcon & Winter Soldier', event: 'falcon-team', reason: 'Catch up with Bucky and John Walker.' },
    { title: 'thunderbolts', short: 'Thunderbolts*', event: 'thunderbolts-team', reason: 'See the returning characters come together.' },
    { title: 'doomsday', short: 'Doomsday', event: 'crossover', reason: 'Disney confirmed the Thunderbolts are part of the crossover.' },
  ] },
  { id: 'wakanda', name: 'Wakanda & Talokan', description: 'Follow Shuri and Namor into the announced crossover.', steps: [
    { title: 'wakanda', short: 'Wakanda Forever', event: 'talokan', reason: 'Meet Namor and see how his nation comes into conflict with Wakanda.' },
    { title: 'doomsday', short: 'Doomsday', event: 'crossover', reason: 'The studio has announced both nations for the crossover.' },
  ] },
];

const narratives: Narrative[] = [
  { from: 'new-york', to: 'escape', note: 'The Time Heist returns to the Battle of New York and creates a new opportunity for Loki.', status: 'Shown on screen', source: 'endgame' },
  { from: 'escape', to: 'tva', note: 'The TVA apprehends the Loki variant after his escape.', status: 'Shown on screen', source: 'loki' },
  { from: 'tva', to: 'tva-2', note: 'Season 2 continues Loki and Mobius’s story at the TVA.', status: 'Shown on screen', source: 'loki2' },
  { from: 'snap', to: 'time-heist', note: 'The Avengers plan the Time Heist to reverse Thanos’s Snap.', status: 'Shown on screen', source: 'heist' },
  { from: 'time-heist', to: 'escape', note: 'The New York leg of the Time Heist is where the alternate Loki escapes.', status: 'Shown on screen', source: 'endgame' },
  { from: 'time-heist', to: 'falcon-team', note: 'Sam and Bucky’s series takes place after Endgame.', status: 'Editorial connection', source: 'falcon' },
  { from: 'falcon-team', to: 'brave-mantle', note: 'Sam’s series explores the responsibility of the shield before his solo film.', status: 'Editorial connection', source: 'brave' },
  { from: 'widow-family', to: 'thunderbolts-team', note: 'Yelena and Alexei connect Black Widow to the later team-up.', status: 'Editorial connection', source: 'thunderbolts' },
  { from: 'thunderbolts-team', to: 'void-emerges', note: 'Bob’s alter ego threatens the newly assembled team.', status: 'Shown on screen', source: 'void' },
  { from: 'fantastic-team', to: 'crossover', note: 'Marvel has announced the Fantastic Four for the crossover.', status: 'Officially announced', source: 'crossover' },
  { from: 'rival-groups', to: 'crossover', note: 'Marvel has announced the X-Men. The exact continuity of the returning team is unconfirmed.', status: 'Officially announced', source: 'crossover' },
  { from: 'thunderbolts-team', to: 'crossover', note: 'Marvel has announced the Thunderbolts for the crossover.', status: 'Officially announced', source: 'crossover' },
  { from: 'talokan', to: 'crossover', note: 'The studio has named both Wakandans and Talokan in its description of the crossover.', status: 'Officially announced', source: 'crossover' },
];

export const catalog = { version: 2, sources, titles, characters, events, arcs, narratives };
export type Catalog = typeof catalog;
export type { Arc, Character, Event, Title };
