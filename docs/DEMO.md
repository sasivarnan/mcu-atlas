# MCU atlas Devpost draft

**Pitch**  
MCU atlas helps returning MCU fans trace a story across titles and identify what to watch next. Every connection is backed by a film, episode, or studio source. The spoiler shield uses the fan’s watch progress to decide what can be shown.

**Working demo**  
[Watch and browse](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/) · [Find a path](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/paths/) · [Explore the graph](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/graph/)

**How Relate is used**  
Relate WASM runs inside a browser Web Worker. Parameterized Cypher finds a path across event, title, and character relationships. A blocked-event set excludes unwatched spoilers before selecting a path. Cypher also finds crossover titles and joins watched status to a curated arc. The atlas persists watch state to an origin-private Relate store. The read-only [fixture](../examples/mcu-atlas.rl) is a portable snapshot of the same public catalog and contains no user data.

**Tools and disclosures**  
Astro, TypeScript, Tailwind CSS v4, Cytoscape.js, Relate WASM, and the Relate Node client for the offline fixture and migration check. Codex assisted with implementation and tests. OpenAI ImageGen generated design studies and the original archive illustration. The app uses curated summaries and editorial connections with cited sources.

## 90–120 second demo script

| Time | Screen action |
| --- | --- |
| 0:00–0:15 | Open the timeline on a phone-width viewport. Explain the returning-fan question and show where the next title appears. |
| 0:15–0:40 | Open **Find a path**, run **First Steps → Doomsday**, and point to the studio announcement in the middle of the graph-derived path. |
| 0:40–1:05 | Switch to **Endgame → Loki**. Show the spoiler gate, then load **Try a sample watch history** and open the sources on the resulting path. |
| 1:05–1:25 | Mark a title watched on the timeline and reload. Show that the next recommendation advances and remains advanced after reload. |
| 1:25–1:40 | Expand **View Cypher** and show the attached fixture and one-command reproducibility check. |

## Submission items

- Add the URL of the public GitHub repository and tag it with the GitHub topic `relate`.
- Include the working demo URL and the short recording if available. This file is a recording script.
- Include setup instructions and the tool disclosures above.

[Official rules](https://relate.devpost.com/rules) · [Submission checklist](https://relate.devpost.com/)
