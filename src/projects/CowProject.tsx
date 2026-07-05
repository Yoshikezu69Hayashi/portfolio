'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { projects } from '@/src/data/projects';

/* ─── AI illustration URLs (higgsfield MCP) ─────────────────── */
const IMG = {
  hero: 'https://d8j0ntlcm91z4.cloudfront.net/user_3FqH7xqOJ5wOB4lLuOL40SMzg79/hf_20260705_084302_221c5c39-7613-4e68-9bec-1b531a7705cd.png',
  grazing: 'https://d8j0ntlcm91z4.cloudfront.net/user_3FqH7xqOJ5wOB4lLuOL40SMzg79/hf_20260705_084758_32a364c0-90b7-4b47-960c-b3e631731779.png',
  friends: 'https://d8j0ntlcm91z4.cloudfront.net/user_3FqH7xqOJ5wOB4lLuOL40SMzg79/hf_20260705_084801_32e113b2-c60a-403f-b56b-261d21afea95.png',
  intellect: 'https://d8j0ntlcm91z4.cloudfront.net/user_3FqH7xqOJ5wOB4lLuOL40SMzg79/hf_20260705_084803_ee4a449b-252b-4284-ae3a-5c21a893a06e.png',
  kholmogory: 'https://d8j0ntlcm91z4.cloudfront.net/user_3FqH7xqOJ5wOB4lLuOL40SMzg79/hf_20260705_084806_95409bf0-4797-4617-9e49-7bb386e98236.png',
} as const;

/* ─── Animations ────────────────────────────────────────────── */

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE_OUT } },
};

/* ─── Counter hook ──────────────────────────────────────────── */

function useCounter(target: number, duration = 2000) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.floor(target * eased));
            if (progress < 1) requestAnimationFrame(animate);
            else setValue(target);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { value, ref };
}

/* ─── AI illustration placeholder ───────────────────────────── */

