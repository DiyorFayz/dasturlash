"use client";

import { motion } from "framer-motion";
import {
  cardGridContainer,
  HOVER_TRANSITION,
  sectionFadeUp,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

export function ProcessSection() {
  const { lang } = useApp();
  const pt = TRANSLATIONS[lang].process;

  return (
    <section
      id="jarayon"
      className="scroll-mt-20 border-t border-black/[0.06] py-20 sm:py-28 dark:border-white/[0.08]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={sectionFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
            {pt.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F5F7]">
            {pt.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
            {pt.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={cardGridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {pt.steps.map((item) => (
            <motion.div
              key={item.step}
              variants={sectionFadeUp}
              whileHover={{ y: -4 }}
              transition={HOVER_TRANSITION}
              className="group rounded-2xl border border-black/[0.07] bg-white/80 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-black/[0.14] hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.07]"
            >
              <span className="inline-block font-mono text-sm font-semibold text-[#2563EB]">
                {item.step}.
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F7]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
