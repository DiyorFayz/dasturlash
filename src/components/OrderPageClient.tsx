"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import {
  heroStaggerContainer,
  heroStaggerItem,
  HOVER_TRANSITION,
} from "@/lib/motion";

const PROJECT_TYPES = [
  "Landing Page",
  "Veb-ilova / SaaS",
  "Telegram Bot",
  "To‘y taklifnomasi",
  "Elektron menyu",
  "Boshqa loyiha",
] as const;

export function OrderPageClient() {
  const [selectedType, setSelectedType] = useState<string>(PROJECT_TYPES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!phone.trim()) return;
    // Keyinchalik Telegram bot API ga ulash uchun tayyor ma'lumot:
    // { projectType: selectedType, name, phone, details }
    setSubmitted(true);
  };

  return (
    <main className="flex-1 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <motion.div
          variants={heroStaggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={heroStaggerItem}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/80 px-4 py-2 text-xs font-medium text-[#6E6E73] backdrop-blur-md transition-colors hover:border-black/[0.15] hover:text-[#111111]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Bosh sahifaga qaytish</span>
            </Link>
          </motion.div>

          <motion.div variants={heroStaggerItem} className="mt-8">
            <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              Buyurtma berish
            </span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
              Loyihangizni boshlaymiz
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#6E6E73]">
              Qanday loyiha kerakligini tanlang va telefon raqamingizni qoldiring
              — qisqa vaqt ichida siz bilan bog‘lanaman.
            </p>
          </motion.div>

          <motion.div
            variants={heroStaggerItem}
            className="mt-10 rounded-2xl border border-black/[0.07] bg-white/85 p-6 backdrop-blur-sm sm:p-8"
          >
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-[#111111]">
                  Arizangiz qabul qilindi!
                </h2>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#6E6E73]">
                  Tanlangan yo‘nalish: <strong className="text-[#111111]">{selectedType}</strong>.
                  Tez orada <strong className="text-[#111111]">{phone}</strong> raqamiga
                  bog‘lanamiz.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setDetails("");
                    }}
                    className="rounded-full border border-black/[0.08] bg-[#FAFAFA] px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:bg-black/[0.04]"
                  >
                    Yana ariza yuborish
                  </button>
                  <Link
                    href="/"
                    className="rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Bosh sahifaga qaytish
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#111111]">
                    Qanday loyiha qilmoqchisiz?
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {PROJECT_TYPES.map((type) => {
                      const active = selectedType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                            active
                              ? "border-[#2563EB] bg-[#2563EB] text-white shadow-xs"
                              : "border-black/[0.08] bg-[#FAFAFA] text-[#6E6E73] hover:border-black/[0.15] hover:text-[#111111]"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-sm font-medium text-[#111111]"
                    >
                      Ismingiz
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Masalan: Sardor"
                      className="mt-2 w-full rounded-xl border border-black/[0.09] bg-[#FAFAFA] px-4 py-3 text-base text-[#111111] outline-none transition-colors focus:border-[#2563EB] focus:bg-white sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-sm font-medium text-[#111111]"
                    >
                      Telefon raqamingiz <span className="text-[#2563EB]">*</span>
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="mt-2 w-full rounded-xl border border-black/[0.09] bg-[#FAFAFA] px-4 py-3 text-base text-[#111111] outline-none transition-colors focus:border-[#2563EB] focus:bg-white sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="project-details"
                    className="block text-sm font-medium text-[#111111]"
                  >
                    Loyiha haqida qisqacha (ixtiyoriy)
                  </label>
                  <textarea
                    id="project-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="G‘oyangiz, muddat yoki qo‘shimcha talablaringizni yozing..."
                    className="mt-2 w-full resize-none rounded-xl border border-black/[0.09] bg-[#FAFAFA] px-4 py-3 text-base text-[#111111] outline-none transition-colors focus:border-[#2563EB] focus:bg-white sm:text-sm"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  transition={HOVER_TRANSITION}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-medium text-white shadow-sm shadow-[#2563EB]/20 transition-colors hover:bg-[#1D4ED8] sm:w-auto"
                >
                  <span>Ariza yuborish</span>
                  <Send className="h-4 w-4" />
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
