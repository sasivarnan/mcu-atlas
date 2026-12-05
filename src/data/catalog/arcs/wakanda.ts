import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const wakanda: ArcExpansion = {
  id: "wakanda", name: "Wakanda and Talokan",
  description: "Follow Wakanda’s history and its conflict with Talokan before the announced crossover.",
  watchOrder: ["eyes-wakanda", "black-panther", "wakanda", "doomsday"],
  chapters: [
    {
      id: "eyes-wakanda", title: "Eyes of Wakanda", released: "2025-08-01",
      format: "Series", short: "Eyes of Wakanda", when: "Ancient Wakanda", order: 11000,
      event: "Wakanda’s War Dogs recover lost artifacts", location: "Wakanda and beyond",
      summary: "The War Dogs travel across eras to recover vibranium artifacts taken beyond Wakanda.",
      cast: [credit("noni", "Noni", "Wakandan warrior"), credit("lion", "The Lion", "Renegade Wakandan"), credit("tafari", "Tafari", "Wakandan prince")],
      source: { label: "Marvel · Eyes of Wakanda", url: "https://www.marvel.com/tv-shows/eyes-of-wakanda/1" },
      episodes: [
        "Into the Lion’s Den", "Legends and Lies", "Lost and Found", "The Last Panther",
      ],
    },
    {
      id: "black-panther", title: "Black Panther", released: "2018-02-16",
      short: "Black Panther", when: "After Civil War", order: 20163,
      event: "T’Challa returns to claim Wakanda’s throne", location: "Wakanda",
      summary: "T’Challa returns home to become king, then faces a challenge from Erik Killmonger that calls Wakanda’s isolation into question.",
      cast: [credit("tchalla", "T’Challa", "Black Panther"), "shuri", "mbaku", credit("killmonger", "Erik Killmonger", "Challenger to the throne"), credit("okoye", "Okoye", "Dora Milaje general"), credit("nakia", "Nakia", "Wakandan War Dog"), credit("ramonda", "Ramonda", "Wakandan queen"), credit("ross", "Everett Ross", "CIA agent")],
      source: { label: "Disney+ · Black Panther", url: "https://www.disneyplus.com/en-us/browse/entity-8904b1b5-da2c-4ff1-b389-dc81825559fd" },
    },
  ],
};
