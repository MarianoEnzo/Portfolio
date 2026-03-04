"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Download } from "lucide-react";

const links = [
  {
    key: "email",
    href: "mailto:marianoenzo00@gmail.com",
    icon: Mail,
    value: "marianoenzo00@gmail.com",
  },
  {
    key: "linkedin",
    href: "https://www.linkedin.com/in/mariano-quirogaweb/",
    icon: Linkedin,
    value: "LinkedIn",
  },
  {
    key: "github",
    href: "https://github.com/MarianoEnzo",
    icon: Github,
    value: "GitHub",
  },
];

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative px-6 py-24 lg:py-32">
      
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2
          className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="gradient-text">{t.contact.title}</span>
        </motion.h2>

        <motion.p
          className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-[#8A94A6]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {t.contact.description}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {links.map((link, i) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.key}
                href={link.href}
                target={link.key !== "email" ? "_blank" : undefined}
                rel={link.key !== "email" ? "noopener noreferrer" : undefined}
                className="glass group flex w-full items-center gap-3 rounded-xl px-6 py-4 transition-all duration-300 hover:border-[rgba(0,212,255,0.2)] sm:w-auto"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 25px rgba(0, 212, 255, 0.1)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
              >
                <Icon
                  size={22}
                  className="text-[#00D4FF] transition-transform group-hover:scale-110"
                />
                <span className="text-sm font-medium text-[#E8ECF1]">
                  {link.value}
                </span>
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <a
            href="/cv/CV_Quiroga_Fullstack_EN.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#7B2FBE] px-6 py-3 text-sm font-semibold text-[#080C10] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.25)]"
          >
            <Download href="/cv/CV_Quiroga_Fullstack_EN.pdf" 
              size={16} />
            {t.contact.cta_cv}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
