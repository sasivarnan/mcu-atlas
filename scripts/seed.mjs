import { existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { Database } from '@relate/relate';
import { catalog } from '../src/data/catalog.ts';
import { catalogStatements } from '../src/data/graph.ts';

const destination = resolve(process.argv[2] ?? 'examples/continuity.rl');
if (existsSync(destination)) throw new Error('Choose a new path for the graph snapshot.');
mkdirSync(dirname(destination), { recursive: true });
const connection = Database.open(destination).connect();
for (const { cypher, params } of catalogStatements(catalog)) connection.query(cypher, params);
console.log(`Wrote catalog v${catalog.version} to ${destination}`);
