import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader eyebrow="SERVICES" title="What I can help you build" />
      <div className="grid gap-6 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.05}>
            <div className="grad-border h-full rounded-xl p-7">
              <h3 className="mb-2 font-display text-lg font-semibold text-violet">{s.t}</h3>
              <p className="text-sm leading-relaxed text-dim">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
