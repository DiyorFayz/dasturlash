import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Diyorbek.dev — Zamonaviy veb-saytlar va veb-ilovalar yaratish",
  description:
    "G‘oyalaringizni zamonaviy, tezkor va konversiyaga yo‘naltirilgan veb-saytlar, SaaS ilovalar hamda Telegram botlarga aylantiraman.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FAFAFA] text-[#111111] flex flex-col dark:bg-[#0B0B0D] dark:text-[#F5F5F7]">
        <AppProvider>
          {children}
          <BackToTop />
        </AppProvider>
      </body>
    </html>
  );
}
