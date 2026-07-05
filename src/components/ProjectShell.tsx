'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface ProjectShellProps {
  children: React.ReactNode;
}

/**
 * ProjectShell — визуальная обёртка для индивидуальных страниц проектов.
 *
 * Задача: дать пользователю понятный путь обратно в портфолио,
 * но не перегружать сам проект. Проект живёт на своей сцене,
 * shell только обозначает "ты внутри одного из проектов портфолио".
 */
export function ProjectShell({ children }: ProjectShellProps) {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Плавающая кнопка "назад" */}
      <motion.div
        className="fixed top-20 left-6 md:left-10 z-40"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all duration-[var(--duration-fast)]"
          style={{
            background: 'var(--color-bg-elevated)',
            color: 'var(--color-fg-primary)',
            border: '1px solid var(--color-border-default)',
          }}
          aria-label="Вернуться к списку проектов"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          <span>Все проекты</span>
        </Link>
      </motion.div>

      <main className="flex-1 pt-20">{children}</main>
    </div>
  );
}
