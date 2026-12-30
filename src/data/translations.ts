import type { Lang } from "@/context/AppContext";

export const TRANSLATIONS: Record<
  Lang,
  {
    nav: {
      services: string;
      projects: string;
      process: string;
      contact: string;
      order: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      view: string;
      viewSections: string;
      soon: string;
      items: Record<
        string,
        { title: string; description: string; category: string }
      >;
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: {
        title: string;
        description: string;
        highlights: string[];
      }[];
    };
    process: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: { step: string; title: string; description: string }[];
    };
    testimonials: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: { name: string; role: string; quote: string }[];
    };
    footer: {
      eyebrow: string;
      title: string;
      subtitle: string;
      phoneLabel: string;
      rights: string;
    };
  }
> = {
  uz: {
    nav: {
      services: "Xizmatlar",
      projects: "Loyihalar",
      process: "Jarayon",
      contact: "Bog'lanish",
      order: "Buyurtma berish",
    },
    hero: {
      badge: "Yangi loyihalar uchun ochiqman",
      title: "G‘oyalaringizni zamonaviy va tezkor veb-saytlarga aylantiraman",
      subtitle:
        "Biznesingiz uchun estetik dizayn, yuqori tezlik va qulay foydalanuvchi tajribasiga ega Landing Page, SaaS platformalar hamda Telegram botlarni noldan ishlab chiqaman.",
      primaryCta: "Loyiha boshlash",
      secondaryCta: "Loyihalarni ko‘rish",
    },
    projects: {
      eyebrow: "Portfolio",
      title: "2026-yil davomida yakunlangan loyihalarim",
      subtitle:
        "Har bir loyiha biznes maqsadlari, toza kod va foydalanuvchi qulayligini hisobga olgan holda ishlab chiqiladi.",
      view: "Ko‘rish",
      viewSections: "Bo‘limlarni ko‘rish",
      soon: "Tez kunda",
      items: {
        "labpharmi-uz": {
          title: "Labpharmi.uz (SLIPC)",
          description:
            "Farmatsevtika va laboratoriya tadqiqotlari uchun zamonaviy, tezkor va qulay veb-platforma.",
          category: "Veb-sayt",
        },
        "nufuz-lc": {
          title: "Nufuz LC",
          description:
            "IELTS, CEFR va General English kurslari uchun mo‘ljallangan o‘quv markazi veb-sayti hamda bepul daraja testi tizimi.",
          category: "Landing Page",
        },
        "toy-taklifnomalari": {
          title: "To‘y taklifnomalari",
          description:
            "Mehmonlar uchun xarita, vaqt hisoblagichi va RSVP tizimiga ega zamonaviy raqamli taklifnomalar to‘plami.",
          category: "Veb-taklifnoma",
        },
        "elektron-menyu": {
          title: "Elektron menyu",
          description:
            "Kafe va restoranlar uchun QR-kodli raqamli menyu tizimi.",
          category: "Veb-ilova",
        },
      },
    },
    services: {
      eyebrow: "Xizmatlar",
      title: "Nimalarni taklif qilaman",
      subtitle:
        "Loyihangiz ko‘lamidan qat’i nazar, zamonaviy texnologiyalar asosida ishonchli raqamli yechimlar yarataman.",
      items: [
        {
          title: "Landing Page",
          description:
            "Mahsulot yoki xizmatingizni aniq taqdim etadigan, yuqori konversiyali va tezkor bir sahifali saytlar.",
          highlights: [
            "SEO va yuqori tezlik",
            "Moslashuvchan dizayn",
            "Silliq animatsiyalar",
          ],
        },
        {
          title: "Veb-ilovalar va SaaS",
          description:
            "Murakkab biznes jarayonlarini avtomatlashtiruvchi zamonaviy veb-platformalar, kabinetlar va SaaS tizimlar.",
          highlights: [
            "Next.js & TypeScript",
            "API integratsiyalari",
            "Kengaytiriluvchi arxitektura",
          ],
        },
        {
          title: "Telegram Botlar",
          description:
            "Buyurtma qabul qilish, to‘lov tizimlari va CRM bilan bog‘langan qulay hamda tezkor Telegram botlar.",
          highlights: [
            "Mini App (WebApp)",
            "To‘lov tizimlari",
            "24/7 avtomatlashtirish",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Ish jarayoni",
      title: "G‘oyadan tayyor mahsulotgacha",
      subtitle:
        "Shaffof va tizimli 4 bosqichli yondashuv har bir loyihani o‘z vaqtida va sifatli topshirish imkonini beradi.",
      steps: [
        {
          step: "01",
          title: "Tahlil",
          description:
            "Biznes maqsadlaringiz, auditoriya va funksional talablarni birgalikda aniqlab, aniq reja tuzamiz.",
        },
        {
          step: "02",
          title: "Dizayn",
          description:
            "Minimalistik, qulay va brendingizga mos interfeys (UI/UX) prototipini tayyorlaymiz.",
        },
        {
          step: "03",
          title: "Dasturlash",
          description:
            "Zamonaviy texnologiyalar yordamida tezkor, xavfsiz va barcha qurilmalarga mos kod yozamiz.",
        },
        {
          step: "04",
          title: "Ishga tushirish",
          description:
            "Loyihani to‘liq testdan o‘tkazib, serverga joylaymiz va keyingi qo‘llab-quvvatlashni ta’minlaymiz.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Mijozlar fikri",
      title: "Hamkorlarimizning ishonchi",
      subtitle:
        "Yakunlangan loyihalar bo‘yicha mijozlarimiz va ustozlarimizning samimiy fikrlari.",
      items: [
        {
          name: "Jahongir Rahmonov",
          role: "IELTS Instructor · Nufuz LC",
          quote:
            "Nufuz LC o‘quv markazimiz uchun yaratilgan veb-sayt kutganimizdan ham a’lo darajada chiqdi. Dizayn zamonaviy, mobil qurilmalarda juda tez ishlaydi va o‘quvchilarimiz bepul daraja testidan bemalol foydalanishmoqda. Diyorbekka mas’uliyatli mehnati uchun katta rahmat!",
        },
        {
          name: "Professor Avez Sharipov",
          role: "Labpharmi.uz (SLIPC)",
          quote:
            "Labpharmi.uz platformasi ilmiy va farmatsevtika yo‘nalishimizga mos ravishda juda tartibli, tushunarli va zamonaviy qilib ishlab chiqildi. Saytning tezkorligi hamda foydalanuvchi uchun qulay tuzilishi bizga juda ma’qul keldi.",
        },
      ],
    },
    footer: {
      eyebrow: "Bog‘lanish",
      title: "Loyihangizni muhokama qilaylik",
      subtitle:
        "Yangi sayt, veb-ilova yoki Telegram bot kerakmi? Menga yozing — g‘oyangizni qisqa muddatda hayotga tatbiq etamiz.",
      phoneLabel: "Telefon",
      rights: "© 2026 Barcha huquqlar himoyalangan.",
    },
  },
  ru: {
    nav: {
      services: "Услуги",
      projects: "Проекты",
      process: "Процесс",
      contact: "Контакты",
      order: "Заказать",
    },
    hero: {
      badge: "Открыт для новых проектов",
      title: "Превращаю ваши идеи в современные и быстрые веб-сайты",
      subtitle:
        "Разрабатываю с нуля Landing Page, SaaS-платформы и Telegram-ботов с эстетичным дизайном, высокой скоростью и удобным пользовательским опытом.",
      primaryCta: "Начать проект",
      secondaryCta: "Смотреть проекты",
    },
    projects: {
      eyebrow: "Портфолио",
      title: "Проекты, завершённые в 2026 году",
      subtitle:
        "Каждый проект создаётся с учётом бизнес-целей, чистого кода и удобства для пользователей.",
      view: "Открыть",
      viewSections: "Смотреть разделы",
      soon: "Скоро",
      items: {
        "labpharmi-uz": {
          title: "Labpharmi.uz (SLIPC)",
          description:
            "Современная, быстрая и удобная веб-платформа для фармацевтических и лабораторных исследований.",
          category: "Веб-сайт",
        },
        "nufuz-lc": {
          title: "Nufuz LC",
          description:
            "Сайт учебного центра для курсов IELTS, CEFR и General English с системой бесплатного определения уровня.",
          category: "Landing Page",
        },
        "toy-taklifnomalari": {
          title: "Свадебные приглашения",
          description:
            "Коллекция современных цифровых приглашений с картой, таймером и системой подтверждения (RSVP).",
          category: "Веб-приглашение",
        },
        "elektron-menyu": {
          title: "Электронное меню",
          description:
            "Цифровая система меню с QR-кодом для кафе и ресторанов.",
          category: "Веб-приложение",
        },
      },
    },
    services: {
      eyebrow: "Услуги",
      title: "Что я предлагаю",
      subtitle:
        "Независимо от масштаба проекта, создаю надёжные цифровые решения на базе современных технологий.",
      items: [
        {
          title: "Landing Page",
          description:
            "Высококонверсионные и быстрые одностраничные сайты, чётко представляющие ваш продукт или услугу.",
          highlights: [
            "SEO и высокая скорость",
            "Адаптивный дизайн",
            "Плавные анимации",
          ],
        },
        {
          title: "Веб-приложения и SaaS",
          description:
            "Современные веб-платформы, личные кабинеты и SaaS-системы для автоматизации бизнес-процессов.",
          highlights: [
            "Next.js & TypeScript",
            "API-интеграции",
            "Масштабируемая архитектура",
          ],
        },
        {
          title: "Telegram-боты",
          description:
            "Удобные и быстрые Telegram-боты для приёма заказов, интеграции с оплатой и CRM.",
          highlights: [
            "Mini App (WebApp)",
            "Платёжные системы",
            "Автоматизация 24/7",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Процесс работы",
      title: "От идеи до готового продукта",
      subtitle:
        "Прозрачный и системный подход из 4 этапов позволяет сдавать каждый проект вовремя и с высоким качеством.",
      steps: [
        {
          step: "01",
          title: "Анализ",
          description:
            "Вместе определяем бизнес-цели, аудиторию и функциональные требования, составляем чёткий план.",
        },
        {
          step: "02",
          title: "Дизайн",
          description:
            "Создаём минималистичный, удобный и соответствующий вашему бренду прототип интерфейса (UI/UX).",
        },
        {
          step: "03",
          title: "Разработка",
          description:
            "Пишем быстрый, безопасный и адаптивный код на современных технологиях.",
        },
        {
          step: "04",
          title: "Запуск",
          description:
            "Проводим полное тестирование, размещаем проект на сервере и обеспечиваем дальнейшую поддержку.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Отзывы клиентов",
      title: "Доверие наших партнёров",
      subtitle:
        "Искренние отзывы наших клиентов и преподавателей о завершённых проектах.",
      items: [
        {
          name: "Жахонгир Рахмонов",
          role: "IELTS Instructor · Nufuz LC",
          quote:
            "Сайт, созданный для нашего учебного центра Nufuz LC, превзошёл все ожидания. Современный дизайн, высокая скорость на мобильных устройствах, а ученики с удобством проходят бесплатный тест уровня. Большое спасибо Диёрбеку за ответственную работу!",
        },
        {
          name: "Профессор Авез Шарипов",
          role: "Labpharmi.uz (SLIPC)",
          quote:
            "Платформа Labpharmi.uz разработана очень аккуратно, понятно и современно в соответствии с нашим научным и фармацевтическим направлением. Нам очень понравились скорость работы и удобная структура сайта.",
        },
      ],
    },
    footer: {
      eyebrow: "Контакты",
      title: "Обсудим ваш проект",
      subtitle:
        "Нужен новый сайт, веб-приложение или Telegram-бот? Напишите мне — воплотим вашу идею в короткие сроки.",
      phoneLabel: "Телефон",
      rights: "© 2026 Все права защищены.",
    },
  },
  en: {
    nav: {
      services: "Services",
      projects: "Projects",
      process: "Process",
      contact: "Contact",
      order: "Order now",
    },
    hero: {
      badge: "Open for new projects",
      title: "Turning your ideas into modern and fast websites",
      subtitle:
        "I build high-speed Landing Pages, SaaS platforms, and Telegram bots from scratch with aesthetic design and seamless user experience.",
      primaryCta: "Start a project",
      secondaryCta: "View projects",
    },
    projects: {
      eyebrow: "Portfolio",
      title: "Projects completed in 2026",
      subtitle:
        "Every project is crafted with business goals, clean code, and user convenience in mind.",
      view: "Visit",
      viewSections: "View styles",
      soon: "Coming soon",
      items: {
        "labpharmi-uz": {
          title: "Labpharmi.uz (SLIPC)",
          description:
            "A modern, fast, and user-friendly web platform for pharmaceutical and laboratory research.",
          category: "Website",
        },
        "nufuz-lc": {
          title: "Nufuz LC",
          description:
            "Education center website for IELTS, CEFR, and General English courses with a free level-test system.",
          category: "Landing Page",
        },
        "toy-taklifnomalari": {
          title: "Wedding Invitations",
          description:
            "A collection of modern digital invitations featuring maps, countdown timers, and RSVP.",
          category: "Web Invitation",
        },
        "elektron-menyu": {
          title: "Digital Menu",
          description:
            "QR-code digital menu system for cafes and restaurants.",
          category: "Web App",
        },
      },
    },
    services: {
      eyebrow: "Services",
      title: "What I offer",
      subtitle:
        "Regardless of your project's scale, I deliver reliable digital solutions built with modern technologies.",
      items: [
        {
          title: "Landing Page",
          description:
            "High-converting, fast single-page websites that clearly present your product or service.",
          highlights: [
            "SEO & high speed",
            "Responsive design",
            "Smooth animations",
          ],
        },
        {
          title: "Web Apps & SaaS",
          description:
            "Modern web platforms, dashboards, and SaaS systems that automate complex business workflows.",
          highlights: [
            "Next.js & TypeScript",
            "API integrations",
            "Scalable architecture",
          ],
        },
        {
          title: "Telegram Bots",
          description:
            "Convenient and fast Telegram bots integrated with order management, payments, and CRM.",
          highlights: [
            "Mini App (WebApp)",
            "Payment systems",
            "24/7 automation",
          ],
        },
      ],
    },
    process: {
      eyebrow: "Workflow",
      title: "From idea to finished product",
      subtitle:
        "A transparent, structured 4-step approach ensures every project is delivered on time with high quality.",
      steps: [
        {
          step: "01",
          title: "Analysis",
          description:
            "Together we define your business goals, audience, and functional requirements to create a clear plan.",
        },
        {
          step: "02",
          title: "Design",
          description:
            "We craft a minimalist, intuitive UI/UX prototype tailored to your brand.",
        },
        {
          step: "03",
          title: "Development",
          description:
            "We write fast, secure, and fully responsive code using modern web technologies.",
        },
        {
          step: "04",
          title: "Launch",
          description:
            "We thoroughly test the project, deploy it to the server, and provide ongoing support.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "Trusted by our partners",
      subtitle:
        "Sincere feedback from our clients and instructors on completed projects.",
      items: [
        {
          name: "Jahongir Rahmonov",
          role: "IELTS Instructor · Nufuz LC",
          quote:
            "The website built for our Nufuz LC learning center exceeded our expectations. The design is modern, runs super fast on mobile, and our students easily take the free level test. Many thanks to Diyorbek for his dedicated work!",
        },
        {
          name: "Professor Avez Sharipov",
          role: "Labpharmi.uz (SLIPC)",
          quote:
            "The Labpharmi.uz platform was developed in a very structured, clear, and modern way suited to our scientific and pharmaceutical field. We really appreciated the site's speed and user-friendly layout.",
        },
      ],
    },
    footer: {
      eyebrow: "Contact",
      title: "Let's discuss your project",
      subtitle:
        "Need a new website, web app, or Telegram bot? Message me — we will bring your idea to life quickly.",
      phoneLabel: "Phone",
      rights: "© 2026 All rights reserved.",
    },
  },
};
