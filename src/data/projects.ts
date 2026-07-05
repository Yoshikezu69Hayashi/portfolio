import type { Project, Contact } from "./types";

/**
 * Каталог проектов портфолио.
 *
 * Это единственный источник истины для:
 * - главной страницы (сетка карточек через `map`)
 * - страниц проектов по slug (динамический роутинг [slug])
 * - sitemap / opengraph-метаданных
 *
 * Чтобы добавить новый проект — добавь объект в массив ниже.
 */

export const projects: Project[] = [
  {
    slug: "cow",
    title: "Бурёнка",
    summary:
      "Лендинг-энциклопедия про коров: факты, породы, продукты. Уютный, тёплый, с AI-иллюстрациями вместо эмодзи.",
    palette: {
      background: "#0E1A0F",
      primary: "#C6F24E",
      accent: "#FF6B5B",
    },
    year: 2026,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    liveUrl: null,
    repoUrl: null,
    previewImage: "/images/cow-preview.svg",
    thesis: [
      {
        statement:
          "Превратить шуточный «лендинг про корову» в полноценный визуальный атлас.",
        elaboration:
          "Вместо эмодзи и детского зелёного — тёплый неон, AI-иллюстрации фермы и типографика, которая превращает случайный проект в визитку портфолио.",
      },
      {
        statement: "Каждая секция — отдельная сцена с уникальной атмосферой.",
        elaboration:
          "GSAP scroll-story ведёт пользователя через пасторальные пейзажи: hero → факты → породы → продукты. Не страница, а путешествие.",
      },
      {
        statement:
          "AI-генерация иллюстраций вместо стоковых картинок и эмодзи.",
        elaboration:
          "Через Higgsfield MCP создаётся series illustrations в едином warm neon стиле. Каждая картинка — уникальна, ни одного повторения.",
      },
    ],
    status: "wip",
    order: 1,
  },
];

/**
 * Контакты Валерия.
 */
export const contact: Contact = {
  telegram: "https://t.me/webproggramer",
  github: "https://github.com/Yoshikezu69Hayashi",
};

/**
 * Манифест портфолио — текст, который появляется в hero главной страницы.
 * Это не биография, а заявление о позиции.
 */
export const manifesto = {
  eyebrow: "Веб-дизайнер",
  headline: "Каждый проект —\nотдельная вселенная.",
  subheadline:
    "Не делаю шаблоны. Беру сырую идею и превращаю её в визуальный язык, который нельзя спутать ни с чем другим.",
  status: "Открыт для заказов",
};
