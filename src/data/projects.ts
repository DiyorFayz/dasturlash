export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  year: string;
  tags: string[];
  icon?: string;
  logoBg?: string;
  liveUrl?: string;
  githubUrl?: string;
  internalUrl?: string;
  isPlaceholder?: boolean;
}

export const projects: Project[] = [
  {
    id: "labpharmi-uz",
    title: "Labpharmi.uz (SLIPC)",
    description:
      "Farmatsevtika va laboratoriya tadqiqotlari uchun zamonaviy, tezkor va qulay veb-platforma.",
    category: "Veb-sayt",
    year: "2026",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    icon: "/projects/labpharmi.webp",
    logoBg: "bg-[#EFF6FF]",
    liveUrl: "https://labpharmi.uz",
  },
  {
    id: "nufuz-lc",
    title: "Nufuz LC",
    description:
      "IELTS, CEFR va General English kurslari uchun mo‘ljallangan o‘quv markazi veb-sayti hamda bepul daraja testi tizimi.",
    category: "Landing Page",
    year: "2026",
    tags: ["HTML/CSS", "JavaScript", "Responsive UI"],
    icon: "/projects/nufuz-lc.webp",
    logoBg: "bg-[#024241]",
    liveUrl: "https://nufuz-llc-gold.vercel.app/",
  },
  {
    id: "toy-taklifnomalari",
    title: "To‘y taklifnomalari",
    description:
      "Mehmonlar uchun xarita, vaqt hisoblagichi va RSVP tizimiga ega zamonaviy raqamli taklifnomalar to‘plami.",
    category: "Veb-taklifnoma",
    year: "2026",
    tags: ["Next.js", "Framer Motion", "Interaktiv UI"],
    logoBg: "bg-[#FDF2F4]",
    internalUrl: "/loyihalar/toy-taklifnomalari",
  },
  {
    id: "elektron-menyu",
    title: "Elektron menyu",
    description: "Kafe va restoranlar uchun QR-kodli raqamli menyu tizimi.",
    category: "Veb-ilova",
    year: "2026",
    tags: [],
    isPlaceholder: true,
  },
];
