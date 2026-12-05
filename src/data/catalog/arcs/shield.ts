import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const shield: ArcExpansion = {
  id: "shield", name: "S.H.I.E.L.D. and the One-Shots",
  description: "Follow the agents who connect the early MCU films, including Peggy Carter and Phil Coulson.",
  watchOrder: ["agent-carter-short", "thor-hammer", "consultant", "item-47"],
  chapters: [
    {
      id: "agent-carter-short", title: "Marvel One-Shot: Agent Carter", released: "2013-09-24",
      format: "Short", short: "Agent Carter", when: "After World War II", order: 19465,
      event: "Peggy pursues the Zodiac assignment", location: "New York City",
      summary: "Peggy Carter sets out on a mission for an item called Zodiac while working for the Strategic Scientific Reserve.",
      cast: ["peggy"],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
    {
      id: "thor-hammer", title: "Marvel One-Shot: A Funny Thing Happened on the Way to Thor’s Hammer", released: "2011-10-25",
      format: "Short", short: "Thor’s Hammer", when: "Early MCU", order: 20108,
      event: "Coulson stops on the way to New Mexico", location: "A gas station",
      summary: "Phil Coulson stops at a gas station on his way to investigate Thor’s hammer and interrupts a robbery.",
      cast: [credit("coulson", "Phil Coulson", "S.H.I.E.L.D. agent")],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
    {
      id: "consultant", title: "Marvel One-Shot: The Consultant", released: "2011-09-13",
      format: "Short", short: "The Consultant", when: "Early MCU", order: 20111,
      event: "Coulson and Sitwell discuss the Abomination", location: "A diner",
      summary: "Phil Coulson and Jasper Sitwell look for a way to keep Emil Blonsky out of the Avengers Initiative.",
      cast: ["coulson", credit("sitwell", "Jasper Sitwell", "S.H.I.E.L.D. agent"), "blonsky", "tony"],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
    {
      id: "item-47", title: "Marvel One-Shot: Item 47", released: "2012-09-25",
      format: "Short", short: "Item 47", when: "After The Avengers", order: 20121,
      event: "A couple finds a Chitauri weapon", location: "New York City",
      summary: "Bennie and Claire recover alien technology after the Battle of New York, attracting S.H.I.E.L.D.’s attention.",
      cast: [credit("bennie", "Bennie", "Finder of Item 47"), credit("claire", "Claire", "Finder of Item 47"), "sitwell"],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
  ],
};
