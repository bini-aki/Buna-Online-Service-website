"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Globe, CreditCard, Building2, FileText, Printer,
  Send, ChevronDown, ChevronUp, ExternalLink,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin, Globe, CreditCard, Building2, FileText, Printer,
};

const cardColors = [
  { bg: "from-[#2457D6]/10 to-[#101B35]/5", border: "border-[#2457D6]/20", iconBg: "bg-[#2457D6]/15", iconColor: "text-[#2457D6]", accent: "#2457D6" },
  { bg: "from-[#D6A84F]/10 to-[#6F432C]/5", border: "border-[#D6A84F]/20", iconBg: "bg-[#D6A84F]/15", iconColor: "text-[#D6A84F]", accent: "#D6A84F" },
  { bg: "from-[#101B35]/10 to-[#2457D6]/5", border: "border-[#101B35]/15", iconBg: "bg-[#101B35]/10", iconColor: "text-[#101B35]", accent: "#101B35" },
  { bg: "from-[#6F432C]/10 to-[#D6A84F]/5", border: "border-[#6F432C]/20", iconBg: "bg-[#6F432C]/15", iconColor: "text-[#6F432C]", accent: "#6F432C" },
  { bg: "from-[#2457D6]/8 to-[#D6A84F]/5", border: "border-[#2457D6]/15", iconBg: "bg-[#2457D6]/12", iconColor: "text-[#2457D6]", accent: "#2457D6" },
  { bg: "from-[#D6A84F]/8 to-[#101B35]/5", border: "border-[#D6A84F]/20", iconBg: "bg-[#D6A84F]/12", iconColor: "text-[#D6A84F]", accent: "#D6A84F" },
];

export default function ServicesSection() {
  const { t, isAmharic } = useLanguage();
  const [expanded, setExpanded] = useState<string | null>(null);

  const fontFamily = isAmharic
    ? "Noto Sans Ethiopic, sans-serif"
    : "Inter, sans-serif";

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="services" className="py-24 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block bg-[#2457D6]/10 text-[#2457D6] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#2457D6]/20"
            style={{ fontFamily }}
          >
            {t.services.sectionTag}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101B35] mb-4"
            style={{ fontFamily }}
          >
            {t.services.title}
          </h2>
          <p
            className="text-[#101B35]/60 text-lg max-w-2xl mx-auto"
            style={{ fontFamily }}
          >
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            const colors = cardColors[index % cardColors.length];
            const isOpen = expanded === service.id;
            const telegramMessage = encodeURIComponent(
              `ሰላም! ${isAmharic ? service.titleAm : service.titleEn} ስለ አገልግሎት ጥያቄ አለኝ።`
            );

            return (
              <motion.div
                key={service.id}
                variants={item}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative bg-white rounded-2xl border ${colors.border} shadow-sm hover:shadow-xl hover:shadow-black/8 transition-all duration-300 overflow-hidden group`}
              >
                {/* Gradient top bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent}88)`,
                  }}
                />

                <div className="p-6">
                  {/* Icon + Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 ${colors.iconBg} rounded-xl flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 ${colors.iconColor}`} />
                    </div>
                    <div>
                      <h3
                        className="text-base font-bold text-[#101B35] leading-snug"
                        style={{ fontFamily: "Noto Sans Ethiopic, sans-serif" }}
                      >
                        {service.titleAm}
                      </h3>
                      <p
                        className="text-xs text-[#101B35]/50 mt-0.5"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        {service.titleEn}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm text-[#101B35]/65 leading-relaxed mb-5"
                    style={{ fontFamily }}
                  >
                    {isAmharic ? service.descriptionAm : service.descriptionEn}
                  </p>

                  {/* Expandable details */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : service.id)}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#2457D6] hover:text-[#1a44b8] mb-4 transition-colors"
                    style={{ fontFamily }}
                  >
                    {t.services.learnMore}
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="mb-5 overflow-hidden"
                      >
                        {(isAmharic
                          ? service.detailsAm
                          : service.detailsEn
                        ).map((detail, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-xs text-[#101B35]/65 py-1"
                            style={{ fontFamily }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: colors.accent }}
                            />
                            {detail}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  {/* CTA */}
                  <a
                    href={`https://t.me/Bunabot1?start=${encodeURIComponent(service.id)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#2457D6] hover:bg-[#1a44b8] text-white py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-[#2457D6]/25"
                    style={{ fontFamily }}
                  >
                    <Send className="w-4 h-4" />
                    {t.services.contactTelegram}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <a
            href="https://t.me/Bunabot1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#101B35] hover:bg-[#0d1530] text-white px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            style={{ fontFamily }}
          >
            <ExternalLink className="w-5 h-5" />
            {t.services.viewAll}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
