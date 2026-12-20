import React from "react";

interface DuotechLogoProps {
  size?: "sm" | "md";
}

export function DuotechLogo({ size = "md" }: DuotechLogoProps) {
  const iconSize = size === "sm" ? 28 : 34;
  const textSize = size === "sm" ? "text-lg" : "text-[22px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="dt-cyan" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#67e8f9" />
            <stop offset="0.55" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#0891b2" />
          </linearGradient>
        </defs>
        {/* Outer hexagon */}
        <path
          d="M20 4L33.5 11.8V28.2L20 36L6.5 28.2V11.8L20 4Z"
          stroke="url(#dt-cyan)"
          strokeWidth="1.6"
          strokeOpacity="0.9"
        />
        {/* Inner isometric cube lines */}
        <path
          d="M20 12L28 16.6V25.4L20 30L12 25.4V16.6L20 12Z"
          stroke="#22d3ee"
          strokeWidth="1.3"
          strokeOpacity="0.65"
        />
        {/* Connecting spokes */}
        <path
          d="M20 4V12M33.5 11.8L28 16.6M33.5 28.2L28 25.4M20 36V30M6.5 28.2L12 25.4M6.5 11.8L12 16.6M20 20L28 16.6M20 20L12 16.6M20 20V30"
          stroke="#38bdf8"
          strokeWidth="1.15"
          strokeOpacity="0.7"
        />
        {/* Glowing circuit nodes */}
        <circle cx="20" cy="4" r="2.2" fill="#67e8f9" />
        <circle cx="33.5" cy="11.8" r="2.2" fill="#22d3ee" />
        <circle cx="33.5" cy="28.2" r="2.2" fill="#22d3ee" />
        <circle cx="20" cy="36" r="2.2" fill="#06b6d4" />
        <circle cx="6.5" cy="28.2" r="2.2" fill="#22d3ee" />
        <circle cx="6.5" cy="11.8" r="2.2" fill="#67e8f9" />
        <circle cx="20" cy="20" r="2.8" fill="#a5f3fc" />
      </svg>

      <span
        className={`font-display italic font-bold uppercase tracking-[0.04em] leading-none ${textSize}`}
      >
        <span className="text-white">DUO</span>
        <span className="bg-gradient-to-r from-[#22d3ee] to-[#0891b2] bg-clip-text text-transparent">
          TECH
        </span>
      </span>
    </span>
  );
}
