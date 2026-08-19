import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Experience({ experience = [] }) {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader
        eyebrow="EXPERIENCE"
        title="Career path"
        sub="Four roles, one thread: shipping production frontends for real users."
      />
      <div className="relative space-y-8 border-l border-line pl-8">
        {experience.map((e, i) => (
          <Reveal key={e.id ?? e.company} delay={i * 0.05}>
            <div className="relative">
              <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full bg-grad-primary" />
              <div className="grad-border rounded-xl p-6">
                <div className="mb-1 flex flex-wrap items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{e.role}</h3>
                  <span className="tag rounded-full px-3 py-1">{e.time_label}</span>
                </div>
                <p className="mb-1 text-sm text-cyan">{e.company}</p>
                <p className="mb-4 font-mono text-xs text-dim">
                  {e.stack} · {e.location}
                </p>
                <ul className="space-y-2">
                  {e.points.map((point) => (
                    <li key={point.id ?? point.text} className="relative pl-4 text-sm leading-relaxed text-dim">
                      <span className="absolute left-0 text-violet">›</span>
                      {point.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
