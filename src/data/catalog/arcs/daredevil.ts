import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const daredevil: ArcExpansion = {
  id: "daredevil", name: "Daredevil and Kingpin",
  description: "Follow Matt Murdock’s cases in Hell’s Kitchen from the original series through Born Again.",
  sharedSteps: [
    { title: "defenders", short: "The Defenders", event: "defenders-opening", reason: "Follow Matt into the team’s fight with the Hand." },
  ],
  watchOrder: ["daredevil-1", "daredevil-2", "defenders", "daredevil-3", "born-again-1", "born-again-2"],
  chapters: [
    {
      id: "daredevil-1", title: "Daredevil · Season 1", released: "2015-04-10",
      format: "Series", short: "Daredevil S1", when: "After The Avengers", order: 20148,
      event: "Matt Murdock challenges corruption in Hell’s Kitchen", location: "Hell’s Kitchen",
      summary: "Matt and Foggy open a law practice while Matt’s nighttime work brings him into conflict with Wilson Fisk.",
      cast: [credit("matt", "Matt Murdock", "Daredevil"), credit("fisk", "Wilson Fisk", "Kingpin"), credit("foggy", "Foggy Nelson", "Matt’s law partner"), credit("karen", "Karen Page", "Nelson and Murdock client"), credit("claire-temple", "Claire Temple", "Nurse"), credit("vanessa", "Vanessa Marianna-Fisk", "Art dealer")],
      source: { label: "Marvel · Daredevil · Season 1", url: "https://www.marvel.com/tv-shows/daredevil/1" },
      episodeSource: { label: "TVmaze · Marvel's Daredevil episode guide", url: "https://www.tvmaze.com/shows/1369/marvels-daredevil/episodes" },
      episodes: [
        "Into the Ring", "Cut Man", "Rabbit in a Snowstorm", "In the Blood",
        "World on Fire", "Condemned", "Stick", "Shadows in the Glass",
        "Speak of the Devil", "Nelson v. Murdock", "The Path of the Righteous", "The Ones We Leave Behind",
        "Daredevil",
      ],
    },
    {
      id: "daredevil-2", title: "Daredevil · Season 2", released: "2016-03-18",
      format: "Series", short: "Daredevil S2", when: "After Daredevil Season 1", order: 20155,
      event: "Daredevil crosses paths with the Punisher", location: "Hell’s Kitchen",
      summary: "Frank Castle’s campaign against criminals forces Matt to confront his methods while Elektra returns to New York.",
      cast: ["matt", "foggy", "karen", credit("frank", "Frank Castle", "The Punisher"), credit("elektra", "Elektra Natchios", "Matt’s former partner")],
      source: { label: "Marvel · Daredevil · Season 2", url: "https://www.marvel.com/tv-shows/daredevil/2" },
      episodeSource: { label: "TVmaze · Marvel's Daredevil episode guide", url: "https://www.tvmaze.com/shows/1369/marvels-daredevil/episodes" },
      episodes: [
        "Bang", "Dogs to a Gunfight", "New York's Finest", "Penny and Dime",
        "Kinbaku", "Regrets Only", "Semper Fidelis", "Guilty as Sin",
        "Seven Minutes in Heaven", "The Man in the Box", ".380", "The Dark at the End of the Tunnel",
        "A Cold Day in Hell's Kitchen",
      ],
    },
    {
      id: "daredevil-3", title: "Daredevil · Season 3", released: "2018-10-19",
      format: "Series", short: "Daredevil S3", when: "After The Defenders", order: 20172,
      event: "Fisk reenters Matt’s life", location: "Hell’s Kitchen",
      summary: "Matt reconsiders his life as Daredevil as Fisk gains leverage outside prison and an FBI agent becomes entangled in his plans.",
      cast: ["matt", "fisk", "karen", "foggy", credit("dex", "Benjamin Poindexter", "FBI agent"), credit("maggy", "Maggie Grace", "Nun")],
      source: { label: "Marvel · Daredevil · Season 3", url: "https://www.marvel.com/tv-shows/daredevil/3" },
      episodeSource: { label: "TVmaze · Marvel's Daredevil episode guide", url: "https://www.tvmaze.com/shows/1369/marvels-daredevil/episodes" },
      episodes: [
        "Resurrection", "Please", "No Good Deed", "Blindsided",
        "The Perfect Game", "The Devil You Know", "Aftermath", "Upstairs/Downstairs",
        "Revelations", "Karen", "Reunion", "One Last Shot",
        "A New Napkin",
      ],
    },
    {
      id: "born-again-1", title: "Daredevil: Born Again · Season 1", released: "2025-03-04",
      format: "Series", short: "Born Again S1", when: "Later MCU", order: 20275,
      event: "Matt and Fisk cross paths again", location: "New York City",
      summary: "Matt works as a lawyer and Fisk pursues political power, bringing the two men into conflict again.",
      cast: ["matt", "fisk", "vanessa", credit("heather", "Heather Glenn", "Therapist"), credit("ayala", "Hector Ayala", "White Tiger"), credit("muse", "Muse", "Masked artist")],
      source: { label: "Marvel · Daredevil: Born Again · Season 1", url: "https://www.marvel.com/tv-shows/daredevil-born-again/1" },
      episodeSource: { label: "TVmaze · Daredevil: Born Again episode guide", url: "https://www.tvmaze.com/shows/63234/daredevil-born-again/episodes" },
      episodes: [
        "Heaven’s Half Hour", "Optics", "The Hollow of His Hand", "Sic Semper Systema",
        "With Interest", "Excessive Force", "Art for Art’s Sake", "Isle of Joy",
        "Straight to Hell",
      ],
    },
    {
      id: "born-again-2", title: "Daredevil: Born Again · Season 2", released: "2026-03-24",
      format: "Series", short: "Born Again S2", when: "After Born Again Season 1", order: 20284,
      event: "Daredevil pushes back against Fisk’s rule", location: "New York City",
      summary: "With Fisk using the city’s institutions against vigilantes, Matt fights back and reunites with Jessica Jones.",
      cast: ["matt", "fisk", "jessica", "vanessa", "karen"],
      source: { label: "Disney+ · Daredevil: Born Again · Season 2", url: "https://www.disneyplus.com/explore/articles/daredevil-born-again-season-2" },
      episodeSource: { label: "TVmaze · Daredevil: Born Again episode guide", url: "https://www.tvmaze.com/shows/63234/daredevil-born-again/episodes" },
      episodes: [
        "The Northern Star", "Shoot the Moon", "The Scales & the Sword", "Gloves Off",
        "The Grand Design", "Requiem", "The Hateful Darkness", "The Southern Cross",
      ],
    },
  ],
};
