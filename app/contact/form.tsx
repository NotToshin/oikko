"use client";
import Link from "../link";
import { T, useTranslate } from "../language";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { phonePattern, types, email } from "../site";
// Use the Google tag installed by GTM. Never pass form fields or query strings.
function trackMembershipInquiry() {
  try {
    const w = window as Window & {
      gtag?: (...args: unknown[]) => void;
      dataLayer?: unknown[];
    };
    const tag = w.gtag ?? function (...args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params -- Google tag consumes Arguments objects, not arrays.
      if (args.length) (w.dataLayer ??= []).push(arguments);
    };
    tag("event", "membership_inquiry_accepted", {
      send_to: "G-4228GDQ0VW",
      page_location: location.origin + location.pathname,
      site_language: document.documentElement.lang,
    });
  } catch {
    // A blocked tag must never turn accepted mail into a retry.
  }
}
export default function Form() {
  const params = useSearchParams();
  const job = params.get("job")?.slice(0, 100);
  const membership = !job && params.get("topic") === "membership";
  return <InquiryFields key={JSON.stringify([job, membership])} job={job} membership={membership} />;
}

export function InquiryFields({
  job,
  membership = false,
  loading = false,
}: {
  job?: string;
  membership?: boolean;
  loading?: boolean;
}) {
  const translate = useTranslate();
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  return (
    <form
      aria-busy={busy || loading}
      inert={loading}
      onInvalid={() => setNotice("")}
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const form = e.currentTarget;
        setBusy(true);
        setNotice("");
        try {
          const fields = new FormData(form);
          const res = await fetch("/api/inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(fields)),
          });
          if (res.status===204) {
            if (fields.get("type") === "Membership") trackMembershipInquiry();
            form.reset();
            setNotice("Your inquiry was accepted for delivery.");
          } else
            setNotice(
              res.status === 429 ? "Too many inquiries. Please try again later." : res.status === 400
                ? "Check your details and try again."
                : "Unable to send your inquiry. Please email " +
                    email +
                    " directly.",
            );
        } catch {
          setNotice("Connection failed. Please try again.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      {membership && (
        <div className="full text-sm">
          <T>An inquiry does not register you. Ask about eligibility, fees and withdrawal rules before joining.</T>{" "}
          <Link className="underline" href="/terms-and-conditions"><T>Terms and Conditions</T></Link>
        </div>
      )}
      <label className="full">
        <T>Full name</T>
        <input
          required
          name="name"
          autoComplete="name"
          placeholder={translate("Enter your name")}
          maxLength={100}
          pattern=".*\S.*"
        />
      </label>
      <label>
        <T>Email address</T>
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          placeholder={translate("Enter your email address")}
          maxLength={254}
        />
      </label>
      <label>
        <T>Mobile number</T>
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={translate("Enter your mobile number")}
          pattern={phonePattern}
          maxLength={21}
          aria-describedby="phone-help"
        />
        <span id="phone-help" className="block mt-1">
          <T>Use 7–15 digits. Spaces and a leading + are optional.</T>
        </span>
      </label>
      <label>
        <T>Inquiry Type</T>
        <select name="type" required defaultValue={job ? "Career" : membership ? "Membership" : ""}>
          <option disabled value="">
            <T>Select inquiry type</T>
          </option>
          {types.map((t) => (
            <option value={t} key={t}>
              <T>{t}</T>
            </option>
          ))}
        </select>
      </label>
      <label>
        <T>Subject</T>
        <input
          required
          name="subject"
          maxLength={150}
          placeholder={translate("Enter your subject")}
          defaultValue={job ? translate("Career inquiry") + " — " + job : membership ? translate("Membership inquiry") : ""}
        />
      </label>
      <label className="full">
        <T>Message</T>
        <textarea
          required
          name="message"
          maxLength={3000}
          placeholder={translate("Tell us how we can help...")}
        />
      </label>
      <div className="full text-sm">
        <T>Do not send ID documents or banking details.</T>{" "}
        <Link className="underline" href="/privacy-policy"><T>Privacy Policy</T></Link>
        {" · "}<a className="underline" href={"mailto:" + email}>{email}</a>
      </div>
      <button className="btn green" disabled={busy || loading}>
        <span className="submit-label">
          <span aria-hidden="true">
            <T>Submit Inquiry</T>
          </span>
          <span>
            <T>{busy ? "Sending…" : "Submit Inquiry"}</T>
          </span>
        </span>
        <ArrowUpRight />
      </button>
      <div className="full" role="status" data-success={notice.startsWith("Your inquiry")}>
        <T>{notice}</T>
      </div>
    </form>
  );
}
