/* ============================================================================
   👋 THIS IS THE FILE YOU EDIT MOST — your name, projects, and text live here.
   Only change the words INSIDE the "quotes". Keep the quotes, commas and { }.
   Your project videos are set on the `video:` lines below (files live in public/).
   New here? Read README.md first.  |  Новичок? Сначала прочитай README.md.
   ============================================================================ */

export const site = {
  name: "Анна Васильева",
  role: "Фронтенд-разработчик",
  location: "Санкт-Петербург",
  email: "hello@example.com",
  cvUrl: "/cv.pdf",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export const nav = [{ label: "Проекты", href: "#work" }, { label: "Обо мне", href: "#about" }, { label: "Подход", href: "#approach" }];

export type Project = {
  slug: string;
  client: string;
  title: string;
  category: string;
  year: string;
  blurb: string;
  tags: string[];
  cta: string;
  video?: string;
};

export const projects: Project[] = [
  {
    "slug": "peter-the-great",
    "client": "Путь с Петром Великим",
    "title": "Историческая веб-игра на клиенте",
    "category": "Веб-игра",
    "year": "2026",
    "blurb": "Интерактивные исторические сцены, рассадка гостей, поиск предметов и другие механики.",
    "tags": [
      "React",
      "TypeScript",
      "Vite",
      "Anime.js"
    ],
    "cta": "Смотреть кейс"
  },
  {
    "slug": "setka",
    "client": "Фестиваль «Сетка»",
    "title": "Лендинги фестиваля и регистрация",
    "category": "Лендинг / Система регистрации",
    "year": "2026",
    "blurb": "Разные версии фестивального лендинга, анимации, регистрация и чекин.",
    "tags": [
      "Astro",
      "React",
      "GSAP",
      "SQLite"
    ],
    "cta": "Смотреть кейс"
  },
  {
    "slug": "publicart",
    "client": "PUBLICART",
    "title": "Каталог проектов и интерактив с аэрозолем",
    "category": "Сайт / Интерактив",
    "year": "2026",
    "blurb": "Визуальный каталог проектов и интерактивный эффект баллончика.",
    "tags": [
      "Next.js",
      "React",
      "GSAP",
      "Canvas"
    ],
    "cta": "Смотреть кейс"
  },
  {
    "slug": "museum-agency",
    "client": "Музейное агентство Ленинградской области",
    "title": "Сайт музейного агентства и анимации",
    "category": "Сайт / Анимация",
    "year": "",
    "blurb": "Один из первых самостоятельных проектов, анимации SVG по прокрутке.",
    "tags": [
      "Next.js",
      "GSAP",
      "SVG"
    ],
    "cta": "Смотреть кейс"
  },
  {
    "slug": "sanitari",
    "client": "Санитары подземелий",
    "title": "Анимированный лендинг и оптимизация загрузки",
    "category": "Лендинг / Производительность",
    "year": "2026",
    "blurb": "Статический Astro-лендинг с многослойной анимацией и оптимизацией медиа.",
    "tags": [
      "Astro",
      "TypeScript",
      "CSS",
      "WebP"
    ],
    "cta": "Смотреть кейс"
  }
];

export const approachLead = { solid: "Разрабатываю интерактивные сайты и интерфейсы.", dim: "Внимание к движению, деталям и производительности." };

export const capabilities = [
  {
    "title": "Анимация и интерактив",
    "body": "Анимации интерфейса, логика взаимодействия и микровзаимодействия. Движение должно помогать пользователю понять интерфейс."
  },
  {
    "title": "Визуальная разработка",
    "body": "Переношу дизайн в код и сохраняю его характер: композицию, типографику, детали и адаптивность."
  },
  {
    "title": "Компоненты и дизайн-системы",
    "body": "Переиспользуемые компоненты, единые правила интерфейса и последовательная работа с контентом."
  },
  {
    "title": "Производительность",
    "body": "Оптимизирую ресурсы и загрузку, чтобы насыщенный визуальный интерфейс оставался быстрым и отзывчивым."
  }
];

export const stats = [
  {
    "value": "3",
    "label": "года опыта (около)"
  },
  {
    "value": "12",
    "label": "проектов в PushKeen"
  },
  {
    "value": "8",
    "label": "проектов с нуля (около)"
  },
  {
    "value": "4",
    "label": "самостоятельных проекта (около)"
  }
];

export type Experience = {
  period: string;
  title: string;
  company?: string;
  url?: string;
};

export const experience: Experience[] = [
  {
    "period": "2025–2026",
    "title": "Фронтенд-разработчик",
    "company": "PushKeen"
  },
  {
    "period": "Ранее",
    "title": "Фронтенд-разработчик",
    "company": "RIMA"
  },
  {
    "period": "2022",
    "title": "Junior-фронтенд-разработчик",
    "company": "Sibe"
  }
];

/* ---------------------------------------------------------------
   Case-study (inner page) content — shared structure per case
   --------------------------------------------------------------- */
export type CaseSection = { body: string; captions: string[] };

export type CaseDetail = {
  summary: string;
  liveUrl: string;
  results: { value: string; label: string }[];
  timeline: string;
  stack: string[];
  responsibilities: string[];
  collaborators: string[];
  overview: string;
  heroCaption: string;
  duo: [string, string];
  process: CaseSection;
  outcome: CaseSection;
  resultsImage: string;
  anatomy: CaseSection;
  reflection: {
    body: string;
    notes: { title: string; body: string }[];
  };
};

// Working factual notes; not final portfolio copy.
export const caseDetails: Record<string, CaseDetail> = {
  "peter-the-great": {
    "summary": "Интерактивные исторические сцены, рассадка гостей, поиск предметов и другие механики.",
    "liveUrl": "",
    "results": [
      {
        "value": "6",
        "label": "сцен поиска"
      },
      {
        "value": "50",
        "label": "предметов"
      },
      {
        "value": "4",
        "label": "уровня рассадки"
      },
      {
        "value": "21",
        "label": "игровой этап"
      }
    ],
    "timeline": "2026",
    "stack": [
      "React 19",
      "TypeScript",
      "Vite 8",
      "React Router 7",
      "Zustand",
      "Anime.js 4",
      "dnd-kit",
      "Howler.js",
      "CSS Modules",
      "PostCSS",
      "WebP",
      "Canvas 2D",
      "Pointer Events",
      "ResizeObserver",
      "Fullscreen API",
      "localStorage",
      "Blob/PDF",
      "Docker",
      "GitHub Actions"
    ],
    "responsibilities": [
      "Реализация игровых механик",
      "Рассадка гостей и поиск предметов",
      "Оптимизация иллюстраций",
      "Работа с данными сцен"
    ],
    "collaborators": [],
    "overview": "Игра полностью работает на клиенте. Иллюстрации с небольшим весом важны для загрузки, поэтому приоритетом стала оптимизация графических ассетов.",
    "heroCaption": "Обложка игры",
    "duo": [
      "Рассадка гостей",
      "Поиск предметов"
    ],
    "process": {
      "body": "Рассадка поддерживает перетаскивание и выбор по нажатию с общей проверкой решения. Один компонент поиска используется в шести сценах и управляется данными.",
      "captions": []
    },
    "outcome": {
      "body": "Шесть типов механик используются в 21 игровом этапе. Итоговые цифры веса иллюстраций ещё предстоит сверить.",
      "captions": []
    },
    "resultsImage": "",
    "anatomy": {
      "body": "Данные объектов отделены от логики компонента: координаты, размеры, визуальные слои и исторические факты могут различаться от сцены к сцене.",
      "captions": []
    },
    "reflection": {
      "body": "Рабочий черновик: дополнить материалами проекта и проверенными результатами.",
      "notes": []
    }
  },
  "setka": {
    "summary": "Разные версии фестивального лендинга, анимации, регистрация и чекин.",
    "liveUrl": "https://setkafest.ru/",
    "results": [
      {
        "value": "2",
        "label": "подтверждённые версии лендинга"
      },
      {
        "value": "7",
        "label": "лабораторий"
      }
    ],
    "timeline": "2026",
    "stack": [
      "Astro 7",
      "TypeScript",
      "React 19",
      "CSS",
      "GSAP 3",
      "ScrollTrigger",
      "Lenis",
      "React Hook Form",
      "Zod",
      "Node.js",
      "SQLite",
      "esbuild",
      "fflate",
      "SVG",
      "Pointer Events",
      "ResizeObserver",
      "IntersectionObserver",
      "Fetch API",
      "AVIF/WebP",
      "HTML5 Video",
      "XLSX",
      "Docker",
      "GitHub Actions"
    ],
    "responsibilities": [
      "Лендинги и интерактивные анимации",
      "Пиксельные кнопки",
      "Регистрация, хранение данных и экспорт",
      "Чекин участников"
    ],
    "collaborators": [],
    "overview": "Лендинг менялся по мере развития проекта. Отдельно реализована система регистрации и чекина на собственном сервере организаторов.",
    "heroCaption": "Главный экран фестиваля",
    "duo": [
      "Версия лабораторий",
      "Версия фестиваля"
    ],
    "process": {
      "body": "Переиспользуемые пиксельные кнопки рассчитывают задержку заполнения по расстоянию до курсора. Регистрация хранится в SQLite, а данные экспортируются в XLSX.",
      "captions": []
    },
    "outcome": {
      "body": "Подтверждены две версии лендинга. Итоговые данные регистрации и нагрузочного тестирования требуют сверки.",
      "captions": []
    },
    "resultsImage": "",
    "anatomy": {
      "body": "Чекин по телефону различает найденного участника, уже отмеченного участника и отсутствие регистрации; в последнем случае номер переносится в форму.",
      "captions": []
    },
    "reflection": {
      "body": "Рабочий черновик: дополнить материалами проекта и проверенными результатами.",
      "notes": []
    }
  },
  "publicart": {
    "summary": "Визуальный каталог проектов и интерактивный эффект баллончика.",
    "liveUrl": "",
    "results": [
      {
        "value": "6",
        "label": "проектов за мобильную порцию"
      }
    ],
    "timeline": "2026",
    "stack": [
      "Next.js 16 App Router",
      "React 19",
      "TypeScript",
      "CSS Modules",
      "PostCSS",
      "styled-components",
      "GSAP",
      "ScrollTrigger",
      "Lenis",
      "Apollo Client",
      "GraphQL",
      "Strapi 5",
      "PostgreSQL",
      "React Hook Form",
      "Zod",
      "Swiper",
      "BlurHash",
      "EmailJS",
      "Mapbox GL JS",
      "Canvas 2D",
      "Path2D",
      "requestAnimationFrame",
      "Pointer Events",
      "ResizeObserver",
      "IntersectionObserver",
      "Docker",
      "GitHub Actions"
    ],
    "responsibilities": [
      "Каталог проектов",
      "Графические анимации",
      "Эффект аэрозольного баллончика",
      "Адаптация под мобильные устройства"
    ],
    "collaborators": [],
    "overview": "Каталог проектов адаптируется под тип устройства, а Canvas-эффект позволяет взаимодействовать с графикой.",
    "heroCaption": "Каталог проектов",
    "duo": [
      "Десктопный каталог",
      "Мобильный каталог"
    ],
    "process": {
      "body": "На десктопе масштаб, наклон и резкость карточек зависят от прокрутки и положения курсора. На мобильных проекты появляются порциями.",
      "captions": []
    },
    "outcome": {
      "body": "Реализованы отдельные представления каталога и интерактивная кисть с исчезающим следом частиц.",
      "captions": []
    },
    "resultsImage": "",
    "anatomy": {
      "body": "Эффект аэрозоля учитывает плотность пикселей, изменение размера области, сенсорные устройства и reduced motion.",
      "captions": []
    },
    "reflection": {
      "body": "Рабочий черновик: дополнить материалами проекта и проверенными результатами.",
      "notes": []
    }
  },
  "museum-agency": {
    "summary": "Один из первых самостоятельных проектов, анимации SVG по прокрутке.",
    "liveUrl": "",
    "results": [],
    "timeline": "Уточнить период",
    "stack": [
      "Next.js 15 Pages Router",
      "React 19",
      "TypeScript",
      "styled-components",
      "GSAP",
      "ScrollTrigger",
      "DrawSVGPlugin",
      "MotionPathPlugin",
      "Apollo Client",
      "GraphQL",
      "React Hook Form",
      "Zod",
      "EmailJS",
      "SVG",
      "matchMedia",
      "Next Image",
      "Strapi 5",
      "Docker",
      "GitHub Actions"
    ],
    "responsibilities": [
      "Самостоятельная разработка интерфейса",
      "Анимация SVG-линии",
      "Движение и поворот ключей по траектории",
      "Адаптивность"
    ],
    "collaborators": [],
    "overview": "Один из первых преимущественно самостоятельных проектов, ещё до использования агентов для разработки. Сайт пока не опубликован.",
    "heroCaption": "Демонстрация анимации",
    "duo": [
      "Прорисовка линии",
      "Траектория ключей"
    ],
    "process": {
      "body": "Движение и поворот ключей синхронизированы с прорисовкой SVG-линии при прокрутке; траектория пересчитывается при изменении размеров.",
      "captions": []
    },
    "outcome": {
      "body": "На узких экранах линия статична; анимации появления остальных элементов остаются.",
      "captions": []
    },
    "resultsImage": "",
    "anatomy": {
      "body": "Разделены анимации для разных размеров экрана, чтобы избежать перегруженного движения на мобильных.",
      "captions": []
    },
    "reflection": {
      "body": "Рабочий черновик: дополнить материалами проекта и проверенными результатами.",
      "notes": []
    }
  },
  "sanitari": {
    "summary": "Статический Astro-лендинг с многослойной анимацией и оптимизацией медиа.",
    "liveUrl": "https://sanitari.pushkeen.ru/",
    "results": [
      {
        "value": "7",
        "label": "слоёв иллюстрации"
      }
    ],
    "timeline": "2026",
    "stack": [
      "Astro 6",
      "TypeScript",
      "JavaScript",
      "CSS Animations",
      "Astro Assets",
      "Astro Sitemap",
      "Fontsource Onest",
      "IntersectionObserver",
      "requestAnimationFrame",
      "getBoundingClientRect",
      "WebP",
      "MP4",
      "SVG",
      "localStorage",
      "Docker",
      "GitHub Actions"
    ],
    "responsibilities": [
      "Выбор Astro",
      "Оптимизация изображений и видео",
      "Многослойная анимация первого экрана"
    ],
    "collaborators": [],
    "overview": "Задача: визуально насыщенная обложка комикса, которая открывается без обязательного лоадера.",
    "heroCaption": "Первый экран",
    "duo": [
      "Семь слоёв иллюстрации",
      "Мобильный первый экран"
    ],
    "process": {
      "body": "Статический Astro-лендинг, оптимизированная графика и видео, поэтапное появление семи слоёв с разной глубиной движения при прокрутке.",
      "captions": []
    },
    "outcome": {
      "body": "Производительность предстоит замерить до и после дополнительной оптимизации; цифры пока не заявлены.",
      "captions": []
    },
    "resultsImage": "",
    "anatomy": {
      "body": "Разложение иллюстрации на отдельные слои позволяет управлять движением каждой части независимо.",
      "captions": []
    },
    "reflection": {
      "body": "Рабочий черновик: дополнить материалами проекта и проверенными результатами.",
      "notes": []
    }
  }
};
