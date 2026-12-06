"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Send, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { t, isAmharic } = useLanguage();

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const fontFamily = isAmharic
    ? "Noto Sans Ethiopic, sans-serif"
    : "Inter, sans-serif";

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#101B35]"
    >
      {/* Layered gradient background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#101B35] via-[#0d1a3a] to-[#1a0a05]" />
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-[#2457D6]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-[#6F432C]/15 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-[#D6A84F]/5 rounded-full blur-[80px]" />
      </div>

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${[80, 120, 60, 100, 70][i]}px`,
            height: `${[80, 120, 60, 100, 70][i]}px`,
            top: `${[15, 60, 25, 75, 45][i]}%`,
            left: `${[80, 90, 10, 15, 75][i]}%`,
            background: [
              "rgba(36,87,214,0.15)",
              "rgba(214,168,79,0.1)",
              "rgba(111,67,44,0.2)",
              "rgba(36,87,214,0.1)",
              "rgba(214,168,79,0.12)",
            ][i],
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: [4, 6, 5, 7, 4.5][i],
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">

          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-5 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#D6A84F] animate-pulse" />
            <span
              className="text-[#D6A84F] text-sm font-medium tracking-wide"
              style={{ fontFamily }}
            >
              {t.hero.tagline}
            </span>
          </motion.div>

          {/* Business names */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-2">
              <span
                className="text-xs font-semibold tracking-[0.3em] uppercase text-white/50"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                BUNA ONLINE SERVICE
              </span>
              <span className="hidden sm:block w-px h-4 bg-white/20" />
              <span
                className="text-xs font-semibold text-white/50"
                style={{ fontFamily: "Noto Sans Ethiopic, sans-serif" }}
              >
                ቡና ኦንላይን ሰርቪስ
              </span>
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-6"
          >
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              style={{ fontFamily }}
            >
              <span className="text-white block">{t.hero.headlineTop}</span>
              <span className="block mt-2">
                <span className="bg-gradient-to-r from-[#D6A84F] via-[#e8c070] to-[#D6A84F] bg-clip-text text-transparent">
                  {t.hero.headlineBottom}
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-white/65 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ fontFamily }}
          >
            {t.hero.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              onClick={scrollToServices}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-3 bg-[#2457D6] hover:bg-[#1a44b8] text-white px-8 py-4 rounded-2xl text-base font-semibold shadow-xl shadow-[#2457D6]/30 hover:shadow-[#2457D6]/50 transition-all duration-300 w-full sm:w-auto justify-center"
              style={{ fontFamily }}
            >
              {t.hero.ctaServices}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.a
              href="https://t.me/Bunabot1"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-3 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-[#D6A84F]/50 text-white px-8 py-4 rounded-2xl text-base font-semibold backdrop-blur-sm transition-all duration-300 w-full sm:w-auto justify-center"
              style={{ fontFamily }}
            >
              <Send className="w-5 h-5 text-[#D6A84F]" />
              {t.hero.ctaContact}
            </motion.a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-8"
          >
            {[
              { valueAm: "6+", labelAm: "አገልግሎቶች", labelEn: "Services" },
              { valueAm: "24/7", labelAm: "ድጋፍ", labelEn: "Support" },
              { valueAm: "100%", labelAm: "ሚስጢርነት", labelEn: "Confidential" },
            ].map((stat) => (
              <div key={stat.labelEn} className="flex flex-col items-center">
                <span className="text-2xl font-bold text-[#D6A84F]" style={{ fontFamily: "Inter, sans-serif" }}>
                  {stat.valueAm}
                </span>
                <span
                  className="text-sm text-white/50 mt-1"
                  style={{ fontFamily }}
                >
                  {isAmharic ? stat.labelAm : stat.labelEn}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors"
      >
        <span className="text-xs" style={{ fontFamily }}>
          {t.hero.scrollDown}
        </span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8F5EF] to-transparent" />
    </section>
  );
}
