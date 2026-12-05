import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const marvels: ArcExpansion = {
  id: "marvels", name: "Captain Marvel and the Marvels",
  description: "Follow Carol Danvers, Kamala Khan, and Monica Rambeau through the stories that bring them together.",
  sharedSteps: [
    { title: "wandavision", short: "WandaVision", event: "westview-arrival", reason: "See Westview before following Monica Rambeau into The Marvels." },
  ],
  watchOrder: ["captain-marvel", "wandavision", "ms-marvel", "secret-invasion", "marvels"],
  chapters: [
    {
      id: "captain-marvel", title: "Captain Marvel", released: "2019-03-08",
      short: "Captain Marvel", when: "1995", order: 19950,
      event: "Carol Danvers searches for her identity", location: "Earth and Kree space",
      summary: "A Kree soldier’s arrival on Earth brings her together with a young Nick Fury and forces her to question what she remembers.",
      cast: [credit("carol", "Carol Danvers", "Captain Marvel"), "fury", credit("maria-rambeau", "Maria Rambeau", "Test pilot"), credit("talos", "Talos", "Skrull leader"), credit("yon-rogg", "Yon-Rogg", "Kree commander")],
      source: { label: "Disney+ · Captain Marvel", url: "https://www.disneyplus.com/en-us/browse/entity-1e383a14-1ea6-4345-9ab8-fd37618669af" },
    },
    {
      id: "ms-marvel", title: "Ms. Marvel", released: "2022-06-08",
      format: "Series", short: "Ms. Marvel", when: "After Endgame", order: 20257,
      event: "Kamala Khan discovers new abilities", location: "Jersey City",
      summary: "A Captain Marvel fan discovers that a family bangle can help her manifest unusual powers.",
      cast: [credit("kamala", "Kamala Khan", "Ms. Marvel"), credit("bruno", "Bruno Carrelli", "Kamala’s friend"), credit("najma", "Najma", "Clandestine leader")],
      source: { label: "Marvel · Ms. Marvel", url: "https://www.marvel.com/tv-shows/ms-marvel/1" },
      episodes: [
        "Generation Why", "Crushed", "Destined", "Seeing Red",
        "Time and Again", "No Normal",
      ],
    },
    {
      id: "marvels", title: "The Marvels", released: "2023-11-10",
      short: "The Marvels", when: "After Ms. Marvel", order: 20266,
      event: "Carol, Monica, and Kamala swap places", location: "Earth and Kree space",
      summary: "An investigation tangles the three heroes’ powers together, forcing them to coordinate whenever they use their abilities.",
      cast: ["carol", "kamala", credit("monica", "Monica Rambeau", "S.A.B.E.R. astronaut"), credit("dar-benn", "Dar-Benn", "Kree revolutionary"), "fury"],
      source: { label: "Disney+ · The Marvels", url: "https://www.disneyplus.com/en-us/browse/entity-75c90eca-8969-4edb-ac1a-7165cff2671c" },
    },
    {
      id: "secret-invasion", title: "Secret Invasion", released: "2023-06-21",
      format: "Series", short: "Secret Invasion", when: "After Endgame", order: 20265,
      event: "Nick Fury investigates an infiltration", location: "Earth",
      summary: "Fury returns to Earth and works with Talos as a faction of Skrulls uses shapeshifting to infiltrate powerful institutions.",
      cast: ["fury", "talos", credit("gravik", "Gravik", "Skrull insurgent"), credit("giah", "G’iah", "Talos’s daughter"), credit("sonya", "Sonya Falsworth", "MI6 agent")],
      source: { label: "Marvel · Secret Invasion", url: "https://www.marvel.com/tv-shows/secret-invasion/1" },
      episodes: [
        "Resurrection", "Promises", "Betrayed", "Beloved",
        "Harvest", "Home",
      ],
    },
  ],
};
