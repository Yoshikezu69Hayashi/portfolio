'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      role="main"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 107, 91, 0.08) 0%, transparent 50%)',
        }}
        aria-hidden
      />

      <motion.div
        className="relative text-center max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        <motion.div
          className="display text-9xl font-bold mb-4"
          style={{
            color: 'var(--color-accent-coral)',
            textShadow: '0 0 40px var(--color-glow-coral)',
          }}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
        >
          404
        </motion.div>

        <h1
          className="display text-2xl mb-3"
          style={{ color: 'var(--color-fg-primary)' }}
        >
          Страница не найдена
        </h1>

        <p
          className="text-base mb-8"
          style={{ color: 'var(--color-fg-muted)' }}
        >
          Такой страницы нет. Возможно, она переехала или никогда не существовала.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all hover:scale-105"
          style={{
            background: 'var(--color-accent-lime)',
            color: 'var(--color-bg-primary)',
          }}
        >
          <ArrowLeft aria-hidden size={16} />
          Вернуться на главную
        </Link>

        <motion.p
          aria-hidden
          className="mt-12 text-xs"
          style={{
            color: 'var(--color-fg-dim)',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.1em',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          // hint: попробуйте /cow
        </motion.p>
      </motion.div>
    </div>
  );
}
