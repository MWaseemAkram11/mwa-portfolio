"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { SKILLS } from "@/lib/data";

function Bar({ v }) {
  return (
    <div className="bar-track h-1.5 overflow-hidden rounded-full">
      <motion.div
        className="bar-fill h-full rounded-full"
        initial={{ width: 0 }}
        whileInView={{ width: `${v}%` }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader
        eyebrow="SKILLS"
        title="Technical toolkit"
        sub="Frontend, backend, Web3 and cloud — the stack behind every project below."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {SKILLS.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.05}>
            <div className="grad-border h-full rounded-xl p-7">
              <h3 className="mb-5 font-display text-lg font-semibold text-cyan">{g.group}</h3>
              <div className="space-y-4">
                {g.items.map((it) => (
                  <div key={it.n}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span>{it.n}</span>
                      <span className="font-mono text-xs text-dim">{it.v}%</span>
                    </div>
                    <Bar v={it.v} />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
