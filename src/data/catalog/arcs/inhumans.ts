import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const inhumans: ArcExpansion = {
  id: "inhumans", name: "Inhumans · Legacy Television",
  description: "Follow the royal family of Attilan in the Marvel Television series.",
  chapters: [
    {
      id: "inhumans", title: "Inhumans", released: "2017-09-29",
      format: "Series", short: "Inhumans", when: "Legacy television continuity", order: 20170,
      event: "A royal coup separates the Inhuman family", location: "Attilan and Hawai‘i",
      summary: "Maximus challenges Black Bolt’s rule, scattering the royal family and forcing them to find one another on Earth.",
      cast: [credit("black-bolt-tv", "Black Bolt", "King of Attilan"), credit("medusa-tv", "Medusa", "Queen of Attilan"), credit("maximus", "Maximus", "Black Bolt’s brother"), credit("crystal", "Crystal", "Inhuman princess")],
      source: { label: "Marvel · Inhumans", url: "https://www.marvel.com/tv-shows/inhumans/1" },
      episodeSource: { label: "TVmaze · Marvel's Inhumans episode guide", url: "https://www.tvmaze.com/shows/22928/marvels-inhumans/episodes" },
      episodes: [
        "Behold... The Inhumans", "Those Who Would Destroy Us", "Divide and Conquer", "Make Way for... Medusa",
        "Something Inhuman This Way Comes", "The Gentleman's Name Is Gorgon", "Havoc in the Hidden Land", "... And Finally: Black Bolt",
      ],
    },
  ],
};
