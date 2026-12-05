import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const teamThor: ArcExpansion = {
  id: "team-thor", name: "Team Thor",
  description: "Explore the mockumentary shorts as their own comedy continuity.",
  chapters: [
    {
      id: "team-thor-1", title: "Marvel One-Shot: Team Thor: Part 1", released: "2016-09-13",
      format: "Short", short: "Team Thor 1", when: "Comedy alternate continuity", order: 20164,
      event: "Thor moves in with Darryl", location: "Australia",
      summary: "The short imagines Thor sharing a flat with Darryl while the Avengers deal with their own dispute.",
      cast: ["thor", credit("darryl", "Darryl Jacobson", "Thor’s roommate")],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
    {
      id: "team-thor-2", title: "Marvel One-Shot: Team Thor: Part 2", released: "2017-02-14",
      format: "Short", short: "Team Thor 2", when: "Comedy alternate continuity", order: 20165,
      event: "Thor and Darryl argue over rent", location: "Australia",
      summary: "Thor and Darryl continue to navigate the practical problems of living together.",
      cast: ["thor", "darryl"],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
    {
      id: "team-darryl", title: "Marvel One-Shot: Team Darryl", released: "2018-02-20",
      format: "Short", short: "Team Darryl", when: "Comedy alternate continuity", order: 20177,
      event: "Darryl gets a new roommate", location: "Earth",
      summary: "After Thor leaves, Darryl’s new roommate is the Grandmaster.",
      cast: ["darryl", "grandmaster"],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
  ],
};
