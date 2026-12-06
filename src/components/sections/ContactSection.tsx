"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Copy, Check, ExternalLink, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const phones = [
  { number: "0993642634", display: "+ 251 931 438 712" },
  { number: "0933889672", display: "+251 993642634" },
  { number: "+251931438712", display: "+251 933889672" },
];

export default function ContactSection() {
  const { t, isAmharic } = useLanguage();
  const fontFamily = isAmharic ? "Noto Sans Ethiopic, sans-serif" : "Inter, sans-serif";
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedPhone(number);
      setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const el = document.createElement("textarea");
      el.value = number;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedPhone(number);
      setTimeout(() => setCopiedPhone(null), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block bg-[#2457D6]/10 text-[#2457D6] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#2457D6]/20"
            style={{ fontFamily }}
          >
            {t.contact.sectionTag}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101B35] mb-4"
            style={{ fontFamily }}
          >
            {t.contact.title}
          </h2>
          <p className="text-[#101B35]/60 text-lg max-w-xl mx-auto" style={{ fontFamily }}>
            {t.contact.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Telegram card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-[#101B35] to-[#1a2d5a] rounded-3xl p-8 text-white overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#2457D6]/20 rounded-full blur-[60px]" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 bg-[#2457D6] rounded-2xl flex items-center justify-center shadow-lg shadow-[#2457D6]/30">
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg" style={{ fontFamily }}>
                    {t.contact.telegramLabel}
                  </h3>
                  <p className="text-white/60 text-sm">{t.contact.telegramUsername}</p>
                </div>
              </div>

              <p className="text-white/60 text-sm leading-relaxed mb-6" style={{ fontFamily }}>
                {isAmharic
                  ? "ቴሌግራም ቀላሉ፣ ፈጣኑ አቀናባሪ ነው። @Bunabot1 ያነጋግሩን።"
                  : "Telegram is the fastest way to reach us. Message @Bunabot1 directly."}
              </p>

              <motion.a
                href="https://t.me/Bunabot1"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 w-full bg-[#2457D6] hover:bg-[#1a44b8] text-white py-4 rounded-2xl font-semibold transition-all duration-200 shadow-lg shadow-[#2457D6]/30"
                style={{ fontFamily }}
              >
                <ExternalLink className="w-5 h-5" />
                {t.contact.telegramAction}
              </motion.a>
            </div>
          </motion.div>

          {/* Phone numbers card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#F8F5EF] rounded-3xl p-8 border border-[#101B35]/8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-[#D6A84F]/15 rounded-2xl flex items-center justify-center">
                <Phone className="w-7 h-7 text-[#D6A84F]" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-[#101B35]" style={{ fontFamily }}>
                  {t.contact.phoneLabel}
                </h3>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3 h-3 text-[#101B35]/40" />
                  <span className="text-xs text-[#101B35]/40" style={{ fontFamily: "Inter, sans-serif" }}>
                    Ethiopia
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {phones.map((phone) => {
                const isCopied = copiedPhone === phone.number;
                return (
                  <div
                    key={phone.number}
                    className="flex items-center justify-between bg-white rounded-2xl p-4 border border-[#101B35]/6 shadow-sm"
                  >
                    <a
                      href={`tel:${phone.number}`}
                      className="flex items-center gap-3 group"
                    >
                      <div className="w-8 h-8 bg-[#2457D6]/10 rounded-lg flex items-center justify-center group-hover:bg-[#2457D6]/20 transition-colors">
                        <Phone className="w-4 h-4 text-[#2457D6]" />
                      </div>
                      <span
                        className="font-mono font-semibold text-[#101B35] text-sm group-hover:text-[#2457D6] transition-colors"
                      >
                        {phone.display}
                      </span>
                    </a>
                    <div className="flex items-center gap-2">
                      {/* Copy button */}
                      <button
                        onClick={() => handleCopy(phone.number)}
                        className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
                        style={{
                          fontFamily,
                          backgroundColor: isCopied ? "#2457D6" : "transparent",
                          color: isCopied ? "white" : "#2457D6",
                          border: `1px solid ${isCopied ? "#2457D6" : "#2457D620"}`,
                        }}
                        title={isCopied ? t.contact.copiedLabel : t.contact.copyLabel}
                      >
                        {isCopied ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span className="hidden sm:inline">
                          {isCopied ? t.contact.copiedLabel : t.contact.copyLabel}
                        </span>
                      </button>
                      {/* Call button */}
                      <a
                        href={`tel:${phone.number}`}
                        className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-[#101B35] text-white font-medium hover:bg-[#2457D6] transition-colors"
                        style={{ fontFamily }}
                      >
                        {t.contact.callLabel}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
