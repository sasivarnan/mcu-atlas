import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const ironFist: ArcExpansion = {
  id: "iron-fist", name: "Iron Fist and K’un-Lun",
  description: "Follow Danny Rand and Colleen Wing through the conflict over the Iron Fist.",
  chapters: [
    {
      id: "iron-fist-1", title: "Iron Fist · Season 1", released: "2017-03-17",
      format: "Series", short: "Iron Fist S1", when: "Before The Defenders", order: 20157,
      event: "Danny Rand returns to New York", location: "New York City",
      summary: "Danny returns after years away and tries to reclaim his family’s company while confronting the Hand.",
      cast: [credit("danny", "Danny Rand", "Iron Fist"), credit("colleen", "Colleen Wing", "Martial arts teacher"), credit("ward", "Ward Meachum", "Rand executive"), credit("joy", "Joy Meachum", "Rand executive")],
      source: { label: "Marvel · Iron Fist · Season 1", url: "https://www.marvel.com/tv-shows/iron-fist/1" },
      episodeSource: { label: "TVmaze · Marvel's Iron Fist episode guide", url: "https://www.tvmaze.com/shows/2175/marvels-iron-fist/episodes" },
      episodes: [
        "Snow Gives Way", "Shadow Hawk Takes Flight", "Rolling Thunder Cannon Punch", "Eight Diagram Dragon Palm",
        "Under Leaf Pluck Lotus", "Immortal Emerges from Cave", "Felling Tree with Roots", "The Blessing of Many Fractures",
        "The Mistress of All Agonies", "Black Tiger Steals Heart", "Lead Horse Back to Stable", "Bar the Big Boss",
        "Dragon Plays with Fire",
      ],
    },
    {
      id: "iron-fist-2", title: "Iron Fist · Season 2", released: "2018-09-07",
      format: "Series", short: "Iron Fist S2", when: "After The Defenders", order: 20171,
      event: "Danny’s old rival challenges his claim to the Iron Fist", location: "New York City",
      summary: "Danny and Colleen try to protect their neighborhood as Davos challenges Danny over the power of the Iron Fist.",
      cast: ["danny", "colleen", "misty", credit("davos", "Davos", "Danny’s rival from K’un-Lun"), credit("typhoid-mary", "Mary Walker", "Mercenary")],
      source: { label: "Marvel · Iron Fist · Season 2", url: "https://www.marvel.com/tv-shows/iron-fist/2" },
      episodeSource: { label: "TVmaze · Marvel's Iron Fist episode guide", url: "https://www.tvmaze.com/shows/2175/marvels-iron-fist/episodes" },
      episodes: [
        "The Fury of Iron Fist", "The City's Not for Burning", "This Deadly Secret...", "Target: Iron Fist",
        "Heart of the Dragon", "The Dragon Dies at Dawn", "Morning of the Mindstorm", "Citadel on the Edge of Vengeance",
        "War Without End", "A Duel of Iron",
      ],
    },
  ],
};
