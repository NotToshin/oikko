"use client";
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
        Full name
        <input
          required
          name="name"
          autoComplete="name"
          placeholder="Enter your name"
          maxLength={100}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Email address
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          maxLength={254}
        />
      </label>
      <label>
        Mobile number
        <input
          required
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Enter your mobile number"
          pattern="[+]?[0-9 ]{7,20}"
          title="Use 7–20 digits or spaces with optional leading +"
        />
      </label>
      <label>
        Inquiry Type
        <select name="type" required defaultValue={job ? "Career" : ""}>
          <option disabled value="">
            Select inquiry type
          </option>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Subject
        <input
          required
          name="subject"
          maxLength={150}
          placeholder="Enter your subject"
          defaultValue={job ? "Application for " + job : ""}
        />
      </label>
      <label className="full">
        Message
        <textarea
          required
          name="message"
          maxLength={3000}
          placeholder="Tell us how we can help..."
        />
      </label>
      <button className="btn green" disabled={busy || loading}>
        <span className="submit-label">
          <span aria-hidden="true">Submit Inquiry</span>
          <span>{busy ? "Sending…" : "Submit Inquiry"}</span>
        </span>
        <ArrowUpRight />
      </button>
      <div role="status" data-success={notice.startsWith("Your inquiry")}>
        {notice}
      </div>
    </form>
  );
}
