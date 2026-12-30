"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Sparkles, Heart } from "lucide-react";
import { invitationTemplates } from "@/data/invitations";
import {
  cardGridContainer,
  heroStaggerContainer,
  heroStaggerItem,
  HOVER_TRANSITION,
  sectionFadeUp,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export function InvitationsPageClient() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            variants={heroStaggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={heroStaggerItem}>
              <Link
                href="/#loyihalar"
                className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-4 py-2 text-xs font-medium text-[#6E6E73] backdrop-blur-md transition-colors hover:border-black/[0.15] hover:text-[#111111]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Loyihalarga qaytish</span>
              </Link>
            </motion.div>

            <motion.div variants={heroStaggerItem} className="mt-8 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
                <Heart className="h-3.5 w-3.5" />
                <span>Raqamli taklifnomalar</span>
              </span>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
                To‘y taklifnomalari
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#6E6E73] sm:text-lg">
                Mehmonlaringizga bir havola orqali yuboriladigan, xarita, vaqt
                hisoblagichi va tasdiqlash (RSVP) tizimiga ega zamonaviy veb
                taklifnoma uslublari.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            variants={cardGridContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {invitationTemplates.map((item, idx) => (
              <motion.article
                key={item.id}
                variants={sectionFadeUp}
                whileHover={{ y: -4 }}
                transition={HOVER_TRANSITION}
                className="group flex flex-col justify-between rounded-2xl border border-black/[0.07] bg-white/85 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-black/[0.14] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${item.accentBg} ${item.accentText}`}
                    >
                      <Sparkles className="h-3 w-3" />
                      <span>{item.style}</span>
                    </span>
                    <span className="font-mono text-xs font-medium text-[#6E6E73]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#111111] transition-colors group-hover:text-[#2563EB]">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-black/[0.06] bg-[#FAFAFA] px-3 py-1 text-xs font-medium text-[#6E6E73]"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-black/[0.06] pt-4">
                  {item.demoUrl ? (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] transition-colors hover:text-[#2563EB]"
                    >
                      <span>Namuna ko‘rish</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-[#6E6E73]">
                      Namuna tez kunda qo‘shiladi
                    </span>
                  )}

                  <Link
                    href="/#boglanish"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] transition-opacity hover:opacity-80"
                  >
                    <span>Buyurtma berish</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
