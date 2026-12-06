"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, AlertCircle, Info } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { services } from "@/data/services";

interface FormData {
  fullName: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export default function InquirySection() {
  const { t, isAmharic } = useLanguage();
  const fontFamily = isAmharic ? "Noto Sans Ethiopic, sans-serif" : "Inter, sans-serif";

  const [form, setForm] = useState<FormData>({
    fullName: "",
    phone: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = t.inquiry.required;
    if (!form.phone.trim()) {
      newErrors.phone = t.inquiry.required;
    } else if (!/^[0-9+\s\-]{7,15}$/.test(form.phone.trim())) {
      newErrors.phone = t.inquiry.validPhone;
    }
    if (!form.service) newErrors.service = t.inquiry.required;
    if (!form.message.trim()) newErrors.message = t.inquiry.required;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedService = services.find((s) => s.id === form.service);
    const serviceLabel = selectedService
      ? isAmharic
        ? selectedService.titleAm
        : selectedService.titleEn
      : form.service;

    const telegramMessage = isAmharic
      ? `ሰላም ቡና ኦንላይን ሰርቪስ!\n\nሙሉ ስም: ${form.fullName}\nስልክ: ${form.phone}\nፈለጉት አገልግሎት: ${serviceLabel}\n\nመልዕክት:\n${form.message}`
      : `Hello Buna Online Service!\n\nFull Name: ${form.fullName}\nPhone: ${form.phone}\nRequested Service: ${serviceLabel}\n\nMessage:\n${form.message}`;

    const encoded = encodeURIComponent(telegramMessage);
    window.open(`https://t.me/Bunabot1?text=${encoded}`, "_blank", "noopener,noreferrer");

    // Reset form
    setForm({ fullName: "", phone: "", service: "", message: "" });
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full px-4 py-3 rounded-xl border ${
      hasError
        ? "border-red-400 bg-red-50 focus:ring-red-300"
        : "border-[#101B35]/15 bg-white focus:ring-[#2457D6]/20 hover:border-[#2457D6]/40"
    } text-[#101B35] placeholder-[#101B35]/35 text-sm outline-none focus:ring-2 transition-all duration-200`;

  return (
    <section id="inquiry" className="py-24 bg-[#F8F5EF]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="inline-block bg-[#2457D6]/10 text-[#2457D6] text-sm font-semibold px-4 py-1.5 rounded-full mb-4 border border-[#2457D6]/20"
            style={{ fontFamily }}
          >
            {t.inquiry.sectionTag}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#101B35] mb-4"
            style={{ fontFamily }}
          >
            {t.inquiry.title}
          </h2>
          <p className="text-[#101B35]/60 max-w-xl mx-auto leading-relaxed" style={{ fontFamily }}>
            {t.inquiry.subtitle}
          </p>
        </motion.div>

        {/* Disclaimer banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-start gap-3 bg-[#2457D6]/8 border border-[#2457D6]/20 rounded-2xl p-4 mb-8"
        >
          <Info className="w-5 h-5 text-[#2457D6] flex-shrink-0 mt-0.5" />
          <p className="text-sm text-[#101B35]/70 leading-relaxed" style={{ fontFamily }}>
            {t.inquiry.disclaimer}
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-sm border border-[#101B35]/6 p-8"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                className="block text-sm font-semibold text-[#101B35] mb-2"
                style={{ fontFamily }}
              >
                {t.inquiry.fullName} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder={t.inquiry.fullNamePlaceholder}
                className={inputClass(!!errors.fullName)}
                style={{ fontFamily }}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1" style={{ fontFamily }}>
                  <AlertCircle className="w-3 h-3" /> {errors.fullName}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                className="block text-sm font-semibold text-[#101B35] mb-2"
                style={{ fontFamily }}
              >
                {t.inquiry.phone} <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder={t.inquiry.phonePlaceholder}
                className={inputClass(!!errors.phone)}
                style={{ fontFamily: "Inter, sans-serif" }}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1" style={{ fontFamily }}>
                  <AlertCircle className="w-3 h-3" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Service select */}
            <div>
              <label
                className="block text-sm font-semibold text-[#101B35] mb-2"
                style={{ fontFamily }}
              >
                {t.inquiry.selectService} <span className="text-red-500">*</span>
              </label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className={`${inputClass(!!errors.service)} cursor-pointer`}
                style={{ fontFamily }}
              >
                <option value="" disabled>
                  {t.inquiry.selectServicePlaceholder}
                </option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {isAmharic ? s.titleAm : s.titleEn}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1" style={{ fontFamily }}>
                  <AlertCircle className="w-3 h-3" /> {errors.service}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                className="block text-sm font-semibold text-[#101B35] mb-2"
                style={{ fontFamily }}
              >
                {t.inquiry.message} <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t.inquiry.messagePlaceholder}
                rows={4}
                className={`${inputClass(!!errors.message)} resize-none`}
                style={{ fontFamily }}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1" style={{ fontFamily }}>
                  <AlertCircle className="w-3 h-3" /> {errors.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 bg-[#2457D6] hover:bg-[#1a44b8] text-white py-4 rounded-2xl font-bold text-base transition-all duration-200 shadow-lg shadow-[#2457D6]/25 hover:shadow-[#2457D6]/40 mt-2"
              style={{ fontFamily }}
            >
              <Send className="w-5 h-5" />
              {t.inquiry.submit}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
