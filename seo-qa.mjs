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
const routes = [
  "/",
  ...links.map(([, route]) => route),
  "/resources/biniyog",
  "/resources/contributions",
  "/resources/withdrawals",
  "/privacy-policy",
  "/terms-and-conditions",
];
const imageUrls = new Set(
  [...sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((m) => m[1]),
);
assert.ok(imageUrls.has(domain + "/art/member-overview.webp"));
for (const url of imageUrls) {
  assert.ok(url.startsWith(domain + "/art/"));
  const image = await fetch(new URL(new URL(url).pathname, origin), {
    method: "HEAD",
  });
  assert.equal(image.status, 200, url);
  assert.match(image.headers.get("content-type") ?? "", /^image\//);
}
const english = [...routes];
for(const route of english) routes.push(route === "/" ? "/bn" : "/bn"+route);
assert.deepEqual(urls.sort(), routes.map((path) => domain + path).sort());
assert.ok(
  (await get("/robots.txt")).includes("Sitemap: " + domain + "/sitemap.xml"),
);
const titles = new Set(),
  descriptions = new Set();
for (const path of routes) {
  const html = await get(path);
  const en=path.replace(/^\/bn(?=\/|$)/,"") || "/";
  const bn=en==="/" ? "/bn" : "/bn"+en;
  for(const [language,target] of [["en-BD",en],["bn-BD",bn],["x-default",en]])
    assert.ok(html.includes('hrefLang="'+language+'" href="'+domain+target+'"'),path);
  assert.ok(html.includes('<html lang="'+(path===bn?"bn":"en")+'"'),path);
  const card=html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.equal(card,domain+"/social/"+(en.slice(1).replaceAll("/","-")||"home"));
  const preview=await fetch(new URL(new URL(card).pathname,origin));
  assert.equal(preview.status,200);
  assert.match(preview.headers.get("content-type"),/^image\/png/);
  const footer = html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
  for (const route of ["/privacy-policy", "/terms-and-conditions"]) {
    assert.ok(
      footer.includes('href="' + (path===bn?'/bn':'') + route + '"'),
      path + " footer " + route,
    );
  }
  if(en!=="/resources/contributions") assert.doesNotMatch(html, /৳5,000|৳60,000|৫,০০০ টাকা|৬০,০০০ টাকা/);
  if (
    [
      "/terms-and-conditions",
      "/how-it-works",
      "/resources",
      "/resources/biniyog",
    ].includes(path)
  ) {
    assert.ok(html.includes("৳1,000") && html.includes("৳12,000"), path);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  assert.ok(title && !titles.has(title), path + " title");
  assert.ok(
    description && !descriptions.has(description),
    path + " description",
  );
  assert.ok(description.length >= 70 && description.length <= 160,path);
  assert.ok(footer.includes('href="'+(path===bn?en:bn)+'"'),path);
  assert.ok(sitemap.includes('hreflang="bn-BD" href="'+domain+bn+'"'),path);
  assert.ok(title.replaceAll("&amp;", "&").length <= 60, path + " title length");
  titles.add(title);
  descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
  assert.ok(
    html.includes('rel="canonical" href="' + domain + path + '"'),
    path,
  );
  assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
  const scripts = [
    ...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ].map((match) => JSON.parse(match[1]));
  const graph = scripts.find((item) => item["@graph"])["@graph"];
  const page = scripts.find((item) => item["@id"] === domain + path + "#page");
  assert.equal(page?.url, domain + path);
  if (en !== "/") {
    assert.equal(page.breadcrumb.itemListElement.at(-1).item, page.url);
  }
  if (en === "/resources/biniyog") {
    assert.equal(page["@type"], "FAQPage");
    assert.equal(page.mainEntity.length, 7);
    for (const question of page.mainEntity) {
      assert.ok(html.includes("<h3>" + question.name + "</h3>"));
      assert.ok(html.includes("<p>" + question.acceptedAnswer.text + "</p>"));
    }
  }
  assert.doesNotMatch(html, /<a\b[^>]* href="(?:#)?"/);
  for (const icon of [
    "LinkedIn",
    "Facebook",
    "Instagram",
    "YouTube",
    "WhatsApp",
  ]) {
    assert.ok(!footer.includes('aria-label="' + icon + '"'));
  }
  const org = graph.find((node) => node["@type"] === "Organization");
  assert.equal(org.telephone, internationalPhone);
  assert.equal(org.email, email);
  for (const href of [phoneHref, "mailto:" + email]) {
    assert.equal(
      html.split('href="' + href + '"').length - 1,
      en === "/contact" && href === "mailto:" + email
        ? 3
        : en === "/contact" ||
            (href === "mailto:" + email &&
              ["/privacy-policy", "/terms-and-conditions"].includes(en))
          ? 2
          : 1,
      path + " " + href,
    );
  }
  assert.ok(
    html.includes('property="og:image"') &&
      html.includes('name="twitter:card"'),
  );
  console.log(path, title.length, description.length, title);
}
// Contact variants prefill a single form, so they share its localized canonical.
for (const path of ["/contact", "/bn/contact"]) {
  const contact = await get(path);
  const description = contact.match(/<meta name="description" content="([^"]+)"/)?.[1];
  const jobLinks = [...(await get(path.replace("/contact", "/career"))).matchAll(/href="([^"]+\?job=[^"#]+)/g)];
  assert.equal(jobLinks.length, 4);
  for (const variant of [path + "?topic=membership", ...jobLinks.map(m => m[1])]) {
    const variantHtml = await get(variant);
    assert.ok(variantHtml.includes('rel="canonical" href="' + domain + path + '"'), variant);
    assert.ok(variantHtml.includes('name="description" content="' + description + '"'), variant);
  }
}
await get("/oikko-check-missing", 404);
console.log("All public pages passed.");
