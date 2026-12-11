// src/app/api/github/tree/route.ts
import { getRepoTree } from '@/utils/github';
import { isSensitivePath, validateGitHubRequest } from '@/utils/github/security';
import { NextRequest, NextResponse } from 'next/server';

type TreeItem = {
  path: string;
  type: 'tree' | 'blob';
};

type GitHubTreeResponse = {
  tree: TreeItem[];
};

type GitHubErrorResponse = {
  message?: string;
  documentation_url?: string;
};

type RepoMetadataResponse = {
  stargazers_count?: number;
  forks_count?: number;
  subscribers_count?: number;
  owner?: { login?: string };
  updated_at?: string;
  size?: number;
  license?: { name?: string } | null;
  default_branch?: string;
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const repoPath = searchParams.get('repoPath');

  if (!repoPath) {
    return NextResponse.json({ error: 'Repo path required' }, { status: 400 });
  }

  // 🛡️ Jalankan proteksi Origin/Host & Dynamic Whitelist Sanity
  const validationError = await validateGitHubRequest(req, repoPath);
  if (validationError) {
    return validationError;
  }

  try {
    const token = process.env.GITHUB_TOKEN || process.env.GITHUB_PAT;
    if (!token) {
      return NextResponse.json({ error: 'GitHub token not configured on server' }, { status: 500 });
    }

    const headers = { Authorization: `token ${token}` };

    // Jalankan fetch secara paralel
    const [metaRes, treeDataRaw] = await Promise.all([
      fetch(`https://api.github.com/repos/${repoPath}`, {
        headers,
        next: { revalidate: 600 }, // Cache metadata 10 menit aman
      }),
      getRepoTree(repoPath),
    ]);

    const metaData = (await metaRes.json()) as RepoMetadataResponse;
    const data = treeDataRaw as GitHubTreeResponse | GitHubErrorResponse;

    if ('message' in data && data.message === 'Not Found') {
      return NextResponse.json({ error: 'Repository not found' }, { status: 404 });
    }

    // 🛡️ PROCESS BLOCKING KEBOCORAN DATA (.env & Sensitive Path Filter Logic)
    let safeTree: TreeItem[] = [];
    if ('tree' in data && Array.isArray(data.tree)) {
      safeTree = data.tree.filter((item) => !isSensitivePath(item.path));
    }

    return NextResponse.json({
      metadata: {
        stars: metaData.stargazers_count ?? 0,
        forks: metaData.forks_count ?? 0,
        watchers: metaData.subscribers_count ?? 0,
        owner: metaData.owner?.login ?? 'unknown',
        updatedAt: metaData.updated_at ?? new Date().toISOString(),
        size: metaData.size ?? 0,
        license: metaData.license?.name ?? 'No License',
        branch: metaData.default_branch ?? 'main',
      },
      tree: safeTree,
    });
  } catch (err: unknown) {
    console.error('GitHub Tree Error:', err);
    const errorMessage = err instanceof Error ? err.message : 'Failed to fetch GitHub tree';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}