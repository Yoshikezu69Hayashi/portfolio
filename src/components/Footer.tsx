import Link from 'next/link';
import { GitBranch, Send } from 'lucide-react';
import { contact } from '@/src/data/projects';

/**
 * Footer.
 *
 * Минимализм: реальные контакты, имя, год.
 * Никаких фейковых email и "Сделано с ❤️".
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-auto border-t"
      style={{ borderColor: 'var(--color-border-default)' }}
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-16 py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-3 items-start">
          {/* Левая колонка: бренд + мини-манифест */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-lg"
                style={{ background: 'var(--color-bg-elevated)' }}
              >
                <span className="font-mono font-semibold text-sm tracking-wider">
                  V.
                </span>
              </span>
              <span className="display text-lg font-semibold">
                Валерий
              </span>
            </div>
            <p
              className="text-sm max-w-xs leading-relaxed"
              style={{ color: 'var(--color-fg-muted)' }}
            >
              Веб-дизайнер. Беру сырую идею и превращаю в визуальный язык,
              который нельзя спутать с чужим.
            </p>
          </div>

          {/* Средняя: навигация */}
          <nav className="md:col-start-3" aria-label="Контакты">
            <span
              className="label mb-4 block"
              style={{ color: 'var(--color-fg-dim)' }}
              aria-hidden
            >
              Связаться
            </span>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={contact.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-accent-purple)]"
                  style={{ color: 'var(--color-fg-primary)' }}
                >
                  <Send size={14} aria-hidden />
                  t.me/webproggramer
                </a>
              </li>
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm font-medium transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-fg-primary)]"
                  style={{ color: 'var(--color-fg-primary)' }}
                >
                  <GitBranch size={14} aria-hidden />
                  Yoshikezu69Hayashi
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Нижняя полоса */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs"
          style={{
            borderTop: '1px solid var(--color-border-subtle)',
            color: 'var(--color-fg-dim)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          <span>© {year} Валерий</span>
          <span>Сделано в Claude Code · Next.js + GSAP</span>
        </div>
      </div>
    </footer>
  );
}
