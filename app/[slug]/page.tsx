import { projects } from '@/src/data/projects';
import { projectComponents } from '@/src/projects/registry';
import { notFound } from 'next/navigation';

interface SlugPageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Динамический роут для проектов.
 *
 * Каждому slug — свой React-компонент из registry.
 * Если slug не в projects[] → 404.
 * Если slug есть, но компонент не зарегистрирован → fallback на GenericProject.
 */

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function SlugPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const Component = projectComponents[slug];

  if (!Component) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p
          className="text-sm"
          style={{
            color: 'var(--color-fg-dim)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          // project component coming soon…
        </p>
      </div>
    );
  }

  return <Component />;
}
