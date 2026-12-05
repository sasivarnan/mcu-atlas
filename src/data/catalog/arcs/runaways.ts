import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const runaways: ArcExpansion = {
  id: "runaways", name: "Runaways · Legacy Television",
  description: "Follow the Los Angeles teens who investigate their parents and Pride.",
  chapters: [
    {
      id: "runaways-1", title: "Runaways · Season 1", released: "2017-11-21",
      format: "Series", short: "Runaways S1", when: "Legacy television continuity", order: 20170,
      event: "The teens discover their parents’ secret", location: "Los Angeles",
      summary: "Six teenagers begin looking into their parents’ organization, Pride, after witnessing a disturbing ritual.",
      cast: [credit("nico-tv", "Nico Minoru", "Runaways"), credit("alex-wilder", "Alex Wilder", "Runaways"), credit("karolina", "Karolina Dean", "Runaways"), credit("chase", "Chase Stein", "Runaways"), credit("gert", "Gert Yorkes", "Runaways"), credit("molly", "Molly Hernandez", "Runaways")],
      source: { label: "Marvel · Runaways · Season 1", url: "https://www.marvel.com/tv-shows/runaways/1" },
      episodeSource: { label: "TVmaze · Marvel's Runaways episode guide", url: "https://www.tvmaze.com/shows/20172/marvels-runaways/episodes" },
      episodes: [
        "Reunion", "Rewind", "Destiny", "Fifteen",
        "Kingdom", "Metamorphosis", "Refraction", "Tsunami",
        "Doomsday", "Hostile",
      ],
    },
    {
      id: "runaways-2", title: "Runaways · Season 2", released: "2018-12-21",
      format: "Series", short: "Runaways S2", when: "Legacy television continuity", order: 20182,
      event: "The Runaways try to survive on their own", location: "Los Angeles",
      summary: "The teens go into hiding while trying to understand Pride and the family secrets that drove them away.",
      cast: ["nico-tv", "alex-wilder", "karolina", "chase", "gert", "molly"],
      source: { label: "Marvel · Runaways · Season 2", url: "https://www.marvel.com/tv-shows/runaways/2" },
      episodeSource: { label: "TVmaze · Marvel's Runaways episode guide", url: "https://www.tvmaze.com/shows/20172/marvels-runaways/episodes" },
      episodes: [
        "Gimme Shelter", "Radio On", "Double Zeros", "Old School",
        "Rock Bottom", "Bury Another", "Last Rites", "Past Life",
        "Big Shot", "Hostile Takeover", "Last Waltz", "Earth Angel",
        "Split Up",
      ],
    },
    {
      id: "runaways-3", title: "Runaways · Season 3", released: "2019-12-13",
      format: "Series", short: "Runaways S3", when: "Legacy television continuity", order: 20194,
      event: "The Runaways search for missing friends", location: "Los Angeles",
      summary: "The team fights to reunite as it faces new threats connected to magic and the Dark Dimension.",
      cast: ["nico-tv", "karolina", "chase", "gert", "molly", credit("morgan", "Morgan le Fay", "Sorceress")],
      source: { label: "Marvel · Runaways · Season 3", url: "https://www.marvel.com/tv-shows/runaways/3" },
      episodeSource: { label: "TVmaze · Marvel's Runaways episode guide", url: "https://www.tvmaze.com/shows/20172/marvels-runaways/episodes" },
      episodes: [
        "Smoke and Mirrors", "The Great Escape", "Lord of Lies", "Rite of Thunder",
        "Enter the Dreamland", "Merry Meet Again", "Left-Hand Path", "Devil's Torture Chamber",
        "The Broken Circle", "Cheat the Gallows",
      ],
    },
  ],
};
