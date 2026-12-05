import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const ironMan: ArcExpansion = {
  id: "iron-man", name: "Iron Man and Stark Industries",
  description: "Follow Tony Stark from his first suit through the consequences of making Iron Man public.",
  chapters: [
    {
      id: "iron-man", title: "Iron Man", released: "2008-05-02",
      short: "Iron Man", when: "Early MCU", order: 20080,
      event: "Tony Stark builds an armored suit", location: "Afghanistan",
      summary: "Captured after a weapons demonstration, Tony Stark builds an armored suit to escape and changes the direction of Stark Industries.",
      cast: ["tony", credit("pepper", "Pepper Potts", "Stark Industries"), credit("rhodey", "James Rhodes", "Tony’s military liaison"), credit("stane", "Obadiah Stane", "Stark Industries executive"), credit("insen", "Ho Yinsen", "Captive surgeon")],
      source: { label: "Disney+ · Iron Man", url: "https://www.disneyplus.com/en-us/browse/entity-0c520152-b81f-4c20-9310-003debd1947e" },
    },
    {
      id: "iron-man-2", title: "Iron Man 2", released: "2010-05-07",
      short: "Iron Man 2", when: "Early MCU", order: 20100,
      event: "Tony faces pressure over his armor", location: "United States and Monaco",
      summary: "The government wants Stark’s armor technology while a rival with his own arc reactor challenges him.",
      cast: ["tony", "pepper", "rhodey", "natasha", credit("ivan-vanko", "Ivan Vanko", "Whiplash")],
      source: { label: "Disney+ · Iron Man 2", url: "https://www.disneyplus.com/en-us/browse/entity-85c5529d-c053-4fa4-9957-4906eb5aedc6" },
    },
    {
      id: "iron-man-3", title: "Iron Man 3", released: "2013-05-03",
      short: "Iron Man 3", when: "After The Avengers", order: 20132,
      event: "Tony investigates the Mandarin’s attacks", location: "United States",
      summary: "A series of attacks pushes Tony to investigate the Mandarin while protecting the people closest to him.",
      cast: ["tony", "pepper", "rhodey", credit("trevor", "Trevor Slattery", "The Mandarin performer"), credit("killian", "Aldrich Killian", "A.I.M. founder")],
      source: { label: "Disney+ · Iron Man 3", url: "https://www.disneyplus.com/en-us/browse/entity-e8569c2d-85ec-42a4-8811-b2618d494a40" },
    },
    {
      id: "all-hail-the-king", title: "Marvel One-Shot: All Hail the King", released: "2014-02-25",
      format: "Short", short: "All Hail the King", when: "After Iron Man 3", order: 20134,
      event: "Trevor is interviewed in prison", location: "Seagate Prison",
      summary: "A filmmaker interviews Trevor Slattery about the persona he played in Iron Man 3.",
      cast: ["trevor"],
      source: { label: "Disney+ · MCU release guide", url: "https://www.disneyplus.com/explore/articles/marvel-movies-in-order" },
    },
  ],
};
