"use client";

import { useLanguage } from "@/lib/i18n";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Download, ArrowRight } from "lucide-react";

function Typewriter({ texts }: { texts: string[] }) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const speed = isDeleting ? 30 : 60;

    if (!isDeleting && charIndex === currentText.length) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }
    if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts]);

  return (
    <span className="text-[#00D4FF]">
      {texts[textIndex].slice(0, charIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
}

function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            background: i % 3 === 0 ? "rgba(0, 212, 255, 0.3)" : "rgba(123, 47, 190, 0.2)",
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30 - Math.random() * 40, 0],
            x: [0, (Math.random() - 0.5) * 20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 3,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6">
      
      <div className="pointer-events-none absolute top-1/4 -left-1/4 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.08)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-1/4 bottom-1/4 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(123,47,190,0.06)_0%,transparent_70%)]" />

      <FloatingParticles />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.p
              className="mb-4 text-sm font-medium tracking-widest text-[#8A94A6] uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Fullstack Developer
            </motion.p>

            <h1 className="font-display text-5xl leading-tight font-extrabold tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              <span className="gradient-text">{t.hero.name}</span>
            </h1>

            <div className="mt-4 h-8 font-display text-xl font-semibold sm:text-2xl lg:text-3xl">
              <Typewriter texts={[...t.hero.roles]} />
            </div>

            <motion.p
              className="mt-6 max-w-xl text-lg leading-relaxed text-[#8A94A6]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 rounded-xl bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#080C10] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.3)]"
              >
                {t.hero.cta_projects}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href={t.hero.cta_cv_link}
                download
                className="flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-6 py-3 text-sm font-semibold text-[#E8ECF1] transition-all duration-300 hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]"
              >
                <Download  size={16} />
                {t.hero.cta_cv}
              </a>
            </motion.div>
          </motion.div>

          
          <motion.div
            className="relative hidden lg:col-span-4 lg:flex lg:items-center lg:justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div className="relative h-64 w-64">
              <div className="absolute inset-0 animate-spin rounded-full border border-[rgba(0,212,255,0.15)]" style={{ animationDuration: "20s" }} />
              <div className="absolute inset-4 animate-spin rounded-full border border-[rgba(123,47,190,0.15)]" style={{ animationDuration: "30s", animationDirection: "reverse" }} />
              <div className="absolute inset-8 animate-spin rounded-full border border-[rgba(0,212,255,0.1)]" style={{ animationDuration: "15s" }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[#00D4FF] to-[#7B2FBE] opacity-20 blur-2xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={20} className="text-[#8A94A6]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
