import Reveal from "./Reveal";

export default function SectionHeader({ eyebrow, title, sub }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs tracking-widest text-cyan">{eyebrow}</p>
      <h2 className="mb-3 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      {sub && <p className="leading-relaxed text-dim">{sub}</p>}
    </Reveal>
  );
}
