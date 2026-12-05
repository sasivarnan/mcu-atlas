import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const hawkeye: ArcExpansion = {
  id: "hawkeye", name: "Hawkeye and Echo",
  description: "Follow Clint Barton and Kate Bishop’s New York Christmas, then Maya Lopez’s return home.",
  chapters: [
    {
      id: "hawkeye", title: "Hawkeye", released: "2021-11-24",
      format: "Series", short: "Hawkeye", when: "After Endgame", order: 20252,
      event: "Clint Barton teams up with Kate Bishop", location: "New York City",
      summary: "Kate’s encounter with Clint’s old Ronin gear puts them both in the sights of the Tracksuit Mafia.",
      cast: [credit("clint", "Clint Barton", "Hawkeye"), credit("kate", "Kate Bishop", "Archer"), credit("maya", "Maya Lopez", "Echo"), "yelena", credit("eleanor", "Eleanor Bishop", "Kate’s mother"), credit("jack-duquesne", "Jack Duquesne", "Swordsman")],
      source: { label: "Marvel · Hawkeye", url: "https://www.marvel.com/tv-shows/hawkeye/1" },
      episodes: [
        "Never Meet Your Heroes", "Hide and Seek", "Echoes", "Partners, Am I Right?",
        "Ronin", "So This Is Christmas?",
      ],
    },
    {
      id: "echo", title: "Echo", released: "2024-01-09",
      format: "Series", short: "Echo", when: "After Hawkeye", order: 20254,
      event: "Maya Lopez returns home to Oklahoma", location: "Oklahoma",
      summary: "Maya reconnects with her family and Choctaw community while the consequences of her time working for Fisk follow her home.",
      cast: ["maya", "fisk", credit("chula", "Chula", "Maya’s grandmother"), credit("bonnie", "Bonnie", "Maya’s cousin")],
      source: { label: "Marvel · Echo", url: "https://www.marvel.com/tv-shows/echo/1" },
      episodes: [
        "Chafa", "Lowak", "Tuklo", "Taloa",
        "Maya",
      ],
    },
  ],
};
