# MCU atlas Devpost draft

**Pitch**  
MCU atlas helps returning MCU fans trace a story across titles and identify what to watch next. Every connection is backed by a film, episode, or studio source. The spoiler shield uses the fan’s watch progress to decide what can be shown.

**Working demo**  
[Watch and browse](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/) · [Find a path](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/paths/) · [Explore the graph](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/graph/) · [Watch the 85-second demo](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/demo/)

**How Relate is used**  
Relate WASM runs inside a browser Web Worker. Parameterized Cypher finds a path across event, title, and character relationships. A blocked-event set excludes unwatched spoilers before selecting a path. When all routes are blocked, a second query returns the fewest distinct titles or episodes needed to unlock a path of up to seven connections, leaving the hidden events and sources in the worker. Cypher also finds crossover titles and joins watched status to a curated arc. The atlas persists watch state to an origin-private Relate store. The read-only [fixture](../examples/mcu-atlas.rl) is a portable snapshot of the same public catalog and contains no user data.

**Tools and disclosures**  
Astro, TypeScript, Tailwind CSS v4, D3 Force for layout, D3 Selection and D3 Transition for the crossover map, Cytoscape.js for the interactive graph, Driver.js for the optional tour, and Relate WASM with the Relate Node client for the offline fixture and migration check. Codex assisted with implementation and tests. OpenAI ImageGen generated design studies and the original archive illustration. The app uses curated summaries and editorial connections with cited sources.

## Demo walkthrough

| Time | Screen |
| --- | --- |
| 0:00 | Browse the spoiler-aware timeline. |
| 0:08 | Follow the sourced path from First Steps to Doomsday. |
| 0:19 | See the shield withhold the route from Endgame to Loki. |
| 0:29 | Load sample watch history to reveal the sourced path. |
| 0:39 | Mark an episode watched and verify browser-local persistence. |
| 0:49 | Open an unlocked timeline event and check its source. |
| 0:58 | Explore the full network and zoom in to see node names. |
| 1:07 | Focus on a node and switch between direct links and two hops. |
| 1:15 | See the Cypher query that Relate runs in the browser worker. |

The [captioned walkthrough](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/demo/) is made from live app captures. Download the [MP4](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/demo.mp4) or the [graph screenshot](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/graph-screenshot.jpg) for the submission.

## Submission items

- Add the URL of the public GitHub repository and tag it with the GitHub topic `relate`.
- Include the working demo URL and the 85-second walkthrough.
- Include setup instructions and the tool disclosures above.

[Official rules](https://relate.devpost.com/rules) · [Submission checklist](https://relate.devpost.com/)
