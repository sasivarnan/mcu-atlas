import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const strange: ArcExpansion = {
  id: "strange", name: "Doctor Strange and the Mystic Arts",
  description: "Follow Stephen Strange from Kamar-Taj to his encounter with the multiverse.",
  sharedSteps: [
    { title: "no-way-home", short: "No Way Home", event: "no-way-home-opening", reason: "See what happens when Peter asks Strange for help." },
    { title: "multiverse-madness", short: "Multiverse of Madness", event: "strange-multiverse", reason: "Follow Strange and Wong into the next multiverse story." },
  ],
  watchOrder: ["doctor-strange", "no-way-home", "multiverse-madness"],
  chapters: [
    {
      id: "doctor-strange", title: "Doctor Strange", released: "2016-11-04",
      short: "Doctor Strange", when: "After Civil War", order: 20168,
      event: "Stephen Strange seeks help at Kamar-Taj", location: "Kathmandu and the Sanctums",
      summary: "An injury ends Strange’s surgical career. He seeks treatment at Kamar-Taj and discovers the mystic arts.",
      cast: ["strange", "wong", credit("ancient-one", "The Ancient One", "Master of the Mystic Arts"), credit("mordo", "Karl Mordo", "Kamar-Taj sorcerer"), credit("christine", "Christine Palmer", "Surgeon"), credit("kaecilius", "Kaecilius", "Rogue sorcerer")],
      source: { label: "Disney+ · Doctor Strange", url: "https://www.disneyplus.com/en-us/browse/entity-43a741e8-2369-4577-9bec-ef94f4aaae0b" },
    },
  ],
};
