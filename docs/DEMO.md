# MCU atlas Devpost draft

**Pitch**  
MCU atlas helps returning MCU fans trace a story across titles and identify what to watch next. Every connection is backed by a film, episode, or studio source. The spoiler shield uses the fan’s watch progress to decide what can be shown.

**Working demo**  
[Watch and browse](https://sasivarnan.github.io/mcu-atlas/) · [Find a path](https://sasivarnan.github.io/mcu-atlas/paths/) · [Explore the graph](https://sasivarnan.github.io/mcu-atlas/graph/)

**How Relate is used**  
Relate WASM runs inside a browser Web Worker. Parameterized Cypher finds a path across event, title, and character relationships. A blocked-event set excludes unwatched spoilers before selecting a path. When all routes are blocked, a second query returns the fewest distinct titles or episodes needed to unlock a path of up to seven connections, leaving the hidden events and sources in the worker. Cypher also finds crossover titles and joins watched status to a curated arc. The atlas persists watch state to an origin-private Relate store. The read-only [fixture](../examples/mcu-atlas.rl) is a portable snapshot of the same public catalog and contains no user data.

**Tools and disclosures**  
Astro, TypeScript, Tailwind CSS v4, D3 Force for layout, D3 Selection and D3 Transition for the crossover map, Cytoscape.js for the interactive graph, Driver.js for the optional tour, and Relate WASM with the Relate Node client for the offline fixture and migration check. Codex assisted with implementation and tests. OpenAI ImageGen generated design studies and the original archive illustration. The demo was recorded from the app and narrated with the Marius voice from Kyutai Pocket TTS. The app uses curated summaries and editorial connections with cited sources.

## Reproduce the walkthrough

Open the [Endgame → Loki example](https://sasivarnan.github.io/mcu-atlas/paths/?from=Title%3Aendgame&to=Title%3Aloki1) with an empty watchlist and the spoiler shield on. Mark Avengers: Endgame and Loki's first episode watched to reveal the sourced path and the next-episode recommendation. Open **View Cypher** to see the queries.

The submission video and optional caption file are delivered separately. A [graph screenshot](https://sasivarnan.github.io/mcu-atlas/graph-screenshot.jpg) is available for the submission.

## Submission items

- Add the URL of the public GitHub repository and tag it with the GitHub topic `relate`.
- Include the working atlas URL and the separate submission video.
- Include setup instructions and the tool disclosures above.

[Official rules](https://relate.devpost.com/rules) · [Submission checklist](https://relate.devpost.com/)
