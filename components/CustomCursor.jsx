"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 28, stiffness: 280, mass: 0.5 });
  const ringY = useSpring(y, { damping: 28, stiffness: 280, mass: 0.5 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFine);
    if (!isFine) return;

    function move(e) {
      setHidden(false);
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target.closest('a, button, [role="button"], input, textarea');
      setHover(!!el);
    }
    function leave() {
      setHidden(true);
    }

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className={`transition-opacity duration-200 ${hidden ? "opacity-0" : "opacity-100"}`}>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan"
        style={{ left: x, top: y }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[200] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/60"
        animate={{ width: hover ? 44 : 26, height: hover ? 44 : 26, opacity: hover ? 0.9 : 0.6 }}
        transition={{ duration: 0.2 }}
        style={{ left: ringX, top: ringY }}
      />
    </div>
  );
}
