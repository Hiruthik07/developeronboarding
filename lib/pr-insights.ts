import type { ArchitecturalDecision, ImportantPR, PRItem, TreeItem } from "@/types";

import { analyzePRsWithGemini } from "@/lib/gemini";

const IMPORTANT_TITLE_KEYWORDS = [
  "feat",
  "feature",
  "add",
  "implement",
  "refactor",
  "redesign",
  "migrate",
  "upgrade",
  "breaking",
  "major",
  "architecture",
  "setup",
  "init",
  "release",
  "v2",
  "v3"
];

const IMPORTANT_LABELS = ["breaking-change", "major", "enhancement", "architecture", "migration", "feature"];

export function identifyImportantPRs(prs: PRItem[]): ImportantPR[] {
  return prs
    .map((pr) => {
      const title = pr.title.toLowerCase();
      const labels = pr.labels.map((label) => label.toLowerCase());
      const reasons: string[] = [];

      if (IMPORTANT_TITLE_KEYWORDS.some((word) => title.includes(word))) {
        reasons.push("High-impact title keyword");
      }

      if (labels.some((label) => IMPORTANT_LABELS.includes(label))) {
        reasons.push("Critical label");
      }

      if (reasons.length === 0) {
        return null;
      }

      return {
        ...pr,
        isImportant: true,
        importanceReason: reasons
      } as ImportantPR;
    })
    .filter((pr): pr is ImportantPR => pr !== null);
}

export function extractDecisions(prs: PRItem[], readme: string, tree: TreeItem[]): ArchitecturalDecision[] {
  const decisions: ArchitecturalDecision[] = [];
  const readmeLower = readme.toLowerCase();
  const lowerPaths = tree.map((item) => item.path.toLowerCase());

  const push = (title: string, description: string, inferredFrom: string, category: ArchitecturalDecision["category"], icon: string) => {
    decisions.push({ title, description, inferredFrom, category, icon } as ArchitecturalDecision);
  };

  if (lowerPaths.some((path) => path.includes("auth") || path.includes("session"))) {
    push("Authentication architecture", "Repository includes dedicated auth/session modules to protect resources and user flows.", "File Structure", "Auth", "shield");
  }

  if (lowerPaths.some((path) => path.includes("prisma") || path.includes("schema") || path.includes("db"))) {
    push("Data persistence strategy", "Database-focused folders indicate a structured persistence layer and model-driven storage.", "File Structure", "Database", "database");
  }

  if (lowerPaths.some((path) => path.includes("/api/") || path.startsWith("api/"))) {
    push("Service API layer", "Route-driven API organization suggests modular backend contracts for frontend and integrations.", "File Structure", "API Design", "server");
  }

  if (readmeLower.includes("redux") || readmeLower.includes("zustand") || lowerPaths.some((path) => path.includes("store"))) {
    push("Centralized state handling", "State-related signals suggest a deliberate state management strategy for application behavior.", "README/File Structure", "State Management", "workflow");
  }

  if (readmeLower.includes("docker") || lowerPaths.some((path) => path.includes("dockerfile") || path.startsWith(".github/workflows"))) {
    push("Delivery automation", "Container/workflow assets indicate CI/CD and repeatable deployment processes.", "README/File Structure", "Deployment", "rocket");
  }

  identifyImportantPRs(prs)
    .slice(0, 6)
    .forEach((pr) => {
      push(
        `PR #${pr.number} decision`,
        `${pr.title} was flagged as high impact and likely influenced architectural direction.`,
        `PR #${pr.number}`,
        "Architecture",
        "git-pull-request"
      );
    });

  return decisions;
}

export async function identifyImportantPRsWithAI(prs: PRItem[]): Promise<{
  importantPRs: ImportantPR[];
  aiDecisions: ArchitecturalDecision[];
}> {
  try {
    const ai = await analyzePRsWithGemini(prs);
    const aiNumbers = new Set(ai.importantPRNumbers);

    const importantPRs = prs
      .filter((pr) => aiNumbers.has(pr.number))
      .map((pr) => ({
        ...pr,
        isImportant: true,
        importanceReason: ["Gemini architectural significance"]
      } as ImportantPR));

    if (importantPRs.length === 0) {
      return {
        importantPRs: identifyImportantPRs(prs),
        aiDecisions: ai.decisions
      };
    }

    return {
      importantPRs,
      aiDecisions: ai.decisions
    };
  } catch (error) {
    console.error("identifyImportantPRsWithAI fallback", error);
    return {
      importantPRs: identifyImportantPRs(prs),
      aiDecisions: []
    };
  }
}
