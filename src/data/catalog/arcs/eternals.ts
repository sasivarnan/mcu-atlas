import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const eternals: ArcExpansion = {
  id: "eternals", name: "The Eternals and the Celestials",
  description: "Follow the Eternals’ return and the threat that brings their team back together.",
  chapters: [
    {
      id: "eternals", title: "Eternals", released: "2021-11-05",
      short: "Eternals", when: "After Endgame", order: 20247,
      event: "The return of the Deviants reunites the Eternals", location: "Earth",
      summary: "Immortal protectors who have spent centuries apart regroup after the Deviants reappear.",
      cast: [credit("sersi", "Sersi", "Eternal who changes matter"), credit("ikaris", "Ikaris", "Eternal"), credit("thena", "Thena", "Eternal warrior"), credit("ajak", "Ajak", "Eternals leader"), credit("kingo", "Kingo", "Eternal and actor"), credit("sprite", "Sprite", "Eternal illusionist"), credit("phastos", "Phastos", "Eternal inventor"), credit("makkari", "Makkari", "Eternal speedster"), credit("druig", "Druig", "Eternal"), credit("gilgamesh", "Gilgamesh", "Eternal warrior")],
      source: { label: "Disney+ · Eternals", url: "https://www.disneyplus.com/en-us/browse/entity-b042efa2-6650-48fd-bf35-ea285a5a5649" },
    },
  ],
};
