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
    description: "Explore OIKKO’s proposed collective investment model in Bangladesh, from textiles and agriculture to digital services. See how profit sharing and capital risk work.",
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
    title: "বিনিয়োগ কী? | Biniyog in Bangladesh",
    description: "বাংলাদেশে সম্মিলিত বিনিয়োগ, মাসিক জমা, লাভ-ক্ষতি ও টাকা তোলার শর্ত জানুন। Read the English and Bangla guide to OIKKO’s proposed investment model.",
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
 "/":["বাংলাদেশে সম্মিলিত সঞ্চয় ও বিনিয়োগ","ঐক্যের প্রস্তাবিত সঞ্চয় মডেল, মাসিক জমা ও বিনিয়োগের ঝুঁকি জানুন।"],
 "/contact":["যোগাযোগ করুন","মিরপুরে ঐক্যের ঠিকানা, ফোন, ইমেইল ও প্রশ্ন পাঠানোর ফরম দেখুন।"],
 "/about":["ঐক্য সম্পর্কে","ঐক্যের লক্ষ্য, মূল্যবোধ ও সম্মিলিত সঞ্চয়ের পরিকল্পনা জানুন।"],
 "/investments":["বিনিয়োগের ধরন ও ঝুঁকি","সম্ভাব্য খাত, লাভ ও ক্ষতির ভাগ এবং মূলধনের ঝুঁকি বুঝুন।"],
 "/how-it-works":["সদস্যপদ ও মাসিক জমা","সদস্যপদের যোগ্যতা, প্রস্তাবিত মাসিক জমা ও উত্তোলনের প্রক্রিয়া জানুন।"],
 "/career":["কর্মজীবন","ঢাকায় ঐক্যের বিভিন্ন পদ ও নিয়োগ সম্পর্কে প্রশ্ন করুন।"],
 "/privacy-policy":["গোপনীয়তা নীতি","ঐক্য কীভাবে তথ্য সংগ্রহ, ব্যবহার ও সংরক্ষণ করে তা জানুন।"],
 "/terms-and-conditions":["শর্তাবলি","সদস্যপদ, অবদান, বিনিয়োগ ও উত্তোলনের শর্তাবলি পড়ুন।"],
 "/resources":["সঞ্চয় ও বিনিয়োগ নির্দেশিকা","বিনিয়োগবিষয়ক নিবন্ধ ও সাধারণ প্রশ্নের উত্তর পড়ুন।"],
 "/resources/biniyog":["বিনিয়োগ কী","সম্মিলিত বিনিয়োগ সম্পর্কে বাংলা ও ইংরেজিতে প্রশ্নোত্তর পড়ুন।"],
 "/resources/contributions":["মাসিক জমার হিসাব মেলাবেন যেভাবে","রসিদ দেখে জমা, উত্তোলন ও খরচ মেলানোর উদাহরণ পড়ুন।"],
 "/resources/withdrawals":["উত্তোলনের আগে যে প্রশ্নগুলো করবেন","নোটিশ, খরচ, অনুমোদন ও টাকা পাওয়ার সময় যাচাই করুন।"],
};
export function localized(path:string,bn:boolean) {
 return bn ? "/bn" + (path === "/" ? "" : path) : path;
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
    alternates: { canonical: url, languages: { "en-BD": domain+path, "bn-BD":domain+localized(path,true), "x-default":domain+path } },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title,
      description: page.description,
      url,
      type: "website",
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
      inLanguage: answers ? ["bn-BD", "en"] : bn ? "bn-BD" : "en",
      isPartOf: { "@id": domain + "/#website" },
      publisher: { "@id": domain + "/#organization" },
      image: page.images.length ? page.images.map(imageUrl) : undefined,
      breadcrumb,
      mainEntity: answers?.map(({ question, answer, language }) => ({
        "@type": "Question",
        name: question,
        inLanguage: language,
        acceptedAnswer: { "@type": "Answer", text: answer, inLanguage: language },
      })),
    }} />
  );
}
