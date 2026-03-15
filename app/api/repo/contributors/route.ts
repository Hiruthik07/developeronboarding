import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { consumeGitHubMockState, getContributors } from "@/lib/github";
import { prisma } from "@/lib/prisma";

function errorResponse(error: string, code: string, status: number) {
  return NextResponse.json({ error, code }, { status });
}

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", "UNAUTHORIZED", 401);
    }

    const { searchParams } = new URL(request.url);
    const repositoryId = searchParams.get("repositoryId");
    if (!repositoryId) {
      return errorResponse("Missing repositoryId", "BAD_REQUEST", 400);
    }

    const repository = await prisma.repository.findFirst({
      where: { id: repositoryId, userId: session.user.id }
    });
    if (!repository) {
      return errorResponse("Repository not found", "NOT_FOUND", 404);
    }

    const contributors = await getContributors(repository.owner, repository.name, repository.githubToken ?? undefined);
    const usingMock = consumeGitHubMockState();

    return NextResponse.json(
      { contributors },
      {
        status: 200,
        headers: usingMock ? { "X-Using-Mock": "true" } : undefined
      }
    );
  } catch (error) {
    console.error("GET /api/repo/contributors", error);
    if (error instanceof Error && error.message.toLowerCase().includes("rate limit")) {
      return errorResponse("GitHub rate limit reached. Add a token for real data.", "RATE_LIMITED", 429);
    }
    return errorResponse("Failed to load contributors", "SERVER_ERROR", 500);
  }
}
