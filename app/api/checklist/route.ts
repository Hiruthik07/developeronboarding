import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeStructure } from "@/lib/analyzer";
import { auth } from "@/lib/auth";
import { generateChecklist } from "@/lib/checklist";
import { getFileTree } from "@/lib/github";
import { prisma } from "@/lib/prisma";

const createSchema = z.object({
  repositoryId: z.string().min(1),
  role: z.string().min(2)
});

const patchSchema = z.object({
  itemId: z.string().min(1),
  completed: z.boolean()
});

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const repositoryId = searchParams.get("repositoryId");
    const role = searchParams.get("role") ?? "fullstack";

    if (!repositoryId) return NextResponse.json({ error: "Missing repositoryId" }, { status: 400 });

    const checklist = await prisma.checklist.findUnique({
      where: { userId_repositoryId_role: { userId: session.user.id, repositoryId, role } },
      include: { items: { orderBy: { order: "asc" } } }
    });

    return NextResponse.json({ checklist });
  } catch {
    return NextResponse.json({ error: "Failed to fetch checklist" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

    const repository = await prisma.repository.findFirst({
      where: { id: parsed.data.repositoryId, userId: session.user.id },
      include: { pullRequests: true, analysisResult: true }
    });
    if (!repository) return NextResponse.json({ error: "Repository not found" }, { status: 404 });

    const tree = await getFileTree(repository.owner, repository.name, repository.githubToken ?? undefined);
    const analysis = analyzeStructure(tree);

    const templates = generateChecklist(parsed.data.role, {
      tree,
      categories: analysis.categories,
      decisions: [],
      importantPRs: repository.pullRequests
        .filter((pr) => pr.isImportant)
        .map((pr) => ({
          number: pr.number,
          title: pr.title,
          body: pr.body,
          state: pr.state,
          author: pr.author,
          labels: JSON.parse(pr.labels) as string[],
          mergedAt: pr.mergedAt?.toISOString() ?? null,
          createdAt: pr.createdAt.toISOString(),
          importanceReason: ["Persisted as important"]
        }))
    });

    const checklist = await prisma.checklist.upsert({
      where: {
        userId_repositoryId_role: {
          userId: session.user.id,
          repositoryId: repository.id,
          role: parsed.data.role
        }
      },
      update: {},
      create: {
        role: parsed.data.role,
        userId: session.user.id,
        repositoryId: repository.id
      }
    });

    await prisma.checklistItem.deleteMany({ where: { checklistId: checklist.id } });
    if (templates.length > 0) {
      await prisma.checklistItem.createMany({
        data: templates.map((item) => ({
          title: item.title,
          description: item.description,
          category: item.category,
          order: item.order,
          checklistId: checklist.id
        }))
      });
    }

    const refreshed = await prisma.checklist.findUnique({
      where: { id: checklist.id },
      include: { items: { orderBy: { order: "asc" } } }
    });

    return NextResponse.json({ checklist: refreshed });
  } catch {
    return NextResponse.json({ error: "Failed to generate checklist" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });

    const item = await prisma.checklistItem.findUnique({
      where: { id: parsed.data.itemId },
      include: { checklist: true }
    });

    if (!item || item.checklist.userId !== session.user.id) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const updated = await prisma.checklistItem.update({
      where: { id: parsed.data.itemId },
      data: { completed: parsed.data.completed }
    });

    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update checklist item" }, { status: 500 });
  }
}
