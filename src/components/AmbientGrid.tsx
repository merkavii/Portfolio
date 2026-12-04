"use client";

import React from "react";

export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080813]"
    >
      {/* Cold deep obsidian upper diffusion */}
      <div
        className="absolute -top-56 right-[-10%] h-[560px] w-[760px] rounded-full opacity-20 blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(160,189,221,0.34) 0%, rgba(8,8,19,0) 72%)",
        }}
      />

      {/* Secondary cold slate ambient balance */}
      <div
        className="absolute top-[42%] -left-48 h-[480px] w-[600px] rounded-full opacity-10 blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(110,140,174,0.35) 0%, rgba(8,8,19,0) 70%)",
        }}
      />

      {/* Deep vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,19,0.08) 0%, rgba(8,8,19,0.45) 55%, rgba(8,8,19,0.92) 100%)",
        }}
      />
    </div>
  );
}
