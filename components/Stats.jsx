import Reveal from "./Reveal";

export default function Stats({ profile }) {
  const stats = [
    { n: profile?.years_experience, l: "Years Experience" },
    { n: profile?.projects_shipped, l: "Projects Shipped" },
    { n: profile?.companies_count, l: "Companies & Teams" },
    { n: profile?.clients_count, l: "UK / EU Clients" },
  ];

  return (
    <div className="border-y border-line bg-elev/50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.05}>
            <div className="text-center md:text-left">
              <div className="grad-text font-display text-3xl font-bold sm:text-4xl">{s.n}</div>
              <div className="mt-1 font-mono text-xs tracking-wide text-dim">{s.l}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
