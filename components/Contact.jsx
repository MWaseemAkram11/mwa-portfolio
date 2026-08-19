"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import ContactModal from "./ContactModal";

export default function Contact({ profile }) {
  const [open, setOpen] = useState(false);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <div className="grad-border shadow-glow rounded-2xl p-10 text-center sm:p-14">
          <p className="mb-4 font-mono text-xs tracking-widest text-cyan">GET IN TOUCH</p>
          <h2 className="mb-4 font-display text-3xl font-semibold sm:text-4xl">
            Let&apos;s build something reliable together
          </h2>
          <p className="mx-auto mb-8 max-w-lg text-dim">
            Available for full-stack, e-commerce, and Web3 integration work. Based in{" "}
            {profile?.location}, remote-friendly, and I usually reply within 24–48h.
          </p>
          <div className="mb-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg bg-grad-primary px-6 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
            >
              Email Me
            </button>
            {profile?.cv_url && (
              <a
                href={profile.cv_url}
                className="rounded-lg border border-line px-6 py-3 text-sm font-semibold transition hover:border-cyan/50"
              >
                ↓ Download Resume
              </a>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-6 font-mono text-sm text-dim">
            <span>{profile?.email}</span>
            <span>{profile?.phone}</span>
            <span>{profile?.location}</span>
          </div>
        </div>
      </Reveal>

      <AnimatePresence>
        {open && <ContactModal onClose={() => setOpen(false)} contactEmail={profile?.email} />}
      </AnimatePresence>
    </section>
  );
}
