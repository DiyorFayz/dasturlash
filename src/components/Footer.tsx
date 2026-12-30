"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  Email3DIcon,
  Instagram3DIcon,
  Phone3DIcon,
  Telegram3DIcon,
} from "@/components/Icons";
import { HOVER_TRANSITION, sectionFadeUp, VIEWPORT_ONCE } from "@/lib/motion";
import { useApp } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

export function Footer() {
  const { lang } = useApp();
  const ft = TRANSLATIONS[lang].footer;

  const contactLinks = [
    {
      label: ft.phoneLabel,
      handle: "+998 91 411 03 12",
      href: "tel:+998914110312",
      icon: Phone3DIcon,
      external: false,
    },
    {
      label: "Telegram",
      handle: "@Diyorbek_tukhtasinovich",
      href: "https://t.me/Diyorbek_tukhtasinovich",
      icon: Telegram3DIcon,
      external: true,
    },
    {
      label: "Instagram",
      handle: "@diyorbek_coding",
      href: "https://instagram.com/diyorbek_coding",
      icon: Instagram3DIcon,
      external: true,
    },
    {
      label: "Email",
      handle: "diyorbektokhtasinovich2003@gmail.com",
      href: "mailto:diyorbektokhtasinovich2003@gmail.com",
      icon: Email3DIcon,
      external: false,
    },
  ] as const;

  return (
    <footer
      id="boglanish"
      className="scroll-mt-20 border-t border-black/[0.06] bg-white/60 py-20 backdrop-blur-sm sm:py-24 dark:border-white/[0.08] dark:bg-white/[0.02]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={sectionFadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              {ft.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl dark:text-[#F5F5F7]">
              {ft.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73] dark:text-[#A1A1AA]">
              {ft.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-10">
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.handle}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={HOVER_TRANSITION}
                  className="group inline-flex items-center gap-3.5"
                >
                  <motion.div
                    whileHover={{
                      rotate: [0, -10, 10, -6, 0],
                      scale: 1.12,
                      y: -3,
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="shrink-0 drop-shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  >
                    <Icon className="h-11 w-11" />
                  </motion.div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#6E6E73] dark:text-[#A1A1AA]">
                      {link.label}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#111111] transition-colors group-hover:text-[#2563EB] sm:text-base dark:text-[#F5F5F7]">
                      <span className="break-all sm:break-normal">
                        {link.handle}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E6E73] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:text-[#A1A1AA]" />
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-black/[0.06] pt-8 text-xs text-[#6E6E73] sm:flex-row sm:items-center dark:border-white/[0.08] dark:text-[#A1A1AA]">
          <p className="font-medium text-[#111111] dark:text-[#F5F5F7]">
            Diyorbek<span className="text-[#2563EB]">.dev</span>
          </p>
          <p>{ft.rights}</p>
        </div>
      </div>
    </footer>
  );
}
