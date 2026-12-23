const assert = require("node:assert");
(async () => {
  const b = await require("playwright").chromium.launch({
    executablePath: "/usr/bin/chromium",
  });
  try {
    await Promise.all(
      [390, 1440].map(async (width) => {
        const p = await b.newPage({
          viewport: { width, height: 850 },
          reducedMotion: "no-preference",
        });
        const errors = [];
        p.on("pageerror", (e) => errors.push(e.message));
        p.on("console", (m) => {
          if (m.type() === "warning") console.log(m.text());
        });
        await p.goto("http://localhost:3000");
        console.log(
          width,
          await p.evaluate(() => [
            gsap.version,
            document.querySelector(".volume").style.cssText,
          ]),
        );
        await p.waitForTimeout(1100);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth === innerWidth,
          ),
        );
        await p.click(".volume");
        await p.waitForTimeout(950);
        const s = p.locator("summary").first();
        await s.focus();
        await p.keyboard.press("Enter");
        await p.waitForTimeout(400);
        assert(!(await p.isVisible("article")));
        await s.evaluate((el) => {
          el.click();
          el.click();
          el.click();
        });
        await p.waitForTimeout(400);
        assert(await p.isVisible("article"));
        await s.evaluate((el) => el.click());
        await p.emulateMedia({ reducedMotion: "reduce" });
        await p.waitForTimeout(300);
        assert(!(await p.isVisible("article")));
        assert.deepEqual(errors, []);
        console.log(width, "passed");
      }),
    );
  } finally {
    await b.close();
  }
})();
