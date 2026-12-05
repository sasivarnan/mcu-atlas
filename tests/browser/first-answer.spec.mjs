import { test, expect } from '@playwright/test';

const path = '/paths/?from=Title%3Aendgame&to=Title%3Aloki1';
const slow4G = {
  offline: false,
  latency: 150,
  downloadThroughput: 4_000_000 / 8,
  uploadThroughput: 750_000 / 8,
};

for (const run of [1, 2, 3]) {
  test(`measures first answer on a slow mobile connection, run ${run}`, async ({ page, context }) => {
    test.setTimeout(90_000);
    const session = await context.newCDPSession(page);
    await session.send('Network.enable');
    await session.send('Network.emulateNetworkConditions', slow4G);
    await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const answer = page.getByRole('region', { name: 'Catch up to unlock a path' });

    await page.goto(path, { waitUntil: 'commit' });
    await expect(answer).toBeVisible({ timeout: 65_000 });
    const cold = await page.evaluate(() => ({
      firstPaintMs: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0),
      firstAnswerMs: Math.round(performance.now()),
    }));
    const warmStart = performance.now();
    await page.getByRole('button', { name: 'Find path', exact: true }).click();
    await expect(answer).toBeVisible({ timeout: 10_000 });
    const warmAnswerMs = Math.round(performance.now() - warmStart);
    console.log(JSON.stringify({ run, ...cold, warmAnswerMs }));
  });
}
