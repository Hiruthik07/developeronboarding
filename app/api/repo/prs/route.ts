import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { consumeGitHubMockState, getPullRequests } from "@/lib/github";
import { prisma } from "@/lib/prisma";
import { extractDecisions, identifyImportantPRs, identifyImportantPRsWithAI } from "@/lib/pr-insights";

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

    const prs = await getPullRequests(repository.owner, repository.name, repository.githubToken ?? undefined, 30);

    let importantPRs = identifyImportantPRs(prs);
    const aiResult = await identifyImportantPRsWithAI(prs).catch(() => null);
    if (aiResult) {
      importantPRs = aiResult.importantPRs;
    }
    const aiDecisions = aiResult?.aiDecisions ?? [];
    const decisions = extractDecisions(prs, "", []);

    await prisma.pullRequest.deleteMany({ where: { repositoryId: repository.id } });
    if (prs.length > 0) {
      await prisma.pullRequest.createMany({
        data: prs.map((pr) => ({
          number: pr.number,
          title: pr.title,
          body: pr.body,
          state: pr.state,
          author: pr.author,
          labels: JSON.stringify(pr.labels),
          mergedAt: pr.mergedAt ? new Date(pr.mergedAt) : null,
          createdAt: new Date(pr.createdAt),
          isImportant: importantPRs.some((item) => item.number === pr.number) || Boolean((pr as { isImportant?: boolean }).isImportant),
          repositoryId: repository.id
        }))
      });
    }

    const usingMock = consumeGitHubMockState();
    return NextResponse.json(
      { prs, importantPRs, decisions, aiDecisions },
      {
        status: 200,
        headers: usingMock ? { "X-Using-Mock": "true" } : undefined
      }
    );
  } catch (error) {
    console.error("GET /api/repo/prs", error);
    if (error instanceof Error && error.message.toLowerCase().includes("rate limit")) {
      return errorResponse("GitHub rate limit reached. Add a token for real data.", "RATE_LIMITED", 429);
    }
    return errorResponse("Failed to load PR insights", "SERVER_ERROR", 500);
  }
}
