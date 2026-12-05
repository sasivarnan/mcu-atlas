import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const punisher: ArcExpansion = {
  id: "punisher", name: "The Punisher and Frank Castle",
  description: "Follow Frank Castle through the conspiracy behind his family’s deaths and his later return.",
  sharedSteps: [
    { title: "daredevil-2", short: "Daredevil S2", event: "daredevil-2-opening", reason: "See Frank Castle’s introduction." },
    { title: "born-again-2", short: "Born Again S2", event: "born-again-2-opening", reason: "Watch the season that precedes the special." },
  ],
  watchOrder: ["daredevil-2", "punisher-1", "punisher-2", "born-again-2", "punisher-one-last-kill"],
  chapters: [
    {
      id: "punisher-1", title: "The Punisher · Season 1", released: "2017-11-17",
      format: "Series", short: "The Punisher S1", when: "After Daredevil Season 2", order: 20166,
      event: "Frank looks into a conspiracy from his military past", location: "New York City",
      summary: "Frank’s hunt for answers brings him to former analyst David Lieberman and a conspiracy tied to his service.",
      cast: ["frank", credit("micro", "David Lieberman", "Micro"), credit("billy-russo", "Billy Russo", "Former Marine"), "karen", credit("dinah", "Dinah Madani", "Homeland Security agent")],
      source: { label: "Marvel · The Punisher · Season 1", url: "https://www.marvel.com/tv-shows/the-punisher/1" },
      episodeSource: { label: "TVmaze · Marvel's The Punisher episode guide", url: "https://www.tvmaze.com/shows/16544/marvels-the-punisher/episodes" },
      episodes: [
        "3AM", "Two Dead Men", "Kandahar", "Resupply",
        "Gunner", "The Judas Goat", "Crosshairs", "Cold Steel",
        "Front Toward Enemy", "Virtue of the Vicious", "Danger Close", "Home",
        "Memento Mori",
      ],
    },
    {
      id: "punisher-2", title: "The Punisher · Season 2", released: "2019-01-18",
      format: "Series", short: "The Punisher S2", when: "After The Punisher Season 1", order: 20175,
      event: "Frank protects a teenager on the run", location: "United States",
      summary: "A confrontation pulls Frank back into violence when a young woman becomes the target of a hitman.",
      cast: ["frank", "billy-russo", "dinah", credit("amy-bendix", "Amy Bendix", "Teenager on the run"), credit("pilgrim", "John Pilgrim", "Contract killer")],
      source: { label: "Marvel · The Punisher · Season 2", url: "https://www.marvel.com/tv-shows/the-punisher/2" },
      episodeSource: { label: "TVmaze · Marvel's The Punisher episode guide", url: "https://www.tvmaze.com/shows/16544/marvels-the-punisher/episodes" },
      episodes: [
        "Roadhouse Blues", "Fight or Flight", "Trouble the Water", "Scar Tissue",
        "One-Eyed Jacks", "Nakazat", "One Bad Day", "My Brother's Keeper",
        "Flustercluck", "The Dark Hearts of Men", "The Abyss", "Collision Course",
        "The Whirlwind",
      ],
    },
    {
      id: "punisher-one-last-kill", title: "The Punisher: One Last Kill", released: "2026-05-12",
      format: "Special", short: "One Last Kill", when: "After Born Again Season 2", order: 20285,
      event: "Frank Castle is drawn into another fight", location: "New York City",
      summary: "Frank’s attempt to move forward gives way to another confrontation with his past.",
      cast: ["frank"],
      source: { label: "Disney+ · The Punisher: One Last Kill", url: "https://www.disneyplus.com/explore/articles/daredevil-born-again-season-2" },
    },
  ],
};
