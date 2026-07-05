'use client';

import { motion } from 'framer-motion';
import { projects } from '@/src/data/projects';

/**
 * Cow Project — лендинг про корову.
 *
 * Статус: placeholder.
 * В фазе 3 этот компонент будет переписан:
 * — уникальный layout (не как главная)
 * — GSAP scroll-story
 * — AI-иллюстрации вместо эмодзи
 * — полная визуальная переработка в warm neon
 */

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export default function CowProject() {
  const project = projects.find((p) => p.slug === 'cow')!;

  return (
    <div className="relative">
      {/* Hero placeholder */}
      <section
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        style={{ background: project.palette.background }}
      >
        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${project.palette.primary} 0%, transparent 70%)`,
          }}
          aria-hidden
        />

        <motion.div
          className="relative text-center px-6"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            variants={fadeUp}
            className="label-accent block mb-6"
            style={{ color: project.palette.accent }}
          >
            {project.status === 'wip' ? '// в работе' : '// проект'}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="display font-semibold mb-6"
            style={{
              fontSize: 'clamp(3rem, 10vw, 8rem)',
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
              color: project.palette.primary,
            }}
          >
            {project.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl max-w-xl mx-auto mb-12"
            style={{ color: 'var(--color-fg-muted)' }}
          >
            {project.summary}
          </motion.p>

          {/* WIP badge */}
          {project.status === 'wip' && (
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full"
              style={{
                background: 'var(--color-bg-elevated)',
                border: '1px solid var(--color-border-default)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: project.palette.accent }}
              />
              <span
                className="text-sm font-medium"
                style={{
                  color: 'var(--color-fg-muted)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                Контент в разработке
              </span>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Thesis section */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            <span className="label-accent block mb-8">// тезисы</span>

            <div className="space-y-6">
              {project.thesis.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: EASE_OUT }}
                  className="flex gap-6 pb-6 border-b last:border-b-0"
                  style={{ borderColor: 'var(--color-border-default)' }}
                >
                  <span
                    className="text-3xl flex-shrink-0"
                    style={{
                      color: 'var(--color-fg-dim)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3
                      className="display text-xl mb-2"
                      style={{ color: 'var(--color-fg-primary)' }}
                    >
                      {t.statement}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--color-fg-muted)' }}
                    >
                      {t.elaboration}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech stack */}
      <section
        className="py-16 border-t"
        style={{ borderColor: 'var(--color-border-default)' }}
      >
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <span className="label-accent block mb-6">// технологии</span>
          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full text-sm font-medium"
                style={{
                  background: 'var(--color-bg-elevated)',
                  color: 'var(--color-fg-muted)',
                  fontFamily: 'var(--font-mono)',
                  border: '1px solid var(--color-border-default)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
