"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { faqs } from "@/data/faqs";

export default function FAQSection() {
  const { t, isAmharic } = useLanguage();
  const fontFamily = isAmharic ? "Noto Sans Ethiopic, sans-serif" : "Inter, sans-serif";
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="inline-block bg-[#D6A84F]/12 text-[#6F432C] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#D6A84F]/30"
            style={{ fontFamily }}
          >
            {t.faq.sectionTag}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#101B35] mb-4"
            style={{ fontFamily }}
          >
            {t.faq.title}
          </h2>
          <p className="text-[#101B35]/60 text-lg" style={{ fontFamily }}>
            {t.faq.subtitle}
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;
            const question = isAmharic ? faq.questionAm : faq.questionEn;
            const answer = isAmharic ? faq.answerAm : faq.answerEn;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-[#2457D6]/30 shadow-md shadow-[#2457D6]/8 bg-white"
                    : "border-[#101B35]/8 bg-[#F8F5EF] hover:border-[#2457D6]/20 hover:bg-white"
                }`}
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div
                      className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                        isOpen ? "bg-[#2457D6] text-white" : "bg-[#2457D6]/12 text-[#2457D6]"
                      }`}
                    >
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span
                      className={`font-semibold text-sm leading-relaxed ${
                        isOpen ? "text-[#2457D6]" : "text-[#101B35]"
                      }`}
                      style={{ fontFamily }}
                    >
                      {question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex-shrink-0 w-5 h-5 ${isOpen ? "text-[#2457D6]" : "text-[#101B35]/40"}`}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 pt-0">
                        <div className="ml-10 pl-3 border-l-2 border-[#2457D6]/20">
                          <p
                            className="text-sm text-[#101B35]/65 leading-relaxed"
                            style={{ fontFamily }}
                          >
                            {answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center bg-gradient-to-r from-[#101B35] to-[#1a2d5a] rounded-3xl p-8 text-white"
        >
          <h3 className="text-lg font-bold mb-2" style={{ fontFamily }}>
            {isAmharic ? "ሌሎች ጥያቄዎች አሉዎት?" : "Still have questions?"}
          </h3>
          <p className="text-white/60 text-sm mb-5" style={{ fontFamily }}>
            {isAmharic
              ? "ቴሌግራም @Bunabot1 ያነጋግሩን — ወዲያውኑ እንመልሳለን።"
              : "Message us on Telegram @Bunabot1 — we respond quickly."}
          </p>
          <a
            href="https://t.me/Bunabot1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D6A84F] hover:bg-[#c49540] text-[#101B35] px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg shadow-[#D6A84F]/30"
            style={{ fontFamily }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
            </svg>
            {isAmharic ? "@Bunabot1 ያነጋግሩን" : "Message @Bunabot1"}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
