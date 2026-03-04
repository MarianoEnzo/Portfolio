"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiAdonisjs,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiGit,
  SiDocker,
  SiPrisma,
  SiJsonwebtokens,
} from "react-icons/si";
import { LiaAmazon } from "react-icons/lia";
import { TbApi } from "react-icons/tb";
import type { IconType } from "react-icons";

interface SkillItem {
  name: string;
  icon: IconType;
  color: string;
}

const skillCategories: {
  key: "frontend" | "backend" | "databases" | "tools";
  items: SkillItem[];
}[] = [
  {
    key: "frontend",
    items: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Angular", icon: SiAngular, color: "#DD0031" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML/CSS", icon: SiHtml5, color: "#E34F26" },
    ],
  },
  {
    key: "backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
      { name: "Express", icon: SiExpress, color: "#FFFFFF" },
      { name: "AdonisJS", icon: SiAdonisjs, color: "#5A45FF" },
      { name: "AWS", icon: LiaAmazon, color: "#5A45FF" },
    ],
  },
  {
    key: "databases",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    key: "tools",
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "REST APIs", icon: TbApi, color: "#00D4FF" },
      { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF" },
      { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
    ],
  },
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="gradient-text">{t.skills.title}</span>
        </motion.h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.key}
              className="glass rounded-2xl p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            >
              <h3 className="mb-5 font-display text-lg font-semibold text-[#E8ECF1]">
                {t.skills[cat.key]}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.items.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      className="group flex items-center gap-2 rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.03)] px-3.5 py-2 transition-all duration-300 hover:border-[rgba(255,255,255,0.15)]"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: catIdx * 0.1 + i * 0.04,
                        duration: 0.3,
                      }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: `0 0 20px ${skill.color}20`,
                      }}
                    >
                      <Icon
                        size={16}
                        className="transition-colors"
                        style={{ color: skill.color }}
                      />
                      <span className="text-sm font-medium text-[#8A94A6] transition-colors group-hover:text-[#E8ECF1]">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
