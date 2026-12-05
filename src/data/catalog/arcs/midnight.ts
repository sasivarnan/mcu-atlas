import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const midnight: ArcExpansion = {
  id: "midnight", name: "Moon Knight and Marvel’s Supernatural Stories",
  description: "Explore two independent stories about Egyptian gods and a gathering of monster hunters.",
  chapters: [
    {
      id: "moon-knight", title: "Moon Knight", released: "2022-03-30",
      format: "Series", short: "Moon Knight", when: "After Endgame", order: 20253,
      event: "Steven Grant discovers a life he cannot remember", location: "London and Egypt",
      summary: "Missing time leads Steven to discover that he shares a body with Marc Spector and has ties to the moon god Khonshu.",
      cast: [credit("marc", "Marc Spector", "Moon Knight"), credit("steven", "Steven Grant", "Identity shared with Marc"), credit("layla", "Layla El-Faouly", "Archaeologist"), credit("khonshu", "Khonshu", "Egyptian moon god"), credit("harrow", "Arthur Harrow", "Devotee of Ammit")],
      source: { label: "Marvel · Moon Knight", url: "https://www.marvel.com/tv-shows/moon-knight/1" },
      episodes: [
        "The Goldfish Problem", "Summon the Suit", "The Friendly Type", "The Tomb",
        "Asylum", "Gods and Monsters",
      ],
    },
    {
      id: "werewolf", title: "Werewolf by Night", released: "2022-10-07",
      format: "Special", short: "Werewolf by Night", when: "After Endgame", order: 20259,
      event: "Monster hunters gather at Bloodstone Manor", location: "Bloodstone Manor",
      summary: "The death of Ulysses Bloodstone draws monster hunters to his estate to compete for the Bloodstone.",
      cast: [credit("jack-russell", "Jack Russell", "Monster hunter"), credit("elsa", "Elsa Bloodstone", "Bloodstone heir"), credit("verussa", "Verussa Bloodstone", "Hunt organizer")],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
  ],
};
