# MCU atlas

Find out how two MCU stories connect and what to watch next. MCU atlas is an unofficial fan atlas for viewers catching up across films and series.

[Live atlas](https://sasivarnan.github.io/mcu-atlas/) · [Find a path](https://sasivarnan.github.io/mcu-atlas/paths/) · [Catalog updates](https://sasivarnan.github.io/mcu-atlas/updates/) · [Devpost draft and tool disclosures](docs/DEMO.md)

## Use case

MCU stories often cross from a film into a series, and the scenes that explain a connection can spoil a title or episode a fan has yet to watch. MCU atlas connects titles, events, and characters to their sources and uses watch progress to show either a safe route or the titles and episodes needed to unlock one.

## How it uses Relate

- **Mode** — In memory for the interactive graph explorer and Find a path. The TypeScript worker opens these graphs with `new RelateDb()` in Relate WASM.
- **Why this mode** — The public catalog loads into the browser, so interactive Cypher queries run locally without a database server or an API key. The graph explorer and path finder can each run independently of the durable watch store.
- **What the graph models** — Films, series, episodes, characters, story events, arcs, viewer watch progress, and sources that support story links.

Astro sends static HTML first. A dedicated Web Worker starts **@relate/relate-wasm 1.5.0** after the page can paint. Relate executes parameterized Cypher to find up to three available paths of up to seven connections, preferring shorter paths and direct story links on ties across events, titles, and characters. If the spoiler shield blocks every available route, a second query ranks those paths by the number of distinct unwatched titles or episodes needed to unlock them. Only the winning watch units leave the worker. Curated watch paths are also traversed in Cypher, using the watched state to pick the next released title and the graph to find shared crossover titles.

Watch progress uses a separate browser-local Relate store at `opfs://continuity`. Find a path loads only the nodes and relationships that its route queries traverse. D3 lays out the catalog at build time and traces shared titles on the crossover map. Cytoscape.js renders the full catalog and a focused view with separate rings for one and two hops. Closing the focused view restores the map position. Episodes are graph nodes and spoiler gates can use an episode instead of the whole season. A version 3 migration preserves completed seasons by marking their episodes watched. Browser-local watch preferences reconcile changes from a second tab if OPFS is locked. Catalog updates replace changed relationships and remove retired nodes while preserving watch history on stable title IDs.

## Setup and run

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

For the production build, run `npm run build` and `npm run preview`. Deploy `dist/` to a static HTTPS host. OPFS is also available on localhost.

### Try it

Use the **?** button next to homepage search for a short walkthrough of the atlas.

1. Open **Find a path**. Run **First Steps → Doomsday**. The route crosses two events. The middle edge cites the studio announcement.
2. Use **From** and **To** to search for a title, character, or event, or try the **Endgame → Loki** example with the spoiler shield enabled. With a fresh watch history, the catch-up plan lists **Avengers: Endgame** and **Loki · Season 1, Episode 1**. Mark those steps watched to reveal the sourced path, or use **Try a sample watch history** to preview it without changing your watchlist.
3. Open **Watchlist**, expand a supported season, and mark individual episodes or the season. In **Timeline**, open **View watch order**, select the Loki arc, and mark **The Avengers** watched. The recommendation advances to **Avengers: Endgame**. Reload to check persistence and use the info icon to see the recommendation rationale.
4. Open **Graph** and search for **Avengers: Doomsday**. Switch between **Direct links** and **Two hops**, follow a connection, then use **Previous node** or **Full map** to go back. **Details** opens the relevant facts and source links. Open **View Cypher** on a path or timeline to see the query behind the result.

## Where the data lives

[examples/mcu-atlas.rl](examples/mcu-atlas.rl) is an inspectable single-file Relate snapshot built from the same public catalog as the browser. It is also [available from the live site](https://sasivarnan.github.io/mcu-atlas/catalog.rl). It contains no watch history. Inspect it directly with the Relate CLI if installed.

```sh
relate --database examples/mcu-atlas.rl --read-only "MATCH (event:Event)-[:SUPPORTED_BY]->(source:Source) RETURN event.name, source.label ORDER BY event.name"
```

Regenerate to a new path with `npm run graph:seed -- /path/to/mcu-atlas.rl`.

## Verify

```sh
npm run verify
```

This checks the release inventory, verifies all episode and story references, builds the app, and runs its bundled WASM worker in Node. It compares every arc’s watch order with the Relate query, checks graph parity and sourced traversal, and exercises spoiler withholding, watch progress, and snapshot migration.

### Browser checks

```sh
npx playwright install chromium
npm run verify:browser
npm run measure:browser
```

The browser check uses a fresh mobile profile to find a path, select both endpoints, unlock it through the catch-up plan, and confirm its sources survive a reload. The measurement command records first paint, the first catch-up plan, and a repeat search in the same tab. It runs three fresh Chromium contexts with an emulated Pixel 7, 4 Mbps download, 150 ms network latency, and 4× CPU slowdown.

## Editorial policy

The October 2026 MCU timeline is the release inventory. The atlas also tracks later releases, announced Avengers films, and selected related legacy films and television series. Each arc includes source-linked characters and story events. Scene coverage grows with new research.

Add chapters in `src/data/catalog/arcs/` and include new arcs in `src/data/catalog.ts`. Keep title and episode IDs stable, choose the continuity explicitly in the story era, and cite the studio, publisher, or episode guide. Use `milestones.ts` for spoiler-gated events and `connections.ts` for sourced links between them. Update the release inventory when coverage changes, increment the catalog version, regenerate the fixture, and update the changelog. The browser applies the migration on the next visit.

MCU atlas uses Astro, TypeScript, Tailwind CSS v4, D3 Force, D3 Selection, D3 Transition, Cytoscape.js, Driver.js, Relate WASM and the Relate Node client. Codex assisted with implementation and verification, and OpenAI ImageGen generated the design studies and original archive illustration.
