"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

function TechChip({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] px-3 py-1 text-xs font-medium text-[#8A94A6] transition-colors hover:border-[rgba(0,212,255,0.3)] hover:text-[#00D4FF]">
      {label}
    </span>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="gradient-text">{t.projects.title}</span>
        </motion.h2>

        
        <motion.div
          className="glass glow-cyan mt-12 overflow-hidden rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          whileHover={{ scale: 1.005 }}
        >
          <div className="p-8 lg:p-10">
            <span className="inline-block rounded-full bg-gradient-to-r from-[#00D4FF] to-[#7B2FBE] px-4 py-1 text-xs font-semibold text-[#080C10]">
              {t.projects.featured_badge}
            </span>

            <h3 className="mt-4 font-display text-2xl font-bold text-[#E8ECF1] sm:text-3xl">
              {t.projects.urbancraft.name}
            </h3>

            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#8A94A6]">
              {t.projects.urbancraft.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["React", "NestJS", "MySql", "TypeScript", "JWT", "Tailwind","Prisma"].map(
                (tech) => (
                  <TechChip key={tech} label={tech} />
                )
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://urbancraft.mequiroga.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl bg-[#00D4FF] px-5 py-2.5 text-sm font-semibold text-[#080C10] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.3)]"
              >
                <ExternalLink size={15} />
                {t.projects.view_project}
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-5 py-2.5 text-sm font-semibold text-[#E8ECF1] transition-all duration-300 hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]"
              >
                <Github size={15} />
                {t.projects.github}
              </a>
            </div>
          </div>
        </motion.div>

        
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            {
              data: t.projects.project2,
              tech: ["Next.js", "NestJs", "Tailwind CSS", "Prisma", "AWS"],
            },
          ].map((project, i) => (
            <motion.div
              key={i}
              className="glass group overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-[rgba(0,212,255,0.15)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.15, duration: 0.5 }}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(0, 212, 255, 0.08)",
              }}
            >
              <h3 className="font-display text-xl font-bold text-[#E8ECF1]">
                {project.data.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8A94A6]">
                {project.data.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <TechChip key={tech} label={tech} />
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#00D4FF] transition-colors hover:text-[#E8ECF1]"
                >
                  <ExternalLink size={14} />
                  {t.projects.view_project}
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium text-[#8A94A6] transition-colors hover:text-[#E8ECF1]"
                >
                  <Github size={14} />
                  {t.projects.github}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
