"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe } from "lucide-react";
import Logo from "./Logo";
import { useLanguage } from "@/context/LanguageContext";
import { Language } from "@/types";

const navItems = [
  { href: "#home", labelKey: "home" as const },
  { href: "#about", labelKey: "about" as const },
  { href: "#services", labelKey: "services" as const },
  { href: "#how-it-works", labelKey: "howItWorks" as const },
  { href: "#contact", labelKey: "contact" as const },
];

export default function Navbar() {
  const { t, language, setLanguage, isAmharic } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["home", "about", "services", "how-it-works", "contact"];
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleLanguage = (lang: Language) => {
    setLanguage(lang);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#101B35]/95 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#home")}
              className="focus:outline-none"
            >
              <Logo variant="white" className="cursor-pointer" />
            </button>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive =
                  activeSection === item.href.replace("#", "");
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg group ${
                      isActive ? "text-[#D6A84F]" : "text-white/80 hover:text-white"
                    }`}
                    style={{
                      fontFamily: isAmharic
                        ? "Noto Sans Ethiopic, sans-serif"
                        : "Inter, sans-serif",
                    }}
                  >
                    {t.nav[item.labelKey]}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-[#D6A84F] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Language + CTA */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language switcher */}
              <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 border border-white/20">
                <Globe className="w-3.5 h-3.5 text-white/60 ml-2" />
                <button
                  onClick={() => toggleLanguage("am")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    language === "am"
                      ? "bg-[#D6A84F] text-[#101B35]"
                      : "text-white/70 hover:text-white"
                  }`}
                  style={{ fontFamily: "Noto Sans Ethiopic, sans-serif" }}
                >
                  አማርኛ
                </button>
                <button
                  onClick={() => toggleLanguage("en")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                    language === "en"
                      ? "bg-[#D6A84F] text-[#101B35]"
                      : "text-white/70 hover:text-white"
                  }`}
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  English
                </button>
              </div>

              {/* Telegram CTA */}
              <a
                href="https://t.me/Bunabot1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#2457D6] hover:bg-[#1a44b8] text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 shadow-lg shadow-[#2457D6]/30 hover:shadow-[#2457D6]/50 hover:-translate-y-0.5"
                style={{
                  fontFamily: isAmharic
                    ? "Noto Sans Ethiopic, sans-serif"
                    : "Inter, sans-serif",
                }}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
                </svg>
                {isAmharic ? "ያግኙን" : "Contact Us"}
              </a>
            </div>

            {/* Mobile hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <div className="flex items-center gap-1 bg-white/10 rounded-full p-0.5 border border-white/20">
                <button
                  onClick={() => toggleLanguage("am")}
                  className={`px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                    language === "am"
                      ? "bg-[#D6A84F] text-[#101B35]"
                      : "text-white/70"
                  }`}
                  style={{ fontFamily: "Noto Sans Ethiopic, sans-serif" }}
                >
                  አማ
                </button>
                <button
                  onClick={() => toggleLanguage("en")}
                  className={`px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                    language === "en"
                      ? "bg-[#D6A84F] text-[#101B35]"
                      : "text-white/70"
                  }`}
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  EN
                </button>
              </div>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-[#101B35]/98 backdrop-blur-md border-t border-white/10"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-colors text-sm font-medium"
                    style={{
                      fontFamily: isAmharic
                        ? "Noto Sans Ethiopic, sans-serif"
                        : "Inter, sans-serif",
                    }}
                  >
                    {t.nav[item.labelKey]}
                  </motion.button>
                ))}
                <div className="pt-3 border-t border-white/10">
                  <a
                    href="https://t.me/Bunabot1"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[#2457D6] text-white px-4 py-3 rounded-xl text-sm font-medium w-full"
                    style={{
                      fontFamily: isAmharic
                        ? "Noto Sans Ethiopic, sans-serif"
                        : "Inter, sans-serif",
                    }}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
                    </svg>
                    {isAmharic ? "ቴሌግራም ያነጋግሩን" : "Contact on Telegram"}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
