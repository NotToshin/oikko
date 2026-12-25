import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const base = process.env.QA_URL || "http://127.0.0.1:45082";
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" },
);
const errors = new Set();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.route("https://www.googletagmanager.com/**",r=>r.fulfill({body:""}));
  page.on("pageerror", (e) => errors.add(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.location().url.includes("/api/inquiry"))
      errors.add(m.text());
  });
  const routes = [
    "",
    "about",
    "investments",
    "how-it-works",
    "resources",
    "career",
    "resources/biniyog",
    "resources/contributions",
    "resources/withdrawals",
    "privacy-policy",
    "terms-and-conditions",
    "contact",
  ];
  for (const width of [1920, 1440, 1280, 1024, 768, 430, 390, 360, 375, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of routes) {
      assert.equal((await page.goto(base + "/" + path, {waitUntil:"domcontentloaded"})).status(), 200);
      if (path === "contact") await page.waitForSelector("form:not([inert])");
      const check = await page.evaluate(async () => {
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        );
        await document.fonts.ready;
        return [
          document.body.scrollHeight,
          document.documentElement.scrollWidth,
          [...document.fonts]
            .filter((f) => f.status === "loaded")
            .map((f) => f.family),
          [...document.links].map((a) => a.getAttribute("href")),
          Array.from(document.querySelectorAll("main>*,aside,footer")).map(
            (x) => x.offsetHeight,
          ),
        ];
      });
      if (path === "how-it-works") {
        const label = page.getByText("Withdrawal Process", { exact: true });
        assert.ok(
          await label.evaluate((el) => el.scrollHeight <= el.clientHeight + 2),
        );
      }
      if (check[1] > width)
        errors.add(path + " overflows " + width + " to " + check[1]);
      if (
        !check[2].some((x) => /inter/i.test(x)) ||
        !check[2].some((x) => /play/i.test(x))
      )
        errors.add(check[2].join());
      for (const link of check[3])
        if (
          link.startsWith("/") && link !== "/bn" && !link.startsWith("/bn/") && link !== "/membership.pdf" &&
          !routes.includes(link.slice(1).split(/[?#]/)[0])
        )
          errors.add(link);
      if (process.env.QA_SCREENSHOTS !== '0' && (width === 1440 || width === 375)) {
        console.log(width, path, check[0], check[4].join(","));
        // Capture long pages in strips to avoid Chromium bitmap size limits.
        const tiles = [];
        for (let y = 0; y < check[0]; y += 800) {
          const input = await page.screenshot({clip: {x:0, y, width, height: Math.min(800, check[0]-y)}, fullPage:true});
          tiles.push({input, top:y, left:0});
        }
        const joined = await sharp({create:{width,height:check[0],channels:3,background:"white"}}).composite(tiles).png().toBuffer();
        await sharp(joined)
          .resize(width === 1440 ? 330 : 140)
          .png()
          .toFile(
            ".next/" +
              (process.env.QA_PREFIX || "") +
              (path || "home").replaceAll("/", "-") +
              width +
              ".png",
          );
      }
    }
  }
  await page.locator(".menu").click();
  await page.locator("#links a").nth(1).click();
  await page.waitForURL("**/investments");
  await page.locator(".controls button").last().click();
  assert.match(
    await page.locator(".sectors article").nth(1).innerText(),
    /Household/,
  );
  await page.locator("footer a[href='/career']").click();
  await page.locator(".jobs a").first().click();
  await page.waitForSelector("form:not([inert])");
  assert.match(await page.locator("[name=subject]").inputValue(), /Analyst/);
  assert.equal(
    await page.locator("form").evaluate((f) => f.checkValidity()),
    false,
  );
  assert.equal(
    (await page.request.post(base + "/api/inquiry", { data: {} })).status(),
    400,
  );
  if (process.env.QA_NO_SMTP === "1") {
    await page.fill("[name=name]", "Test");
    await page.fill("[name=email]", "qa@example.invalid");
    await page.fill("[name=phone]", "01700000000");
    await page.fill("textarea", "Offline validation test");
    const response = page.waitForResponse((r) =>
      r.url().endsWith("/api/inquiry"),
    );
    await page.locator("form button").click();
    assert.equal((await response).status(), 503);
    await page.getByText(/Unable to send/).waitFor();
  }
  await page.goto(base + "/resources");
  await page.locator(".questions summary").nth(1).click();
  assert.equal(await page.locator(".questions details[open]").count(), 1);
  await page.locator("footer a[href='/how-it-works']").click();
  await page.waitForURL("**/how-it-works");
  for (const path of ["sitemap.xml", "robots.txt"])
    assert.equal((await page.request.get(base + "/" + path)).status(), 200);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator("#links a").first().click();
  await page.waitForURL("**/about");
  await page.locator(".mission summary").last().click();
  await page.locator(".mission details[open] p").waitFor();
  await page.locator(".mission a").click();
  await page.waitForURL("**/about#values");
  await page.locator("aside a.white").click();
  await page.waitForURL("**/contact#inquiry");
  // The first logo click on a compact header expands navigation in place.
  if (await page.locator("header.compact").count()) {
    await page.locator("nav a").first().click();
    await page.locator("#links").waitFor();
  }
  await page.locator("nav a").first().click();
  await page.waitForURL(base + "/");
  await page.locator(".home .white").click();
  await page.waitForURL("**/how-it-works");
  await page
    .locator("#links a[aria-current=page][href='/how-it-works']")
    .waitFor();
  const steps = page.locator("main button[aria-expanded]");
  assert.equal(await steps.count(), 6);
  for (const step of await steps.all()) {
    await step.click();
    assert.equal(await step.getAttribute("aria-expanded"), "true");
  }
  assert.match(
    await (await page.request.get(base + "/sitemap.xml")).text(),
    /bdoikko\.com\/how-it-works/,
  );
  console.log([...errors]);
  assert.equal(errors.size, 0);
} finally {
  await browser.close();
}
