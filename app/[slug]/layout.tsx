import type { Metadata } from 'next';
import { projects } from '@/src/data/projects';
import { ProjectShell } from '@/src/components/ProjectShell';
import { notFound } from 'next/navigation';

interface SlugLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

/**
 * Layout для индивидуальных страниц проектов.
 *
 * Вариант Б: каждый проект обёрнут в ProjectShell
 * (плавающая кнопка "← Все проекты"), но metadata
 * устанавливается индивидуально per project.
 */

export async function generateMetadata({
  params,
}: SlugLayoutProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) return {};

  const title = `${project.title} — ${project.summary}`;
  const description = project.thesis
    .slice(0, 3)
    .map((t) => t.statement)
    .join(' · ');

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: project.previewImage
        ? [{ url: project.previewImage, width: 1200, height: 630 }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function SlugLayout({ children, params }: SlugLayoutProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return <ProjectShell>{children}</ProjectShell>;
}
