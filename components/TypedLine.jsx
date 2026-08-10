"use client";

import { useEffect, useState } from "react";

const FULL = "const engineer = { focus: 'full-stack', years: 5, ships: true };";

export default function TypedLine() {
  const [txt, setTxt] = useState("");

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setTxt(FULL.slice(0, i));
      if (i >= FULL.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-block rounded-lg border border-line bg-black/30 px-4 py-3 font-mono text-[13px] text-cyan/90 sm:text-sm">
      <span className="text-dim">{">"} </span>
      {txt}
      <span className="animate-blink">▍</span>
    </div>
  );
}
