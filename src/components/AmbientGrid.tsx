"use client";

import React from "react";

export function AmbientGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#080813]"
    >
      {/* Subtle cold vertical depth gradient without decorative glowing orbs */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 75% 0%, rgba(160, 189, 221, 0.055) 0%, rgba(8, 8, 19, 0) 70%)",
        }}
      />
    </div>
  );
}
