"use client";

import React from "react";
import { motion } from "framer-motion";
import { Search, MessageCircle, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const stepIcons = [Search, MessageCircle, Star];

const stepsData = {
  am: [
    {
      title: "አገልግሎቱን ይምረጡ",
      desc: "ከዝርዝር አገልግሎቶቻችን ፈለጉትን ይምረጡ።",
    },
    {
      title: "ቡቅን ያነጋግሩን",
      desc: "በቴሌግራም @Bunabot1 ወይም ስልክ ያነጋግሩን።",
    },
    {
      title: "አገልግሎቱን ያግኙ",
      desc: "ሂደቱን ሙሉ ለሙሉ ቡቅን አብርሃም ያካሂዱልዎታል።",
    },
  ],
  en: [
    {
      title: "Choose Your Service",
      desc: "Select the service you need from our list.",
    },
    {
      title: "Contact Our Team",
      desc: "Reach us on Telegram @Bunabot1 or by phone.",
    },
    {
      title: "Get Assistance",
      desc: "We handle the entire process and deliver your service.",
    },
  ],
};

export default function HowItWorksSection() {
  const { t, isAmharic, language } = useLanguage();
  const fontFamily = isAmharic ? "Noto Sans Ethiopic, sans-serif" : "Inter, sans-serif";
  const steps = stepsData[language];

  return (
    <section id="how-it-works" className="py-24 bg-[#101B35] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2457D6]/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#D6A84F]/8 rounded-full blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block bg-white/10 text-[#D6A84F] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-white/15"
            style={{ fontFamily }}
          >
            {t.howItWorks.sectionTag}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily }}
          >
            {t.howItWorks.title}
          </h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto" style={{ fontFamily }}>
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => {
              const Icon = stepIcons[i];
              const colors = ["#2457D6", "#D6A84F", "#6F432C"];
              const color = colors[i];

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Number + Icon circle */}
                  <div className="relative mb-6">
                    {/* Outer ring */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative w-20 h-20 rounded-full flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle, ${color}25, ${color}10)`,
                        border: `2px solid ${color}40`,
                      }}
                    >
                      <Icon className="w-8 h-8" style={{ color }} />
                      {/* Step number badge */}
                      <div
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ backgroundColor: color }}
                      >
                        {i + 1}
                      </div>
                    </motion.div>
                  </div>

                  <h3
                    className="text-lg font-bold text-white mb-3"
                    style={{ fontFamily }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-white/55 text-sm leading-relaxed max-w-xs"
                    style={{ fontFamily }}
                  >
                    {step.desc}
                  </p>

                  {/* Mobile connector */}
                  {i < 2 && (
                    <div className="md:hidden mt-6 flex flex-col items-center gap-1">
                      <div className="w-px h-6 bg-white/20" />
                      <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <a
            href="https://t.me/Bunabot1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#D6A84F] hover:bg-[#c49540] text-[#101B35] px-8 py-4 rounded-2xl font-bold text-base transition-all duration-200 shadow-lg shadow-[#D6A84F]/30 hover:shadow-[#D6A84F]/50 hover:-translate-y-0.5"
            style={{ fontFamily }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
            </svg>
            {isAmharic ? "አሁኑኑ ያነጋግሩን" : "Get Started Now"}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
