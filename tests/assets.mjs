import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  const base = process.env.BASE || "http://localhost:4321";
  await page.goto(base + "/recruiter/");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    for (const a of document.links)
      if (a.origin === location.origin)
        a.href = "https://rohitkushwahagd.github.io" + a.pathname + a.hash;
  });
  const pdf = await page.pdf({
    path: "public/Rohit-Kushwaha.pdf",
    format: "A4",
    margin: { top: "14mm", left: "15mm", right: "15mm", bottom: "12mm" },
  });
  console.log(
    "PDF pages",
    pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length,
  );
  await page.goto(base + "/");
  await page.addStyleTag({
    content:
      "header,.ask,.metrics,.buttons,.social{display:none} .hero{height:630px}",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/preview.png" });
  for (const name of ["preview.png", "Rohit-Kushwaha.pdf"])
    fs.copyFileSync("public/" + name, "docs/" + name);
} finally {
  await browser.close();
}
