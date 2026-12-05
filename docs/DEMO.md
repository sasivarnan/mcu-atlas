# MCU atlas Devpost draft

**Pitch**  
MCU atlas helps returning MCU fans trace a story across titles and identify what to watch next. Every connection is backed by a film, episode, or studio source. The spoiler shield uses the fan’s watch progress to decide what can be shown.

**Working demo**  
[Watch and browse](https://sasivarnan.github.io/mcu-atlas/) · [Find a path](https://sasivarnan.github.io/mcu-atlas/paths/) · [Explore the graph](https://sasivarnan.github.io/mcu-atlas/graph/) · [Watch the Devpost demo](https://sasivarnan.github.io/mcu-atlas/demo/)

**How Relate is used**  
Relate WASM runs inside a browser Web Worker. Parameterized Cypher finds a path across event, title, and character relationships. A blocked-event set excludes unwatched spoilers before selecting a path. When all routes are blocked, a second query returns the fewest distinct titles or episodes needed to unlock a path of up to seven connections, leaving the hidden events and sources in the worker. Cypher also finds crossover titles and joins watched status to a curated arc. The atlas persists watch state to an origin-private Relate store. The read-only [fixture](../examples/mcu-atlas.rl) is a portable snapshot of the same public catalog and contains no user data.

**Tools and disclosures**  
Astro, TypeScript, Tailwind CSS v4, D3 Force for layout, D3 Selection and D3 Transition for the crossover map, Cytoscape.js for the interactive graph, Driver.js for the optional tour, and Relate WASM with the Relate Node client for the offline fixture and migration check. Codex assisted with implementation and tests. OpenAI ImageGen generated design studies and the original archive illustration. The demo was recorded from the app and narrated with the Marius voice from Kyutai Pocket TTS. The app uses curated summaries and editorial connections with cited sources.

## Demo walkthrough

| Time | Screen |
| --- | --- |
| 0:00 | Meet MCU atlas, a story atlas for Marvel fans. |
| 0:09 | Browse the timeline, watchlist, and interactive graph. |
| 0:22 | See the two watch steps needed to connect Endgame to Loki. |
| 0:34 | Reveal the sourced route and the episode-two recommendation. |
| 0:49 | See the Cypher queries for visible and blocked paths. |
| 0:59 | Follow the request and response through the browser stack. |
| 1:17 | Try Endgame → Loki with an empty watchlist. |

The [86-second walkthrough](https://sasivarnan.github.io/mcu-atlas/demo/) uses a continuous browser recording and offers optional English captions. Download the [MP4](https://sasivarnan.github.io/mcu-atlas/demo.mp4?v=devpost) or the [graph screenshot](https://sasivarnan.github.io/mcu-atlas/graph-screenshot.jpg) for the submission. To reproduce the spoiler gate, open the [Endgame → Loki example](https://sasivarnan.github.io/mcu-atlas/paths/?from=Title%3Aendgame&to=Title%3Aloki1) with an empty watchlist and the spoiler shield on.

## Submission items

- Add the URL of the public GitHub repository and tag it with the GitHub topic `relate`.
- Include the working demo URL and the 86-second walkthrough.
- Include setup instructions and the tool disclosures above.

[Official rules](https://relate.devpost.com/rules) · [Submission checklist](https://relate.devpost.com/)
