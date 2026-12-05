import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const wonderMan: ArcExpansion = {
  id: "wonder-man", name: "Wonder Man and Hollywood",
  description: "Follow Simon Williams and Trevor Slattery in the entertainment industry.",
  chapters: [
    {
      id: "wonder-man", title: "Wonder Man", released: "2026-01-27",
      format: "Series", short: "Wonder Man", when: "Later MCU", order: 20282,
      event: "Simon and Trevor pursue a role in Wonder Man", location: "Los Angeles",
      summary: "Aspiring actor Simon Williams crosses paths with Trevor Slattery while pursuing a role in a remake of Wonder Man.",
      cast: [credit("simon", "Simon Williams", "Aspiring actor"), "trevor"],
      source: { label: "Marvel · Wonder Man", url: "https://www.marvel.com/tv-shows/wonder-man/1" },
      episodeSource: { label: "TVmaze · Wonder Man episode guide", url: "https://www.tvmaze.com/shows/62569/wonder-man/episodes" },
      episodes: [
        "Matinee", "Self-Tape", "Pacoima", "Doorman",
        "Found Footage", "Callback", "Kathy Friedman", "Yucca Valley",
      ],
    },
  ],
};
