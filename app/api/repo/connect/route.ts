import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { getRepoDetails } from "@/lib/github";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  repoUrl: z.string().min(1).optional(),
  owner: z.string().min(1).optional(),
  name: z.string().min(1).optional(),
  githubToken: z.string().min(1).optional()
});

function errorResponse(error: string, code: string, status: number) {
  return NextResponse.json({ error, code }, { status });
}

function parseRepoInput(input: string): { owner: string; repo: string } | null {
  const trimmed = input.trim().replace(/\.git$/, "");
  if (!trimmed) return null;

  const url = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (url?.[1] && url?.[2]) {
    return { owner: url[1], repo: url[2] };
  }

  const plain = trimmed.match(/^([^/\s]+)\/([^/\s]+)$/);
  if (plain?.[1] && plain?.[2]) {
    return { owner: plain[1], repo: plain[2] };
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", "UNAUTHORIZED", 401);
    }

    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return errorResponse("Invalid request body", "BAD_REQUEST", 400);
    }

    const directOwner = parsed.data.owner?.trim();
    const directRepo = parsed.data.name?.trim();
    const fromRepoUrl = parsed.data.repoUrl ? parseRepoInput(parsed.data.repoUrl) : null;

    const owner = directOwner || fromRepoUrl?.owner;
    const repo = directRepo || fromRepoUrl?.repo;
    if (!owner || !repo) {
      return errorResponse("Repository owner/name is required", "BAD_REQUEST", 400);
    }

    let details;
    try {
      details = await getRepoDetails(owner, repo, parsed.data.githubToken);
    } catch (error) {
      console.error("connect/getRepoDetails", error);
      if (error instanceof Error && error.message.toLowerCase().includes("not found")) {
        return errorResponse("Repository not found", "NOT_FOUND", 404);
      }
      return errorResponse("Unable to fetch repository details", "GITHUB_FETCH_FAILED", 500);
    }

    const repository = await prisma.repository.upsert({
      where: {
        owner_name_userId: {
          owner,
          name: repo,
          userId: session.user.id
        }
      },
      update: {
        description: details.description,
        stars: details.stars,
        forks: details.forks,
        language: details.language,
        fullName: details.fullName,
        url: (details as RepoDetailsWithUrl).url,
        githubToken: parsed.data.githubToken ?? null,
        userId: session.user.id
      },
      create: {
        owner,
        name: repo,
        fullName: details.fullName,
        description: details.description,
        stars: details.stars,
        forks: details.forks,
        language: details.language,
        url: (details as RepoDetailsWithUrl).url,
        githubToken: parsed.data.githubToken ?? null,
        userId: session.user.id
      }
    });

    return NextResponse.json({ success: true, repository }, { status: 200 });
  } catch (error) {
    console.error("POST /api/repo/connect", error);
    return errorResponse("Failed to connect repository", "SERVER_ERROR", 500);
  }
}

type RepoDetailsWithUrl = {
  url: string;
};
