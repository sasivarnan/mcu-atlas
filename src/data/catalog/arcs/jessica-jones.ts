import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const jessicaJones: ArcExpansion = {
  id: "jessica-jones", name: "Jessica Jones and Alias Investigations",
  description: "Follow Jessica’s cases and the people who challenge the way she uses her powers.",
  chapters: [
    {
      id: "jessica-1", title: "Jessica Jones · Season 1", released: "2015-11-20",
      format: "Series", short: "Jessica Jones S1", when: "After The Avengers", order: 20149,
      event: "A missing-person case leads back to Kilgrave", location: "New York City",
      summary: "Jessica works as a private investigator. A case forces her to confront Kilgrave and his power to control people.",
      cast: [credit("jessica", "Jessica Jones", "Private investigator"), credit("kilgrave", "Kilgrave", "Mind controller"), credit("luke", "Luke Cage", "Harlem’s bulletproof hero"), credit("trish", "Trish Walker", "Radio host"), credit("malcolm", "Malcolm Ducasse", "Jessica’s neighbor")],
      source: { label: "Marvel · Jessica Jones · Season 1", url: "https://www.marvel.com/tv-shows/jessica-jones/1" },
      episodeSource: { label: "TVmaze · Marvel's Jessica Jones episode guide", url: "https://www.tvmaze.com/shows/1370/marvels-jessica-jones/episodes" },
      episodes: [
        "AKA Ladies Night", "AKA Crush Syndrome", "AKA It's Called Whiskey", "AKA 99 Friends",
        "AKA The Sandwich Saved Me", "AKA You're a Winner!", "AKA Top Shelf Perverts", "AKA WWJD?",
        "AKA Sin Bin", "AKA 1,000 Cuts", "AKA I've Got the Blues", "AKA Take a Bloody Number",
        "AKA Smile",
      ],
    },
    {
      id: "jessica-2", title: "Jessica Jones · Season 2", released: "2018-03-08",
      format: "Series", short: "Jessica Jones S2", when: "After The Defenders", order: 20169,
      event: "Jessica investigates the origin of her abilities", location: "New York City",
      summary: "An investigation into Jessica’s past leads her toward the experiments that gave her powers.",
      cast: ["jessica", "trish", "malcolm", credit("jeri", "Jeri Hogarth", "Attorney")],
      source: { label: "Marvel · Jessica Jones · Season 2", url: "https://www.marvel.com/tv-shows/jessica-jones/2" },
      episodeSource: { label: "TVmaze · Marvel's Jessica Jones episode guide", url: "https://www.tvmaze.com/shows/1370/marvels-jessica-jones/episodes" },
      episodes: [
        "AKA Start at the Beginning", "AKA Freak Accident", "AKA Sole Survivor", "AKA God Help the Hobo",
        "AKA The Octopus", "AKA Facetime", "AKA I Want Your Cray Cray", "AKA Ain't We Got Fun",
        "AKA Shark in the Bathtub, Monster in the Bed", "AKA Pork Chop", "AKA Three Lives and Counting", "AKA Pray for My Patsy",
        "AKA Playland",
      ],
    },
    {
      id: "jessica-3", title: "Jessica Jones · Season 3", released: "2019-06-14",
      format: "Series", short: "Jessica Jones S3", when: "After Jessica Jones Season 2", order: 20176,
      event: "Jessica takes on a meticulous killer", location: "New York City",
      summary: "A new case brings Jessica into conflict with a killer and strains her relationship with Trish.",
      cast: ["jessica", "trish", "malcolm", credit("greg-sallinger", "Gregory Sallinger", "Serial killer")],
      source: { label: "Marvel · Jessica Jones · Season 3", url: "https://www.marvel.com/tv-shows/jessica-jones/3" },
      episodeSource: { label: "TVmaze · Marvel's Jessica Jones episode guide", url: "https://www.tvmaze.com/shows/1370/marvels-jessica-jones/episodes" },
      episodes: [
        "A.K.A The Perfect Burger", "A.K.A You're Welcome", "A.K.A I Have No Spleen", "A.K.A Customer Service is Standing By",
        "A.K.A I Wish", "A.K.A Sorry Face", "A.K.A The Double Half-Wappinger", "A.K.A Camera Friendly",
        "A.K.A I Did Something Today", "A.K.A Hero Pants", "A.K.A Hellcat", "A.K.A A Lotta Worms",
        "A.K.A Everything",
      ],
    },
  ],
};
