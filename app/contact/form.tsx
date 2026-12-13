"use client";
import { T, useTranslate } from "../language";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { types, email } from "../site";
export default function Form() {
  const job = useSearchParams().get("job")?.slice(0, 100);
  return <InquiryFields job={job} />;
}

export function InquiryFields({
  job,
  loading = false,
}: {
  job?: string;
  loading?: boolean;
}) {
  const translate = useTranslate();
  const [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  return (
    <form
      key={job}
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
          const res = await fetch("/api/inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          });
          if (res.ok) {
            form.reset();
            setNotice("Your inquiry was accepted for delivery.");
          } else
            setNotice(
              res.status === 400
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
          pattern="[+]?[0-9 ]{7,20}"
          title={translate("Use 7–20 digits or spaces with optional leading +")}
        />
      </label>
      <label>
        <T>Inquiry Type</T>
        <select name="type" required defaultValue={job ? "Career" : ""}>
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
          defaultValue={job ? "Application for " + job : ""}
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
      <div role="status" data-success={notice.startsWith("Your inquiry")}>
        <T>{notice}</T>
      </div>
    </form>
  );
}
