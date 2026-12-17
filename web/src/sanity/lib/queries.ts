// src/sanity/lib/queries.ts
// 1. PROJECTS_QUERY - Tarik displayType dan rapikan struktur image
export const PROJECTS_QUERY = `*[_type == "portfolioItem"] | order(_createdAt desc) {
  _id,
  title,
  displayType,
  projectStatus,
  "slug": slug.current,
  "projectUrl": projectUrl,
  "websiteUrl": websiteUrl,
  "coverImage": {
    "asset": coverImage.asset->{ _id, url },
    "alt": coverImage.alt
  },
  "mainCategory": mainCategory->{
    title,
    "slug": slug.current,
    type
  },
  "outputCategory": outputCategory->{
    title,
    "slug": slug.current,
    type
  },
  "categories": categories[]->{
    title,
    "slug": slug.current,
    type
  }
}`;

// 2. PROJECT_DETAIL_QUERY - Sesuaikan dengan types.ts
export const PROJECT_DETAIL_QUERY = `*[_type == "portfolioItem" && slug.current == $slug][0] {
  _id,
  title,
  displayType,
  projectStatus,
  description,
  youtubeId,
  websiteUrl,
  githubRepo,
  enableExplorer,
  imageOrientation,
  projectUrl,
  "slug": slug.current,
  "imageUrl": coverImage.asset->url,
  "coverImage": {
    "asset": coverImage.asset->{ _id, url },
    "alt": coverImage.alt
  },
  "pdfFile": pdfFile.asset->url,
  "posterImage": {
    "asset": posterImage.asset->{ _id, url, metadata { dimensions } },
    "alt": posterImage.alt
  },
  "mainCategory": mainCategory->{ title, "slug": slug.current, type },
  "outputCategory": outputCategory->{ title, "slug": slug.current, type },
  "categories": categories[]->{ title, "slug": slug.current, type },
  "relatedJournal": relatedJournal[]->{ title, "slug": slug.current }
}`;

// 3. DOCS_QUERY (Tetap tarik displayType kalau ada di skema docs nanti)
export const DOCS_QUERY = `*[_type == "documentation"]{
  _id,
  title,
  "slug": slug.current,
  description,
  "imageUrl": mainImage.asset->url,
  "categoryTitle": category->title,
  "categorySlug": category->slug.current,
  "color": category->color
}`;