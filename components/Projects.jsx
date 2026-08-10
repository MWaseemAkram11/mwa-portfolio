"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./SectionHeader";
import ProjectModal from "./ProjectModal";
import { PROJECTS } from "@/lib/data";
import { ICONS } from "@/lib/icons";

const PAGE_SIZE = 4;
const TOTAL_PAGES = Math.ceil(PROJECTS.length / PAGE_SIZE);

function Cover({ project }) {
  const Icon = ICONS[project.icon] || ICONS.Code2;
  const [c1, c2] = project.grad;
  return (
    <div
      className="relative flex h-36 items-center justify-center overflow-hidden"
      style={{ backgroundImage: `linear-gradient(135deg, ${c1}2e, ${c2}2e)` }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `radial-gradient(circle at 25% 20%, ${c1}55, transparent 60%)` }}
      />
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ backgroundImage: `radial-gradient(circle at 75% 80%, ${c2}55, transparent 60%)` }}
      />
      <Icon
        size={38}
        strokeWidth={1.5}
        className="relative text-ink/90 transition-transform duration-300 group-hover:scale-110"
      />
      <span className="absolute bottom-2 right-3 font-mono text-[10px] uppercase tracking-widest text-ink/30">
        {project.id}
      </span>
    </div>
  );
}

export default function Projects() {
  const [page, setPage] = useState(0);
  const [active, setActive] = useState(null);

  const pageItems = PROJECTS.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader
        eyebrow="PROJECTS"
        title="Selected work"
        sub="12 builds across e-commerce, Web3, SaaS, and performance engineering — tap any card for the full story."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {pageItems.map((p, i) => (
            <motion.button
              key={p.id}
              layout
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={{ y: -6 }}
              className="grad-border group flex flex-col overflow-hidden rounded-xl text-left"
            >
              <Cover project={p} />
              <div className="flex flex-1 flex-col p-5">
                <span className="tag mb-3 inline-block self-start rounded-full px-2.5 py-1">{p.tag}</span>
                <h3 className="mb-2 font-display text-base font-semibold transition-colors group-hover:text-cyan">
                  {p.name}
                </h3>
                <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-dim">{p.short}</p>
                <span className="font-mono text-xs text-violet">View details →</span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 font-mono text-sm">
        <button
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          disabled={page === 0}
          className="rounded-md border border-line px-3 py-1.5 text-dim transition hover:border-cyan/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
        >
          ‹ Prev
        </button>
        {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className={`h-8 w-8 rounded-full border transition ${
              page === i ? "border-cyan text-cyan" : "border-line text-dim hover:border-cyan/40 hover:text-ink"
            }`}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setPage((p) => Math.min(TOTAL_PAGES - 1, p + 1))}
          disabled={page === TOTAL_PAGES - 1}
          className="rounded-md border border-line px-3 py-1.5 text-dim transition hover:border-cyan/40 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next ›
        </button>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
