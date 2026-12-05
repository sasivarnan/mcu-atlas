# MCU atlas

Find out how two MCU stories connect and what to watch next. MCU atlas is an unofficial fan atlas for viewers catching up across films and series.

[Live atlas](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/) · [Find a path](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/paths/) · [Catalog updates](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/updates/) · [85-second demo](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/demo/) · [Devpost draft and tool disclosures](docs/DEMO.md)

## Run

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

For the production build, run `npm run build` and `npm run preview`. Deploy `dist/` to a static HTTPS host. OPFS is also available on localhost.

## Try it

1. Open **Find a path**. Run **First Steps → Doomsday**. The route crosses two events. The middle edge cites the studio announcement.
2. Try **Endgame → Loki** with the spoiler shield enabled. The route is withheld with a fresh watch history. **Try a sample watch history** reveals the sourced path without changing your watchlist.
3. Open **Watchlist**, expand a supported season, and mark individual episodes or the season. In **Timeline**, mark **The Avengers** watched. The Loki arc advances to **Avengers: Endgame**. Reload to check persistence and use the info icon to see the recommendation rationale.
4. Open **Graph** and search for **Avengers: Doomsday**. Switch between **Direct links** and **Two hops**, follow a connection, then use **Previous node** or **Full map** to go back. **Details** opens the relevant facts and source links. Open **View Cypher** on a path or timeline to see the query behind the result.

## How Relate is used

Astro sends static HTML first. A dedicated Web Worker starts **@relate/relate-wasm 1.5.0** after the page can paint. Relate executes parameterized Cypher to find up to three available paths of up to seven connections, preferring shorter paths and direct story links on ties across events, titles, and characters. Unwatched spoiler events are excluded before selecting a path. The query can report a withheld path without exposing its hidden steps to the page. Curated watch paths are also traversed in Cypher, using the watched state to pick the next released title and the graph to find shared crossover titles.

The [published fixture](https://continuity-mcu-atlas.sasivarnan.chatgpt.site/catalog.rl) is also available for direct download. The live browser store is `opfs://continuity`. The graph browser and path finder use a fresh, in-memory copy of the public catalog, so opening a story link can run a query without waiting for an exclusive lock on the watch store. D3 lays out the catalog at build time and traces shared titles on the crossover map. Cytoscape.js renders the full catalog and a focused view with separate rings for one and two hops. Closing the focused view restores the map position. Episodes are graph nodes and spoiler gates can use an episode instead of the whole season. A version 3 migration preserves completed seasons by marking their episodes watched. Browser-local watch preferences reconcile changes from a second tab if OPFS is locked. Catalog updates replace changed relationships and remove retired nodes while preserving watch history on stable title IDs.

### Persistent fixture

[examples/mcu-atlas.rl](examples/mcu-atlas.rl) is a public-catalog snapshot built from the same seed statements as the browser. It contains no watch history. Inspect it directly with the Relate CLI if installed.

```sh
relate --database examples/mcu-atlas.rl --read-only "MATCH (event:Event)-[:SUPPORTED_BY]->(source:Source) RETURN event.name, source.label ORDER BY event.name"
```

Regenerate to a new path with `npm run graph:seed -- /path/to/mcu-atlas.rl`.

### Verify

```sh
npm run verify
```

This builds the app, runs its bundled WASM worker in Node, and checks that the complete catalog matches the graph HTML. It exercises sourced path traversal, spoiler withholding, watched state, cross-tab preference reconciliation, snapshot counts, and a persisted catalog migration that removes a retired title while retaining a watched title.

## Editorial policy

The catalog is a curated subset of the MCU and selected legacy X-Men titles. Keep stable title IDs, attach a source to each claim, and label on-screen events, studio announcements and editorial connections. Update `src/data/catalog.ts`, increment the catalog version, regenerate the persistent fixture, and update the changelog. The browser applies the catalog update on the next visit.

MCU atlas uses Astro, TypeScript, Tailwind CSS v4, D3 Force, D3 Selection, D3 Transition, Cytoscape.js, Relate WASM and the Relate Node client. Codex assisted with implementation and verification, and OpenAI ImageGen generated the design studies and original archive illustration.
