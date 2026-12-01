// Screenshots and exercises the external showcase sections (Parts 6-8).
// Usage: node scripts/qa/external-sections.mjs [width] [height] [outdir] [reduce]
// Needs a running server on http://localhost:3000.
import fs from "node:fs";
import { chromium } from "playwright";

const [w = "1440", h = "900", out = "qa-out/external", reduce] = process.argv.slice(2);
const width = Number(w);
const height = Number(h);
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const page = await (
  await browser.newContext({
    viewport: { width, height },
    reducedMotion: reduce === "reduce" ? "reduce" : "no-preference",
    isMobile: width < 600,
    hasTouch: width < 600,
  })
).newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const go = async (id, offset = 0) => {
  await page.evaluate(([i, o]) => window.scrollTo(0, document.getElementById(i).offsetTop + o), [id, offset]);
  await page.waitForTimeout(1600);
};
const shot = (name) => page.screenshot({ path: `${out}/${name}.png` });
const shotEl = (id, name) => page.locator(`#${id}`).screenshot({ path: `${out}/${name}.png` });

const ids = ["join-us", "the-deal", "how-you-grow", "no-surprises", "most-admired", "open-scoreboard", "rituals", "what-we-got-wrong", "for-clients", "the-chain", "assemble"];
for (const id of ids) {
  await go(id);
  await page.evaluate((i) => window.scrollTo(0, document.getElementById(i).offsetTop + document.getElementById(i).offsetHeight - window.innerHeight), id);
  await page.waitForTimeout(1200);
  await shotEl(id, id);
}

// Interactions
await go("the-deal");
await page.locator("#the-deal [role=radio]").nth(1).click();
await page.waitForTimeout(1200);
await shotEl("the-deal", "the-deal-us");

await go("how-you-grow", 200);
await page.locator("#how-you-grow [role=tab]").nth(3).click();
await page.waitForTimeout(1200);
await shot("how-you-grow-promotion");

await go("no-surprises", 600);
for (const i of [0, 4]) {
  await page.locator("#no-surprises ul button").nth(i).click();
  await page.waitForTimeout(1400);
}
await shot("no-surprises-chat");

await go("open-scoreboard", 100);
await page.locator("#open-scoreboard [role=switch]").click();
await page.waitForTimeout(1500);
await shotEl("open-scoreboard", "scoreboard-open");

await go("rituals", 200);
await page.locator("#rituals button", { hasText: "Steal this" }).first().click();
await page.waitForTimeout(800);
await shot("rituals-stolen");

await go("what-we-got-wrong", 200);
await page.locator("#what-we-got-wrong [aria-pressed]").first().click();
await page.waitForTimeout(1200);
await shot("lessons-flipped");

await go("the-chain", 0);
await page.waitForTimeout(9500);
await shotEl("the-chain", "chain-results");

await go("assemble", 300);
await page.locator("#assemble [role=radio]").nth(0).click();
await page.waitForTimeout(1500);
await shotEl("assemble", "assemble-picked");

console.log(JSON.stringify({ viewport: await page.evaluate(() => ({ innerWidth, scrollWidth: document.documentElement.scrollWidth })), errors: [...new Set(errors)] }, null, 1));
await browser.close();
