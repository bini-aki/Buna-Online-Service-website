"use client";

import React from "react";
import { Phone, ExternalLink, Heart } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Logo from "./Logo";

const phones = [
  { number: "0993642634", display: "0993 642 634" },
  { number: "0933889672", display: "0933 889 672" },
  { number: "+251931438712", display: "+251 931 438 712" },
];

export default function Footer() {
  const { t, isAmharic } = useLanguage();
  const fontFamily = isAmharic ? "Noto Sans Ethiopic, sans-serif" : "Inter, sans-serif";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: t.nav.home, id: "home" },
    { label: t.nav.about, id: "about" },
    { label: t.nav.services, id: "services" },
    { label: t.nav.howItWorks, id: "how-it-works" },
    { label: t.nav.contact, id: "contact" },
  ];

  const serviceLinks = [
    { label: isAmharic ? "የአዲስ ላንድ አገልግሎት" : "Addis Land Services", id: "services" },
    { label: isAmharic ? "የEGP አገልግሎት" : "EGP Services", id: "services" },
    { label: isAmharic ? "ብሔራዊ መታወቂያ" : "National ID Services", id: "services" },
    { label: isAmharic ? "የንግድ ምዝገባ" : "Business Registration", id: "services" },
    { label: isAmharic ? "የንግድ ፈቃድ" : "Business License", id: "services" },
    { label: isAmharic ? "የጽሕፈት መሳሪያዎች" : "Stationery Services", id: "services" },
  ];

  return (
    <footer className="bg-[#101B35] text-white">
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="white" className="mb-5" />
            <p
              className="text-white/55 text-sm leading-relaxed mb-6"
              style={{ fontFamily }}
            >
              {t.footer.tagline}
            </p>
            {/* Telegram button */}
            <a
              href="https://t.me/Bunabot1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2457D6] hover:bg-[#1a44b8] text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              style={{ fontFamily }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L8.32 13.617l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.828.942z"/>
              </svg>
              @Bunabot1
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="font-bold text-sm text-white/80 mb-5 tracking-wider uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-white/50 hover:text-[#D6A84F] transition-colors flex items-center gap-1.5 group"
                    style={{ fontFamily }}
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#D6A84F] transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="font-bold text-sm text-white/80 mb-5 tracking-wider uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {t.footer.ourServices}
            </h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-white/50 hover:text-[#D6A84F] transition-colors text-left flex items-center gap-1.5 group"
                    style={{ fontFamily }}
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#D6A84F] transition-colors flex-shrink-0" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-bold text-sm text-white/80 mb-5 tracking-wider uppercase"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {t.footer.contactUs}
            </h4>
            <div className="space-y-3">
              {/* Telegram */}
              <a
                href="https://t.me/Bunabot1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-[#D6A84F] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                t.me/Bunabot1
              </a>
              {/* Phones */}
              {phones.map((phone) => (
                <a
                  key={phone.number}
                  href={`tel:${phone.number}`}
                  className="flex items-center gap-2 text-sm text-white/50 hover:text-[#D6A84F] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {phone.display}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/8" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-white/35 text-xs"
            style={{ fontFamily }}
          >
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-1.5 text-white/35 text-xs">
            <Heart className="w-3 h-3 text-[#D6A84F]" />
            <span style={{ fontFamily }}>{t.footer.madeIn}</span>
            <span className="text-[#D6A84F]">🇪🇹</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
