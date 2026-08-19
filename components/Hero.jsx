"use client";

import { motion } from "framer-motion";
import NetworkCanvas from "./NetworkCanvas";
import TypedLine from "./TypedLine";
import Reveal from "./Reveal";
import ProfilePhoto from "./ProfilePhoto";

const BADGES = [
  { t: "React", top: "-6%", left: "70%" },
  { t: "Next.js", top: "20%", left: "-14%" },
  { t: "Node.js", top: "70%", left: "-10%" },
  { t: "Web3.js", top: "92%", left: "62%" },
];

export default function Hero({ profile }) {
  const [firstName] = (profile?.full_name || "there").split(" ");

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-24">
      <div className="absolute inset-0 opacity-70">
        <NetworkCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <p className="mb-5 font-mono text-[13px] tracking-widest text-amber">
            {profile?.role_title?.toUpperCase()} · {profile?.location?.toUpperCase()}
          </p>
          <h1 className="mb-6 font-display text-[42px] font-semibold leading-[1.05] sm:text-6xl">
            {profile?.tagline?.split(",")[0] || "Building fast,"}{" "}
            <span className="grad-text">production-grade</span> web platforms
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-dim">
            Hi, I&apos;m {firstName} — {profile?.years_experience} years shipping React, Next.js and
            Angular platforms for UK &amp; EU e-commerce brands, with a Node.js backend and Web3
            integration background.
          </p>
          <div className="mb-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-grad-primary px-6 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
            >
              View Projects
            </a>
            {profile?.cv_url && (
              <a
                href={profile.cv_url}
                className="rounded-lg border border-line px-6 py-3 text-sm font-semibold transition hover:border-cyan/50"
              >
                ↓ Download CV
              </a>
            )}
          </div>
          <TypedLine />
        </Reveal>

        <Reveal className="justify-self-center" delay={0.15}>
          <div className="relative">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ProfilePhoto photoUrl={profile?.photo} fullName={profile?.full_name} />
            </motion.div>
            {BADGES.map((b) => (
              <span
                key={b.t}
                className="tag absolute rounded-full px-3 py-1"
                style={{ top: b.top, left: b.left }}
              >
                {b.t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
