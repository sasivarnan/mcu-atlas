import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const friendlySpiderMan: ArcExpansion = {
  id: "friendly-spider-man", name: "Your Friendly Neighborhood Spider-Man",
  description: "Follow a separate animated version of Peter Parker’s first days as Spider-Man.",
  chapters: [
    {
      id: "friendly-spidey-1", title: "Your Friendly Neighborhood Spider-Man · Season 1", released: "2025-01-29",
      format: "Series", short: "Friendly Spider-Man S1", when: "Animated alternate timeline", order: 20277,
      event: "Peter starts out as Spider-Man in a different New York", location: "New York City",
      summary: "This alternate Peter Parker learns to use his abilities while Norman Osborn takes an interest in him.",
      cast: [credit("peter-friendly", "Peter Parker", "Animated Spider-Man"), credit("norman-friendly", "Norman Osborn", "Animated mentor"), credit("nico", "Nico Minoru", "Peter’s friend"), credit("lonnie", "Lonnie Lincoln", "Peter’s classmate")],
      source: { label: "Marvel · Your Friendly Neighborhood Spider-Man · Season 1", url: "https://www.marvel.com/tv-shows/your-friendly-neighborhood-spider-man/1" },
      episodeSource: { label: "TVmaze · Your Friendly Neighborhood Spider-Man episode guide", url: "https://www.tvmaze.com/shows/58952/your-friendly-neighborhood-spider-man/episodes" },
      episodes: [
        "Amazing Fantasy", "The Parker Luck", "Secret Identity Crisis", "Hitting the Big Time",
        "The Unicorn Unleashed", "Duel with the Devil", "Scorpion Rising", "Tangled Web",
        "Hero or Menace", "If This Be My Destiny...",
      ],
    },
  ],
};
