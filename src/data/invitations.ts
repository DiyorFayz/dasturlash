export interface InvitationTemplate {
  id: string;
  title: string;
  style: string;
  description: string;
  features: string[];
  accentBg: string;
  accentText: string;
  demoUrl?: string;
}

/**
 * Yangi taklifnoma namunasini qo'shish uchun ushbu massivga obyekt qo'shing.
 */
export const invitationTemplates: InvitationTemplate[] = [
  {
    id: "klassik-minimalist",
    title: "Klassik Minimalist",
    style: "Nafis & Zamonaviy",
    description:
      "Oq-qora ranglar, nozik chiziqlar va vaqt hisoblagichi (countdown) bilan bezatilgan universal taklifnoma.",
    features: ["Sana hisoblagichi", "Xarita (Google/Yandex)", "RSVP tasdiqlash"],
    accentBg: "bg-neutral-900/5",
    accentText: "text-neutral-900",
  },
  {
    id: "milliy-naqshli",
    title: "Milliy Naqshli",
    style: "An’anaviy & Premium",
    description:
      "O‘zbekona milliy naqshlar va zamonaviy tipografiya uyg‘unligida yaratilgan tantanali taklifnoma.",
    features: ["Milliy bezaklar", "Musiqa fonida", "Mehmonlar ro‘yxati"],
    accentBg: "bg-amber-500/10",
    accentText: "text-amber-700",
  },
  {
    id: "floral-romantik",
    title: "Floral & Romantik",
    style: "Yumshoq & Pastel",
    description:
      "Tabiiy gul elementlari, silliq animatsiyalar va foto-galereya bilan boyitilgan nozik dizayn.",
    features: ["Foto-galereya", "Silliq animatsiyalar", "Telegram xabarnoma"],
    accentBg: "bg-rose-500/10",
    accentText: "text-rose-700",
  },
  {
    id: "modern-editorial",
    title: "Modern Editorial",
    style: "Jurnal uslubi",
    description:
      "Katta sarlavhalar, zamonaviy grid joylashuvi va interaktiv dastur jadvaliga ega taklifnoma.",
    features: ["Kun tartibi (Timeline)", "Dress-code bo‘limi", "Mobilga to‘liq mos"],
    accentBg: "bg-[#2563EB]/10",
    accentText: "text-[#2563EB]",
  },
];
