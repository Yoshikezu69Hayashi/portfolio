'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/src/data/types';

/**
 * ProjectCard.
 *
 * Принцип из `frontend-design`:
 * — не стандартная "карточка-прямоугольник",
 * — каждая карточка несёт свой цвет, своё настроение,
 * — hover-эффект — не тень, а свечение цвета проекта (warm neon).
 *
 * Визуальная иерархия:
 * 1. Название (display, крупно) — первое, что читает глаз
 * 2. Summary (body, приглушённо) — второе прочтение
 * 3. Технологии + год (mono, мелко) — метаданные для интересующихся
 */

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { palette, title, summary, technologies, year, slug, status } = project;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
    >
      <Link
        href={`/${slug}`}
        className="group block h-full"
        aria-label={`${title} — ${summary}`}
      >
        <motion.div
          className="relative h-full rounded-2xl overflow-hidden transition-transform"
          style={{ background: 'var(--color-bg-surface)' }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* ─── Accent glow (виден при hover) ─── */}
          <motion.div
            className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.accent} 100%)`,
              filter: 'blur(24px)',
            }}
            aria-hidden
          />

          {/* ─── Content wrapper ─── */}
          <div
            className="relative rounded-2xl overflow-hidden h-full flex flex-col"
            style={{ background: 'var(--color-bg-surface)' }}
          >
            {/* ─── Status badge ─── */}
            {status === 'wip' && (
              <div
                className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-widest font-medium"
                style={{
                  background: 'rgba(255, 107, 91, 0.12)',
                  color: 'var(--color-accent-coral)',
                  border: '1px solid rgba(255, 107, 91, 0.25)',
                }}
              >
                В работе
              </div>
            )}

            {/* ─── Preview area ─── */}
            <div
              className="relative aspect-[16/10] overflow-hidden"
              style={{ background: palette.background }}
            >
              {/* Цветовой доминант — placeholder до появления картинки */}
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 30% 40%, ${palette.primary}22, transparent 60%), radial-gradient(circle at 70% 70%, ${palette.accent}22, transparent 60%)`,
                }}
                aria-hidden
              />

              {/* Placeholder pattern */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, ${palette.primary} 0, ${palette.primary} 1px, transparent 1px, transparent 12px)`,
                }}
                aria-hidden
              />

              {/* Имя проекта как графический элемент */}
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <span
                  className="display font-semibold text-center"
                  style={{
                    fontSize: 'clamp(2rem, 6vw, 4.5rem)',
                    color: palette.primary,
                    textShadow: `0 0 40px ${palette.primary}88`,
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                  }}
                >
                  {title}
                </span>
              </div>

              {/* Реальное превью (когда появится) */}
              {project.previewImage && (
                <Image
                  src={project.previewImage}
                  alt={`Превью проекта «${title}»`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  style={{ mixBlendMode: 'luminosity', opacity: 0.9 }}
                />
              )}

              {/* Нижний gradient overlay */}
              <div
                className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
                style={{
                  background: `linear-gradient(to top, var(--color-bg-surface), transparent)`,
                }}
                aria-hidden
              />
            </div>

            {/* ─── Текст карточки ─── */}
            <div className="relative flex-1 flex flex-col p-6 md:p-7 gap-4">
              {/* Заголовок + summary (скрыт от SR — aria-label на Link достаточно) */}
              <div aria-hidden className="flex-1">
                <h3
                  className="display text-2xl md:text-3xl mb-3 transition-colors duration-[var(--duration-fast)]"
                  style={{ color: 'var(--color-fg-primary)' }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm md:text-base leading-relaxed line-clamp-2"
                  style={{ color: 'var(--color-fg-muted)' }}
                >
                  {summary}
                </p>
              </div>

              {/* Метаданные: технологии + год + стрелка */}
              <div
                className="flex items-center justify-between pt-4 mt-auto"
                style={{ borderTop: '1px solid var(--color-border-default)' }}
              >
                <ul className="flex flex-wrap items-center gap-x-3 gap-y-1" aria-label="Использованные технологии">
                  {technologies.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="text-xs font-medium"
                      style={{
                        color: 'var(--color-fg-muted)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {tech}
                    </li>
                  ))}
                  {technologies.length > 4 && (
                    <li
                      className="text-xs"
                      style={{
                        color: 'var(--color-fg-dim)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      +{technologies.length - 4}
                    </li>
                  )}
                </ul>

                <div className="flex items-center gap-3">
                  <span
                    className="text-xs"
                    style={{
                      color: 'var(--color-fg-dim)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {year}
                  </span>
                  <motion.span
                    className="flex items-center justify-center w-8 h-8 rounded-full"
                    style={{ background: 'var(--color-bg-elevated)' }}
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    aria-hidden
                  >
                    <ArrowUpRight size={14} color="var(--color-fg-primary)" />
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.article>
  );
}
