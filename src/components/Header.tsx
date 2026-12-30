"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useApp, type Lang } from "@/context/AppContext";
import { TRANSLATIONS } from "@/data/translations";

const LANGS: { code: Lang; label: string }[] = [
  { code: "uz", label: "UZ" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme, lang, setLang } = useApp();
  const t = TRANSLATIONS[lang].nav;

  const navItems = [
    { label: t.services, href: "/#xizmatlar" },
    { label: t.projects, href: "/#loyihalar" },
    { label: t.process, href: "/#jarayon" },
    { label: t.contact, href: "/#boglanish" },
  ];

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      className="sticky top-0 z-50 w-full border-b border-black/[0.06] bg-[#FAFAFA]/80 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0B0B0D]/80"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-[#111111] transition-opacity hover:opacity-80 dark:text-[#F5F5F7]"
        >
          Diyorbek<span className="text-[#2563EB]">.dev</span>
        </Link>

        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#6E6E73] transition-colors duration-200 hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          {/* Til almashtirgich */}
          <div
            role="group"
            aria-label="Tilni tanlash"
            className="flex items-center rounded-full border border-black/[0.08] bg-white/75 p-0.5 backdrop-blur-sm dark:border-white/[0.1] dark:bg-white/[0.06]"
          >
            {LANGS.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#111111] text-white dark:bg-[#2563EB]"
                      : "text-[#6E6E73] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Kunduzgi / Qorong'u rejim */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Qorong'u rejimga o'tish" : "Kunduzgi rejimga o'tish"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/75 text-[#111111] transition-colors hover:border-black/[0.15] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7] dark:hover:border-white/[0.2]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-400" />
            )}
          </button>

          <Link
            href="/buyurtma"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-sm font-medium text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] dark:bg-[#2563EB] dark:shadow-[0_0_18px_rgba(37,99,235,0.4)] dark:hover:bg-[#1D4ED8]"
          >
            <span>{t.order}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <div
            role="group"
            aria-label="Tilni tanlash"
            className="flex items-center rounded-full border border-black/[0.08] bg-white/75 p-0.5 backdrop-blur-sm dark:border-white/[0.1] dark:bg-white/[0.06]"
          >
            {LANGS.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-full px-2 py-1 text-[11px] font-semibold transition-colors ${
                    active
                      ? "bg-[#111111] text-white dark:bg-[#2563EB]"
                      : "text-[#6E6E73] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Mavzuni almashtirish"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/75 text-[#111111] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-400" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/[0.08] bg-white/75 text-[#111111] dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-[#F5F5F7]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-black/[0.06] bg-[#FAFAFA]/95 backdrop-blur-md md:hidden dark:border-white/[0.08] dark:bg-[#0B0B0D]/95"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#6E6E73] transition-colors hover:bg-black/[0.04] hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:bg-white/[0.06] dark:hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/buyurtma"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white"
              >
                <span>{t.order}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
