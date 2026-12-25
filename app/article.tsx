import {Hero} from "./ui";
import {PageSchema} from "./seo";
import Link from "./link";
import {T} from "./language";

export const guides = {
 contributions: [
  ["How to check a monthly savings statement","মাসিক জমার হিসাব মেলাবেন যেভাবে"],
  ["Start with receipts","রসিদ দিয়ে শুরু করুন"],
  ["Write down the opening balance. Match each receipt to a date, amount and reference on the statement. Keep pending transfers separate until the recipient confirms them.","শুরুর স্থিতি লিখুন। প্রতিটি রসিদের তারিখ, পরিমাণ ও রেফারেন্স বিবরণীর সঙ্গে মিলিয়ে নিন। প্রাপক নিশ্চিত না করা পর্যন্ত অপেক্ষমাণ টাকা আলাদা রাখুন।"],
  ["Check the arithmetic","হিসাব মিলিয়ে নিন"],
  ["Suppose the opening balance is ৳2,000. Three deposits of ৳1,000 bring it to ৳5,000. After a ৳500 withdrawal and a ৳50 fee, the expected balance is ৳4,450. These are fictional entries, not OIKKO charges or returns.","ধরা যাক শুরুর স্থিতি ২,০০০ টাকা। তিনবার ১,০০০ টাকা করে জমা দিলে হয় ৫,০০০ টাকা। ৫০০ টাকা উত্তোলন ও ৫০ টাকা ফি বাদ দিলে থাকে ৪,৪৫০ টাকা। এটি কাল্পনিক উদাহরণ। ঐক্যের ফি বা লাভের হার বোঝায় না।"],
  ["Resolve differences","অমিল হলে করণীয়"],
  ["If a statement shows ৳3,450, the difference equals one deposit. Check for a pending or reversed entry before paying again. Use a verified support channel and keep your reference number private.","বিবরণীতে ৩,৪৫০ টাকা থাকলে পার্থক্য একবারের জমার সমান। আবার টাকা দেওয়ার আগে কোনো জমা অপেক্ষমাণ বা ফেরত গেছে কি না দেখুন। যাচাইকৃত মাধ্যমে যোগাযোগ করুন এবং রেফারেন্স নম্বর গোপন রাখুন।"]
 ],
 withdrawals: [
  ["Before requesting a withdrawal","উত্তোলনের আগে যে প্রশ্নগুলো করবেন"],
  ["Separate approval from payment","অনুমোদন ও পরিশোধের পার্থক্য"],
  ["Ask when the notice period starts. A request date, approval date and transfer date can differ. Ask which days count and what happens if a project still holds the funds.","নোটিশের সময় কখন শুরু হয় তা জেনে নিন। আবেদন, অনুমোদন ও টাকা পাঠানোর তারিখ আলাদা হতে পারে। কোন দিনগুলো গণনা হয় এবং প্রকল্পে টাকা আটকে থাকলে কী হবে তা জিজ্ঞাসা করুন।"],
  ["Ask for a written breakdown","লিখিত হিসাব চান"],
  ["For a hypothetical request of ৳3,000, a ৳100 charge would leave ৳2,900 before other adjustments. Ask which fees or losses apply and whether the request changes membership. The example does not set an OIKKO fee.","উদাহরণ হিসেবে ৩,০০০ টাকা থেকে ১০০ টাকা খরচ বাদ দিলে অন্যান্য সমন্বয়ের আগে ২,৯০০ টাকা থাকে। কী খরচ বা ক্ষতি প্রযোজ্য এবং সদস্যপদে প্রভাব পড়বে কি না জানুন। এটি ঐক্যের নির্ধারিত ফি নয়।"],
  ["Keep a record","নথি রাখুন"],
  ["Keep the dated agreement, request acknowledgment and settlement statement. Compare the transfer with the written calculation and ask for an explanation of any difference.","তারিখসহ চুক্তি, আবেদনের প্রাপ্তিস্বীকার ও নিষ্পত্তির বিবরণী রাখুন। লিখিত হিসাবের সঙ্গে পাওয়া টাকা মিলিয়ে অমিলের ব্যাখ্যা চান।"]
 ]
};
export function Guide({slug,bn}:{slug:keyof typeof guides;bn:boolean}){
 const [title,...body]=guides[slug].map(row=>row[bn?1:0]);
 return <><PageSchema path={`/resources/${slug}`}/>
 <Hero title={bn?"নির্দেশিকা":"Field guide"} accent={title}><Link className="underline" href="/resources"><T>Resources</T></Link></Hero>
 <article className="reading">{body.map((text,i)=>i%2?<p key={i}>{text}</p>:<h2 key={i}>{text}</h2>)}
 <Link className="underline" href="/terms-and-conditions"><T>Terms and Conditions</T></Link></article></>;
}
