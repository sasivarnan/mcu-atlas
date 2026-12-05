import type { ArcExpansion } from "../arc.ts";

export const avengersEditions: ArcExpansion = {
  id: "avengers-editions", name: "Avengers Bonus Editions",
  description: "Track a revised film cut separately while keeping the original release and its watch history.",
  chapters: [
    {
      id: "endgame-encore", title: "Avengers Endgame: Encore", released: "2026-09-25",
      format: "Edition", short: "Endgame: Encore", when: "Endgame story, revised cut", order: 20231,
      event: "An updated cut adds scenes linked to Doomsday", location: "The Avengers’ Endgame story",
      summary: "Disney’s revised cut adds footage that looks ahead to Doomsday alongside the original Avengers and Thanos story.",
      cast: ["tony", "steve", "thor", "banner", "thanos"],
      source: { label: "Disney+ · Avengers Endgame: Encore", url: "https://www.disneyplus.com/explore/articles/avengers-endgame-encore" },
    },
  ],
};
