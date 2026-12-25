import SchemaLanguage from "./schema-language";
import type { Metadata } from "next";
import { domain } from "./site";

export const pages = {
  "/resources/contributions": {
    name:"Contribution records", title:"How to check a monthly savings statement",
    description:"Use a simple example to reconcile monthly contributions, withdrawals and fees against receipts and identify missing entries.",
    images:["deposits"], type:"Article",
  },
  "/resources/withdrawals": {
    name:"Withdrawal guide", title:"Questions to ask before requesting a withdrawal",
    description:"Learn how to check notice periods, charges, approval dates and payment timing before committing savings to a project.",
    images:["withdrawals"], type:"Article",
  },
  "/privacy-policy": {
    name: "Privacy Policy",
    title: "Privacy Policy",
    description: "Learn what information OIKKO receives through its website, how inquiries are handled and how to contact the team about your personal data.",
    images: [],
    type: "WebPage",
  },
  "/terms-and-conditions": {
    name: "Terms and Conditions",
    title: "Terms and Conditions",
    description: "Review OIKKO website terms, membership applications, proposed contributions, investment risks and withdrawal conditions in Bangladesh.",
    images: [],
    type: "WebPage",
  },
  "/": {
    name: "Home",
    title: "Collective Savings & Investment in Bangladesh",
    description: "Explore collective savings in Bangladesh with OIKKO (ঐক্য). Learn about monthly contributions, business investments and risks.",
    images: ["member-overview", "chart"],
    type: "WebPage",
  },
  "/about": {
    name: "About OIKKO",
    title: "About OIKKO | Collective Savings in Bangladesh",
    description: "Learn about OIKKO’s mission in Bangladesh, membership goals, collective savings model and principles for ethical business investment.",
    images: ["mission"],
    type: "AboutPage",
  },
  "/investments": {
    name: "Investments",
    title: "Biniyog in Bangladesh | Investment Model & Risks",
    description: "Explore OIKKO’s proposed investments in Bangladesh, from textiles to agriculture. Learn how profit sharing works and why capital is at risk.",
    images: ["sector1", "sector2", "sector3", "sector4", "sector5"],
    type: "WebPage",
  },
  "/how-it-works": {
    name: "How It Works",
    title: "OIKKO Membership, Contributions & Withdrawals",
    description: "Explore proposed OIKKO membership steps, monthly contributions of ৳1,000, investment reporting and withdrawal conditions in Bangladesh.",
    images: ["contribute", "deposits", "register", "registration-review", "allocation", "track", "withdrawals"],
    type: "WebPage",
  },
  "/resources": {
    name: "Resources",
    title: "Investor Guides & Collective Savings FAQs",
    description: "Read OIKKO’s guides to collective investment, membership contributions, Shariah-oriented partnerships, business risk and withdrawal conditions in Bangladesh.",
    images: [],
    type: "CollectionPage",
  },
  "/resources/biniyog": {
    name: "Biniyog guide",
    title: "Biniyog in Bangladesh | Investment questions answered",
    description: "What does biniyog mean? Read answers about collective investment, monthly contributions, risk sharing and withdrawal terms in Bangladesh.",
    images: [],
    type: "FAQPage",
  },
  "/contact": {
    name: "Contact",
    title: "Contact OIKKO in Mirpur, Dhaka",
    description: "Contact OIKKO in Mirpur 10, Dhaka, Bangladesh. Call +880 1332-541019 or email info@bdoikko.com for questions about membership, investments and withdrawals.",
    images: [],
    type: "ContactPage",
  },
  "/career": {
    name: "Careers",
    title: "Finance & Business Development Careers in Dhaka",
    description: "Explore roles in investment, business development, marketing and member support at OIKKO in Dhaka, Bangladesh. Ask about vacancies and how to apply.",
    images: [],
    type: "CollectionPage",
  },
};

export type Path = keyof typeof pages;
type Answer = { question: string; answer: string; language: string };

export function imageUrl(name: string) {
  return domain + "/art/" + name + ".webp";
}

