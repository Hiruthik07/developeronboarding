import { GoogleGenerativeAI } from "@google/generative-ai";

import type { ArchitecturalDecision, PRItem } from "@/types";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

type GeminiPRAnalysis = {
  importantPRNumbers: number[];
  decisions: ArchitecturalDecision[];
};

function parseJsonObject(text: string): Record<string, unknown> | null {
  const trimmed = text.trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    return null;
  }

  try {
    const parsed = JSON.parse(trimmed.slice(start, end + 1)) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

function fallbackPRAnalysis(prs: PRItem[]): GeminiPRAnalysis {
  const importantPRNumbers = prs
    .filter((pr) => /(feat|feature|breaking|major|refactor|migrate|architecture|upgrade)/i.test(pr.title))
    .slice(0, 10)
    .map((pr) => pr.number);

  const decisions: ArchitecturalDecision[] = importantPRNumbers.slice(0, 3).map((number) => {
    const pr = prs.find((item) => item.number === number);
    return {
      title: `PR #${number} architectural impact`,
      description: pr ? `${pr.title} appears to introduce a meaningful architecture or feature change.` : "Significant PR detected.",
      category: "Architecture",
      inferredFrom: `PR #${number}`
    } as ArchitecturalDecision;
  });

  return { importantPRNumbers, decisions };
}

export async function analyzePRsWithGemini(prs: PRItem[]): Promise<GeminiPRAnalysis> {
  if (!process.env.GEMINI_API_KEY) {
    return fallbackPRAnalysis(prs);
  }

  try {
    const prompt =
      "Analyze these GitHub pull requests.\n" +
      `${JSON.stringify(
        prs.slice(0, 15).map((pr) => ({
          number: pr.number,
          title: pr.title,
          labels: pr.labels
        }))
      )}\n\n` +
      "Return ONLY this JSON format:\n" +
      "{\n" +
      "  \"importantPRNumbers\": [array of PR numbers that contain major features, breaking changes, or architectural decisions],\n" +
      "  \"decisions\": [{\"title\": string, \"description\": string, \"category\": string, \"inferredFrom\": string}]\n" +
      "}\n" +
      "Only JSON. No explanation.";

    const response = await model.generateContent(prompt);
    const text = response.response.text();
    const parsed = parseJsonObject(text);

    if (!parsed) {
      return fallbackPRAnalysis(prs);
    }

    const importantRaw = parsed.importantPRNumbers;
    const decisionsRaw = parsed.decisions;

    const importantPRNumbers = Array.isArray(importantRaw)
      ? importantRaw.filter((value): value is number => typeof value === "number")
      : [];

    const decisions = Array.isArray(decisionsRaw)
      ? decisionsRaw
          .map((value) => {
            if (!value || typeof value !== "object" || Array.isArray(value)) {
              return null;
            }
            const row = value as Record<string, unknown>;
            if (
              typeof row.title !== "string" ||
              typeof row.description !== "string" ||
              typeof row.category !== "string" ||
              typeof row.inferredFrom !== "string"
            ) {
              return null;
            }
            return {
              title: row.title,
              description: row.description,
              category: row.category,
              inferredFrom: row.inferredFrom
            } as ArchitecturalDecision;
          })
          .filter((value): value is ArchitecturalDecision => value !== null)
      : [];

    if (importantPRNumbers.length === 0 && decisions.length === 0) {
      return fallbackPRAnalysis(prs);
    }

    return { importantPRNumbers, decisions };
  } catch (error) {
    console.error("Gemini failed, using fallback", error);
    return fallbackPRAnalysis(prs);
  }
}

export async function generateWelcomeInsight(
  repoName: string,
  language: string,
  moduleCount: number
): Promise<string> {
  const fallback =
    `Welcome to ${repoName}. Start your first week by understanding the main modules, API routes, and database flow built with ${language}. ` +
    "Focus on one feature path end-to-end so you can ship confidently.\n\n" +
    "You are joining a codebase with clear structure and strong growth potential. Ask questions early, keep notes on architecture decisions, and aim for small, high-quality pull requests in your first week.";

  if (!process.env.GEMINI_API_KEY) {
    return fallback;
  }

  try {
    const prompt =
      `Write a friendly 2 paragraph welcome message for a new developer joining the ${repoName} project.\n` +
      `It is built with ${language} and has ${moduleCount} main modules.\n` +
      "Paragraph 1: What to focus on first week.\n" +
      "Paragraph 2: Encouragement and tips.\n" +
      "Keep it warm, practical and under 100 words.";

    const response = await model.generateContent(prompt);
    const text = response.response.text().trim();
    return text || fallback;
  } catch (error) {
    console.error("Gemini failed, using fallback", error);
    return fallback;
  }
}
