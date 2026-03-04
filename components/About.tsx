"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Globe, Zap, Wrench } from "lucide-react";

const iconMap = {
  globe: Globe,
  zap: Zap,
  wrench: Wrench,
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
      <span className="gradient-text">{children}</span>
    </h2>
  );
}

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle>{t.about.title}</SectionTitle>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#8A94A6]">
              {t.about.text}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {t.about.highlights.map((item, i) => {
                const Icon = iconMap[item.icon as keyof typeof iconMap];
                return (
                  <motion.div
                    key={i}
                    className="glass flex items-center gap-3 rounded-xl px-5 py-3"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <Icon size={18} className="text-[#00D4FF]" />
                    <span className="text-sm font-medium text-[#E8ECF1]">
                      {item.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          
          <motion.div
            className="flex justify-center lg:col-span-5"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="relative">
              
              <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#7B2FBE] opacity-30 blur-xl" />
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-[rgba(255,255,255,0.1)] bg-gradient-to-br from-[#0E141E] to-[#1A0533] sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-display text-5xl font-bold gradient-text sm:text-6xl">
                    MQ
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
