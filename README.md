# Portfolio — Warm Neon на Deep Charcoal

> Визуальный язык: тёмный фон + тёплые неоновые акценты (coral, lime, purple)

## 🚀 Технологии

- **Next.js 16** (App Router + Turbopack)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** (дизайн-токены)
- **Framer Motion** (UI анимации)
- **GSAP** (scroll-driven сцены)
- **Lucide Icons** (SVG иконки)

## 🎨 Дизайн-система

| Токен | Hex | Использование |
|---|---|---|
| `--color-bg-primary` | `#141210` | Deep charcoal фон |
| `--color-bg-surface` | `#1E1B18` | Карточки, elevated bg |
| `--color-fg-primary` | `#FAF5EE` | Основной текст |
| `--color-accent-coral` | `#FF6B5B` | Primary accent |
| `--color-accent-lime` | `#C6F24E` | Labels, highlights |
| `--color-accent-purple` | `#9D7AFF` | Telegram link, secondary |

## 📂 Структура

```
app/
├── [slug]/page.tsx          # Динамические страницы проектов
├── layout.tsx               # Корневой layout с Navigation
├── not-found.tsx            # Кастомная 404
└── page.tsx                 # Главная (hero + проекты)

src/
├── components/
│   ├── Navigation.tsx       # Navbar с ссылками
│   ├── ProjectCard.tsx      # Карточка проекта
│   └── Footer.tsx           # Футер с контактами
├── data/
│   ├── projects.ts          # Данные проектов
│   ├── types.ts             # TypeScript типы
│   └── contact.ts           # Контакты
└── projects/
    └── CowProject.tsx       # Лендинг коровьего проекта
```

## 🛠️ Установка

```bash
npm install
npm run dev
```

Открой [http://localhost:3000](http://localhost:3000)

## 📦 Деплой

Проект готов к деплою на **Vercel**:

```bash
vercel --prod
```

## 🎯 Проекты

### Cow Landing (`/cow`)
Минималистичный лендинг с AI-иллюстрациями и scroll-story.

**Секции:**
- Hero с манифестом
- About (4 карточки с illustrations)
- Breeds (3 породы коров)
- Products (6 продуктов)
- CTA с Telegram ссылкой

**Контакты:**
- Telegram: [@webproggramer](https://t.me/webproggramer)
- GitHub: [Yoshikezu69Hayashi](https://github.com/Yoshikezu69Hayashi)

## 📋 Roadmap

Смотри [ROADMAP.md](./ROADMAP.md) для полного списка задач.

## 🤝 Contributing

Приветствуются PR и issues!

## 📄 License

MIT
