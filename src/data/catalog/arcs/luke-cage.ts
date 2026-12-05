import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const lukeCage: ArcExpansion = {
  id: "luke-cage", name: "Luke Cage and Harlem",
  description: "Follow Luke Cage as he becomes a public hero and faces challenges to Harlem’s future.",
  chapters: [
    {
      id: "luke-cage-1", title: "Luke Cage · Season 1", released: "2016-09-30",
      format: "Series", short: "Luke Cage S1", when: "After Jessica Jones Season 1", order: 20156,
      event: "Luke Cage is drawn into a fight for Harlem", location: "Harlem",
      summary: "Luke’s efforts to stay out of the spotlight end when a local crime operation threatens his neighborhood.",
      cast: ["luke", credit("misty", "Misty Knight", "NYPD detective"), credit("cottonmouth", "Cornell Stokes", "Cottonmouth"), credit("mariah", "Mariah Dillard", "Harlem politician"), credit("shades", "Hernan Alvarez", "Shades"), "claire-temple"],
      source: { label: "Marvel · Luke Cage · Season 1", url: "https://www.marvel.com/tv-shows/luke-cage/1" },
      episodeSource: { label: "TVmaze · Marvel's Luke Cage episode guide", url: "https://www.tvmaze.com/shows/2174/marvels-luke-cage/episodes" },
      episodes: [
        "Moment of Truth", "Code of the Streets", "Who's Gonna Take the Weight?", "Step in the Arena",
        "Just to Get a Rep", "Suckas Need Bodyguards", "Manifest", "Blowin' Up the Spot",
        "DWYCK", "Take It Personal", "Now You're Mine", "Soliloquy of Chaos",
        "You Know My Steez",
      ],
    },
    {
      id: "luke-cage-2", title: "Luke Cage · Season 2", released: "2018-06-22",
      format: "Series", short: "Luke Cage S2", when: "After The Defenders", order: 20170,
      event: "Bushmaster challenges Harlem’s new balance of power", location: "Harlem",
      summary: "Luke’s public profile grows as a rival takes aim at Mariah Dillard and threatens the neighborhood.",
      cast: ["luke", "misty", "mariah", "claire-temple", credit("bushmaster", "John McIver", "Bushmaster")],
      source: { label: "Marvel · Luke Cage · Season 2", url: "https://www.marvel.com/tv-shows/luke-cage/2" },
      episodeSource: { label: "TVmaze · Marvel's Luke Cage episode guide", url: "https://www.tvmaze.com/shows/2174/marvels-luke-cage/episodes" },
      episodes: [
        "Soul Brother #1", "Straighten It Out", "Wig Out", "I Get Physical",
        "All Souled Out", "The Basement", "On and On", "If It Ain't Rough, It Ain't Right",
        "For Pete's Sake", "The Main Ingredient", "The Creator", "Can't Front on Me",
        "They Reminisce Over You",
      ],
    },
  ],
};
