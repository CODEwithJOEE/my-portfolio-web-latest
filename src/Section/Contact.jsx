// src/Section/Contact.jsx
import { useState } from "react";
import { MdContentCopy } from "react-icons/md";

import ContactChip from "../components/ContactChip";
import { CONTACTS, EMAIL } from "../data/contactData";
import { PERSON_SCHEMA } from "../data/personSchema";
import {
  SKILL_PILL,
  SECTION,
  SECTION_TITLE,
  BTN_PRIMARY,
  CARD,
} from "../styles/uiStyles";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    type: "Business website",
    details: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const field =
    "neu-chip w-full rounded-md px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500";

  // Opens the visitor's email app with a pre-filled brief (no backend needed)
  const sendBrief = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${form.type} inquiry from ${form.name || "portfolio"}`,
    );
    const body = encodeURIComponent(
      `Hi Joemarie,\n\nProject type: ${form.type}\n\n${form.details}\n\nFrom: ${form.name}`,
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Clipboard might not be available (HTTP, older browsers, etc.)
      console.error("Failed to copy email:", err);
    }
  };

  return (
    <div className={SECTION}>
      <header>
        <h2 className={SECTION_TITLE}>Contact</h2>
        <p className="opacity-80 text-sm md:text-base">
          Tell me about your project, or reach me on any platform below.{" "}
          <span className="opacity-70">I typically reply within 24 hours.</span>
        </p>
      </header>

      <form onSubmit={sendBrief} className={`${CARD} space-y-3 p-4`}>
        <h3 className="font-semibold text-sky-400">Start a project</h3>
        <label className="block text-sm">
          <span className="mb-1 block text-slate-300">Your name</span>
          <input
            required
            value={form.name}
            onChange={set("name")}
            className={field}
            placeholder="Juan Dela Cruz"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-slate-300">What do you need?</span>
          <select value={form.type} onChange={set("type")} className={field}>
            <option>Business website</option>
            <option>Web app</option>
            <option>WordPress / SEO fix</option>
            <option>Full-time role</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-1 block text-slate-300">Details</span>
          <textarea
            required
            rows={4}
            value={form.details}
            onChange={set("details")}
            className={field}
            placeholder="What are you building, and when do you need it?"
          />
        </label>
        <button type="submit" className={BTN_PRIMARY}>
          Open email draft
        </button>
      </form>

      {/* Contact chips */}
      <div className="flex flex-wrap gap-3">
        {CONTACTS.map((c) => (
          <ContactChip key={c.name} {...c} />
        ))}

        {/* Copy email button */}
        <button type="button" onClick={copyEmail} className={SKILL_PILL}>
          <MdContentCopy size={18} className="opacity-80" />
          {copied ? "Email copied!" : "Copy Email"}
        </button>

        {/* SR-only status for screen readers */}
        <span aria-live="polite" className="sr-only">
          {copied ? "Email copied to clipboard" : ""}
        </span>
      </div>

      {/* JSON-LD for Person */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PERSON_SCHEMA),
        }}
      />
    </div>
  );
}
