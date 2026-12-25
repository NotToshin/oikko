import { chromium } from "playwright";
import assert from "node:assert/strict";
import { membership, links, phonePattern } from "./app/site.ts";

const base = process.env.QA_URL || "http://127.0.0.1:45082";
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" },
);
try {
  const p = await browser.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(7000);
  await p.route("https://www.googletagmanager.com/**", (r) =>
    r.fulfill({ body: "" }),
  );
  for (const route of [
    "/",
    ...links.map(([, path]) => path),
    "/resources/biniyog",
    "/privacy-policy",
    "/terms-and-conditions",
  ]) {
    await p.goto(base + route);
    assert.equal(
      await p.locator('a[href*="members.bdoikko.com"]').count(),
      0,
      route,
    );
    assert.ok(
      (await p.locator('a[href="' + membership + '"]').count()) >= 3,
      route,
    );
  }
  async function switchLanguage(lang, width) {
    if (width <= 960) await p.locator("button.menu").click();
    const button = p.locator("button.language:visible");
    assert.equal(await button.count(), 1);
    await button.click();
    await p.waitForSelector('html[lang="' + lang + '"]');
    if (width <= 960) {
      await p.locator("button.menu").click();
      await p.keyboard.press("Escape");
      await p.waitForSelector("button.menu[aria-expanded=false]");
      assert.ok(await p.locator("button.menu:focus").count());
    }
  }
  for (const width of [320, 390, 768, 960, 961, 1440]) {
    await p.setViewportSize({ width, height: 844 });
    await p.goto(base + "/");
    await switchLanguage("bn", width);
    await p.reload();
    await p.waitForSelector("html[lang=bn]");
    assert.match(await p.locator("h1").innerText(), /[অ-হ]/);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await switchLanguage("en", width);
    console.log("Language passed", width);
  }
  await p.locator("nav a.btn").click();
  await p.waitForURL(base + membership);
  await p.waitForSelector("form:not([inert])");
  assert.equal(await p.locator("[name=type]").inputValue(), "Membership");
  assert.match(await p.locator("[name=subject]").inputValue(), /Membership/);
  const phone = p.locator("[name=phone]");
  for (const [value, valid] of [
    ["123456", false],
    ["1234567", true],
    ["+880 1332 541019", true],
    ["123456789012345", true],
    ["1234567890123456", false],
    ["       ", false],
  ]) {
    await phone.fill(value);
    assert.equal(
      await phone.evaluate((el) => el.checkValidity()),
      valid,
      value,
    );
    assert.equal(
      new RegExp("^" + phonePattern + "$").test(value),
      valid,
      value,
    );
  }
  console.log("Membership and phone checks passed");
} finally {
  await browser.close();
}
