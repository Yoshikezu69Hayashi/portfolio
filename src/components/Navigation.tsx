'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { GitBranch, Send } from 'lucide-react';

/**
 * Minimal navigation.
 *
 * Принцип: навигация существует, но не отвлекает.
 * Главный герой — контент проектов, а не UI.
 */
export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16">
        <nav
          aria-label="Основная навигация"
          className="flex items-center justify-between py-5 border-b"
          style={{ borderColor: 'var(--color-border-default)' }}
        >
          {/* Logo mark */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-[var(--color-fg-primary)] hover:text-[var(--color-accent-coral)] transition-colors duration-[var(--duration-fast)]"
          >
            <span
              className="relative flex items-center justify-center w-9 h-9 rounded-lg"
              style={{ background: 'var(--color-bg-elevated)' }}
            >
              <span className="font-mono font-semibold text-sm tracking-wider">
                V.
              </span>
              <motion.span
                className="absolute inset-0 rounded-lg"
                style={{ border: '1px solid var(--color-accent-coral)' }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              />
            </span>
            <span className="display text-lg font-semibold hidden sm:inline">
              Валерий
            </span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-1 md:gap-2">
            <NavLink href="/" active={isHome}>
              Проекты
            </NavLink>

            <a
              href="https://t.me/webproggramer"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-[var(--duration-fast)]"
              style={{ color: 'var(--color-fg-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-accent-purple)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-fg-muted)';
              }}
            >
              <Send size={16} aria-hidden />
              <span className="hidden md:inline">Telegram</span>
            </a>

            <a
              href="https://github.com/Yoshikezu69Hayashi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-[var(--duration-fast)]"
              style={{ color: 'var(--color-fg-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-fg-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-fg-muted)';
              }}
            >
              <GitBranch size={16} aria-hidden />
              <span className="hidden md:inline">GitHub</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className="relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-[var(--duration-fast)]"
      style={{
        color: active ? 'var(--color-fg-primary)' : 'var(--color-fg-muted)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--color-fg-primary)';
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.color = 'var(--color-fg-muted)';
      }}
    >
      {children}
      {active && (
        <motion.span
          aria-hidden
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
          style={{ background: 'var(--color-accent-coral)' }}
          layoutId="active-dot"
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
        />
      )}
    </Link>
  );
}
