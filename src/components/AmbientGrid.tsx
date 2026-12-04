"use client";

import React from "react";

export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural dot matrix */}
      <div className="absolute inset-0 bg-architectural-grid opacity-60" />

      {/* Restrained top radial aura */}
      <div
        className="absolute -top-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(182,245,106,0.28) 0%, rgba(18,22,32,0) 70%)",
        }}
      />

      {/* Subtle bottom vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(9,11,16,0.15) 0%, rgba(9,11,16,0.65) 55%, rgba(9,11,16,0.96) 100%)",
        }}
      />
    </div>
  );
}
