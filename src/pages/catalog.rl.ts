import { readFile } from 'node:fs/promises';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => new Response(
  new Uint8Array(await readFile('examples/mcu-atlas.rl')),
  { headers: { 'Content-Type': 'application/octet-stream' } },
);
