import { NextResponse } from "next/server";

import { analyzeStructure, buildFileTree } from "@/lib/analyzer";
import { auth } from "@/lib/auth";
import { getFileTree } from "@/lib/github";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const repositoryId = searchParams.get("repositoryId");
    if (!repositoryId) return NextResponse.json({ error: "Missing repositoryId" }, { status: 400 });

    const repository = await prisma.repository.findFirst({
      where: { id: repositoryId, userId: session.user.id },
      include: { analysisResult: true }
    });
    if (!repository) return NextResponse.json({ error: "Repository not found" }, { status: 404 });

    if (repository.analysisResult) {
      return NextResponse.json({
        nodes: JSON.parse(repository.analysisResult.nodes),
        edges: JSON.parse(repository.analysisResult.edges),
        structure: JSON.parse(repository.analysisResult.structure)
      });
    }

    const tree = await getFileTree(repository.owner, repository.name, repository.githubToken ?? undefined);
    const analysis = analyzeStructure(tree);
    const structure = buildFileTree(tree);

    await prisma.analysisResult.create({
      data: {
        repositoryId: repository.id,
        nodes: JSON.stringify(analysis.nodes),
        edges: JSON.stringify(analysis.edges),
        structure: JSON.stringify(structure),
        decisions: "[]"
      }
    });

    return NextResponse.json({
      nodes: analysis.nodes,
      edges: analysis.edges,
      structure
    });
  } catch {
    return NextResponse.json({ error: "Failed to load codebase map" }, { status: 500 });
  }
}
