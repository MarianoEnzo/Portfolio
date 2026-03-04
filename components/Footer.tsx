"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <motion.footer
      className="border-t border-[rgba(255,255,255,0.06)] px-6 py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 text-center text-sm text-[#8A94A6]">
        <span>{t.footer.text}</span>
        <Heart size={14} className="text-[#7B2FBE]" fill="#7B2FBE" />
      </div>
    </motion.footer>
  );
}
