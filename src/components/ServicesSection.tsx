"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Layers, Bot } from "lucide-react";
import {
  cardGridContainer,
  HOVER_TRANSITION,
  sectionFadeUp,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

const SERVICE_ICONS = [LayoutTemplate, Layers, Bot] as const;

export function ServicesSection() {
  const { lang } = useApp();
  const st = TRANSLATIONS[lang].services;

  return (
    <section
      id="xizmatlar"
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
            {st.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F5F7]">
            {st.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
            {st.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={cardGridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {st.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx];
            return (
              <motion.div
                key={service.title}
                variants={sectionFadeUp}
                whileHover={{ y: -4 }}
                transition={HOVER_TRANSITION}
                className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white/80 p-7 backdrop-blur-sm transition-all duration-300 hover:border-sky-400/50 hover:bg-white hover:shadow-[0_0_28px_-6px_rgba(56,189,248,0.25)] dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.07] dark:hover:shadow-[0_0_30px_-6px_rgba(34,211,238,0.25)]"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/[0.06] bg-[#FAFAFA] text-[#111111] transition-colors duration-300 group-hover:border-[#2563EB]/25 group-hover:bg-[#2563EB]/8 group-hover:text-[#2563EB] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#111111] dark:text-[#F5F5F7]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#6E6E73] dark:text-[#A1A1AA]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
