import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const spiderLegacy: ArcExpansion = {
  id: "spider-legacy", name: "Spider-Man Before the MCU",
  description: "Explore the two earlier live-action worlds that return in No Way Home.",
  chapters: [
    {
      id: "spider-2002", title: "Spider-Man", released: "2002-05-03",
      short: "Spider-Man", when: "Raimi Spider-Man continuity", order: 20020,
      event: "Peter Parker gains powers and encounters the Green Goblin", location: "New York City",
      summary: "A spider bite gives Peter new abilities while Norman Osborn becomes the Green Goblin.",
      cast: [credit("peter-raimi", "Peter Parker", "Raimi Spider-Man"), "norman", credit("mj-raimi", "Mary Jane Watson", "Raimi Spider-Man"), credit("harry-raimi", "Harry Osborn", "Raimi Spider-Man")],
      source: { label: "Sony Pictures · Spider-Man", url: "https://www.sonypictures.com/movies/spiderman" },
    },
    {
      id: "spider-2004", title: "Spider-Man 2", released: "2004-06-30",
      short: "Spider-Man 2", when: "Raimi Spider-Man continuity", order: 20040,
      event: "Doctor Octopus threatens New York", location: "New York City",
      summary: "Peter struggles to balance his ordinary life and Spider-Man as Otto Octavius’s experiment gives him mechanical arms.",
      cast: ["peter-raimi", "otto", "mj-raimi", "harry-raimi"],
      source: { label: "Sony Pictures · Spider-Man 2", url: "https://www.sonypictures.com/movies/spiderman2" },
    },
    {
      id: "spider-2007", title: "Spider-Man 3", released: "2007-05-04",
      short: "Spider-Man 3", when: "Raimi Spider-Man continuity", order: 20070,
      event: "An alien symbiote changes Peter’s suit", location: "New York City",
      summary: "A black substance changes Peter’s suit and behavior as he faces threats from Sandman and Harry Osborn.",
      cast: ["peter-raimi", "harry-raimi", "mj-raimi", credit("sandman", "Flint Marko", "Sandman"), credit("brock-raimi", "Eddie Brock", "Raimi Venom")],
      source: { label: "Sony Pictures · Spider-Man 3", url: "https://www.sonypictures.com/movies/spiderman3" },
    },
    {
      id: "amazing-spider-1", title: "The Amazing Spider-Man", released: "2012-07-03",
      short: "Amazing Spider-Man", when: "Webb Spider-Man continuity", order: 20122,
      event: "Peter investigates Oscorp and the Lizard", location: "New York City",
      summary: "Looking into his parents’ disappearance leads Peter to Oscorp and Dr. Curt Connors.",
      cast: [credit("peter-webb", "Peter Parker", "Webb Spider-Man"), credit("gwen-webb", "Gwen Stacy", "Oscorp intern"), credit("connors", "Curt Connors", "Lizard")],
      source: { label: "Sony Pictures · The Amazing Spider-Man", url: "https://www.sonypictures.com/movies/theamazingspiderman" },
    },
    {
      id: "amazing-spider-2", title: "The Amazing Spider-Man 2", released: "2014-05-02",
      short: "Amazing Spider-Man 2", when: "Webb Spider-Man continuity", order: 20141,
      event: "Electro challenges Spider-Man", location: "New York City",
      summary: "Peter faces Electro as his friendship with Harry Osborn and his relationship with Gwen are tested.",
      cast: ["peter-webb", "gwen-webb", "electro", credit("harry-webb", "Harry Osborn", "Webb Spider-Man")],
      source: { label: "Sony Pictures · The Amazing Spider-Man 2", url: "https://www.sonypictures.com/movies/theamazingspiderman2" },
    },
  ],
};
