export default function Footer({ profile }) {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-dim sm:flex-row">
        <span>© 2026 {profile?.full_name}. Built with Next.js &amp; Tailwind.</span>
        <div className="flex gap-6 font-mono text-xs">
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#projects" className="nav-link">
            Projects
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
