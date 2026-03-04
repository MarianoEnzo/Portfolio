"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";

function TechChip({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] px-2.5 py-0.5 text-xs text-[#8A94A6]">
      {label}
    </span>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="gradient-text">{t.experience.title}</span>
        </motion.h2>

        <div className="relative mt-12">
          
          <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-[#00D4FF] via-[#7B2FBE] to-transparent lg:left-1/2 lg:-translate-x-px" />

          <div className="flex flex-col gap-12">
            {t.experience.items.map((item, i) => (
              <motion.div
                key={i}
                className={`relative flex flex-col lg:flex-row ${
                  i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
              >
                
                <div className="absolute top-1 left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#00D4FF] bg-[#080C10] lg:left-1/2">
                  <div className="absolute -inset-1 animate-ping rounded-full bg-[#00D4FF] opacity-20" />
                </div>

                
                <div
                  className={`ml-10 w-full lg:ml-0 lg:w-1/2 ${
                    i % 2 === 0
                      ? "lg:pr-12 lg:text-right"
                      : "lg:pl-12 lg:text-left"
                  }`}
                >
                  <div className="glass rounded-2xl p-6 transition-all duration-300 hover:border-[rgba(0,212,255,0.15)]">
                    <span className="text-xs font-medium text-[#00D4FF]">
                      {item.date}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#E8ECF1]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#7B2FBE]">
                      {item.company}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#8A94A6]">
                      {item.description}
                    </p>
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${
                        i % 2 === 0 ? "lg:justify-end" : "lg:justify-start"
                      }`}
                    >
                      {item.tech.map((tech) => (
                        <TechChip key={tech} label={tech} />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
