/**
 * Типы для системы портфолио.
 * Каждый проект — это отдельная вселенная с уникальным визуальным языком.
 */

export type ProjectStatus = "live" | "wip" | "archived";

export type Technology =
  | "Next.js"
  | "React"
  | "TypeScript"
  | "Tailwind CSS"
  | "GSAP"
  | "Framer Motion"
  | "Three.js"
  | "Node.js"
  | "HTML"
  | "CSS";

/**
 * Ключевая точка зрения проекта — то, что его отличает.
 * Не описание фич, а именно визуальный/концептуальный принцип.
 */
export interface ProjectThesis {
  /** Короткая формула (5–10 слов). */
  statement: string;
  /** Что конкретно сделано иначе (1-3 предложения). */
  elaboration: string;
}

export interface Project {
  /** URL slug, используется для роутинга: `/cow`, `/next-project` */
  slug: string;
  /** Публичное название */
  title: string;
  /** Короткое описание (1 предложение для карточки) */
  summary: string;
  /**
   * Палитра, доминирующая в этом проекте.
   * Используется для акцентной подсветки карточки и превью.
   */
  palette: {
    background: string;
    primary: string;
    accent: string;
  };
  /** Год завершения */
  year: number;
  /** Использованные технологии */
  technologies: Technology[];
  /** Публичный URL (если есть) или null */
  liveUrl?: string | null;
  /** Репозиторий */
  repoUrl?: string | null;
  /** Превью-изображение (AI-сгенерированное через higgsfield или screenshot) */
  previewImage: string;
  /** Ключевые идеи проекта (1–4 тезиса для display на странице) */
  thesis: ProjectThesis[];
  /** Статус проекта */
  status: ProjectStatus;
  /** Порядок в сетке карточек (меньше = раньше) */
  order: number;
}

export interface Contact {
  telegram: string;
  github: string;
  email?: string;
}
