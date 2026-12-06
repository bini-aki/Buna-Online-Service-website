"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, HeadphonesIcon, Layers, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const featureIcons = [Zap, HeadphonesIcon, Layers, CheckCircle2];

const featureData = {
  am: [
    { title: "ቀላል ተደራሽነት", desc: "ከቴሌግራም ወይም ስልክ ያነጋግሩን — ምንም ጭካኔ የለም።", color: "#2457D6" },
    { title: "የደንበኛ ድጋፍ", desc: "በቴሌግራም ተዘጋጅተን እንጠብቃልን ሁሌ ለእርስዎ ድጋፍ ዝግጁ ነን።", color: "#D6A84F" },
    { title: "ምቹ አገልግሎቶች", desc: "ሁሉም ሂደቶች ቀለልና ፈጣን ሆነው ተዘጋጅተዋል።", color: "#6F432C" },
    { title: "ብዙ አገልግሎቶች", desc: "ሁሉንም ፍላጎቶችዎን በአንድ ቦታ ያሟሉ።", color: "#101B35" },
  ],
  en: [
    { title: "Easy Access", desc: "Contact us via Telegram or phone — no complexity.", color: "#2457D6" },
    { title: "Customer Support", desc: "We are always ready to support you at every step.", color: "#D6A84F" },
    { title: "Convenient Services", desc: "All processes are designed to be simple and fast.", color: "#6F432C" },
    { title: "Multiple Services", desc: "Meet all your service needs in one place.", color: "#101B35" },
  ],
};

export default function WhyChooseUsSection() {
  const { t, isAmharic, language } = useLanguage();
  const fontFamily = isAmharic ? "Noto Sans Ethiopic, sans-serif" : "Inter, sans-serif";
  const features = featureData[language];

  return (
    <section className="py-24 bg-[#F8F5EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block bg-[#D6A84F]/15 text-[#6F432C] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#D6A84F]/30"
            style={{ fontFamily }}
          >
            {t.whyUs.sectionTag}
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101B35] mb-4"
            style={{ fontFamily }}
          >
            {t.whyUs.title}
          </h2>
          <p className="text-[#101B35]/60 text-lg max-w-xl mx-auto" style={{ fontFamily }}>
            {t.whyUs.subtitle}
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => {
            const Icon = featureIcons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-black/8 transition-all duration-300 border border-[#101B35]/6 group relative overflow-hidden"
              >
                {/* Background accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5 -translate-y-8 translate-x-8"
                  style={{ backgroundColor: feature.color }}
                />

                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${feature.color}18` }}
                >
                  <Icon
                    className="w-7 h-7"
                    style={{ color: feature.color }}
                  />
                </div>

                <h3
                  className="text-base font-bold text-[#101B35] mb-2"
                  style={{ fontFamily }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm text-[#101B35]/60 leading-relaxed"
                  style={{ fontFamily }}
                >
                  {feature.desc}
                </p>

                {/* Bottom color bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: feature.color }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
