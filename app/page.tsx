'use client';

import { motion } from 'framer-motion';
import { Navigation } from '@/src/components/Navigation';
import { Footer } from '@/src/components/Footer';
import { ProjectCard } from '@/src/components/ProjectCard';
import { projects, manifesto } from '@/src/data/projects';

/* ─── Animation variants ───────────────────────────────────────────────── */

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT },
  },
};

const lineByLine = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: EASE_OUT,
    },
  }),
};

export default function HomePage() {
  const sortedProjects = [...projects].sort((a, b) => a.order - b.order);

  return (
    <>
      <Navigation />

      {/* ═══════════════════════════════════════════════════════════════
          HERO — манифест
          ═══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Манифест"
        className="relative min-h-screen flex items-end pb-24 md:pb-32 overflow-hidden"
      >
        {/* Gradient accents (ambient) */}
        <div
          className="absolute top-0 -right-[30%] w-[900px] h-[900px] rounded-full blur-[160px] opacity-30 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, var(--color-accent-coral) 0%, transparent 70%)',
          }}
          aria-hidden
        />
        <div
          className="absolute -bottom-[20%] -left-[20%] w-[700px] h-[700px] rounded-full blur-[140px] opacity-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, var(--color-accent-purple) 0%, transparent 70%)',
          }}
          aria-hidden
        />

        {/* Subtle grain */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>")`,
          }}
          aria-hidden
        />

        <div className="relative mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16 w-full pt-32 md:pt-40">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            {/* Eyebrow */}
            <motion.div variants={fadeUp} className="mb-10">
              <div className="flex items-center gap-4">
                <span
                  className="label-accent"
                  style={{ color: 'var(--color-accent-lime)' }}
                >
                  {manifesto.status}
                </span>
                <span
                  className="h-px w-12"
                  style={{ background: 'var(--color-border-strong)' }}
                  aria-hidden
                />
                <span
                  className="label"
                  style={{ color: 'var(--color-fg-muted)' }}
                >
                  {manifesto.eyebrow}
                </span>
              </div>
            </motion.div>

            {/* HEADLINE — огромный, асимметричный */}
            <h1
              className="display font-semibold"
              style={{
                fontSize: 'clamp(3rem, 11vw, 11rem)',
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: 'var(--color-fg-primary)',
              }}
            >
              {manifesto.headline.split('\n').map((line, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={lineByLine}
                  className="block"
                >
                  {i === 1 ? (
                    <span className="relative inline-block">
                      <span className="relative z-10 neon-text-coral">
                        {line}
                      </span>
                    </span>
                  ) : (
                    line
                  )}
                </motion.span>
              ))}
            </h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeUp}
              className="mt-12 max-w-2xl text-lg md:text-xl leading-relaxed"
              style={{
                color: 'var(--color-fg-muted)',
                fontFamily: 'var(--font-body)',
              }}
            >
              {manifesto.subheadline}
            </motion.p>

            {/* Scroll hint (decorative — hidden from SR) */}
            <motion.div
              aria-hidden
              variants={fadeUp}
              className="mt-16 flex items-center gap-6"
            >
              <span
                className="text-xs"
                style={{
                  color: 'var(--color-fg-dim)',
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                ↓ Прокрути к работам
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          РАБОТЫ — сетка проектов
          ═══════════════════════════════════════════════════════════════ */}
      <section id="works" aria-label="Проекты" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          {/* Section header */}
          <div className="mb-16 md:mb-20 flex items-end justify-between gap-6">
            <div>
              <span
                className="label-accent block mb-4"
                style={{ color: 'var(--color-accent-lime)' }}
              >
                // Проекты
              </span>
              <h2
                className="display text-4xl md:text-5xl lg:text-6xl"
                style={{
                  color: 'var(--color-fg-primary)',
                  letterSpacing: '-0.03em',
                }}
              >
                Избранные работы
              </h2>
            </div>
            <span
              className="hidden md:block text-sm pb-3"
              style={{
                color: 'var(--color-fg-dim)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {projects.length === 1
                ? '01 проект'
                : projects.length < 5
                ? `${projects.length} проекта`
                : `${projects.length} проектов`}
            </span>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
            {sortedProjects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>

          {/* Placeholder для будущих проектов */}
          {projects.length < 3 && (
            <div
              className="mt-8 rounded-2xl border-2 border-dashed p-12 text-center"
              style={{ borderColor: 'var(--color-border-default)' }}
            >
              <p
                className="text-sm font-medium mb-2"
                style={{ color: 'var(--color-fg-muted)' }}
              >
                В процессе…
              </p>
              <p
                className="text-xs"
                style={{
                  color: 'var(--color-fg-dim)',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                Следующий проект появится здесь
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ФИЛОСОФИЯ
          ═══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Философия"
        className="relative py-24 md:py-32 border-t"
        style={{ borderColor: 'var(--color-border-default)' }}
      >
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <span
                className="label-accent block mb-4"
                style={{ color: 'var(--color-accent-lime)' }}
              >
                // Философия
              </span>
            </div>
            <div className="md:col-span-8 space-y-6">
              <PhilosophyItem
                number="01"
                title="Один проект — один визуальный язык"
                body="Никаких шаблонных палитр. Каждый проект начинается с поиска собственного характера."
              />
              <PhilosophyItem
                number="02"
                title="Типографика — это личность"
                body="Шрифт задаёт тон сильнее любой картинки. Пространство между буквами — часть дизайна."
              />
              <PhilosophyItem
                number="03"
                title="Анимация — это смысл, не декор"
                body="Движение должно выражать идею, а не отвлекать. Каждое появление — оркестрированный момент."
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

/* ─── Philosophy item ─────────────────────────────────────────────────────── */

interface PhilosophyItemProps {
  number: string;
  title: string;
  body: string;
}

function PhilosophyItem({ number, title, body }: PhilosophyItemProps) {
  return (
    <div
      className="flex gap-6 md:gap-8 pb-6 border-b last:border-b-0"
      style={{ borderColor: 'var(--color-border-default)' }}
    >
      <span
        className="text-2xl md:text-3xl flex-shrink-0"
        style={{
          color: 'var(--color-fg-dim)',
          letterSpacing: '-0.02em',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {number}
      </span>
      <div>
        <h3
          className="display text-xl md:text-2xl mb-2"
          style={{ color: 'var(--color-fg-primary)', fontWeight: 600 }}
        >
          {title}
        </h3>
        <p
          className="text-sm md:text-base leading-relaxed max-w-xl"
          style={{ color: 'var(--color-fg-muted)' }}
        >
          {body}
        </p>
      </div>
    </div>
  );
}
