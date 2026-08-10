"use client";

import { useState } from "react";

export default function ProfilePhoto() {
  const [errored, setErrored] = useState(false);

  return (
    <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-line shadow-glow sm:h-72 sm:w-72">
      {!errored ? (
        // Add your headshot at /public/profile.jpg — see README for details.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/profile.jpg"
          alt="Muhammad Waseem Akram"
          onError={() => setErrored(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan/15 to-violet/15">
          <span className="grad-text font-display text-7xl font-bold">MW</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
    </div>
  );
}
