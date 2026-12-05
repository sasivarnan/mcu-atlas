import { buildCatalog } from "./catalog/build.ts";
import { originalCatalog } from "./catalog/original.ts";
import { addedConnections } from "./catalog/connections.ts";
import { milestones } from "./catalog/milestones.ts";
import { agentCarter } from "./catalog/arcs/agent-carter.ts";
import { agentsOfShield } from "./catalog/arcs/agents-of-shield.ts";
import { asgard } from "./catalog/arcs/asgard.ts";
import { avengersEditions } from "./catalog/arcs/avengers-editions.ts";
import { avengersFuture } from "./catalog/arcs/avengers-future.ts";
import { avengers } from "./catalog/arcs/avengers.ts";
import { cloakDagger } from "./catalog/arcs/cloak-dagger.ts";
import { daredevil } from "./catalog/arcs/daredevil.ts";
import { defenders } from "./catalog/arcs/defenders.ts";
import { doomsdayPrelude, doomsdayPreludeConnections, doomsdayPreludeEvents, preludeSources } from "./catalog/arcs/doomsday-prelude.ts";
import { eternals } from "./catalog/arcs/eternals.ts";
import { friendlySpiderMan } from "./catalog/arcs/friendly-spider-man.ts";
import { guardians } from "./catalog/arcs/guardians.ts";
import { hawkeye } from "./catalog/arcs/hawkeye.ts";
import { hulk } from "./catalog/arcs/hulk.ts";
import { inhumans } from "./catalog/arcs/inhumans.ts";
import { ironFist } from "./catalog/arcs/iron-fist.ts";
import { ironMan } from "./catalog/arcs/iron-man.ts";
import { ironheart } from "./catalog/arcs/ironheart.ts";
import { jessicaJones } from "./catalog/arcs/jessica-jones.ts";
import { lukeCage } from "./catalog/arcs/luke-cage.ts";
import { marvels } from "./catalog/arcs/marvels.ts";
import { midnight } from "./catalog/arcs/midnight.ts";
import { punisher } from "./catalog/arcs/punisher.ts";
import { quantum } from "./catalog/arcs/quantum.ts";
import { runaways } from "./catalog/arcs/runaways.ts";
import { shield } from "./catalog/arcs/shield.ts";
import { spiderLegacy } from "./catalog/arcs/spider-legacy.ts";
import { spiderMan } from "./catalog/arcs/spider-man.ts";
import { strange } from "./catalog/arcs/strange.ts";
import { teamThor } from "./catalog/arcs/team-thor.ts";
import { tenRings } from "./catalog/arcs/ten-rings.ts";
import { wakanda } from "./catalog/arcs/wakanda.ts";
import { whatIf } from "./catalog/arcs/what-if.ts";
import { wonderMan } from "./catalog/arcs/wonder-man.ts";
import { xmenAnimation } from "./catalog/arcs/xmen-animation.ts";
import { xmen } from "./catalog/arcs/xmen.ts";

export type { Arc, Character, Episode, Event, Narrative, SourceId, Title } from "./catalog/types.ts";

const foundingTitles = originalCatalog.titles.map(title => ({
  ...title,
  source: originalCatalog.events.find(event => event.title === title.id && !event.spoiler)?.source
    ?? originalCatalog.events.find(event => event.title === title.id)?.source,
}));

export const catalog = buildCatalog(
  {
    ...originalCatalog,
    titles: foundingTitles,
    sources: { ...originalCatalog.sources, ...preludeSources },
    events: [...originalCatalog.events, ...milestones, ...doomsdayPreludeEvents],
    narratives: [...originalCatalog.narratives, ...addedConnections, ...doomsdayPreludeConnections],
  },
  [
    agentCarter, agentsOfShield, asgard, avengersEditions, avengersFuture,
    avengers, cloakDagger, daredevil, defenders, doomsdayPrelude, eternals,
    friendlySpiderMan, guardians, hawkeye, hulk, inhumans,
    ironFist, ironMan, ironheart, jessicaJones, lukeCage,
    marvels, midnight, punisher, quantum, runaways,
    shield, spiderLegacy, spiderMan, strange, teamThor,
    tenRings, wakanda, whatIf, wonderMan, xmenAnimation,
    xmen,
  ],
  5,
);

export const { sources } = catalog;
export type Catalog = typeof catalog;
