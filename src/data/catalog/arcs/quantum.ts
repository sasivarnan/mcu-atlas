import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const quantum: ArcExpansion = {
  id: "quantum", name: "Ant-Man and the Quantum Realm",
  description: "Follow Scott Lang into the Ant-Man suit, then into the Quantum Realm with Hope and their families.",
  watchOrder: ["ant-man", "ant-man-wasp", "endgame", "quantumania"],
  chapters: [
    {
      id: "ant-man", title: "Ant-Man", released: "2015-07-17",
      short: "Ant-Man", when: "2015", order: 20154,
      event: "Hank Pym recruits Scott Lang", location: "San Francisco",
      summary: "Hank Pym asks Scott Lang to use the Ant-Man suit in a heist to stop Darren Cross’s Yellowjacket project.",
      cast: ["scott", "hope", "cassie", credit("hank", "Hank Pym", "Original Ant-Man"), credit("luis", "Luis", "Scott’s friend"), credit("cross", "Darren Cross", "Yellowjacket")],
      source: { label: "Disney+ · Ant-Man", url: "https://www.disneyplus.com/en-us/browse/entity-af42798c-b9db-457f-b748-5e1f029c1ece" },
    },
  ],
};
