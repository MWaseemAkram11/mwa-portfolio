import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeader eyebrow="ABOUT" title="Full-stack engineer with a delivery-first mindset" />
      <div className="grid gap-12 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="mb-5 leading-relaxed text-dim">
            I&apos;m a Senior Full Stack Developer based in Lahore, Pakistan, currently building UK-based
            e-commerce platforms — <span className="text-ink">BOX</span> and{" "}
            <span className="text-ink">Laptop Outlet</span> — across React, Next.js, Angular and
            Node.js. Over the past 5+ years I&apos;ve moved from Web3 product engineering to enterprise
            retail platforms, always working directly with stakeholders to turn business requirements
            into shipped, maintainable code.
          </p>
          <p className="leading-relaxed text-dim">
            My focus areas are clean architecture, Core Web Vitals performance work with zero visual
            regressions, and mentoring the engineers around me. I&apos;ve led schema design, third-party
            integrations, and blockchain-facing features, and I care as much about the readability of a
            pull request as I do about the feature it ships.
          </p>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.1}>
          <div className="grad-border mb-5 rounded-xl p-6">
            <p className="mb-2 font-mono text-xs text-amber">EDUCATION</p>
            <p className="font-semibold">Bachelor of Science, Computer Science</p>
            <p className="text-sm text-dim">COMSATS University Islamabad · 2015 – 2019</p>
          </div>
          <div className="grad-border rounded-xl p-6">
            <p className="mb-3 font-mono text-xs text-amber">CERTIFICATIONS</p>
            <div className="flex flex-wrap gap-2">
              {["MERN Stack Development", "Web Automation", "JavaScript Essentials"].map((c) => (
                <span key={c} className="tag rounded-full px-3 py-1">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
