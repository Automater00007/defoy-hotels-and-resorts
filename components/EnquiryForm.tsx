"use client";

import { useState, type FormEvent } from "react";
import { enquiryInterests, site } from "@/lib/content";

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          interest: data.get("interest"),
          dates: data.get("dates"),
          message: data.get("message"),
        }),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("done");
    } catch {
      // The enquiry still reaches the team through the mail app fallback.
      const params = new URLSearchParams();
      Array.from(data.entries()).forEach(([key, value]) => {
        params.set(key, String(value));
      });
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(params.toString())}`;
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div>
        <p className="ok" style={{ display: "block" }} role="status">
          Thank you. We will write back shortly.
        </p>
      </div>
    );
  }

  return (
    <div>
      <form className="fm" onSubmit={submit}>
        <label className="sr" htmlFor="cf-n">Your name</label>
        <input id="cf-n" name="name" placeholder="Your name" required autoComplete="name" />
        <label className="sr" htmlFor="cf-e">Email</label>
        <input id="cf-e" name="email" type="email" placeholder="Email" required autoComplete="email" />
        <label className="sr" htmlFor="cf-i">Interested in</label>
        <select id="cf-i" name="interest" className="int" aria-label="Interested in" defaultValue="General enquiry">
          {enquiryInterests.map((interest) => <option key={interest}>{interest}</option>)}
        </select>
        <label className="sr" htmlFor="cf-d">Travel dates</label>
        <input id="cf-d" name="dates" placeholder="Travel dates (optional)" />
        <label className="sr" htmlFor="cf-m">Tell us about your plans</label>
        <textarea id="cf-m" name="message" rows={4} placeholder="Tell us about your plans" />
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send Enquiry"}
        </button>
        <p className="fm-note">
          Prefer email? Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </form>
    </div>
  );
}
