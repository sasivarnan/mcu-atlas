import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const hulk: ArcExpansion = {
  id: "hulk", name: "Hulk and the Gamma Legacy",
  description: "Follow Bruce Banner and Jennifer Walters through the consequences of gamma exposure.",
  chapters: [
    {
      id: "incredible-hulk", title: "The Incredible Hulk", released: "2008-06-13",
      short: "The Incredible Hulk", when: "Early MCU", order: 20106,
      event: "Bruce Banner searches for a cure", location: "Brazil and the United States",
      summary: "Banner seeks a cure while General Ross pursues him and Emil Blonsky gains powers of his own.",
      cast: [credit("banner", "Bruce Banner", "The Hulk"), credit("betty-ross", "Betty Ross", "Scientist"), credit("general-ross", "Thaddeus Ross", "Military officer"), credit("blonsky", "Emil Blonsky", "Abomination"), credit("samuel-sterns", "Samuel Sterns", "Gamma researcher")],
      source: { label: "Disney+ · The Incredible Hulk", url: "https://www.disneyplus.com/en-us/browse/entity-30d00f7b-331a-4f43-b9e1-1989d39cb1a3" },
    },
    {
      id: "she-hulk", title: "She-Hulk: Attorney at Law", released: "2022-08-18",
      format: "Series", short: "She-Hulk", when: "After Endgame", order: 20256,
      event: "Jennifer Walters gains Hulk powers", location: "Los Angeles",
      summary: "Attorney Jennifer Walters adjusts to life as a Hulk while working in superhuman law.",
      cast: [credit("jen", "Jennifer Walters", "She-Hulk"), "banner", "blonsky", credit("nikki", "Nikki Ramos", "Paralegal")],
      source: { label: "Marvel · She-Hulk: Attorney at Law", url: "https://www.marvel.com/tv-shows/she-hulk-attorney-at-law/1" },
      episodes: [
        "A Normal Amount of Rage", "Superhuman Law", "The People vs. Emil Blonsky", "Is This Not Real Magic?",
        "Mean, Green, and Straight Poured into These Jeans", "Just Jen", "The Retreat", "Ribbit and Rip It",
        "Whose Show Is This?",
      ],
    },
  ],
};
