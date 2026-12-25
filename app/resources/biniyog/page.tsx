import Link from "next/link";
import { meta, PageSchema } from "../../seo";
import { PageMotion } from "../../motion";
import styles from "./guide.module.css";

const path = "/resources/biniyog";
export const metadata = meta(path);

const answers = [
  {
    language: "bn",
    question: "বিনিয়োগ কী? বাংলাদেশে বিনিয়োগের আগে কী জানা দরকার?",
    answer: "বিনিয়োগ মানে ভবিষ্যতে আয়ের আশায় কোনো ব্যবসা বা সম্পদে অর্থ রাখা। লাভ নিশ্চিত নয়। বাংলাদেশে কোনো প্রকল্পে টাকা দেওয়ার আগে কার সঙ্গে চুক্তি করছেন, কীভাবে আয় হবে এবং ক্ষতি হলে কে কতটা বহন করবে তা লিখিতভাবে যাচাই করুন।",
  },
  {
    language: "bn",
    question: "সঞ্চয় আর সম্মিলিত বিনিয়োগের পার্থক্য কী?",
    answer: "সঞ্চয় হলো ভবিষ্যতের জন্য টাকা আলাদা রাখা। সম্মিলিত বিনিয়োগে একাধিক মানুষের অর্থ একত্র করে ব্যবসায় ব্যবহার করা হয়। ঐক্যের প্রস্তাবিত মডেলে ব্যবসায় ক্ষতি হলে মূলধন কমতে পারে। প্রয়োজনে সঙ্গে সঙ্গে টাকা তোলা সম্ভব নাও হতে পারে।",
  },
  {
    language: "bn",
    question: "ঐক্যে মাসে ১,০০০ টাকা জমা দিলে এক বছরে কত হয়?",
    answer: "প্রস্তাবিত মাসিক ন্যূনতম জমা ১,০০০ টাকা। টানা ১২ মাস এই পরিমাণ জমা দিলে মোট অবদান ১২,০০০ টাকা। এটি শুধু জমার হিসাব। লাভ, ক্ষতি বা উত্তোলনযোগ্য অর্থের পরিমাণ আলাদা হতে পারে।",
  },
  {
    language: "bn",
    question: "কোন খাতে বিনিয়োগের কথা ভাবছে ঐক্য?",
    answer: "সম্ভাব্য খাতের মধ্যে আছে পোশাক ও বস্ত্র, কৃষিপণ্য, গৃহস্থালি পণ্য, ডিজিটাল সেবা ও স্বাস্থ্যসামগ্রী। কোনো প্রকল্প চালু আছে কি না এবং তার ব্যয় ও ঝুঁকি কী, তা জানতে সংশ্লিষ্ট প্রকল্পের নথি চান।",
  },
  {
    language: "bn",
    question: "শরিয়াহভিত্তিক বিনিয়োগে কি নির্দিষ্ট লাভ পাওয়া যায়?",
    answer: "ঐক্যের প্রস্তাবিত অংশীদারত্বে নির্দিষ্ট সুদ বা মুনাফার নিশ্চয়তা নেই। লাভ নির্ভর করে ব্যবসার ফলাফল ও চুক্তির ওপর। মূলধনের কিছু বা পুরোটা হারাতে পারেন। শরিয়াহ পর্যালোচনা কারা করেছেন এবং লাভ-ক্ষতির নিয়ম কী, তা যাচাই করুন।",
  },
  {
    language: "bn",
    question: "টাকা তুলতে চাইলে কী করতে হবে?",
    answer: "সদস্যপদের শর্ত ও চলমান বিনিয়োগের মেয়াদ দেখে ঐক্যের কাছে আবেদন করুন। যোগ্যতা ও ব্যবসায় নগদ অর্থের প্রাপ্যতার ওপর উত্তোলন নির্ভর করে। যোগ দেওয়ার আগেই নোটিশের সময়সীমা, সম্ভাব্য খরচ ও টাকা ফেরতের নিয়ম জেনে নিন।",
  },
  {
    language: "bn",
    question: "সদস্য হওয়ার আগে কোন তথ্য যাচাই করব?",
    answer: "প্রতিষ্ঠানের নিবন্ধন, প্রযোজ্য অনুমোদন, স্বাক্ষরিত চুক্তি, আর্থিক প্রতিবেদন ও অভিযোগ জানানোর পদ্ধতি যাচাই করুন। কোনো বিষয় অস্পষ্ট হলে টাকা দেওয়ার আগে স্বাধীন পেশাদারের পরামর্শ নিন।",
  },
  {
    language: "en",
    question: "What does biniyog mean in Bangladesh?",
    answer: "Biniyog (বিনিয়োগ) is the Bangla word for investment. It means committing money to an asset or business in the hope of earning a return. Before investing, identify the party to the agreement, how the business earns money and who bears losses.",
  },
  {
    language: "en",
    question: "How do collective savings differ from investing?",
    answer: "Saving means setting money aside. In OIKKO’s proposed model, members pool contributions to fund businesses. Once invested, money can lose value and may be unavailable when you need it.",
  },
  {
    language: "en",
    question: "How much would I contribute in a year at ৳1,000 a month?",
    answer: "OIKKO proposes a minimum monthly contribution of ৳1,000. Twelve payments of ৳1,000 total ৳12,000. That figure measures contributions only. It does not predict earnings, account value or how much you can withdraw.",
  },
  {
    language: "en",
    question: "Which business sectors is OIKKO exploring?",
    answer: "Potential sectors include textiles, agriculture, household goods, digital services and healthcare supplies. Ask for current project documents to check whether a project is active, how much it costs and what could go wrong.",
  },
  {
    language: "en",
    question: "Does OIKKO guarantee a profit on Shariah-oriented investments?",
    answer: "No. OIKKO’s proposed partnerships offer no fixed interest or guaranteed profit. Outcomes depend on business performance and the agreement. You could lose part or all of your capital. Ask who reviewed the terms and how profits and losses are allocated.",
  },
  {
    language: "en",
    question: "Can I withdraw my investment at any time?",
    answer: "Access depends on membership terms, existing commitments and business liquidity. Ask OIKKO about notice periods, charges and payment timing before joining. A withdrawal request is subject to review.",
  },
  {
    language: "en",
    question: "What should I verify before becoming a member?",
    answer: "Check registration and any required approvals with the relevant authorities. Review the written agreement, financial reports, fees and complaints process. Seek independent advice if any terms are unclear.",
  },
];

