"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { heroStaggerContainer, heroStaggerItem } from "@/lib/motion";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

export function Hero() {
  const { lang } = useApp();
  const t = TRANSLATIONS[lang].hero;

  return (
    <section className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-40">
      {/* Orqa fondagi sekin harakatlanuvchi gradient sharlar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          animate={{
            x: [0, 36, -18, 0],
            y: [0, -28, 22, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-cyan-400/18 blur-3xl sm:h-96 sm:w-96 dark:bg-cyan-400/25"
        />
        <motion.div
          animate={{
            x: [0, -32, 24, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.94, 1.06, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-16 right-[5%] h-80 w-80 rounded-full bg-[#2563EB]/16 blur-3xl sm:h-[28rem] sm:w-[28rem] dark:bg-blue-500/25"
        />
        <motion.div
          animate={{
            x: [0, 20, -24, 0],
            y: [0, 18, -16, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-violet-400/16 blur-3xl sm:h-80 sm:w-80 dark:bg-violet-500/22"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={heroStaggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            variants={heroStaggerItem}
            className="mb-6 flex flex-col items-center gap-4"
          >
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white bg-white shadow-lg sm:h-72 sm:w-72 dark:border-white/20 dark:bg-[#0B0B0D] dark:shadow-[0_0_30px_rgba(34,211,238,0.28)]">
              <Image
                src="/diyorbek.webp"
                alt="Fayzullayev Diyorbek"
                width={288}
                height={288}
                priority
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>

            <p className="text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl dark:text-[#F5F5F7]">
              Fayzullayev Diyorbek
            </p>

            <span className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/75 px-4 py-1.5 text-xs font-medium text-[#6E6E73] shadow-2xs backdrop-blur-md dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#A1A1AA]">
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{t.badge}</span>
            </span>
          </motion.div>

          <motion.h1
            variants={heroStaggerItem}
            className="text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl lg:text-6xl lg:leading-[1.1] dark:text-[#F5F5F7]"
          >
            {t.title}
          </motion.h1>

          <motion.p
            variants={heroStaggerItem}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg dark:text-[#A1A1AA]"
          >
            {t.subtitle}
          </motion.p>

          <motion.div
            variants={heroStaggerItem}
            className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
          >
            <Link
              href="/buyurtma"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(37,99,235,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_0_32px_rgba(56,189,248,0.55)] sm:w-auto"
            >
              <span>{t.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <motion.a
              href="#loyihalar"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center rounded-full border border-black/[0.08] bg-white/75 px-7 py-3.5 text-sm font-medium text-[#111111] backdrop-blur-md transition-colors hover:border-black/[0.15] hover:bg-white sm:w-auto dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/[0.2] dark:hover:bg-white/[0.1]"
            >
              {t.secondaryCta}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
