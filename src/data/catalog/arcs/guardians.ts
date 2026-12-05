import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const guardians: ArcExpansion = {
  id: "guardians", name: "Guardians of the Galaxy",
  description: "Follow the Guardians from their first alliance through their life on Knowhere.",
  chapters: [
    {
      id: "guardians", title: "Guardians of the Galaxy", released: "2014-08-01",
      short: "Guardians", when: "2014", order: 20144,
      event: "The Guardians unite over a stolen orb", location: "Xandar and the wider cosmos",
      summary: "Peter Quill’s theft of a mysterious orb brings him together with Gamora, Rocket, Groot, and Drax as Ronan pursues it.",
      cast: [credit("quill", "Peter Quill", "Star-Lord"), credit("gamora", "Gamora", "Daughter of Thanos"), credit("rocket", "Rocket", "Pilot and engineer"), credit("groot", "Groot", "Rocket’s companion"), credit("drax", "Drax", "Warrior"), credit("ronan", "Ronan", "Kree Accuser"), credit("nebula", "Nebula", "Daughter of Thanos"), credit("yondu", "Yondu Udonta", "Ravager captain")],
      source: { label: "Disney+ · Guardians of the Galaxy", url: "https://www.disneyplus.com/en-us/browse/entity-c9ee959b-7249-4a4c-9708-9ffd1ddb00f1" },
    },
    {
      id: "guardians-2", title: "Guardians of the Galaxy Vol. 2", released: "2017-05-05",
      short: "Guardians Vol. 2", when: "After Guardians of the Galaxy", order: 20145,
      event: "Peter Quill meets Ego", location: "The wider cosmos",
      summary: "The Guardians’ fragile family is tested when Ego arrives with answers about Peter’s parentage.",
      cast: ["quill", "gamora", "rocket", "groot", "drax", "yondu", "nebula", credit("ego", "Ego", "Peter Quill’s father"), credit("mantis", "Mantis", "Empath")],
      source: { label: "Marvel · Guardians of the Galaxy Vol. 2", url: "https://www.marvel.com/movies/guardians-of-the-galaxy-vol-2" },
    },
    {
      id: "groot-1", title: "I Am Groot · Season 1", released: "2022-08-10",
      format: "Series", short: "I Am Groot S1", when: "Guardians era", order: 20146,
      event: "Baby Groot sets out on small adventures", location: "The wider cosmos",
      summary: "Baby Groot gets into trouble as he explores the Guardians’ ship and the worlds around it.",
      cast: ["groot", "rocket"],
      source: { label: "Marvel · I Am Groot · Season 1", url: "https://www.marvel.com/tv-shows/i-am-groot/1" },
      episodes: [
        "Groot’s First Steps", "The Little Guy", "Groot’s Pursuit", "Groot Takes a Bath",
        "Magnum Opus",
      ],
    },
    {
      id: "groot-2", title: "I Am Groot · Season 2", released: "2023-09-06",
      format: "Series", short: "I Am Groot S2", when: "Guardians era", order: 20147,
      event: "Groot explores aboard and beyond the ship", location: "The wider cosmos",
      summary: "Groot follows his curiosity into a new set of encounters across space.",
      cast: ["groot"],
      source: { label: "Marvel · I Am Groot · Season 2", url: "https://www.marvel.com/tv-shows/i-am-groot/2" },
      episodes: [
        "Are You My Groot?", "Groot Noses Around", "Groot’s Snow Day", "Groot’s Sweet Treat",
        "Groot and the Great Prophecy",
      ],
    },
    {
      id: "guardians-holiday", title: "The Guardians of the Galaxy Holiday Special", released: "2022-11-25",
      format: "Special", short: "Holiday Special", when: "After Endgame", order: 20259,
      event: "Drax and Mantis look for a Christmas gift", location: "Knowhere and Earth",
      summary: "Drax and Mantis travel to Earth to find a gift that will cheer up Peter Quill.",
      cast: ["quill", "drax", "mantis", "nebula", credit("kevin-bacon", "Kevin Bacon", "Actor on Earth")],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
    {
      id: "guardians-3", title: "Guardians of the Galaxy Vol. 3", released: "2023-05-05",
      short: "Guardians Vol. 3", when: "After the Holiday Special", order: 20263,
      event: "The Guardians race to save Rocket", location: "Knowhere and the wider cosmos",
      summary: "An attack on Knowhere forces the team to confront Rocket’s past to save his life.",
      cast: ["rocket", "quill", "nebula", "mantis", "groot", "drax", credit("high-evolutionary", "High Evolutionary", "Genetic engineer"), credit("adam-warlock", "Adam Warlock", "Sovereign creation")],
      source: { label: "Disney+ · Guardians of the Galaxy Vol. 3", url: "https://www.disneyplus.com/en-us/browse/entity-820f0ded-3254-42c5-a7e4-7c044ff6dd65" },
    },
  ],
};
