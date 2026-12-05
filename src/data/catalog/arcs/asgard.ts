import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const asgard: ArcExpansion = {
  id: "asgard", name: "Thor and Asgard",
  description: "Follow Thor’s ties to Earth, the fate of Asgard, and Jane Foster’s return.",
  chapters: [
    {
      id: "thor", title: "Thor", released: "2011-05-06",
      short: "Thor", when: "Early MCU", order: 20109,
      event: "Thor is banished to Earth", location: "Asgard and New Mexico",
      summary: "Odin strips Thor of his powers and sends him to Earth, where he meets astrophysicist Jane Foster.",
      cast: [credit("thor", "Thor", "God of Thunder"), "loki-original", credit("odin", "Odin", "King of Asgard"), credit("frigga", "Frigga", "Queen of Asgard"), credit("heimdall", "Heimdall", "Bifrost guardian"), credit("jane", "Jane Foster", "Astrophysicist"), credit("darcy", "Darcy Lewis", "Astrophysics student"), credit("selvig", "Erik Selvig", "Astrophysicist")],
      source: { label: "Disney+ · Thor", url: "https://www.disneyplus.com/en-us/browse/entity-479d41e3-8438-4ba4-b93d-8223220e069c" },
    },
    {
      id: "dark-world", title: "Thor: The Dark World", released: "2013-11-08",
      short: "The Dark World", when: "After The Avengers", order: 20130,
      event: "Thor faces Malekith as the worlds converge", location: "Asgard and the Nine Realms",
      summary: "Thor confronts the Dark Elves after Jane Foster encounters a dangerous force during the Convergence.",
      cast: ["thor", "jane", "loki-original", "frigga", "odin", credit("malekith", "Malekith", "Leader of the Dark Elves")],
      source: { label: "Disney+ · Thor: The Dark World", url: "https://www.disneyplus.com/en-us/browse/entity-7c4f4e28-4152-4f64-90ec-8b7f682c33d4" },
    },
    {
      id: "ragnarok", title: "Thor: Ragnarok", released: "2017-11-03",
      short: "Ragnarok", when: "After Civil War", order: 20173,
      event: "Hela threatens Asgard while Thor is stranded", location: "Sakaar and Asgard",
      summary: "Thor tries to escape Sakaar, where he meets the Hulk in the arena, before Hela can take control of Asgard.",
      cast: ["thor", "loki-original", "banner", credit("hela", "Hela", "Goddess of Death"), credit("valkyrie", "Valkyrie", "Asgardian warrior"), credit("korg", "Korg", "Sakaaran gladiator"), credit("grandmaster", "Grandmaster", "Ruler of Sakaar")],
      source: { label: "Disney+ · Thor: Ragnarok", url: "https://www.disneyplus.com/en-us/browse/entity-766280de-0c00-4781-a388-2c85c5b4e259" },
    },
    {
      id: "love-thunder", title: "Thor: Love and Thunder", released: "2022-07-08",
      short: "Love and Thunder", when: "After Endgame", order: 20258,
      event: "Thor and Jane confront Gorr", location: "New Asgard and the wider cosmos",
      summary: "Gorr hunts the gods. Thor joins Jane Foster, Valkyrie, and Korg after Jane takes up Mjolnir.",
      cast: ["thor", "jane", "valkyrie", "korg", credit("gorr", "Gorr", "God Butcher")],
      source: { label: "Disney+ · Thor: Love and Thunder", url: "https://www.disneyplus.com/en-us/browse/entity-0007d7a0-2515-411e-9294-2de6a7b8d00e" },
    },
  ],
};
