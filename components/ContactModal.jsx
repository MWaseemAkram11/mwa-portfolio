"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, Send } from "lucide-react";

export default function ContactModal({ onClose, contactEmail }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const form = e.target;
    const payload = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      // Posts to a Next.js Route Handler (app/api/contact/route.js) that
      // runs as a Vercel serverless function alongside this frontend —
      // no separate backend needed, and the SMTP credentials never touch
      // the browser (see that file for details).
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(data.error || "");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact form"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        className="grad-border relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl p-7"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full border border-line bg-black/30 p-2 text-ink transition hover:border-cyan/50 hover:text-cyan"
        >
          <X size={16} />
        </button>

        <p className="mb-1 font-mono text-xs tracking-widest text-cyan">SEND A MESSAGE</p>
        <h3 className="mb-6 font-display text-2xl font-semibold">Let&apos;s talk</h3>

        {status === "success" ? (
          <div className="rounded-xl border border-cyan/30 bg-cyan/5 p-6 text-center">
            <p className="mb-1 text-2xl">✅</p>
            <p className="font-semibold">Your message has been sent successfully.</p>
            <p className="mt-1 text-sm text-dim">I usually reply within 24–48h.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-dim">Full name</label>
              <input
                required
                name="name"
                type="text"
                placeholder="Jane Doe"
                className="w-full rounded-lg border border-line bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-cyan/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-dim">Email</label>
              <input
                required
                name="email"
                type="email"
                placeholder="jane@company.com"
                className="w-full rounded-lg border border-line bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-cyan/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-dim">Subject</label>
              <input
                name="subject"
                type="text"
                placeholder="Job opportunity, freelance project, etc."
                className="w-full rounded-lg border border-line bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-cyan/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-xs text-dim">Message</label>
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Tell me a bit about your project..."
                className="w-full resize-none rounded-lg border border-line bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-cyan/50"
              />
            </div>

            {status === "error" && (
              <p className="rounded-lg border border-amber/30 bg-amber/5 px-3 py-2 text-xs text-amber">
                Something went wrong sending your message — please try again, or email{" "}
                {contactEmail || "me"} directly.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-grad-primary px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              {status !== "sending" && <Send size={15} />}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
