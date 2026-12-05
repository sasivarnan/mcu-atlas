import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const spiderMan: ArcExpansion = {
  id: "spider-man", name: "Peter Parker and the Multiverse",
  description: "Follow the MCU’s Peter Parker from his first solo adventure through the fallout of a spell.",
  sharedSteps: [
    { title: "civil-war", short: "Civil War", event: "accords", reason: "See Peter Parker’s first MCU appearance." },
    { title: "infinity-war", short: "Infinity War", event: "snap", reason: "Follow Peter into the Avengers’ fight against Thanos." },
    { title: "endgame", short: "Endgame", event: "battle-of-earth", reason: "Continue Peter’s story before the next Spider-Man film." },
  ],
  watchOrder: ["civil-war", "homecoming", "infinity-war", "endgame", "far-from-home", "no-way-home", "brand-new-day"],
  chapters: [
    {
      id: "homecoming", title: "Spider-Man: Homecoming", released: "2017-07-07",
      short: "Homecoming", when: "After Civil War", order: 20164,
      event: "Peter returns to Queens and encounters the Vulture", location: "Queens",
      summary: "Peter balances high school with his work as Spider-Man while Adrian Toomes traffics in salvaged alien technology.",
      cast: [credit("peter", "Peter Parker", "MCU Spider-Man"), credit("may", "May Parker", "Peter’s aunt"), credit("ned", "Ned Leeds", "Peter’s friend"), credit("mj", "Michelle Jones-Watson", "Peter’s classmate"), credit("toomes", "Adrian Toomes", "Vulture"), "tony"],
      source: { label: "Sony Pictures · Spider-Man: Homecoming", url: "https://www.sonypictures.com/movies/spidermanhomecoming" },
    },
    {
      id: "far-from-home", title: "Spider-Man: Far From Home", released: "2019-07-02",
      short: "Far From Home", when: "After Endgame", order: 20245,
      event: "A school trip brings Peter into Mysterio’s orbit", location: "Europe",
      summary: "Peter hopes for a break on a school trip but teams up with Quentin Beck after being pulled into a mission.",
      cast: ["peter", "mj", "ned", credit("beck", "Quentin Beck", "Mysterio")],
      source: { label: "Sony Pictures · Spider-Man: Far From Home", url: "https://www.sonypictures.com/movies/spidermanfarfromhome" },
    },
    {
      id: "no-way-home", title: "Spider-Man: No Way Home", released: "2021-12-17",
      short: "No Way Home", when: "After Far From Home", order: 20249,
      event: "Peter asks Doctor Strange for help", location: "New York City",
      summary: "Peter asks Strange to cast a spell after his identity is exposed. The disruption brings visitors from other universes.",
      cast: ["peter", "strange", "mj", "ned", "may", credit("otto", "Otto Octavius", "Doctor Octopus from another universe"), credit("norman", "Norman Osborn", "Green Goblin from another universe"), credit("electro", "Max Dillon", "Electro from another universe")],
      source: { label: "Sony Pictures · Spider-Man: No Way Home", url: "https://www.sonypictures.com/movies/spidermannowayhome" },
    },
    {
      id: "brand-new-day", title: "Spider-Man: Brand New Day", released: "2026-07-31",
      short: "Brand New Day", when: "Four years after No Way Home", order: 20283,
      event: "Spider-Man faces new threats in a changed New York", location: "New York City",
      summary: "Peter keeps protecting New York as Spider-Man as new threats emerge and unexpected changes test him.",
      cast: ["peter", "banner", "frank"],
      source: { label: "Sony Pictures · Spider-Man: Brand New Day", url: "https://www.sonypictures.com/movies/spidermanbrandnewday" },
    },
  ],
};
