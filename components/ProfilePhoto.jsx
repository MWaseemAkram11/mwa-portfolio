"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProfilePhoto({ photoUrl, fullName }) {
  const [errored, setErrored] = useState(false);
  const src = photoUrl || "/profile.jpg";
  const initials = (fullName || "MW")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-line shadow-glow sm:h-72 sm:w-72">
      {!errored ? (
        <Image
          src={src}
          alt={fullName || "Profile photo"}
          fill
          sizes="(min-width: 640px) 288px, 256px"
          className="object-cover"
          onError={() => setErrored(true)}
          priority
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan/15 to-violet/15">
          <span className="grad-text font-display text-7xl font-bold">{initials}</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
    </div>
  );
}
