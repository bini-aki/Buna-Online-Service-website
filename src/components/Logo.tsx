"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface LogoProps {
  variant?: "default" | "white" | "compact";
  className?: string;
}

export default function Logo({ variant = "default", className = "" }: LogoProps) {
  const { isAmharic } = useLanguage();
  const isWhite = variant === "white";
  const isCompact = variant === "compact";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Icon Mark */}
      <div className="relative flex-shrink-0">
        <svg
          width={isCompact ? "36" : "44"}
          height={isCompact ? "36" : "44"}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer ring */}
          <circle
            cx="22"
            cy="22"
            r="20"
            stroke={isWhite ? "#D6A84F" : "#2457D6"}
            strokeWidth="2"
            fill={isWhite ? "rgba(214,168,79,0.12)" : "rgba(36,87,214,0.08)"}
          />
          {/* Globe meridians */}
          <ellipse
            cx="22"
            cy="22"
            rx="8"
            ry="20"
            stroke={isWhite ? "#D6A84F" : "#2457D6"}
            strokeWidth="1.5"
            fill="none"
          />
          {/* Horizontal equator */}
          <line
            x1="2"
            y1="22"
            x2="42"
            y2="22"
            stroke={isWhite ? "#D6A84F" : "#2457D6"}
            strokeWidth="1.5"
          />
          {/* Upper latitude */}
          <path
            d="M6 15 Q22 11 38 15"
            stroke={isWhite ? "#D6A84F" : "#2457D6"}
            strokeWidth="1.2"
            fill="none"
          />
          {/* Lower latitude */}
          <path
            d="M6 29 Q22 33 38 29"
            stroke={isWhite ? "#D6A84F" : "#2457D6"}
            strokeWidth="1.2"
            fill="none"
          />
          {/* Center node */}
          <circle
            cx="22"
            cy="22"
            r="3"
            fill={isWhite ? "#D6A84F" : "#2457D6"}
          />
          {/* Network nodes */}
          <circle cx="8" cy="22" r="2" fill={isWhite ? "#ffffff" : "#101B35"} />
          <circle cx="36" cy="22" r="2" fill={isWhite ? "#ffffff" : "#101B35"} />
          <circle cx="22" cy="4" r="2" fill={isWhite ? "#D6A84F" : "#6F432C"} />
          <circle cx="22" cy="40" r="2" fill={isWhite ? "#D6A84F" : "#6F432C"} />
          {/* Connecting lines */}
          <line x1="10" y1="22" x2="19" y2="22" stroke={isWhite ? "rgba(255,255,255,0.4)" : "rgba(36,87,214,0.3)"} strokeWidth="1" />
          <line x1="25" y1="22" x2="34" y2="22" stroke={isWhite ? "rgba(255,255,255,0.4)" : "rgba(36,87,214,0.3)"} strokeWidth="1" />
          <line x1="22" y1="6" x2="22" y2="19" stroke={isWhite ? "rgba(255,255,255,0.4)" : "rgba(36,87,214,0.3)"} strokeWidth="1" />
          <line x1="22" y1="25" x2="22" y2="38" stroke={isWhite ? "rgba(255,255,255,0.4)" : "rgba(36,87,214,0.3)"} strokeWidth="1" />
        </svg>
      </div>

      {/* Text lockup */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-bold tracking-wide uppercase ${
            isCompact ? "text-sm" : "text-base"
          } ${isWhite ? "text-white" : "text-[#101B35]"}`}
          style={{ fontFamily: "Inter, sans-serif", letterSpacing: "0.08em" }}
        >
          BUNA ONLINE SERVICE
        </span>
        <span
          className={`font-semibold ${
            isCompact ? "text-xs" : "text-sm"
          } ${isWhite ? "text-[#D6A84F]" : "text-[#D6A84F]"}`}
          style={{ fontFamily: "Noto Sans Ethiopic, sans-serif" }}
        >
          ቡና ኦንላይን ሰርቪስ
        </span>
      </div>
    </div>
  );
}
