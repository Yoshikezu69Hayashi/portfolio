import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';

/**
 * Project component registry.
 *
 * Вариант Б: каждый проект имеет свой компонент,
 * загружаемый динамически (code split per project).
 *
 * Чтобы добавить новый проект:
 * 1. Создать компонент в `src/projects/`
 * 2. Добавить запись в registry
 * 3. Добавить объект в `src/data/projects.ts`
 */

const CowProject = dynamic(() => import('./CowProject'), {
  loading: () => <ProjectLoader />,
});

export const projectComponents: Record<string, ComponentType> = {
  cow: CowProject,
};

/* ─── Loading placeholder ──────────────────────────────────────── */

function ProjectLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: 'var(--color-border-default)', borderTopColor: 'transparent' }}
        />
        <span
          className="text-xs"
          style={{
            color: 'var(--color-fg-dim)',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.12em',
          }}
        >
          loading project…
        </span>
      </div>
    </div>
  );
}