const bangla: Record<Path, [string,string]> = {
 "/":["বাংলাদেশে সম্মিলিত সঞ্চয় ও বিনিয়োগ","বাংলাদেশে ঐক্যের প্রস্তাবিত সম্মিলিত সঞ্চয় মডেল কীভাবে কাজ করে, মাসে কত টাকা জমা দেওয়ার প্রস্তাব আছে এবং বিনিয়োগে কী ঝুঁকি রয়েছে তা জানুন।"],
 "/contact":["যোগাযোগ করুন","মিরপুরে ঐক্যের অফিসের ঠিকানা, ফোন নম্বর ও ইমেইল দেখুন। সদস্যপদ, বিনিয়োগ বা চাকরি সম্পর্কে জানতে যোগাযোগ ফরমে প্রশ্ন পাঠান।"],
 "/about":["ঐক্য সম্পর্কে","ঐক্যের লক্ষ্য, মূল্যবোধ এবং বাংলাদেশের উৎপাদনশীল ব্যবসায় সম্মিলিত সঞ্চয় ব্যবহারের প্রস্তাবিত পরিকল্পনা সম্পর্কে জানুন।"],
 "/investments":["বিনিয়োগের ধরন ও ঝুঁকি","ঐক্য কোন কোন ব্যবসায় বিনিয়োগের কথা বিবেচনা করছে, কীভাবে লাভ ও ক্ষতি ভাগ হতে পারে এবং মূলধন হারানোর ঝুঁকি কী তা জানুন।"],
 "/how-it-works":["সদস্যপদ ও মাসিক জমা","সদস্যপদের প্রস্তুতি যাচাই করুন, মাসিক সঞ্চয়ের হিসাব করুন এবং টাকা জমা, বিনিয়োগ ও উত্তোলনের প্রস্তাবিত ধাপগুলো দেখুন।"],
 "/career":["কর্মজীবন","ঢাকায় ঐক্যের অর্থায়ন, বিপণন ও সদস্যসেবা দলের বিভিন্ন পদ দেখুন। শূন্যপদ, যোগ্যতা ও আবেদনের সময়সীমা সম্পর্কে জানতে প্রশ্ন করুন।"],
 "/privacy-policy":["গোপনীয়তা নীতি","যোগাযোগ ফরমের তথ্য কীভাবে ইমেইলে পৌঁছায়, ব্রাউজারে কী থাকে এবং তথ্য মুছে ফেলার অনুরোধ কীভাবে করবেন তা জানুন।"],
 "/terms-and-conditions":["শর্তাবলি","ঐক্যের ওয়েবসাইট ব্যবহারের শর্ত, প্রস্তাবিত সদস্যপদ, মাসিক জমা, বিনিয়োগে ক্ষতির ঝুঁকি এবং টাকা উত্তোলনের সীমাবদ্ধতা পড়ুন।"],
 "/resources":["সঞ্চয় ও বিনিয়োগ নির্দেশিকা","সম্মিলিত সঞ্চয় ও বিনিয়োগ নিয়ে সাধারণ প্রশ্নের উত্তর খুঁজুন। মাসিক জমার হিসাব মেলানো ও টাকা উত্তোলনের নির্দেশিকা পড়ুন।"],
 "/resources/biniyog":["বিনিয়োগ কী","বিনিয়োগ কী এবং কোন ঝুঁকিগুলো আগে যাচাই করবেন? ঐক্যের প্রস্তাবিত সম্মিলিত বিনিয়োগ, লাভ-ক্ষতি ও উত্তোলন নিয়ে প্রশ্নের উত্তর পড়ুন।"],
 "/resources/contributions":["মাসিক জমার হিসাব মেলাবেন যেভাবে","মাসিক সঞ্চয়ের রসিদ ও বিবরণী মিলিয়ে জমা, উত্তোলন ও ফি যাচাই করুন। হিসাব না মিললে কীভাবে কারণ খুঁজবেন তা উদাহরণসহ দেখুন।"],
 "/resources/withdrawals":["উত্তোলনের আগে যে প্রশ্নগুলো করবেন","উত্তোলনের আগে নোটিশের সময়, ফি, অনুমোদন ও টাকা পাওয়ার তারিখ সম্পর্কে কী প্রশ্ন করবেন এবং কোন নথি রাখবেন তা জানুন।"],
};
export function localized(path:string,bn:boolean) {
 return bn ? "/bn" + (path === "/" ? "" : path) : path;
}
export function alternateUrls(path: string) {
  return {"en-BD":domain+path, "bn-BD":domain+localized(path,true), "x-default":domain+path};
}
export function meta(path: Path,bn=false): Metadata {
  const page = bn ? {title:bangla[path][0],description:bangla[path][1]} : pages[path];
  const title = page.title.includes("OIKKO")
    ? page.title
    : page.title + " | OIKKO";
  const url = domain + localized(path,bn);
  const image = {
    url: domain + "/social/" + (path.slice(1).replaceAll("/", "-") || "home"),
    width: 1200,
    height: 630,
    alt: "OIKKO | " + pages[path].name,
  };
  return {
    title,
    description: page.description,
    verification: {google: process.env.GOOGLE_SITE_VERIFICATION},
    alternates: { canonical: url, languages: alternateUrls(path) },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title,
      description: page.description,
      url,
      type: pages[path].type === "Article" ? "article" : "website",
      locale: bn ? "bn_BD" : "en_BD",
      siteName: "OIKKO",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [image],
    },
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function PageSchema({ path, answers }: { path: Path; answers?: Answer[] }) {
 return <SchemaLanguage english={<Schema path={path} answers={answers} bn={false}/>} bengali={<Schema path={path} answers={answers} bn/>}/>;
}
function Schema({path,answers,bn}:{path:Path;answers?:Answer[];bn:boolean}) {
  const page = pages[path];
  const url = domain + localized(path,bn);
  const trail: Path[] = path.startsWith("/resources/")
    ? ["/", "/resources", path]
    : ["/", path];
  const breadcrumb = path === "/" ? undefined : {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((part, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: bn ? bangla[part][0] : pages[part].name,
      item: domain + localized(part,bn),
    })),
  };
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": page.type,
      "@id": url + "#page",
      url,
      name: bn ? bangla[path][0] : page.title,
      description: bn ? bangla[path][1] : page.description,
      inLanguage: bn ? "bn-BD" : "en",
      ...(page.type === "Article" ? {
        headline: bn ? bangla[path][0] : page.title,
        author: { "@id": domain + "/#organization" },
        mainEntityOfPage: url,
      } : {}),
      isPartOf: { "@id": domain + "/#website" },
      publisher: { "@id": domain + "/#organization" },
      image: page.images.length ? page.images.map(imageUrl) : undefined,
      breadcrumb,
      mainEntity: answers?.filter(a=>a.language===(bn?"bn":"en")).map(({ question, answer, language }) => ({
        "@type": "Question",
        name: question,
        inLanguage: language,
        acceptedAnswer: { "@type": "Answer", text: answer, inLanguage: language },
      })),
    }} />
  );
}
