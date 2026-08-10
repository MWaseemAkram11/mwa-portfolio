import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { CERTIFICATIONS, ACHIEVEMENTS } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader
        eyebrow="CERTIFICATIONS & ACHIEVEMENTS"
        title="Credentials & milestones"
        sub="Formal certifications alongside the delivery milestones I'm proudest of."
      />

      <div className="mb-6 grid gap-6 sm:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05}>
            <div className="grad-border h-full rounded-xl p-6 text-center">
              <div className="mb-4 text-4xl">{c.emoji}</div>
              <h3 className="mb-1 font-display text-base font-semibold">{c.title}</h3>
              <p className="font-mono text-xs text-dim">{c.issuer}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal key={a.text} delay={i * 0.05}>
            <div className="grad-border flex h-full items-start gap-4 rounded-xl p-5">
              <span className="text-2xl leading-none">{a.emoji}</span>
              <p className="text-sm leading-relaxed text-dim">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
