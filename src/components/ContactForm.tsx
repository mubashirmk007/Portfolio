"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/data/content";

type Status = "idle" | "sending" | "sent" | "not_configured" | "error";

const field =
  "mt-2 block w-full border-0 border-b border-white/30 bg-transparent px-0 py-2 text-lg text-white placeholder:text-white/35 focus:border-violet focus:outline-none focus:ring-0";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      company: String(data.get("company") ?? ""),
    };

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else if (body?.error === "not_configured") {
        setStatus("not_configured");
      } else {
        setError(typeof body?.error === "string" && body.error.length < 140 ? body.error : "");
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const mailto = `mailto:${profile.email}`;

  if (status === "sent") {
    return (
      <div role="status" className="rounded-xl border border-violet/50 bg-violet-deep/20 p-8">
        <p className="font-display text-3xl font-extrabold">Message sent.</p>
        <p className="mt-2 text-white/80">Thanks for reaching out. I&apos;ll reply to the email address you entered.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-display font-semibold text-violet-soft underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div>
        <label htmlFor="name" className="font-display text-sm font-semibold">
          Your name
        </label>
        <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="font-display text-sm font-semibold">
          Your email
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="message" className="font-display text-sm font-semibold">
          Message
        </label>
        <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={4} className={field} />
      </div>

      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-violet px-8 py-3 font-display font-semibold text-void transition-colors hover:bg-violet-soft disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
        </button>

        {status === "not_configured" && (
          <p role="alert" className="max-w-[46ch] text-sm text-white/80">
            The form isn&apos;t connected yet. Email me at{" "}
            <a className="text-violet-soft underline underline-offset-4" href={mailto}>
              {profile.email}
            </a>{" "}
            instead.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="max-w-[46ch] text-sm text-white/80">
            {error || "The message didn't send."} Try again, or email{" "}
            <a className="text-violet-soft underline underline-offset-4" href={mailto}>
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
