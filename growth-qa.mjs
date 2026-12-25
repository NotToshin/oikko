import assert from "node:assert/strict";
import {chromium} from "playwright";
const base="http://127.0.0.1:45082";
const browser=await chromium.launch({channel:"chrome"});
try{
 const p=await browser.newPage({reducedMotion:"reduce"});
 p.setDefaultTimeout(6000);
 await p.route("https://www.googletagmanager.com/**",r=>r.fulfill({body:""}));
 const errors=[];
 p.on("pageerror",e=>errors.push(e.message.slice(0,120)));
 const routes=[...(await (await fetch(base+"/sitemap.xml")).text()).matchAll(/<loc>https:\/\/bdoikko.com([^<]+)<\/loc>/g)].map(m=>m[1]);
 for(const width of [320,390,961,1440]){
  await p.setViewportSize({width,height:844});
  for(const route of routes.filter(s=>s.startsWith("/bn"))){
   await p.goto(base+route,{waitUntil:"domcontentloaded"});
   await p.evaluate(()=>document.fonts.ready);
   const result=await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector("h1").innerText,[...document.links].map(a=>a.getAttribute("href")).filter(h=>h.startsWith("/")&&!h.startsWith("/bn")&&h!=="/membership.pdf")]);
   if(result[0]>width||!/[অ-হ]/.test(result[1])||result[2].length) errors.push([width,route,result]);
  }
  console.log("Checked",width,errors.length);
 }
 await p.goto(base+"/resources");
 await p.keyboard.press("Tab");
 assert.equal(await p.locator(".skip-link:focus").count(),1);
 await p.keyboard.press("Enter");
 await p.waitForSelector("main:focus");
 const search=p.getByRole("searchbox");
 await search.fill("guaranteed");
 assert.equal(await p.locator(".questions details").count(),1);
 await search.press("Tab");
 await p.keyboard.press("Enter");
 assert.equal(await p.locator(".questions details[open]").count(),0);
 await search.fill("unmatchedphrases");
 assert.equal(await p.locator(".questions details").count(),0);
 await p.goto(base+"/bn/how-it-works");
 await p.locator(".calc input").first().fill("2000");
 assert.match(await p.locator(".calc output").innerText(),/২৪,০০০/);
 await p.getByRole("checkbox").first().press("Space");
 assert.ok(await p.getByRole("checkbox").first().isChecked());
 await p.goto(base+"/contact?topic=membership#inquiry");
 await p.waitForSelector("form:not([inert])");
 for(const [name,value] of Object.entries({name:"QA",email:"sample@example.invalid",phone:"0123456789",message:"Test only"}))await p.locator('[name="'+name+'"]').fill(value);
 for(const status of [502,204]){
  await p.route("**/api/inquiry",r=>r.fulfill({status}),{times:1});
  await p.locator("form button").click();
  await p.waitForSelector('form[aria-busy=false] [role=status]:not(:empty)');
  const events=await p.evaluate(()=>window.dataLayer.filter(e=>e.event==="membership_inquiry_accepted"));
  assert.deepEqual(events,status===204?[{event:"membership_inquiry_accepted",language:"en"}]:[]);
 }
 assert.deepEqual(errors,[]);
 console.log("Growth checks passed");
}finally{await browser.close()}
