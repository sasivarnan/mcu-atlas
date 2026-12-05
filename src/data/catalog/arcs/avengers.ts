import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const avengers: ArcExpansion = {
  id: "avengers", name: "The Avengers",
  description: "Follow the team’s formation, its fracture, and the path from Steve Rogers to Sam Wilson.",
  sharedSteps: [
    { title: "avengers", short: "The Avengers", event: "new-york", reason: "See the original team come together." },
    { title: "age-of-ultron", short: "Age of Ultron", event: "ultron-emerges", reason: "See the conflict in Sokovia that leads into Civil War." },
    { title: "doomsday", short: "Doomsday", event: "crossover", reason: "The studio has announced the Avengers for the crossover." },
  ],
  watchOrder: ["first-avenger", "avengers", "winter-soldier", "age-of-ultron", "civil-war", "infinity-war", "endgame", "falcon", "brave", "doomsday"],
  chapters: [
    {
      id: "first-avenger", title: "Captain America: The First Avenger", released: "2011-07-22",
      short: "First Avenger", when: "World War II", order: 19430,
      event: "Steve Rogers volunteers for Project Rebirth", location: "United States and Europe",
      summary: "Steve Rogers volunteers for an experiment and becomes Captain America in the fight against Hydra.",
      cast: ["steve", "bucky", credit("peggy", "Peggy Carter", "Strategic Scientific Reserve"), credit("red-skull", "Johann Schmidt", "Red Skull"), credit("howard", "Howard Stark", "Inventor"), credit("zola", "Arnim Zola", "Hydra scientist")],
      source: { label: "Disney+ · Captain America: The First Avenger", url: "https://www.disneyplus.com/en-us/browse/entity-8e68c43a-117c-4f4d-b217-0db106a1a614" },
    },
    {
      id: "winter-soldier", title: "Captain America: The Winter Soldier", released: "2014-04-04",
      short: "Winter Soldier", when: "After The Avengers", order: 20140,
      event: "Steve investigates a conspiracy inside S.H.I.E.L.D.", location: "Washington, DC",
      summary: "Steve Rogers, Natasha Romanoff, and Sam Wilson investigate a conspiracy while a mysterious assassin pursues them.",
      cast: ["steve", "natasha", "sam", "bucky", credit("fury", "Nick Fury", "S.H.I.E.L.D. director"), credit("sharon", "Sharon Carter", "Agent 13"), credit("alexander-pierce", "Alexander Pierce", "World Security Council")],
      source: { label: "Disney+ · Captain America: The Winter Soldier", url: "https://www.disneyplus.com/en-us/browse/entity-ef333a5c-b855-4d3e-a7d9-d9e142b6dc7d" },
    },
  ],
};
