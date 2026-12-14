"use client";

import Image from "next/image";
import { useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { useBengali } from "./language";
import { membership } from "./site";
import styles from "./dashboard.module.css";

// Coordinates follow the supplied 1440 × 1222 overview artwork.
type Target = [string, string, number, number, number, number];
const targets: Target[] = [
  ["Sidebar", "সাইডবার", 207, 10, 42, 40],
  ["Overview", "সারসংক্ষেপ", 16, 120, 225, 52],
  ["Deposits", "জমা", 16, 172, 225, 52],
  ["Transactions", "লেনদেন", 16, 224, 225, 52],
  ["Statements", "স্টেটমেন্ট", 16, 276, 225, 52],
  ["Withdrawals", "উত্তোলন", 16, 328, 225, 52],
  ["Notifications", "বিজ্ঞপ্তি", 1046, 32, 48, 48],
  ["Statement", "স্টেটমেন্ট দেখুন", 1106, 32, 138, 48],
  ["New deposit", "নতুন জমা", 1258, 32, 150, 48],
  ["Available balance", "বর্তমান ব্যালেন্স", 304, 120, 264, 170],
  ["Invested capital", "বিনিয়োগকৃত মূলধন", 586, 120, 258, 170],
  ["Net profit / loss", "নিট লাভ বা ক্ষতি", 864, 120, 264, 170],
  ["Total withdrawn", "মোট উত্তোলন", 1146, 120, 258, 170],
  ["Monthly investments", "মাসিক বিনিয়োগ", 304, 310, 540, 352],
  ["Pending actions", "অপেক্ষমাণ কাজ", 864, 310, 540, 360],
];

export default function Dashboard() {
  const bn = useBengali();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className={styles.preview}>
      <div
        className={styles.frame}
        role="region"
        aria-label={bn ? "সদস্য ড্যাশবোর্ডের নমুনা" : "Member dashboard preview"}
      >
        <div className={styles.art}>
          <Image
            src="/art/member-overview.webp"
            width={1440}
            height={1222}
            alt={
              bn ? "ঐক্যের নমুনা ড্যাশবোর্ডে সদস্যের জমা, বিনিয়োগ ও অপেক্ষমাণ কাজ" : "OIKKO sample dashboard with contributions, investment balances and pending actions"
            }
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
          {targets.map(([label, bengali, x, y, width, height]) => (
            <button
              key={label}
              aria-label={bn ? bengali : label}
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
              style={{
                left: (x / 1440) * 100 + "%",
                top: (y / 1222) * 100 + "%",
                width: (width / 1440) * 100 + "%",
                height: (height / 1222) * 100 + "%",
              }}
            />
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className={styles.invite}
        aria-labelledby="join-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            className={styles.close}
            aria-label={bn ? "বন্ধ করুন" : "Close"}
            onClick={() => dialog.current?.close()}
          >
            <X size={21} />
          </button>
          <span aria-hidden="true">😊</span>
          <h2 id="join-title">
            {bn ? "নিজের ড্যাশবোর্ড চান?" : "Ready for your own dashboard?"}
          </h2>
          <p>
            {bn
              ? "আজই ঐক্যের সদস্য হোন। আপনার সঞ্চয়, বিনিয়োগ ও স্টেটমেন্ট দেখুন এক জায়গায়।"
              : "Join OIKKO today to track your savings, follow your investments and view your statements in one place."}
          </p>
          <a className="btn" href={membership}>
            {bn ? "নিজের ড্যাশবোর্ড পেতে আবেদন করুন" : "Apply for dashboard access"}
            <ArrowUpRight />
          </a>
        </div>
      </dialog>
    </div>
  );
}
