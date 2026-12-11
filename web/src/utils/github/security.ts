// src/utils/github/security.ts
import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';

// 🛡️ FALLBACK WHITELIST: Cadangan jika fetch ke Sanity mengalami gangguan
export const FALLBACK_ALLOWED_REPOSITORIES = [
  'arnwaaaweb3/oceanblu',
  'arnwaaaweb3/learningMATERIAL',
  'arnwaaaweb3/Veritas-ChromeAI',
  'arnwaaaweb3/aletta-bot',
] as const;

// 🛡️ SECURITY BLACKLIST PATTERNS: Pola file/direktori rahasia yang HARAM diakses atau dikirim ke client
const SENSITIVE_PATTERNS: RegExp[] = [
  /^\.env(\..+)?$/i,          // .env, .env.local, .env.production, .env.backup, dll
  /^config\.json$/i,
  /credentials/i,
  /service[-_]?account/i,
  /\.(pem|key|p12|pfx|crt|jks)$/i,
  /^\.git$/i,
  /^node_modules$/i,
  /^(package-lock\.json|bun\.lockb?|yarn\.lock)$/i,
];

/**
 * Mengambil daftar repository yang diizinkan secara dinamis dari Sanity Studio (portfolioItem)
 * digabungkan dengan fallback list. Hasil di-cache dengan tag 'sanity-data'.
 */
export async function getAllowedRepositories(): Promise<string[]> {
  try {
    const query = `*[_type == "portfolioItem" && defined(githubRepo) && githubRepo != ""].githubRepo`;
    const sanityRepos = await client.fetch<string[]>(
      query,
      {},
      {
        next: {
          revalidate: 3600, // Cache 1 jam, dan otomatis ter-reset saat webhook 'sanity-data' dipicu
          tags: ['sanity-data'],
        },
      }
    );

    const combined = [
      ...FALLBACK_ALLOWED_REPOSITORIES,
      ...(Array.isArray(sanityRepos) ? sanityRepos : []),
    ];

    // Normalisasi trim & hilangkan duplikat (case-insensitive)
    const uniqueMap = new Map<string, string>();
    for (const repo of combined) {
      const cleaned = repo.trim();
      if (cleaned) {
        uniqueMap.set(cleaned.toLowerCase(), cleaned);
      }
    }

    return Array.from(uniqueMap.values());
  } catch (error) {
    console.error('Failed to fetch allowed repositories from Sanity, using fallback:', error);
    return [...FALLBACK_ALLOWED_REPOSITORIES];
  }
}

/**
 * Mengecek apakah path mengandung segmen direktori atau nama file sensitif.
 */
export function isSensitivePath(targetPath: string): boolean {
  const normalized = targetPath.replace(/\\/g, '/');
  const segments = normalized.split('/').filter(Boolean);

  return segments.some((segment) =>
    SENSITIVE_PATTERNS.some((pattern) => pattern.test(segment))
  );
}

/**
 * Validasi berlapis untuk endpoint API GitHub:
 * 1. Origin / Referer Host Matching (mencegah direct API abuse & header spoofing)
 * 2. Dynamic Whitelist Repository dari Sanity Studio
 * 3. Path Traversal & Sensitive File Blacklist (jika filePath disertakan)
 */
export async function validateGitHubRequest(
  req: NextRequest | Request,
  repoPath: string | null,
  filePath?: string | null
): Promise<NextResponse | null> {
  // 1. 🛡️ PROTEKSI LAYER 1: Verifikasi Origin / Referer terhadap Host
  const headerOrigin = req.headers.get('origin');
  const headerReferer = req.headers.get('referer');
  const host = req.headers.get('host') || '';

  const isLocalhost = host.includes('localhost') || host.includes('127.0.0.1');

  if (!isLocalhost) {
    const sourceUrl = headerOrigin || headerReferer;

    if (!sourceUrl) {
      return NextResponse.json(
        { error: 'Unauthorized API access pattern' },
        { status: 403 }
      );
    }

    try {
      const parsedSourceHost = new URL(sourceUrl).host;
      if (parsedSourceHost !== host) {
        return NextResponse.json(
          { error: 'Cross-origin API access is prohibited' },
          { status: 403 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: 'Malformed origin or referer header' },
        { status: 403 }
      );
    }
  }

  // 2. 🛡️ PROTECTION LAYER 2: Validasi Dynamic Whitelist Repo Path dari Sanity
  if (!repoPath) {
    return NextResponse.json(
      { error: 'Missing parameters' },
      { status: 400 }
    );
  }

  const allowedRepositories = await getAllowedRepositories();
  const isAllowedRepo = allowedRepositories.some(
    (allowed) => allowed.toLowerCase() === repoPath.trim().toLowerCase()
  );

  if (!isAllowedRepo) {
    return NextResponse.json(
      { error: 'Access to this repository is restricted' },
      { status: 403 }
    );
  }

  // 3. 🛡️ PROTECTION LAYER 3: Validasi Path Traversal & Blacklist File Path
  if (filePath !== undefined) {
    if (!filePath) {
      return NextResponse.json(
        { error: 'Missing parameters' },
        { status: 400 }
      );
    }

    let decodedPath = filePath;
    try {
      decodedPath = decodeURIComponent(filePath);
    } catch {
      return NextResponse.json(
        { error: 'Malformed file path encoding' },
        { status: 400 }
      );
    }

    if (
      decodedPath.includes('..') ||
      decodedPath.startsWith('/') ||
      decodedPath.startsWith('\\')
    ) {
      return NextResponse.json(
        { error: 'Invalid file path traversal detected' },
        { status: 400 }
      );
    }

    if (isSensitivePath(decodedPath)) {
      return NextResponse.json(
        { error: 'Accessing this file is strictly prohibited for security reasons' },
        { status: 403 }
      );
    }
  }

  return null;
}