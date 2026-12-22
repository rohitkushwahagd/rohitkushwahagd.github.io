import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("reports", { recursive: true });
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 850 },
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(30000);
  await page.goto((process.env.BASE || "http://localhost:4321") + "/");
  await page.evaluate(() => document.fonts.ready);
  const shot = async (name) =>
    page.screenshot({ path: "reports/motion-" + name + ".png" });
  const move = async (selector, offset = 100) => {
    await page
      .locator(selector)
      .first()
      .evaluate(
        (el, offset) =>
          window.scrollTo({
            top: window.scrollY + el.getBoundingClientRect().top - offset,
            behavior: "instant",
          }),
        offset,
      );
  };
  const click = (selector) => page.locator(selector).first().click();
  const animated = () =>
    page.evaluate(() =>
      document
        .getAnimations()
        .map((a) => a.animationName || a.transitionProperty),
    );
  await page.evaluate(() => {
    window.eventsSeen = [];
    document.addEventListener("animationstart", (e) =>
      window.eventsSeen.push(e.animationName),
    );
  });
  await click(".plane-1 .label");
  await page.waitForFunction(
    () => document.querySelector(".plane-1 .hit").ariaPressed === "true",
  );
  await page.locator(".stack").evaluate(async (el) => {
    const finite = el
      .getAnimations({ subtree: true })
      .filter(
        (a) =>
          a.timeline === document.timeline &&
          a.effect.getTiming().iterations !== Infinity,
      );
    await Promise.allSettled(finite.map((a) => a.finished));
  });
  await shot("lift");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".hit[aria-pressed=true]").count(), 0);
  await click("#theme");
  await page.waitForFunction(
    () => document.documentElement.dataset.theme === "light",
  );
  await page.waitForFunction(
    () => !document.documentElement.dataset.transition,
  );
  await move("#projects");
  await page.waitForTimeout(1500);
  await shot("projects");
  assert((await animated()).includes("reading"));
  await click('.filters button:text-is("AI")');
  await page.waitForFunction(
    () => !document.documentElement.dataset.transition,
  );
  assert.equal(await page.locator(".card:visible").count(), 4);
  await page.waitForTimeout(500);
  const events = await page.evaluate(() => [...new Set(window.eventsSeen)]);
  console.log("observed", events);
  for (const name of [
    "draw-route",
    "connect-node",
    "change-theme",
    "inspect-layer",
  ])
    assert(events.includes(name), name);
  await click("#theme");
  await page.waitForFunction(
    () => !document.documentElement.dataset.transition,
  );
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await move(".stack", 100);
    await click(".plane-2 .label");
    await page.waitForTimeout(580);
    await shot("stack" + width);
    await page.keyboard.press("Escape");
    await move(".card:visible");
    await page.waitForTimeout(1100);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await shot("projects" + width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
