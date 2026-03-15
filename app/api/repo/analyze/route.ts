import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeStructure, buildFileTree } from "@/lib/analyzer";
import { auth } from "@/lib/auth";
import {
  consumeGitHubMockState,
  getFileTree,
  getLanguages,
  getPullRequests,
  getReadme
} from "@/lib/github";
import { prisma } from "@/lib/prisma";
import { identifyImportantPRs } from "@/lib/pr-insights";
import { extractDecisions } from "@/lib/pr-insights";
import { generateWelcomeInsight } from "@/lib/gemini";
import { generateDecisions, summarizeModule, summarizeReadme } from "@/lib/summarizer";

const schema = z.object({
  repositoryId: z.string().min(1)
});

function errorResponse(error: string, code: string, status: number) {
  return NextResponse.json({ error, code }, { status });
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
      return errorResponse("Invalid payload", "BAD_REQUEST", 400);
    }

    const repository = await prisma.repository.findFirst({
      where: { id: parsed.data.repositoryId, userId: session.user.id }
    });

    if (!repository) {
      return errorResponse("Repository not found", "NOT_FOUND", 404);
    }

    const [tree, languages, prs, readme] = await Promise.all([
      getFileTree(repository.owner, repository.name, repository.githubToken ?? undefined),
      getLanguages(repository.owner, repository.name, repository.githubToken ?? undefined),
      getPullRequests(repository.owner, repository.name, repository.githubToken ?? undefined, 30),
      getReadme(repository.owner, repository.name, repository.githubToken ?? undefined)
    ]);

    const analysis = await analyzeStructure(tree);
    const structure = buildFileTree(tree);
    const importantPRs = identifyImportantPRs(prs);
    const decisions = [
      ...await generateDecisions(tree, prs, readme, languages),
      ...extractDecisions(prs, readme, tree)
    ];

    const topLevel = structure.children.filter((node) => node.type === "folder").slice(0, 20);
    const summaries = await Promise.all(
      topLevel.map(async (node) => {
        const category = analysis.categories[node.path]?.category ?? "Core";
        const summaryText = await summarizeModule(node.path || node.name, category, node.children.map((child) => child.path));
        return {
          path: node.path,
          type: node.type,
          summary: summaryText,
          importance: analysis.categories[node.path]?.importance ?? "normal",
          category,
          repositoryId: repository.id
        };
      })
    );
    const readmeSummary = await summarizeReadme(readme);
    const welcomeMessage = await generateWelcomeInsight(
      repository.name,
      Object.keys(languages)[0] ?? "TypeScript",
      topLevel.length
    ).catch(() => "");

    await prisma.moduleSummary.deleteMany({ where: { repositoryId: repository.id } });
    if (summaries.length > 0) {
      await prisma.moduleSummary.createMany({ data: summaries });
    }

    await prisma.analysisResult.upsert({
      where: { repositoryId: repository.id },
      update: {
        nodes: JSON.stringify(analysis.nodes),
        edges: JSON.stringify(analysis.edges),
        structure: JSON.stringify(structure),
        decisions: JSON.stringify(decisions)
      },
      create: {
        repositoryId: repository.id,
        nodes: JSON.stringify(analysis.nodes),
        edges: JSON.stringify(analysis.edges),
        structure: JSON.stringify(structure),
        decisions: JSON.stringify(decisions)
      }
    });

    const usingMock = consumeGitHubMockState();
    return NextResponse.json(
      {
        nodes: analysis.nodes,
        edges: analysis.edges,
        summaries,
        decisions,
        structure,
        stats: {
          totalFiles: analysis.stats.totalFiles,
          totalFolders: analysis.stats.totalFolders,
          languages,
          mainCategory: analysis.stats.mainCategory
        },
        readmeSummary,
        welcomeMessage,
        aiSummaries: summaries.map((s) => ({ path: s.path, summary: s.summary }))
      },
      {
        status: 200,
        headers: usingMock ? { "X-Using-Mock": "true" } : undefined
      }
    );
  } catch (error) {
    console.error("POST /api/repo/analyze", error);
    if (error instanceof Error && error.message.toLowerCase().includes("rate limit")) {
      return errorResponse("GitHub rate limit reached. Add a token for real data.", "RATE_LIMITED", 429);
    }
    return errorResponse("Failed to analyze repository", "SERVER_ERROR", 500);
  }
}
