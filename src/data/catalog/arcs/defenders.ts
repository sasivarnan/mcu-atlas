import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const defenders: ArcExpansion = {
  id: "defenders", name: "The Defenders",
  description: "See the street-level heroes come together against the Hand.",
  sharedSteps: [
    { title: "daredevil-1", short: "Daredevil S1", event: "daredevil-1-opening", reason: "Meet Matt Murdock in Hell’s Kitchen." },
    { title: "jessica-1", short: "Jessica Jones S1", event: "jessica-1-opening", reason: "Meet Jessica and Luke before the team forms." },
    { title: "daredevil-2", short: "Daredevil S2", event: "daredevil-2-opening", reason: "Continue Matt and Elektra’s story." },
    { title: "luke-cage-1", short: "Luke Cage S1", event: "luke-cage-1-opening", reason: "Follow Luke Cage in Harlem." },
    { title: "iron-fist-1", short: "Iron Fist S1", event: "iron-fist-1-opening", reason: "Meet Danny Rand before the confrontation with the Hand." },
  ],
  watchOrder: ["daredevil-1", "jessica-1", "daredevil-2", "luke-cage-1", "iron-fist-1", "defenders"],
  chapters: [
    {
      id: "defenders", title: "The Defenders", released: "2017-08-18",
      format: "Series", short: "The Defenders", when: "Before Civil War", order: 20158,
      event: "Four New York heroes confront the Hand", location: "New York City",
      summary: "Matt, Jessica, Luke, and Danny are brought together by cases that point to the same threat beneath New York.",
      cast: ["matt", "jessica", "luke", "danny", "elektra", "colleen", credit("alexandra", "Alexandra Reid", "Leader of the Hand")],
      source: { label: "Marvel · The Defenders", url: "https://www.marvel.com/tv-shows/the-defenders/1" },
      episodeSource: { label: "TVmaze · Marvel's The Defenders episode guide", url: "https://www.tvmaze.com/shows/2176/marvels-the-defenders/episodes" },
      episodes: [
        "The H Word", "Mean Right Hook", "Worst Behavior", "Royal Dragon",
        "Take Shelter", "Ashes, Ashes", "Fish in the Jailhouse", "The Defenders",
      ],
    },
  ],
};
