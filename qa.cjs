require("fs").mkdirSync("../shared", { recursive: true });
const assert = require("node:assert");
(async () => {
  const browser = await require("playwright").chromium.launch({
    executablePath: "/usr/bin/chromium",
  });
  try {
    for (const width of [1440, 390, 768, 320, 1200]) {
      const p = await browser.newPage({
        viewport: { width, height: width === 1200 ? 630 : 900 },
        reducedMotion: "reduce",
      });
      p.setDefaultTimeout(2500);
      await p.goto("http://localhost:3000");
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({
        path:
          width === 1200 ? "public/social.png" : "../shared/" + width + ".png",
        fullPage: width !== 1200,
      });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      if (width === 1440 || width === 390) {
        await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
        console.log(
          await p.evaluate(async () =>
            (await axe.run()).violations.map((v) => [v.id, v.nodes[0].target]),
          ),
        );
      }
      if (width < 761) {
        await p.click("#toggle");
        await p.keyboard.press("Escape");
      }
      await p.click(".volume");
      assert(await p.isVisible("article"));
      await p.click("#book0 summary");
      if (width < 761) await p.click("#toggle");
      await p.click("nav a");
      await p.focus("summary");
      await p.keyboard.press("Enter");
      assert(await p.isVisible("article"));
      await p.click("#faq summary");
      assert(await p.isVisible("#faq details p"));
      await p.click(".actions .btn");
      await p.click(".panel .btn");
      await p.click("text=Cancel");
      await p.click(".panel .btn");
      await p.click(".sub .btn");
      assert(p.url().endsWith("/success"));
      assert.equal(await p.locator("input").count(), 0);
      console.log(width, "ok");
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
