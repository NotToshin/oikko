import assert from "node:assert/strict";
import {
  domain,
  links,
  internationalPhone,
  email,
  phoneHref,
} from "./app/site.ts";

const origin = process.env.QA_URL || "http://127.0.0.1:45082";
async function get(path, status = 200) {
  const response = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(response.status, status, path);
  return response.text();
}
const sitemap = await get("/sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);
const routes = ["/", ...links.map(([, route]) => route)];
assert.deepEqual(urls.sort(), routes.map((path) => domain + path).sort());
assert.ok(
  (await get("/robots.txt")).includes("Sitemap: " + domain + "/sitemap.xml"),
);
const titles = new Set(),
  descriptions = new Set();
for (const path of routes) {
  const html = await get(path);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  assert.ok(title && !titles.has(title), path + " title");
  assert.ok(
    description && !descriptions.has(description),
    path + " description",
  );
  titles.add(title);
  descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  assert.ok(
    html.includes('rel="canonical" href="' + domain + path + '"'),
    path,
  );
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
  const graph = JSON.parse(
    html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
  )["@graph"];
  const org = graph.find((node) => node["@type"] === "Organization");
  assert.equal(org.telephone, internationalPhone);
  assert.equal(org.email, email);
  for (const href of [phoneHref, "mailto:" + email]) {
    assert.equal(
      html.split('href="' + href + '"').length - 1,
      path === "/contact" ? 2 : 1,
      path + " " + href,
    );
  }
  assert.ok(
    html.includes('property="og:image"') &&
      html.includes('name="twitter:card"'),
  );
  console.log(path, title.length, description.length, title);
}
await get("/oikko-check-missing", 404);
console.log("All public pages passed.");
