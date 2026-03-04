"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";

export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      onClick={toggleLang}
      className="relative flex items-center gap-0.5 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-1 py-1 text-sm font-medium transition-colors hover:border-[rgba(255,255,255,0.2)]"
      aria-label={`Switch to ${lang === "es" ? "English" : "Spanish"}`}
    >
      <span
        className={`relative z-10 rounded-full px-2.5 py-0.5 transition-colors duration-300 ${
          lang === "es" ? "text-[#080C10]" : "text-[#8A94A6]"
        }`}
      >
        ES
      </span>
      <span
        className={`relative z-10 rounded-full px-2.5 py-0.5 transition-colors duration-300 ${
          lang === "en" ? "text-[#080C10]" : "text-[#8A94A6]"
        }`}
      >
        EN
      </span>
      <motion.span
        layout
        className="absolute top-1 bottom-1 rounded-full bg-[#00D4FF]"
        style={{
          width: "calc(50% - 2px)",
          left: lang === "es" ? "4px" : "calc(50% - 2px)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </button>
  );
}
