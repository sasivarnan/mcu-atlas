import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const ironheart: ArcExpansion = {
  id: "ironheart", name: "Ironheart and the Hood",
  description: "Follow Riri Williams as she returns to Chicago and faces an adversary with unfamiliar powers.",
  sharedSteps: [
    { title: "wakanda", short: "Wakanda Forever", event: "talokan", reason: "Meet Riri Williams in her first MCU film before the series follows her to Chicago." },
  ],
  watchOrder: ["wakanda", "ironheart"],
  chapters: [
    {
      id: "ironheart", title: "Ironheart", released: "2025-06-24",
      format: "Series", short: "Ironheart", when: "After Wakanda Forever", order: 20258,
      event: "Riri Williams returns to Chicago", location: "Chicago",
      summary: "Riri works on a new suit of armor and crosses paths with Parker Robbins, whose abilities take her outside the world of engineering.",
      cast: [credit("riri", "Riri Williams", "Ironheart"), credit("hood", "Parker Robbins", "The Hood"), credit("natalie", "Natalie Washington", "Riri’s childhood friend")],
      source: { label: "Marvel · Ironheart", url: "https://www.marvel.com/tv-shows/ironheart/1" },
      episodes: [
        "Take Me Home", "Will the Real Natalie Please Stand Up?", "We in Danger, Girl", "Bad Magic",
        "Karma’s a Glitch", "The Past Is the Past",
      ],
    },
  ],
};
