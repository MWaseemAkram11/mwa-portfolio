"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { X, Paperclip, Send } from "lucide-react";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export default function ContactModal({ onClose }) {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [fileName, setFileName] = useState("");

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

    if (!WEB3FORMS_KEY) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const form = e.target;
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `Portfolio contact from ${data.get("name")}`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
        setFileName("");
      } else {
        setStatus("error");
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
            <p className="font-semibold">Message sent — thanks!</p>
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
              <label className="mb-1.5 block font-mono text-xs text-dim">Message</label>
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Tell me a bit about your project..."
                className="w-full resize-none rounded-lg border border-line bg-black/20 px-4 py-2.5 text-sm outline-none transition focus:border-cyan/50"
              />
            </div>
            <div>
              <label className="mb-1.5 flex cursor-pointer items-center gap-2 font-mono text-xs text-dim">
                <Paperclip size={13} /> Attachment (image or PDF, optional)
              </label>
              <input
                name="attachment"
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                className="block w-full text-xs text-dim file:mr-3 file:rounded-md file:border file:border-line file:bg-black/20 file:px-3 file:py-1.5 file:text-xs file:text-ink"
              />
              {fileName && <p className="mt-1 truncate font-mono text-[11px] text-cyan">{fileName}</p>}
            </div>

            {status === "error" && (
              <p className="rounded-lg border border-amber/30 bg-amber/5 px-3 py-2 text-xs text-amber">
                {WEB3FORMS_KEY
                  ? "Something went wrong sending your message — please try again, or email mwaseemakram335@gmail.com directly."
                  : "This form isn't fully configured yet — please email mwaseemakram335@gmail.com directly for now."}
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
