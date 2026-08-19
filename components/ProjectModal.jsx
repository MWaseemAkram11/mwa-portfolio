"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { ICONS } from "@/lib/icons";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const Icon = ICONS[project.icon] || ICONS.Code2;
  const c1 = project.gradient_start || "#33d6e8";
  const c2 = project.gradient_end || "#8b6cf9";

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        className="grad-border max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl"
      >
        <div className="relative flex h-44 items-center justify-center sm:h-48">
          {project.cover_image ? (
            <>
              <Image
                src={project.cover_image}
                alt={`${project.name} screenshot`}
                fill
                sizes="(min-width: 640px) 512px, 100vw"
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            </>
          ) : (
            <div
              className="absolute inset-0"
              style={{ backgroundImage: `linear-gradient(135deg, ${c1}3a, ${c2}3a)` }}
            >
              <div
                className="absolute inset-0"
                style={{ backgroundImage: `radial-gradient(circle at 30% 25%, ${c1}66, transparent 60%)` }}
              />
            </div>
          )}
          {!project.cover_image && (
            <Icon size={52} strokeWidth={1.4} className="relative text-ink/90" />
          )}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full border border-line bg-black/40 p-2 text-ink transition hover:border-cyan/50 hover:text-cyan"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          <span className="tag mb-3 inline-block rounded-full px-2.5 py-1">{project.tag}</span>
          <h3 className="mb-3 font-display text-2xl font-semibold">{project.name}</h3>
          <p className="mb-6 text-sm leading-relaxed text-dim">{project.long_description}</p>

          <div className="mb-7 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="tag rounded-full px-2.5 py-1">
                {s}
              </span>
            ))}
          </div>

          {project.live_url ? (
            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-grad-primary px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90 sm:w-auto"
            >
              Preview Live <ExternalLink size={15} />
            </a>
          ) : (
            <p className="font-mono text-xs text-dim">
              Private / client project — case study available on request.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
