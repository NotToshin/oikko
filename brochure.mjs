import {chromium} from "playwright";
const browser=await chromium.launch({channel:"chrome"});
const page=await browser.newPage();
await page.setContent(`<!doctype html><meta charset="utf-8"><style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#042d23;font:17px/1.55 Arial,"Nirmala UI",sans-serif}
section{padding:65px;height:296mm;break-after:page;border-top:16px solid #bad435}
section:last-child{break-after:auto}h1{font:42px/1.25 Georgia,"Nirmala UI";margin:32px 0 20px}
h2{font-size:22px;margin:26px 0 4px}p{margin:0 0 12px}aside{padding:24px;background:#edf5ef;border-radius:14px}a{color:#10715b}header{font-weight:bold;letter-spacing:2px}footer{margin-top:36px;border-top:1px solid #10715b;padding-top:15px}</style>
`+["en","bn"].map((lang,i)=>{
const t=(en,bn)=>i?bn:en;
return `<section lang="${lang}"><header>OIKKO &nbsp; / &nbsp; BDOIKKO.COM</header>
<h1>${t("Before you apply for membership","সদস্যপদের আবেদনের আগে")}</h1>
<p>${t("OIKKO proposes pooling member contributions to support productive businesses in Bangladesh. This guide explains what to check before joining.","ঐক্য বাংলাদেশের উৎপাদনশীল ব্যবসায় সহায়তার জন্য সদস্যদের জমা একত্র করার প্রস্তাব করেছে। যোগ দেওয়ার আগে যা যাচাই করবেন তা এখানে দেওয়া হলো।")}</p>
<aside><b>${t("Proposed monthly minimum","প্রস্তাবিত মাসিক ন্যূনতম জমা")}</b><h2>${t("BDT 1,000 × 12 = BDT 12,000","১,০০০ টাকা × ১২ = ১২,০০০ টাকা")}</h2>
${t("This is a year of contributions before fees, gains or losses. Profit is not guaranteed. You could lose some or all of the capital.","এটি ফি, লাভ বা ক্ষতির আগের বার্ষিক জমার হিসাব। লাভের নিশ্চয়তা নেই। আংশিক বা পুরো মূলধন হারাতে পারেন।")}</aside>
${[
["01   Confirm eligibility","০১   যোগ্যতা যাচাই","Ask whether enrollment is open, who is eligible and which documents are required. An inquiry does not register you.","নিবন্ধন চলছে কি না, কারা যোগ্য এবং কী নথি লাগবে তা জানুন। প্রশ্ন পাঠালে নিবন্ধন হয় না।"],
["02   Read the agreement","০২   চুক্তি পড়ুন","Request written rules for fees, profit and loss, cancellation, refunds and withdrawals. Check payment timing and any limits on access to funds.","ফি, লাভ-ক্ষতি, বাতিল, টাকা ফেরত ও উত্তোলনের লিখিত নিয়ম নিন। পরিশোধের সময় ও বিধিনিষেধ যাচাই করুন।"],
["03   Protect your information","০৩   তথ্য সুরক্ষিত রাখুন","Confirm approval and authorized payment channels before contributing. Keep receipts. Never send passwords, PINs, ID scans or bank details through the public form.","জমার আগে অনুমোদন ও টাকা পাঠানোর মাধ্যম যাচাই করুন। রসিদ রাখুন। উন্মুক্ত ফরমে পাসওয়ার্ড, পিন, পরিচয়পত্র বা ব্যাংকের তথ্য পাঠাবেন না।"]
].map(([a,b,c,d])=>'<h2>'+t(a,b)+'</h2><p>'+t(c,d)+'</p>').join("")}
<footer><a href="https://bdoikko.com${i?"/bn":""}/terms-and-conditions">${t("Website terms","শর্তাবলি")}</a> &nbsp; / &nbsp; <a href="https://bdoikko.com${i?"/bn":""}/contact?topic=membership#inquiry">${t("Ask about membership","সদস্যপদ সম্পর্কে জানুন")}</a><br>info@bdoikko.com &nbsp; · &nbsp; +880 1332-541019</footer></section>`
}).join(""));
await page.pdf({path:"public/membership.pdf",printBackground:true,preferCSSPageSize:true,tagged:true});
await browser.close();
