import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const cloakDagger: ArcExpansion = {
  id: "cloak-dagger", name: "Cloak & Dagger · Legacy Television",
  description: "Follow Tandy Bowen and Tyrone Johnson as their powers connect them in New Orleans.",
  chapters: [
    {
      id: "cloak-dagger-1", title: "Cloak & Dagger · Season 1", released: "2018-06-07",
      format: "Series", short: "Cloak & Dagger S1", when: "Legacy television continuity", order: 20181,
      event: "Tandy and Tyrone discover linked powers", location: "New Orleans",
      summary: "The teenagers reconnect years after a disaster and realize that their unusual abilities work together.",
      cast: [credit("tandy", "Tandy Bowen", "Dagger"), credit("tyrone", "Tyrone Johnson", "Cloak"), credit("brigid", "Brigid O’Reilly", "Police detective")],
      source: { label: "Marvel · Cloak & Dagger · Season 1", url: "https://www.marvel.com/tv-shows/cloak-and-dagger/1" },
      episodeSource: { label: "TVmaze · Marvel's Cloak & Dagger episode guide", url: "https://www.tvmaze.com/shows/15307/marvels-cloak-dagger/episodes" },
      episodes: [
        "First Light", "Suicide Sprints", "Stained Glass", "Call/Response",
        "Princeton Offense", "Funhouse Mirrors", "Lotus Eaters", "Ghost Stories",
        "Back Breaker", "Colony Collapse",
      ],
    },
    {
      id: "cloak-dagger-2", title: "Cloak & Dagger · Season 2", released: "2019-04-04",
      format: "Series", short: "Cloak & Dagger S2", when: "Legacy television continuity", order: 20192,
      event: "Tandy and Tyrone investigate disappearances", location: "New Orleans",
      summary: "The pair grows more comfortable with its powers as an investigation leads to missing girls and new threats.",
      cast: ["tandy", "tyrone", "brigid", credit("andre", "Andre Deschaine", "Counselor with unusual abilities")],
      source: { label: "Marvel · Cloak & Dagger · Season 2", url: "https://www.marvel.com/tv-shows/cloak-and-dagger/2" },
      episodeSource: { label: "TVmaze · Marvel's Cloak & Dagger episode guide", url: "https://www.tvmaze.com/shows/15307/marvels-cloak-dagger/episodes" },
      episodes: [
        "Restless Energy", "White Lines", "Shadow Selves", "Rabbit Hold",
        "Alignment Chart", "B Sides", "Vikingtown Sound", "Two Player",
        "Blue Note", "Level Up",
      ],
    },
  ],
};
