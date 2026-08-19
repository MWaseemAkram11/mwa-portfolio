"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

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

export default function Skills({ skillGroups = [] }) {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader
        eyebrow="SKILLS"
        title="Technical toolkit"
        sub="Frontend, backend, Web3 and cloud — the stack behind every project below."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.id ?? g.name} delay={gi * 0.05}>
            <div className="grad-border h-full rounded-xl p-7">
              <h3 className="mb-5 font-display text-lg font-semibold text-cyan">{g.name}</h3>
              <div className="space-y-4">
                {g.items.map((it) => (
                  <div key={it.id ?? it.name}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span>{it.name}</span>
                      <span className="font-mono text-xs text-dim">{it.proficiency}%</span>
                    </div>
                    <Bar v={it.proficiency} />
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
