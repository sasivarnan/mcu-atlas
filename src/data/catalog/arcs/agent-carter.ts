import { credit } from "../arc.ts";
import type { ArcExpansion } from "../arc.ts";

export const agentCarter: ArcExpansion = {
  id: "agent-carter", name: "Agent Carter · Legacy Television",
  description: "Follow Peggy Carter’s postwar assignments in the Marvel Television series.",
  chapters: [
    {
      id: "carter-1", title: "Agent Carter · Season 1", released: "2015-01-06",
      format: "Series", short: "Agent Carter S1", when: "Postwar television continuity", order: 19462,
      event: "Peggy helps clear Howard Stark’s name", location: "New York City",
      summary: "Peggy investigates the theft of Howard Stark’s inventions with help from his butler, Edwin Jarvis.",
      cast: ["peggy", "howard", credit("jarvis", "Edwin Jarvis", "Howard Stark’s butler"), credit("sousa", "Daniel Sousa", "SSR agent")],
      source: { label: "Marvel · Agent Carter · Season 1", url: "https://www.marvel.com/tv-shows/agent-carter/1" },
      episodeSource: { label: "TVmaze · Marvel's Agent Carter episode guide", url: "https://www.tvmaze.com/shows/336/marvels-agent-carter/episodes" },
      episodes: [
        "Now Is Not the End", "Bridge and Tunnel", "Time and Tide", "The Blitzkrieg Button",
        "The Iron Ceiling", "A Sin to Err", "Snafu", "Valediction",
      ],
    },
    {
      id: "carter-2", title: "Agent Carter · Season 2", released: "2016-01-19",
      format: "Series", short: "Agent Carter S2", when: "Postwar television continuity", order: 19472,
      event: "Peggy investigates a case in Los Angeles", location: "Los Angeles",
      summary: "A case takes Peggy to Los Angeles and into an investigation involving a dangerous new substance.",
      cast: ["peggy", "jarvis", "sousa", credit("whitney-frost", "Whitney Frost", "Actor and inventor")],
      source: { label: "Marvel · Agent Carter · Season 2", url: "https://www.marvel.com/tv-shows/agent-carter/2" },
      episodeSource: { label: "TVmaze · Marvel's Agent Carter episode guide", url: "https://www.tvmaze.com/shows/336/marvels-agent-carter/episodes" },
      episodes: [
        "The Lady in the Lake", "A View in the Dark", "Better Angels", "Smoke & Mirrors",
        "The Atomic Job", "Life of the Party", "Monsters", "The Edge of Mystery",
        "A Little Song and Dance", "Hollywood Ending",
      ],
    },
  ],
};
