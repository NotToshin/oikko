import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
const base = process.env.QA_URL || "http://127.0.0.1:45082";
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" },
);
const errors = [];
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 740 : 900 },
      hasTouch: width === 390,
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error" && !m.location().url.includes("/api/inquiry")) {
        console.error(m.location().url, m.text());
        errors.push(m.location().url + " " + m.text());
      }
    });
    await page.addInitScript(() => {
      window.metrics = { lcp: 0, cls: 0, events: 0 };
      for (const type of [
        "largest-contentful-paint",
        "layout-shift",
        "event",
      ]) {
        new PerformanceObserver((records) => {
          for (const e of records.getEntries()) {
            if (type === "layout-shift" && !e.hadRecentInput)
              window.metrics.cls += e.value;
            if (type === "largest-contentful-paint")
              window.metrics.lcp = e.startTime;
            if (type === "event")
              window.metrics.events = Math.max(
                window.metrics.events,
                e.duration,
              );
          }
        }).observe({ type, buffered: true, durationThreshold: 16 });
      }
      window.starts = [];
      document.addEventListener("animationstart", (e) =>
        window.starts.push(e.animationName),
      );
    });
    // The router restores position and ScrollSmoother measures content after navigation.
    // Re-target the page edge when the document changes during that transition.
    const scrollTo = async (bottom) => {
      await page.waitForTimeout(500);
      await page.waitForFunction(
        (end) => {
          const target = end
            ? document.documentElement.scrollHeight - innerHeight
            : 0;
          if (Math.abs(scrollY - target) > 1) {
            window.scrollTo({ top: target, behavior: "instant" });
            return false;
          }
          return end
            ? Math.abs(
                document.querySelector("footer").getBoundingClientRect()
                  .bottom - innerHeight,
              ) < 2
            : !document.querySelector("header.compact");
        },
        bottom,
        { timeout: 10000, polling: 250 },
      );
    };
    for (const path of [
      "",
      "about",
      "how-it-works",
      "investments",
      "resources",
      "career",
      "contact",
    ]) {
      await page.goto(base + "/" + path);
      if (path === "contact") await page.waitForSelector("form:not([inert])");
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
      });
      await page.waitForTimeout(1150);
      const data = await page.evaluate(() => [
        window.metrics,
        window.starts.filter((n) => n === "heading-line").length,
      ]);
      console.log(width, path || "home", data);
      assert.equal(data[1], 2);
      if (path === "") {
        const intro = page.locator(".introduction > h2");
        const initial = await intro.evaluate((el) => el.offsetHeight);
        await page.waitForFunction(
          () => {
            const text =
              document.querySelector(".type-copy em span")?.textContent;
            return text?.replace(/\s+/g, " ") === "Ethical Investing";
          },
          null,
          { timeout: 8000 },
        );
        await page.mouse.wheel(0, width === 390 ? 570 : 920);
        await intro.evaluate((el) =>
          el.scrollIntoView({ block: "center", behavior: "instant" }),
        );
        await page.waitForFunction(() => {
          const words = document.querySelectorAll(
            ".introduction > h2 span[style]",
          );
          return (
            words.length > 2 &&
            words[0].style.clipPath.startsWith("inset(-20% 0%") &&
            words[words.length - 1].style.clipPath.includes("100%")
          );
        });
        assert.equal(await intro.evaluate((el) => el.offsetHeight), initial);
        assert.match(
          await intro.innerText(),
          /greater possibilities for everyone/,
        );
        await page.evaluate(() =>
          window.scrollTo({ top: 0, behavior: "instant" }),
        );
        await page.waitForTimeout(600);
      }
      const file = ".next/cache/" + (path || "home") + width;
      const pic = await page.screenshot({ fullPage: true });
      await sharp(pic)
        .resize(width === 1440 ? 330 : 140)
        .png()
        .toFile(file + "-motion.png");
      for (const section of await page.locator("section,aside,footer").all()) {
        await section.evaluate((el) => {
          // Measure the actual page end, independent of the moving footer.
          if (el.matches("footer")) {
            window.scrollTo({
              top: document.documentElement.scrollHeight,
              behavior: "instant",
            });
          } else el.scrollIntoView({ behavior: "instant", block: "center" });
        });
        await page.waitForTimeout(55);
      }
      await page.locator("footer [data-enter]").first().waitFor();
      await scrollTo(true);
      // The final intersection can arrive after a snapshot of getAnimations().
      await page.waitForFunction(
        () =>
          [...document.querySelectorAll("[data-enter]")].every(
            (el) =>
              getComputedStyle(el).opacity === "1" &&
              !el.getAnimations().length,
          ),
        null,
        { timeout: 4000 },
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      assert.equal(
        await page
          .locator("[data-enter]")
          .evaluateAll((els) =>
            els.every((el) => getComputedStyle(el).opacity === "1"),
          ),
        true,
      );
      if (path === "resources") {
        const q = page.locator(".questions summary").nth(1);
        await q.focus();
        await page.keyboard.press("Enter");
        await page.waitForTimeout(370);
        assert.equal(
          await page.locator(".questions details").nth(1).getAttribute("open"),
          "",
        );
      }
    }
    await scrollTo(false);
    if (width === 390) {
      await page.locator(".menu").tap();
      await page.keyboard.press("Escape");
      await page.locator(".menu").tap();
      await page.locator("#links a").first().tap();
    } else await page.locator("#links a").first().click();
    await page.waitForURL("**/about");
    await page.goBack();
    await page.waitForURL("**/contact");
    await page.goForward();
    await page.waitForURL("**/about");
    for (const href of ["/career", "/resources", "/investments"]) {
      await scrollTo(width !== 390 && href === "/career");
      if (width === 390) await page.locator(".menu").tap();
      await page
        .locator(
          (width === 390 || href !== "/career" ? "#links" : "footer") +
            ' a[href="' +
            href +
            '"]',
        )
        .click();
      await page.waitForURL("**" + href);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForTimeout(100);
    assert.equal(await page.locator("[data-enter]").count(), 0);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
