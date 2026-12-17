// src/app/sitemap.ts
import type { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

const BASE_URL = 'https://rnawa.vercel.app';

type SanityProjectSlug = {
  slug: string;
  _updatedAt?: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/me`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/docs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/connect`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  let projectRoutes: MetadataRoute.Sitemap = [];

  try {
    const projects = await client.fetch<SanityProjectSlug[]>(
      `*[_type == "portfolioItem" && defined(slug.current)]{
        "slug": slug.current,
        _updatedAt
      }`,
      {},
      { next: { revalidate: 3600, tags: ['sanity-data'] } }
    );

    projectRoutes = projects.map((item) => ({
      url: `${BASE_URL}/projects/${item.slug}`,
      lastModified: item._updatedAt ? new Date(item._updatedAt) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    }));
  } catch (error) {
    console.error('Failed to generate project sitemap routes:', error);
  }

  return [...staticRoutes, ...projectRoutes];
}