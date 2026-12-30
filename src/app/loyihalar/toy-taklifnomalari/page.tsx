import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { InvitationsPageClient } from "@/components/InvitationsPageClient";

export const metadata: Metadata = {
  title: "To‘y taklifnomalari — Diyorbek.dev",
  description:
    "Zamonaviy, interaktiv va mobil qurilmalarga mos raqamli to‘y taklifnomalari namunalari.",
};

export default function ToyTaklifnomalariPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <InvitationsPageClient />
      <Footer />
    </div>
  );
}
