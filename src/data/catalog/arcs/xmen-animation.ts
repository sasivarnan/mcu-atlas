import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const xmenAnimation: ArcExpansion = {
  id: "xmen-animation", name: "X-Men ’97",
  description: "Continue the animated X-Men’s story in its own continuity, starting after the original series.",
  chapters: [
    {
      id: "xmen-97-1", title: "X-Men ’97 · Season 1", released: "2024-03-20",
      format: "Series", short: "X-Men ’97 S1", when: "Animated X-Men continuity", order: 19971,
      event: "The X-Men face a future without their founder", location: "Mutant communities and the Xavier Institute",
      summary: "The team has to decide how to move forward after losing Professor Xavier’s leadership.",
      cast: [credit("cyclops-animated", "Scott Summers", "Animated Cyclops"), credit("storm-animated", "Ororo Munroe", "Animated Storm"), credit("magneto-animated", "Erik Lehnsherr", "Animated Magneto"), credit("jean-animated", "Jean Grey", "Animated X-Men")],
      source: { label: "Marvel · X-Men ’97 · Season 1", url: "https://www.marvel.com/tv-shows/x-men-97/1" },
      episodeSource: { label: "TVmaze · X-Men '97 episode guide", url: "https://www.tvmaze.com/shows/58951/x-men-97/episodes" },
      episodes: [
        "To Me, My X-Men", "Mutant Liberation Begins", "Fire Made Flesh", "Motendo / Lifedeath - Part 1",
        "Remember It", "Lifedeath - Part 2", "Bright Eyes", "Tolerance is Extinction - Part 1",
        "Tolerance is Extinction - Part 2", "Tolerance is Extinction - Part 3",
      ],
    },
    {
      id: "xmen-97-2", title: "X-Men ’97 · Season 2", released: "2026-07-01",
      format: "Series", short: "X-Men ’97 S2", when: "Animated X-Men continuity", order: 19972,
      event: "The X-Men are scattered across history", location: "Multiple eras",
      summary: "Mutants try to find a way home after the team is separated across time.",
      cast: ["cyclops-animated", "storm-animated", "magneto-animated", "jean-animated"],
      source: { label: "Disney+ · X-Men ’97 · Season 2", url: "https://www.disneyplus.com/explore/articles/x-men-97-season-2" },
      episodeSource: { label: "TVmaze · X-Men '97 episode guide", url: "https://www.tvmaze.com/shows/58951/x-men-97/episodes" },
      episodes: [
        "Days of Past Future", "A Force to be Reckoned With", "Rise of Apocalypse – Part 1", "Rise of Apocalypse – Part 2",
        "Weapon X, Lies, and DVDs", "Danger.exe", "Strange Land, Savage Heart", "The Dead Man's Hand",
        "Survival of the Fittest",
      ],
    },
  ],
};