export default function InvestmentGuide() {
  return (
    <>
      <PageMotion />
      <PageSchema path={path} answers={answers} />
      <div className="hero">
        <div className="wrap">
          <h1>
            <span lang="bn" className={styles.bangla}>বাংলাদেশে বিনিয়োগ</span>
            <span lang="en">Biniyog in Bangladesh</span>
          </h1>
          <p>
            <a className="underline" lang="bn" href="#bangla">বাংলা নির্দেশিকা</a>
            {" · "}
            <a className="underline" lang="en" href="#english">English guide</a>
          </p>
        </div>
      </div>
      <div className={styles.guide}>
        <div className={styles.example}>
          <span lang="bn">১২ মাসে মোট জমার উদাহরণ</span>
          <strong>৳1,000 × 12 = ৳12,000</strong>
          <span lang="en">Total contributions over 12 months, before gains or losses.</span>
        </div>
        {["bn", "en"].map((lang) => (
          <section key={lang} lang={lang} id={lang === "bn" ? "bangla" : "english"}>
            <h2>{lang === "bn" ? "ঐক্যের সম্মিলিত বিনিয়োগ নিয়ে প্রশ্ন ও উত্তর" : "Collective investment at OIKKO"}</h2>
            {answers.filter((item) => item.language === lang).map(({ question, answer }) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
            <div className={styles.links}>
              <Link href="/terms-and-conditions">{lang === "bn" ? "শর্তাবলি" : "Terms and conditions"}</Link>
              <Link href="/investments">{lang === "bn" ? "বিনিয়োগ ও ঝুঁকি" : "Investment model and risks"}</Link>
              <Link href="/how-it-works">{lang === "bn" ? "সদস্যপদ ও উত্তোলন" : "Membership and withdrawals"}</Link>
              <Link href="/contact#inquiry">{lang === "bn" ? "ঐক্যকে প্রশ্ন করুন" : "Ask OIKKO a question"}</Link>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
