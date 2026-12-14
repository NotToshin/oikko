import type { Metadata } from "next";
import { domain } from "./site";

export const pages = {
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
    description: "OIKKO (ঐক্য) brings member savings together to support businesses in Bangladesh. Learn how contributions work, what members can track and what risks to consider.",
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
    description: "Follow the steps to apply for OIKKO membership, understand the proposed ৳1,000 monthly contribution, track investments and request a withdrawal.",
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
    description: "Explore roles in investment, business development, marketing and member support at OIKKO in Dhaka, Bangladesh. Review the role descriptions and how to apply.",
    images: [],
    type: "CollectionPage",
  },
};

type Path = keyof typeof pages;
type Answer = { question: string; answer: string; language: string };

export function imageUrl(name: string) {
  return domain + "/art/" + name + ".webp";
}

export function meta(path: Path): Metadata {
  const page = pages[path];
  const title = page.title.includes("OIKKO")
    ? page.title
    : page.title + " | OIKKO";
  const url = domain + path;
  const image = {
    url: domain + "/art/oikko-social.jpg",
    width: 1200,
    height: 630,
    alt: "ঐক্য Oikko — ঐক্যের শক্তিতে সমৃদ্ধির পথে",
  };
  return {
    title,
    description: page.description,
    alternates: { canonical: url },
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
      locale: path === "/resources/biniyog" ? "bn_BD" : "en_BD",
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
  const page = pages[path];
  const url = domain + path;
  const trail: Path[] = path === "/resources/biniyog"
    ? ["/", "/resources", path]
    : ["/", path];
  const breadcrumb = path === "/" ? undefined : {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((part, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: pages[part].name,
      item: domain + part,
    })),
  };
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": page.type,
      "@id": url + "#page",
      url,
      name: page.title,
      description: page.description,
      inLanguage: answers ? ["bn-BD", "en"] : "en",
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
