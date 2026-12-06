"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection() {
  const { t, isAmharic } = useLanguage();
  const fontFamily = isAmharic
    ? "Noto Sans Ethiopic, sans-serif"
    : "Inter, sans-serif";

  const checks = isAmharic
    ? ["ፈጣን አሰራር", "ምቹ ሂደቶች", "ሚስጢርነት", "ሙያዊ አገልግሎት"]
    : ["Fast Processing", "Convenient Process", "Confidential", "Professional Service"];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative bg-gradient-to-br from-[#101B35] to-[#1a2d5a] rounded-3xl p-8 text-white shadow-2xl">
              {/* Pattern */}
              <div
                className="absolute inset-0 rounded-3xl opacity-5"
                style={{
                  backgroundImage: `radial-gradient(circle at 20px 20px, white 1px, transparent 0)`,
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#D6A84F]/20 rounded-xl flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 44 44" fill="none">
                      <circle cx="22" cy="22" r="20" stroke="#D6A84F" strokeWidth="2" fill="rgba(214,168,79,0.1)" />
                      <ellipse cx="22" cy="22" rx="8" ry="20" stroke="#D6A84F" strokeWidth="1.5" fill="none" />
                      <line x1="2" y1="22" x2="42" y2="22" stroke="#D6A84F" strokeWidth="1.5" />
                      <circle cx="22" cy="22" r="3" fill="#D6A84F" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-base" style={{ fontFamily: "Inter, sans-serif" }}>
                      BUNA ONLINE SERVICE
                    </p>
                    <p className="text-[#D6A84F] text-sm" style={{ fontFamily: "Noto Sans Ethiopic, sans-serif" }}>
                      ቡና ኦንላይን ሰርቪስ
                    </p>
                  </div>
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-6" style={{ fontFamily }}>
                  {t.about.p1}
                </p>
                {/* Service count */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                  {[
                    { num: "6+", label: isAmharic ? "አገልግሎቶች" : "Services" },
                    { num: "24/7", label: isAmharic ? "ድጋፍ" : "Support" },
                    { num: "100%", label: isAmharic ? "ታማኝነት" : "Trust" },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="text-xl font-bold text-[#D6A84F]" style={{ fontFamily: "Inter, sans-serif" }}>
                        {s.num}
                      </div>
                      <div className="text-white/50 text-xs mt-1" style={{ fontFamily }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-[#F8F5EF]"
            >
              <div className="w-10 h-10 bg-[#2457D6]/10 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-[#2457D6]" />
              </div>
              <div>
                <p className="font-semibold text-[#101B35] text-sm" style={{ fontFamily }}>
                  {isAmharic ? "ምስክርነት" : "Verified"}
                </p>
                <p className="text-[#101B35]/50 text-xs" style={{ fontFamily }}>
                  {isAmharic ? "ታማኝ አገልግሎት" : "Trusted Service"}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="inline-block bg-[#2457D6]/10 text-[#2457D6] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#2457D6]/20"
              style={{ fontFamily }}
            >
              {t.about.sectionTag}
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#101B35] mb-6 leading-tight"
              style={{ fontFamily }}
            >
              {t.about.title}
            </h2>

            <div className="space-y-4 mb-8">
              <p className="text-[#101B35]/65 leading-relaxed" style={{ fontFamily }}>
                {t.about.p1}
              </p>
              <p className="text-[#101B35]/65 leading-relaxed" style={{ fontFamily }}>
                {t.about.p2}
              </p>
              <p className="text-[#101B35]/65 leading-relaxed" style={{ fontFamily }}>
                {t.about.p3}
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {checks.map((check) => (
                <div key={check} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2457D6] flex-shrink-0" />
                  <span className="text-sm text-[#101B35]/70" style={{ fontFamily }}>
                    {check}
                  </span>
                </div>
              ))}
            </div>

            {/* Mission + Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F8F5EF] rounded-2xl p-5 border border-[#101B35]/8">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-[#2457D6]" />
                  <h4 className="font-bold text-[#101B35] text-sm" style={{ fontFamily }}>
                    {t.about.mission}
                  </h4>
                </div>
                <p className="text-xs text-[#101B35]/60 leading-relaxed" style={{ fontFamily }}>
                  {t.about.missionText}
                </p>
              </div>
              <div className="bg-[#F8F5EF] rounded-2xl p-5 border border-[#101B35]/8">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-[#D6A84F]" />
                  <h4 className="font-bold text-[#101B35] text-sm" style={{ fontFamily }}>
                    {t.about.vision}
                  </h4>
                </div>
                <p className="text-xs text-[#101B35]/60 leading-relaxed" style={{ fontFamily }}>
                  {t.about.visionText}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