function IllustrationPlaceholder({
  label,
  aspectRatio = '1/1',
  color = 'var(--color-accent-lime)',
  className = '',
}: {
  label: string;
  aspectRatio?: string;
  color?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl flex items-center justify-center ${className}`}
      style={{
        aspectRatio,
        background: `linear-gradient(135deg, ${color}11, ${color}05)`,
        border: `1px dashed ${color}44`,
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}22, transparent 70%)`,
        }}
        aria-hidden
      />

      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 1px, transparent 16px)`,
        }}
        aria-hidden
      />

      <div className="relative text-center px-4">
        <span
          className="block text-xs font-medium mb-1"
          style={{ color, fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}
        >
          AI illustration
        </span>
        <span
          className="block text-[10px]"
          style={{ color: 'var(--color-fg-dim)', fontFamily: 'var(--font-mono)' }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

/* ─── Project Navbar ────────────────────────────────────────── */

function CowNav() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 backdrop-blur-lg"
      style={{
        background: 'rgba(20, 18, 16, 0.85)',
        borderBottom: '1px solid var(--color-border-default)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <a href="#top" className="flex items-center gap-2 group">
            <IllustrationPlaceholder
              label="cow logo"
              aspectRatio="1/1"
              color="var(--color-accent-lime)"
              className="w-8 h-8 !rounded-lg"
            />
            <span
              className="display font-bold text-lg neon-text-lime"
              style={{ color: 'var(--color-accent-lime)' }}
            >
              Бурёнка
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {['about', 'facts', 'breeds', 'products'].map((s) => (
              <a
                key={s}
                href={`#${s}`}
                className="text-sm font-semibold transition-colors duration-[var(--duration-fast)]"
                style={{ color: 'var(--color-fg-muted)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-accent-lime)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-fg-muted)';
                }}
              >
                {s === 'about' ? 'О коровах' : s === 'facts' ? 'Факты' : s === 'breeds' ? 'Породы' : 'Продукты'}
              </a>
            ))}
            <a
              href="#cta"
              className="px-4 py-2 rounded-full text-sm font-bold transition-all"
              style={{
                background: 'var(--color-accent-lime)',
                color: 'var(--color-bg-primary)',
              }}
            >
              Узнать всё
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2"
            style={{ color: 'var(--color-fg-muted)' }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 flex flex-col gap-3">
                {[
                  ['about', 'О коровах'],
                  ['facts', 'Факты'],
                  ['breeds', 'Породы'],
                  ['products', 'Продукты'],
                ].map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="py-2 font-semibold text-sm"
                    style={{ color: 'var(--color-fg-muted)' }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

/* ─── Main Component ────────────────────────────────────────── */

export default function CowProject() {
  const counter1 = useCounter(950);
  const counter2 = useCounter(800);
  const counter3 = useCounter(10000);

  return (
    <div id="top" className="relative">
      <CowNav />

      {/* ═══════════ HERO ═══════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-14">
        {/* Background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(198, 242, 78, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, rgba(255, 107, 91, 0.06) 0%, transparent 50%)',
          }}
          aria-hidden
        />

        {/* Grain */}
        <div className="noise-overlay" aria-hidden />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <motion.div
              className="text-center md:text-left space-y-6 z-10"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={fadeUp}>
                <span
                  className="inline-block px-4 py-1 rounded-full text-sm font-bold"
                  style={{
                    background: 'rgba(198, 242, 78, 0.1)',
                    color: 'var(--color-accent-lime)',
                    border: '1px solid rgba(198, 242, 78, 0.2)',
                  }}
                >
                  ✨ Добро пожаловать на ферму ✨
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="display font-bold"
                style={{
                  fontSize: 'clamp(2.5rem, 7vw, 5rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: 'var(--color-fg-primary)',
                }}
              >
                Удивительный
                <br />
                <span className="neon-text-lime" style={{ color: 'var(--color-accent-lime)' }}>
                  мир коров
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg max-w-xl mx-auto md:mx-0"
                style={{ color: 'var(--color-fg-muted)' }}
              >
                Узнайте всё о самых полезных животных на планете — от научных фактов
                до забавных привычек наших пушистых подруг.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href="#facts"
                  className="px-8 py-4 rounded-full font-bold text-center transition-all hover:scale-105"
                  style={{
                    background: 'var(--color-accent-lime)',
                    color: 'var(--color-bg-primary)',
                  }}
                >
                  Интересные факты
                </a>
                <a
                  href="#breeds"
                  className="px-8 py-4 rounded-full font-bold text-center transition-all border"
                  style={{
                    borderColor: 'var(--color-border-strong)',
                    color: 'var(--color-fg-primary)',
                    background: 'transparent',
                  }}
                >
                  Изучить породы
                </a>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeUp}
                className="grid grid-cols-3 gap-4 pt-8 border-t"
                style={{ borderColor: 'var(--color-border-default)' }}
              >
                <div>
                  <div className="text-3xl font-bold" style={{ color: 'var(--color-accent-lime)' }}>
                    <span ref={counter1.ref}>{counter1.value.toLocaleString('ru-RU')}</span>
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-fg-dim)' }}>
                    млн коров в мире
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ color: 'var(--color-accent-lime)' }}>
                    <span ref={counter2.ref}>{counter2.value.toLocaleString('ru-RU')}</span>
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-fg-dim)' }}>
                    пород существует
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold" style={{ color: 'var(--color-accent-lime)' }}>
                    <span ref={counter3.ref}>{counter3.value >= 1000 ? `${Math.floor(counter3.value / 1000)}k` : counter3.value.toLocaleString('ru-RU')}</span>
                  </div>
                  <div className="text-xs" style={{ color: 'var(--color-fg-dim)' }}>
                    лет дружбы
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero illustration placeholder */}
            <motion.div
              className="relative flex justify-center md:justify-end"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE_OUT }}
            >
              <div className="relative">
                <div className="relative w-[280px] md:w-[380px] overflow-hidden rounded-2xl" style={{ aspectRatio: '4/5' }}>
                  <Image
                    src={IMG.hero}
                    alt="Стилизованная корова в неоновом пасторальном пейзаже"
                    fill
                    sizes="(max-width: 768px) 280px, 380px"
                    priority
                    className="object-cover"
                  />
                  {/* Subtle neon glow overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 70%, rgba(198, 242, 78, 0.12) 0%, transparent 60%)',
                      mixBlendMode: 'overlay',
                    }}
                    aria-hidden
                  />
                </div>

                {/* Decorative dots (will be images later) */}
                <div
                  className="absolute -top-4 -right-4 w-16 h-16 rounded-full"
                  style={{ background: 'radial-gradient(circle, var(--color-accent-coral) 0%, transparent 70%)', opacity: 0.4 }}
                  aria-hidden
                />
                <div
                  className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full"
                  style={{ background: 'radial-gradient(circle, var(--color-accent-purple) 0%, transparent 70%)', opacity: 0.3 }}
                  aria-hidden
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="label-accent block mb-4">
              // о коровах
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="display text-4xl md:text-5xl mb-4"
              style={{ color: 'var(--color-fg-primary)' }}
            >
              Кто такая{' '}
              <span style={{ color: 'var(--color-accent-lime)' }}>Бурёнка</span>?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg max-w-3xl mx-auto"
              style={{ color: 'var(--color-fg-muted)' }}
            >
              Корова — одно из первых одомашненных животных человеком. Уже более
              10 000 лет мы живём бок о бок с этими удивительными существами.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Травоядный гигант',
                text: 'Взрослая корова весит от 400 до 1200 кг и съедает до 100 кг растительной пищи в день. Их пищеварительная система — настоящее чудо природы.',
                image: IMG.grazing,
                alt: 'Корова пасётся на неоновом пастбище',
              },
              {
                title: 'Верные друзья',
                text: 'Коровы образуют крепкие дружеские связи и могут держать обиду годами. У каждой есть лучший друг, а разлука с ним вызывает серьёзный стресс.',
                image: IMG.friends,
                alt: 'Две коровы касаются головами — знак дружбы',
              },
              {
                title: 'Удивительный интеллект',
                text: 'Коровы запоминают лица, решают задачи, испытывают любопытство. Их интеллект сравним с интеллектом собаки или маленького ребёнка.',
                image: IMG.intellect,
                alt: 'Корова со светящимся паттерном мозга',
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: EASE_OUT }}
                className="rounded-2xl overflow-hidden group"
                style={{ background: 'var(--color-bg-surface)' }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '3/2' }}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3
                    className="display text-xl mb-3"
                    style={{ color: 'var(--color-fg-primary)' }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--color-fg-muted)' }}>
                    {card.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FACTS ═══════════ */}
      <section id="facts" className="py-24" style={{ background: 'var(--color-bg-surface)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="label-accent block mb-4">
              // а вы знали?
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="display text-4xl md:text-5xl mb-4"
              style={{ color: 'var(--color-fg-primary)' }}
            >
              Невероятные{' '}
              <span style={{ color: 'var(--color-accent-coral)', textShadow: '0 0 20px var(--color-glow-coral)' }}>
                факты
              </span>
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { icon: '◉', title: 'Уникальный "отпечаток"', text: 'Узор на носу каждой коровы так же уникален, как отпечатки пальцев у человека.' },
              { icon: '◎', title: 'Панорамное зрение', text: 'Коровы видят почти на 360° вокруг себя. "Слепые зоны" — прямо за спиной и перед носом.' },
              { icon: '♫', title: 'Меломаны', text: 'Классика Моцарта и Бетховена увеличивает удои на 3%! Коровы — ценители.' },
              { icon: '→', title: 'Спринтеры', text: 'Несмотря на габариты, корова может разогнаться до 40 км/ч. Быстрее, чем кажется!' },
              { icon: '≋', title: 'Водохлёбы', text: 'Одна корова выпивает до 150 литров воды в день. И предпочитает только чистую.' },
              { icon: '◌', title: 'Сон стоя? Миф!', text: 'Коровы спят только лёжа. 4–8 часов в день, как люди. И они видят сны!' },
              { icon: '▬', title: 'Шершавый язык', text: 'Язык коровы настолько шершавый, что им можно наждачкой работать!' },
              { icon: '▮', title: 'Долгожительницы', text: 'Средний возраст — 18–22 года. Рекордсменка Биг Берта из Ирландии прожила 48 лет!' },
            ].map((fact, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: EASE_OUT }}
                className="flex gap-4 p-5 rounded-xl transition-all duration-300"
                style={{
                  background: 'var(--color-bg-primary)',
                  border: '1px solid var(--color-border-default)',
                }}
                whileHover={{ y: -2, borderColor: 'var(--color-border-strong)' }}
              >
                <span
                  className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold"
                  style={{
                    background: 'rgba(255, 107, 91, 0.1)',
                    color: 'var(--color-accent-coral)',
                  }}
                >
                  {fact.icon}
                </span>
                <div>
                  <h3 className="font-bold text-base mb-1" style={{ color: 'var(--color-fg-primary)' }}>
                    {fact.title}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-fg-muted)' }}>
                    {fact.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ BREEDS ═══════════ */}
      <section id="breeds" className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="label-accent block mb-4">
              // породы мира
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="display text-4xl md:text-5xl mb-4"
              style={{ color: 'var(--color-fg-primary)' }}
            >
              Лучшие{' '}
              <span style={{ color: 'var(--color-accent-purple)', textShadow: '0 0 20px var(--color-glow-purple)' }}>
                породы
              </span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg max-w-3xl mx-auto"
              style={{ color: 'var(--color-fg-muted)' }}
            >
              В мире существует более 800 пород коров — каждая со своими особенностями
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Голштинская', country: 'Нидерланды', text: 'Самая распространённая молочная порода. До 10 000 литров молока в год!', color: 'var(--color-accent-coral)' },
              { name: 'Абердин-ангусская', country: 'Шотландия', text: 'Лучшая мясная порода. Мраморное мясо высочайшего качества.', color: 'var(--color-accent-lime)' },
              { name: 'Джерсейская', country: 'Великобритания', text: 'Молоко — самое жирное (до 7%)! Идеально для сливок и сыра.', color: 'var(--color-accent-purple)' },
              { name: 'Холмогорская', country: 'Россия', text: 'Отечественная порода! Неприхотливая, морозостойкая, отличные удои.', color: 'var(--color-accent-coral)', image: IMG.kholmogory, alt: 'Холмогорская корова в тёплом неоновом свете' },
            ].map((breed, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: EASE_OUT }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden text-center"
                style={{ background: 'var(--color-bg-surface)' }}
              >
                {breed.image ? (
                  <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                    <Image
                      src={breed.image}
                      alt={breed.alt || breed.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <IllustrationPlaceholder
                    label={`${breed.name} breed`}
                    aspectRatio="3/4"
                    color={breed.color}
                    className="rounded-none"
                  />
                )}
                <div className="p-5">
                  <h3
                    className="display font-bold text-lg mb-1"
                    style={{ color: 'var(--color-fg-primary)' }}
                  >
                    {breed.name}
                  </h3>
                  <span
                    className="text-xs font-bold mb-3 block"
                    style={{ color: breed.color, fontFamily: 'var(--font-mono)' }}
                  >
                    {breed.country}
                  </span>
                  <p className="text-sm" style={{ color: 'var(--color-fg-muted)' }}>
                    {breed.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ PRODUCTS ═══════════ */}
      <section id="products" className="py-24" style={{ background: 'var(--color-bg-surface)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.span variants={fadeUp} className="label-accent block mb-4">
              // дары бурёнки
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="display text-4xl md:text-5xl mb-4"
              style={{ color: 'var(--color-fg-primary)' }}
            >
              Дары{' '}
              <span style={{ color: 'var(--color-accent-lime)' }}>Бурёнки</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-lg max-w-3xl mx-auto"
              style={{ color: 'var(--color-fg-muted)' }}
            >
              Молоко и его производные — основа рациона миллиардов людей
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {['Молоко', 'Сыр', 'Мороженое', 'Масло', 'Йогурт', 'Сметана'].map(
              (item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: EASE_OUT }}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl p-4 text-center"
                  style={{
                    background: 'var(--color-bg-primary)',
                    border: '1px solid var(--color-border-default)',
                  }}
                >
                  <IllustrationPlaceholder
                    label={item.toLowerCase()}
                    aspectRatio="1/1"
                    color="var(--color-accent-lime)"
                    className="mb-3"
                  />
                  <h3
                    className="font-bold text-sm mb-0.5"
                    style={{ color: 'var(--color-fg-primary)' }}
                  >
                    {item}
                  </h3>
                  <p className="text-[10px]" style={{ color: 'var(--color-fg-dim)', fontFamily: 'var(--font-mono)' }}>
                    {i === 0 ? 'Основа всего' : i === 1 ? '2000+ сортов' : i === 2 ? 'Любимый десерт' : i === 3 ? 'Сливочное золото' : i === 4 ? 'Полезный завтрак' : 'Русский деликатес'}
                  </p>
                </motion.div>
              )
            )}
          </div>

          {/* Fun banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mt-12 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, var(--color-accent-lime), var(--color-accent-coral))',
            }}
          >
            <div className="relative z-10">
              <h3
                className="text-3xl md:text-4xl font-bold mb-3"
                style={{ color: 'var(--color-bg-primary)' }}
              >
                1 тонна молока в год!
              </h3>
              <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(20, 18, 16, 0.8)' }}>
                В среднем одна корова даёт до 1000 литров молока за год.
                Это 4000 стаканов вкуснейшего напитка!
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section id="cta" className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="rounded-2xl p-12 overflow-hidden relative"
            style={{
              background: 'var(--color-bg-surface)',
              border: '1px solid var(--color-border-default)',
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 30%, rgba(198, 242, 78, 0.06), transparent 60%)',
              }}
              aria-hidden
            />

            <motion.div variants={fadeUp} className="relative z-10">
              <IllustrationPlaceholder
                label="CTA cow illustration"
                aspectRatio="1/1"
                color="var(--color-accent-lime)"
                className="w-32 h-32 mx-auto mb-6 !rounded-full"
              />

              <h2
                className="display text-4xl md:text-5xl mb-4"
                style={{ color: 'var(--color-fg-primary)' }}
              >
                Полюби корову{' '}
                <span style={{ color: 'var(--color-accent-coral)' }}>всем сердцем</span>
              </h2>
              <p
                className="text-lg mb-8 max-w-2xl mx-auto"
                style={{ color: 'var(--color-fg-muted)' }}
              >
                Эти удивительные животные кормят нас, радуют и даже лечат.
                Проведи день на ферме — узнай о коровах то, что изменит твоё восприятие навсегда!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#top"
                  className="px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
                  style={{
                    background: 'var(--color-accent-lime)',
                    color: 'var(--color-bg-primary)',
                  }}
                >
                  Вернуться к началу ↑
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer
        className="py-10 border-t"
        style={{ borderColor: 'var(--color-border-default)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <span style={{ color: 'var(--color-fg-dim)' }}>
              © 2026 Бурёнка · Проект портфолио Валерия
            </span>
            <span
              style={{ color: 'var(--color-fg-dim)', fontFamily: 'var(--font-mono)' }}
            >
              Next.js · framer-motion · warm neon
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
