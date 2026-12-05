import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const tenRings: ArcExpansion = {
  id: "ten-rings", name: "Shang-Chi and the Ten Rings",
  description: "Follow Shang-Chi and his family through the conflict over the Ten Rings.",
  chapters: [
    {
      id: "shang-chi", title: "Shang-Chi and the Legend of the Ten Rings", released: "2021-09-03",
      short: "Shang-Chi", when: "After Endgame", order: 20239,
      event: "Shang-Chi confronts his father’s past", location: "San Francisco and Ta Lo",
      summary: "The Ten Rings draw Shang-Chi back into his family’s affairs and toward Ta Lo with his friend Katy.",
      cast: [credit("shang-chi", "Shang-Chi", "Son of Wenwu"), credit("wenwu", "Xu Wenwu", "Leader of the Ten Rings"), credit("xialing", "Xu Xialing", "Shang-Chi’s sister"), credit("katy", "Katy", "Shang-Chi’s friend"), "trevor", "wong"],
      source: { label: "Disney+ · Shang-Chi and the Legend of the Ten Rings", url: "https://www.disneyplus.com/en-us/browse/entity-92243dd0-bcfe-4365-ae76-1fa3cf1a2ab9" },
    },
  ],
};
