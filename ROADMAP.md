# Roadmap — Portfolio Valerii

> Статус: **Фаза 1 завершена** · 2026-07-05

## Архитектура
- **Next.js 16.2.10** (Turbopack) + React 19.2.4 + TypeScript
- **Вариант Б**: каждый проект имеет уникальный layout
- **Деплой**: GitHub → Vercel
- **Анимации**: framer-motion (UI) + GSAP (scroll-driven сцены)
- **Визуальный язык**: Warm Neon on Deep Charcoal

## Фазы

### ✅ Фаза 4 — Integration & Polish (завершена)
- [x] Кастомная 404 страница (not-found.tsx)
- [x] ProjectCard ссылается на /${slug}
- [x] AI-иллюстрации для cow через higgsfield (5 картинок)
- [x] Все placeholders заменены на стилизованные neon SVG
- [ ] Mobile testing + reduced-motion проверка
- [ ] Accessibility pass (ARIA, keyboard nav)
- [ ] Vercel: preview deploy → production deploy

### ⬜ Фаза 3 — Cow Landing (`/cow`)
- [ ] Уникальный layout для коровьего проекта
- [ ] Переписать контент из `cow-landing/index.html` в React компоненты
- [ ] Заменить эмодзи → AI-сгенерированные иллюстрации (warm neon стиль)
- [ ] GSAP scroll-story для секций
- [ ] Framer-motion: появление блоков, hover-состояния

### ⬜ Фаза 2 — Project Detail (`/[slug]`)
- [ ] Динамический роут `app/[slug]/page.tsx`
- [ ] Layout с `ProjectShell` (floating back button)
- [ ] Индивидуальный layout per project (variant Б)
- [ ] Metadata per project (title, description, og:image)

### ✅ Фаза 1 — Scaffold + Design System
- [x] Next.js scaffold (Turbopack, App Router, src/)
- [x] Tailwind v4 design tokens (warm neon палитра)
- [x] Typography: Manrope (display) + IBM Plex Sans (body) + JetBrains Mono (mono) — все с cyrillic
- [x] lucide-react для SVG-иконок
- [x] framer-motion + @gsap/react установлены
- [x] Компоненты: Navigation, ProjectCard, Footer, ProjectShell
- [x] Главная страница: hero-манифест + сетка проектов + философия
- [x] Data layer: `src/data/projects.ts`, `types.ts`, `contact`
- [x] TypeScript strict, production build успешен
- [x] Git initialized, initial commit prepared

## Дизайн-система (Warm Neon)

| Token | Hex | Usage |
|---|---|---|
| `--color-bg-primary` | `#141210` | Deep charcoal |
| `--color-bg-surface` | `#1E1B18` | Cards, elevated bg |
| `--color-fg-primary` | `#FAF5EE` | Primary text |
| `--color-accent-coral` | `#FF6B5B` | Primary accent |
| `--color-accent-lime` | `#C6F24E` | Labels, highlights |
| `--color-accent-purple` | `#9D7AFF` | Telegram link, secondary |

## Контакты
- Telegram: [@webproggramer](https://t.me/webproggramer)
- GitHub: [Yoshikezu69Hayashi](https://github.com/Yoshikezu69Hayashi)

## Ресурсы
- [frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [gsap-skills](https://github.com/greensock/gsap-skills)
- [higgsfield MCP](#) — AI-иллюстрации
