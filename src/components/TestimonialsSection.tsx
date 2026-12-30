"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import {
  cardGridContainer,
  HOVER_TRANSITION,
  sectionFadeUp,
  VIEWPORT_ONCE,
} from "@/lib/motion";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

const TESTIMONIAL_MEDIA = [
  { image: "/testimonials/jahongir-rahmonov.webp", initials: "JR" },
  { image: "/testimonials/avez-sharipov.webp", initials: "AS" },
] as const;

export function TestimonialsSection() {
  const { lang } = useApp();
  const tt = TRANSLATIONS[lang].testimonials;

  return (
    <section
      id="fikrlar"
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
            {tt.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F5F7]">
            {tt.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
            {tt.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={cardGridContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {tt.items.map((item, idx) => {
            const media = TESTIMONIAL_MEDIA[idx];
            return (
              <motion.article
                key={item.name}
                variants={sectionFadeUp}
                whileHover={{ y: -4 }}
                transition={HOVER_TRANSITION}
                className="flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white/80 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-black/[0.14] hover:bg-white sm:p-8 dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.07]"
              >
                <div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/8 text-[#2563EB]">
                    <Quote className="h-4 w-4" />
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#111111]/90 dark:text-[#F5F5F7]/90">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-4 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                  {media.image ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-black/[0.08] shadow-xs sm:h-20 sm:w-20 dark:border-white/[0.14]">
                      <Image
                        src={media.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#2563EB]/15 bg-[#2563EB]/8 text-sm font-semibold text-[#2563EB] sm:h-20 sm:w-20">
                      {media.initials}
                    </div>
                  )}

                  <div>
                    <div className="text-sm font-semibold text-[#111111] dark:text-[#F5F5F7]">
                      {item.name}
                    </div>
                    <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1AA]">
                      {item.role}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
