// src/app/projects/[[...slug]]/page.tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { PortableTextBlock } from '@portabletext/types';
import { fetchAllProjects, fetchSingleProject } from '../actions';
import ProjectsClientWrapper from './ProjectsClientWrapper';

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

const plainTextFromPortable = (blocks?: PortableTextBlock[]): string => {
  const text = (blocks ?? [])
    .filter((b) => b._type === 'block' && Array.isArray(b.children))
    .flatMap((b) => b.children.map((c) => ('text' in c ? c.text : '')))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();

  return text.length > 155 ? `${text.slice(0, 152).trimEnd()}…` : text;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await fetchAllProjects();
  return [{ slug: [] }, ...projects.map((p) => ({ slug: [p.slug] }))];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;

  if (resolvedParams.slug && resolvedParams.slug.length > 1) {
    notFound();
  }

  const slug = resolvedParams.slug ? resolvedParams.slug[0] : null;

  if (slug) {
    const project = await fetchSingleProject(slug);
    if (!project) {
      notFound();
    }

    const extracted = plainTextFromPortable(project.description);
    const seoDescription =
      extracted || `Explore details about ${project.title} on Nawa Portfolio.`;

    return {
      title: project.title,
      description: seoDescription,
      alternates: {
        canonical: `/projects/${slug}`,
      },
      openGraph: {
        title: project.title,
        description: seoDescription,
        images: project.imageUrl
          ? [{ url: project.imageUrl, alt: project.title }]
          : [],
      },
    };
  }

  return {
    title: 'Projects',
    description: 'A collection of projects and ideas from Nawa Studio.',
    alternates: {
      canonical: '/projects',
    },
  };
}

export default async function ProjectsPage({ params }: PageProps) {
  const resolvedParams = await params;

  if (resolvedParams.slug && resolvedParams.slug.length > 1) {
    notFound();
  }

  const slug = resolvedParams.slug ? resolvedParams.slug[0] : null;

  const [initialProjects, initialSelected] = await Promise.all([
    fetchAllProjects(),
    slug ? fetchSingleProject(slug) : null,
  ]);

  if (slug && !initialSelected) {
    notFound();
  }

  return (
    <ProjectsClientWrapper
      initialProjects={initialProjects}
      initialSelected={initialSelected}
      slug={slug}
    />
  );
}