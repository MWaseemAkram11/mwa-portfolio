"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { NAV } from "@/lib/nav";

export default function Nav({ profile }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const initials = (profile?.full_name || "MW")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-line bg-bg/85 backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2 font-display text-[15px] font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-grad-primary text-[11px] font-bold text-bg">
            {initials}
          </span>
          {profile?.full_name}
        </a>

        <nav className="hidden items-center gap-8 font-mono text-[13px] md:flex">
          {NAV.map((n, i) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="nav-link">
              <span className="text-cyan/60">0{i + 1}.</span> {n}
            </a>
          ))}
        </nav>

        {profile?.cv_url && (
          <a
            href={profile.cv_url}
            className="hidden items-center gap-2 rounded-md border border-cyan/40 px-4 py-2 font-mono text-[13px] text-cyan transition hover:bg-cyan/10 md:inline-flex"
          >
            <Download size={14} /> Resume
          </a>
        )}

        <button onClick={() => setOpen(!open)} className="text-ink md:hidden" aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-4 border-t border-line bg-elev px-6 py-4 font-mono text-sm md:hidden">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)} className="text-dim">
              {n}
            </a>
          ))}
          {profile?.cv_url && (
            <a href={profile.cv_url} className="text-cyan">
              ↓ Download Resume
            </a>
          )}
        </div>
      )}
    </header>
  );
}
