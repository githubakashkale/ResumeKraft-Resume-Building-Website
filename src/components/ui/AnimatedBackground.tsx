"use client";

import React from "react";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-white" />
      
      {/* Subtle blue gradient blobs */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[120px]"
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[35%] bg-blue-50/50 rounded-full blur-[120px]"
      />
      
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(#2490FF 0.5px, transparent 0.5px)`,
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
}
