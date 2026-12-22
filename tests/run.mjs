import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("reports", { recursive: true });
const base = process.env.BASE || "http://localhost:4321";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
try {
  const context = await browser.newContext({
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  page.setDefaultTimeout(45000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.warn(m.text().slice(0, 180));
  });
  await page.goto(base + "/");
  const click = (s) => page.locator(s).first().click();
  const planes = page.locator(".plane");
  const transforms = () =>
    planes.evaluateAll((list) =>
      list.map((el) => getComputedStyle(el).transform),
    );
  assert.deepEqual(await transforms(), ["none", "none", "none"]);
  for (const hit of await page.locator(".hit").all()) {
    await hit.focus();
    await page.keyboard.press("Enter");
    assert.equal(
      await page.locator(".hint").textContent(),
      await hit.getAttribute("data-info"),
    );
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => scrollTo({ top: 330, behavior: "instant" }));
  await page.waitForFunction(() =>
    getComputedStyle(document.querySelector(".plane")).transform.startsWith(
      "matrix3d",
    ),
  );
  assert.equal(new Set(await transforms()).size, 3);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => {
    document.activeElement.blur();
    scrollTo({ top: 0, behavior: "instant" });
  });
  const audit = async () => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    for (const v of violations) {
      console.log(
        v.id,
        v.nodes.length,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      );
      errors.push(v.id);
    }
  };
  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "reports/" + width + ".png" });
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      errors.push("overflow " + width);
  }
  await click("[data-solution='1']");
  assert.equal(await page.locator(".solution-detail:visible").count(), 1);
  await click(".solution-detail:visible [data-brief]");
  assert.match(await page.locator("#email textarea").inputValue(), /agent/);
  await page.locator("#email textarea").fill("");
  await click("#menu");
  await click('nav a[href="/#projects"]');
  await click('.filters button:text-is("AI")');
  assert.equal(await page.locator(".card:visible").count(), 4);
  assert.equal(
    await page
      .locator('.card[href="/projects/resolution-intelligence/"]')
      .isVisible(),
    true,
  );
  assert.equal(await page.locator("#email").count(), 1);
  assert.equal(
    await page.locator("#email").evaluate((f) => f.checkValidity()),
    false,
  );
  await click("[aria-label='Copy email']");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    await page.locator("#email").getAttribute("data-to"),
  );
  await click("[data-skill]");
  await page.keyboard.press("Escape");
  for (let n = 0; n < 7; n++) {
    await click('[data-demo="' + n + '"]');
    await click("#steps button:last-child");
    await click("#play");
    await click("#reset");
    assert.equal(
      await page
        .locator("#steps button:first-child")
        .getAttribute("aria-pressed"),
      "true",
    );
  }
  await click(".ask");
  await click("#chat .chips button");
  assert.match(await page.locator("[role=log]").innerText(), /AI search/);
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+k");
  await page.fill("#find input", "tracing");
  await page.fill("#find input", "pgvector");
  await click(".results a:visible");
  await page.waitForURL("**/projects/agentic-rag/");
  await click("[data-copy]");
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    page.url(),
  );
  await page.goto(base + "/");
  await page.setViewportSize({ width: 1280, height: 850 });
  await audit();
  await click("#theme");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await page.screenshot({ path: "reports/light.png" });
  await audit();
  const seen = new Set();
  for (const path of [
    "/",
    ...(await page
      .locator(".card")
      .evaluateAll((as) => as.map((a) => a.pathname))),
    "/recruiter/",
    "/blog/",
  ]) {
    await page.goto(base + path);
    const links = await page
      .locator("a[href],img[src]")
      .evaluateAll((as) => as.map((a) => a.href || a.src));
    for (const link of links) {
      if (!link.startsWith(base) || seen.has(link)) continue;
      seen.add(link);
      const r = await context.request.get(link);
      assert(r.ok(), link);
      const hash = new URL(link).hash;
      if (hash)
        assert((await r.text()).includes('id="' + hash.slice(1) + '"'), link);
    }
  }
  assert.equal(
    (await context.request.get(base + "/missing-page/")).status(),
    404,
  );
  console.log("Internal URLs", seen.size, "errors", errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
