import type { ArcExpansion } from "../arc.ts";

export const avengersFuture: ArcExpansion = {
  id: "avengers-future", name: "Announced Avengers Films",
  description: "Follow confirmed releases as the studios publish new information about the crossover.",
  chapters: [
    {
      id: "secret-wars", title: "Avengers: Secret Wars", released: "2027-12-17",
      format: "Film", announced: true, short: "Secret Wars", when: "Announced", order: 20299,
      event: "Marvel announces Avengers: Secret Wars", location: "Unconfirmed",
      summary: "Marvel has announced the film as a follow-up to Avengers: Doomsday. Plot events will be recorded after release.",
      cast: [],
      source: { label: "Marvel · Avengers: Secret Wars", url: "https://www.marvel.com/movies/avengers-secret-wars" },
    },
  ],
};
