import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const whatIf: ArcExpansion = {
  id: "what-if", name: "The Watcher and What If…?",
  description: "Explore alternate MCU timelines, the Watcher’s place between them, and the branch that leads to Marvel Zombies.",
  chapters: [
    {
      id: "what-if-1", title: "What If…? · Season 1", released: "2021-08-11",
      format: "Series", short: "What If…? S1", when: "Alternate timelines", order: 20233,
      event: "The Watcher follows choices that change familiar stories", location: "The multiverse",
      summary: "Across alternate worlds, decisions such as Peggy Carter taking the super-soldier serum change the course of familiar MCU events.",
      cast: [credit("watcher", "Uatu", "The Watcher"), credit("captain-carter", "Peggy Carter", "Captain Carter variant")],
      source: { label: "Marvel · What If…? · Season 1", url: "https://www.marvel.com/tv-shows/what-if/1" },
      episodeSource: { label: "TVmaze · What If...? episode guide", url: "https://www.tvmaze.com/shows/41750/what-if/episodes" },
      episodes: [
        "What If… Captain Carter Were the First Avenger?", "What If… T'Challa Became a Star-Lord?", "What If... The World Lost its Mightiest Heroes?", "What If… Doctor Strange Lost His Heart Instead of His Hands?",
        "What If... Zombies!?", "What If… Killmonger Rescued Tony Stark?", "What If… Thor Were an Only Child?", "What If... Ultron Won?",
        "What If... The Watcher Broke His Oath?",
      ],
    },
    {
      id: "what-if-2", title: "What If…? · Season 2", released: "2023-12-22",
      format: "Series", short: "What If…? S2", when: "Alternate timelines", order: 20267,
      event: "The Watcher explores more alternate worlds", location: "The multiverse",
      summary: "The Watcher returns to observe branching stories, including a world where a young Mohawk woman encounters the Tesseract’s power.",
      cast: ["watcher", "captain-carter", credit("kahhori", "Kahhori", "Mohawk hero")],
      source: { label: "Marvel · What If…? · Season 2", url: "https://www.marvel.com/tv-shows/what-if/2" },
      episodeSource: { label: "TVmaze · What If...? episode guide", url: "https://www.tvmaze.com/shows/41750/what-if/episodes" },
      episodes: [
        "What If... Nebula Joined the Nova Corps?", "What If... Peter Quill Attacked Earth's Mightiest Heroes?", "What If... Happy Hogan Saved Christmas?", "What If... Iron Man Crashed into the Grandmaster?",
        "What If... Captain Carter Fought the Hydra Stomper?", "What If... Kahhori Reshaped the World?", "What If... Hela Found the Ten Rings?", "What If... The Avengers Assembled in 1602?",
        "What If... Strange Supreme Intervened?",
      ],
    },
    {
      id: "what-if-3", title: "What If…? · Season 3", released: "2024-12-22",
      format: "Series", short: "What If…? S3", when: "Alternate timelines", order: 20274,
      event: "The Watcher returns for the anthology’s final season", location: "The multiverse",
      summary: "More variants and alternate histories appear in the final season of the Watcher’s anthology.",
      cast: ["watcher", "captain-carter", "kahhori"],
      source: { label: "Marvel · What If…? · Season 3", url: "https://www.marvel.com/tv-shows/what-if/3" },
      episodeSource: { label: "TVmaze · What If...? episode guide", url: "https://www.tvmaze.com/shows/41750/what-if/episodes" },
      episodes: [
        "What If... The Hulk Fought the Mech Avengers?", "What If... Agatha Went to Hollywood?", "What If... The Red Guardian Stopped the Winter Soldier?", "What If... Howard the Duck Got Hitched?",
        "What If... The Emergence Destroyed the Earth?", "What If... 1872?", "What If... The Watcher Disappeared?", "What If... What If?",
      ],
    },
    {
      id: "marvel-zombies", title: "Marvel Zombies", released: "2025-09-24",
      format: "Series", short: "Marvel Zombies", when: "Alternate timeline", order: 20234,
      event: "Survivors search for a way to stop the undead", location: "A zombie-infested Earth",
      summary: "The animated story follows survivors from a world where an outbreak turns heroes and villains into zombies.",
      cast: [credit("kamala-zombie-world", "Kamala Khan", "Marvel Zombies variant"), credit("yelena-zombie-world", "Yelena Belova", "Marvel Zombies variant"), credit("blade-knight", "Blade Knight", "Khonshu’s avatar")],
      source: { label: "Marvel · Marvel Zombies", url: "https://www.marvel.com/tv-shows/marvel-zombies/1" },
      episodeSource: { label: "TVmaze · Marvel Zombies episode guide", url: "https://www.tvmaze.com/shows/58949/marvel-zombies/episodes" },
      episodes: [
        "Episode 1", "Episode 2", "Episode 3", "Episode 4",
      ],
    },
  ],
};
