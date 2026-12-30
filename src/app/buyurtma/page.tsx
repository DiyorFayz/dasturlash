import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OrderPageClient } from "@/components/OrderPageClient";

export const metadata: Metadata = {
  title: "Buyurtma berish — Diyorbek.dev",
  description:
    "Veb-sayt, SaaS ilova, Telegram bot yoki raqamli taklifnoma buyurtma qilish sahifasi.",
};

export default function BuyurtmaPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <OrderPageClient />
      <Footer />
    </div>
  );
}
