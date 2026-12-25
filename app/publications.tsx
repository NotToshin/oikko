"use client";
import data from "./publications.json";
import {useBengali} from "./language";
import Link from "./link";
const titles={
 projects:["Project directory","প্রকল্প তালিকা"],leadership:["Leadership","নেতৃত্ব"],
 governance:["Governance and review","পরিচালনা ও পর্যালোচনা"],policies:["Membership policies","সদস্যপদের নীতি"],news:["News and announcements","সংবাদ ও ঘোষণা"]
};
type Entry={date:string;en:string[];bn:string[];source:string};
export default function Publications({section}:{section:keyof typeof titles}){
 const bn=useBengali();
 const entries:Entry[]=data[section];
 if(!entries.length)return null;
 return <section className="reading"><h2>{titles[section][bn?1:0]}</h2>
 {entries.map(entry=>{
 const [title,summary]=bn?entry.bn:entry.en;
 return <article key={entry.source+entry.date} className="border-t py-5">
 <time dateTime={entry.date}>{entry.date}</time>
 <h3 className="text-xl font-semibold"><Link className="underline" href={entry.source}>{title}</Link></h3>
 <p>{summary}</p></article>})}</section>;
}
