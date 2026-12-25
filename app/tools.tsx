"use client";
import {useState} from "react";
import {useBengali,useTranslate} from "./language";
import Link from "./link";
import {membership} from "./site";
export function SearchQuestions({items}:{items:[string,string][]}){
 const bn=useBengali(), t=useTranslate();
 const [query,setQuery]=useState("");
 const term=query.trim().normalize().toLowerCase();
 const matches=items.map(([q,a],index)=>({q:t(q),a:t(a),index})).filter(({q,a})=>(q+" "+a).normalize().toLowerCase().includes(term));
 return <div className="questions">
 <label className="block text-left text-base">{bn?"প্রশ্ন ও উত্তর খুঁজুন":"Search questions and answers"}
 <input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <div className="py-4 text-left" role="status">{matches.length ? (bn?"ফলাফল ":"Results ")+matches.length : bn?"কিছু পাওয়া যায়নি। অন্য শব্দ লিখুন।":"No matches. Try another word."}</div>
 {matches.map(({q,a,index},i)=><details key={term+index} name="faq" open={i===0}>
 <summary>{q}</summary><p>{index===1||index===5?<Link className="underline" href={membership}>{a}</Link>:a}</p>
 </details>)}
 </div>
}
const checks=[
 ["I have confirmed eligibility and required documents with OIKKO.","ঐক্যের কাছে যোগ্যতা ও প্রয়োজনীয় কাগজপত্র যাচাই করেছি।"],
 ["I understand the proposed monthly contribution of ৳1,000.","প্রস্তাবিত মাসিক ১,০০০ টাকা জমার বিষয়টি বুঝেছি।"],
 ["I understand I could lose some or all of my contribution.","জমার কিছু বা পুরোটা হারানোর ঝুঁকি বুঝেছি।"],
 ["I have checked fees, withdrawal timing and exit rules in writing.","লিখিতভাবে ফি, উত্তোলনের সময় ও সদস্যপদ ছাড়ার নিয়ম যাচাই করেছি।"]
];
export function Checklist(){
 const bn=useBengali();
 const [marked,set]=useState<boolean[]>(checks.map(()=>false));
 return <section className="reading">
 <h2>{bn?"সদস্যপদের যোগ্যতা যাচাই":"Membership eligibility checklist"}</h2>
 <p>{bn?"নিজের প্রস্তুতি যাচাই করুন। এটি অনুমোদন নয়। উত্তর সংরক্ষণ করা হয় না।":"Use this private checklist to prepare. It does not approve membership. Answers are not saved."}</p>
 {checks.map((row,i)=><label key={row[0]} className="check-row">
 <input type="checkbox" checked={marked[i]} onChange={()=>set(marked.map((v,j)=>i===j?!v:v))}/>{row[bn?1:0]}</label>)}
 <p role="status">{marked.filter(Boolean).length} / {checks.length} {bn?"যাচাই করেছেন":"reviewed"}</p>
 <Link className="underline" href={membership}>{bn?"যোগ্যতা সম্পর্কে জিজ্ঞাসা করুন":"Ask about eligibility"}</Link>
 <p><a className="underline" href="/membership.pdf" download>{bn?"সদস্যপদের তথ্য ডাউনলোড করুন (PDF)":"Download the membership guide (PDF)"}</a></p>
 </section>
}

export function Savings(){
 const bn=useBengali();
 const [amount,change]=useState("1000");
 const [months,period]=useState("12");
 const valid=/^[1-9][0-9]{0,7}$/.test(amount)&&/^[1-9][0-9]{0,2}$/.test(months)&&Number(months)<=600;
 return <section className="reading calc">
 <h2>{bn?"মাসিক সঞ্চয়ের হিসাব":"Monthly savings calculator"}</h2>
 <p>{bn?"শুধু মোট জমার হিসাব। লাভ, ক্ষতি বা ফি অন্তর্ভুক্ত নয়।":"Total deposits only. This calculation excludes gains, losses and fees."}</p>
 <div className="grid gap-4 sm:grid-cols-2">
 <label>{bn?"মাসিক জমা (টাকা)":"Monthly amount (BDT)"}<input inputMode="numeric" value={amount} onChange={e=>change(e.target.value)} /></label>
 <label>{bn?"মাসের সংখ্যা":"Number of months"}<input inputMode="numeric" value={months} onChange={e=>period(e.target.value)} /></label></div>
 <output className="block mt-5 text-xl font-bold">{valid?(bn?"মোট জমা ৳":"Total deposits ৳")+new Intl.NumberFormat(bn?"bn-BD":"en-BD").format(Number(amount)*Number(months)):bn?"১ থেকে ৮ অঙ্কের ধনাত্মক পূর্ণ টাকা এবং ১–৬০০ মাস লিখুন।":"Enter a positive whole amount up to 8 digits and 1–600 months."}</output>
 </section>
}
