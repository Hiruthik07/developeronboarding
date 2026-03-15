import OpenAI from "openai";

import type { ArchitecturalDecision, PRItem, TreeItem } from "@/types";

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  return openaiClient;
}

function fallbackModuleSummary(category: string): string {
  if (category === "Authentication") {
    return "Handles user authentication, login, signup and session management for the application.";
  }
  if (category === "API Layer") {
    return "Contains API route handlers and endpoint logic for the application backend.";
  }
  if (category === "Database") {
    return "Database schema, models and data access layer using an ORM for structured data storage.";
  }
  if (category === "UI Components") {
    return "Reusable React UI components used across multiple pages of the application.";
  }
  if (category === "Utilities") {
    return "Helper functions, hooks and utility logic shared across the application.";
  }
  return "Core application module handling key functionality for this feature area.";
}

function fallbackReadmeSummary(content: string): string {
  const cleaned = content.replace(/\s+/g, " ").trim();
  if (!cleaned) {
    return "This project contains a full stack application with organized modules for feature delivery.";
  }
  return cleaned.slice(0, 240);
}

function fallbackDecisions(tree: TreeItem[], prs: PRItem[], languages: Record<string, number>): ArchitecturalDecision[] {
  const decisions: ArchitecturalDecision[] = [];
  const paths = tree.map((item) => item.path.toLowerCase());
  const topLanguage = Object.entries(languages).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "Unknown";

  if (paths.some((path) => path.includes("auth"))) {
    decisions.push({
      title: "Authentication module separation",
      description: "Authentication concerns are separated into dedicated modules for login and session handling.",
      category: "Auth",
      inferredFrom: "auth paths"
    } as ArchitecturalDecision);
  }

  if (paths.some((path) => path.includes("prisma") || path.includes("schema"))) {
    decisions.push({
      title: "ORM-based persistence",
      description: "The project uses Prisma for database schema and data access consistency.",
      category: "Database",
      inferredFrom: "prisma/schema files"
    } as ArchitecturalDecision);
  }

  if (paths.some((path) => path.includes("api"))) {
    decisions.push({
      title: "Route-driven API architecture",
      description: "API endpoints are organized by feature-specific route handlers.",
      category: "API Design",
      inferredFrom: "api routes"
    } as ArchitecturalDecision);
  }

  if (prs.length > 0) {
    decisions.push({
      title: "PR-driven architecture evolution",
      description: "Pull requests show incremental changes that shape project structure and technical decisions.",
      category: "Deployment",
      inferredFrom: "recent PRs"
    } as ArchitecturalDecision);
  }

  decisions.push({
    title: `Primary language: ${topLanguage}`,
    description: `${topLanguage} appears to be the dominant implementation language in this repository.`,
    category: "Architecture",
    inferredFrom: "language stats"
  } as ArchitecturalDecision);

  return decisions.slice(0, 5);
}

function parseDecisionsJson(content: string): ArchitecturalDecision[] {
  const trimmed = content.trim();
  const start = trimmed.indexOf("[");
  const end = trimmed.lastIndexOf("]");
  if (start === -1 || end === -1 || end <= start) {
    return [];
  }

  try {
    const parsed = JSON.parse(trimmed.slice(start, end + 1)) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((item) => {
        if (!item || typeof item !== "object") return null;
        const row = item as Record<string, unknown>;
        if (typeof row.title !== "string" || typeof row.description !== "string" || typeof row.category !== "string" || typeof row.inferredFrom !== "string") {
          return null;
        }
        return {
          title: row.title,
          description: row.description,
          category: row.category,
          inferredFrom: row.inferredFrom
        } as ArchitecturalDecision;
      })
      .filter((item): item is ArchitecturalDecision => item !== null)
      .slice(0, 5);
  } catch {
    return [];
  }
}

export async function summarizeModule(path: string, category: string, fileList: string[]): Promise<string> {
  const client = getOpenAIClient();
  if (!client) {
    return fallbackModuleSummary(category);
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 150,
      messages: [
        {
          role: "user",
          content:
            "You are a senior developer explaining code to a new team member.\n" +
            `Module: ${path}\n` +
            `Category: ${category}\n` +
            `Files: ${fileList.join(", ")}\n` +
            "Explain what this module does in 2-3 sentences.\n" +
            "Use simple, practical language."
        }
      ]
    });

    const text = completion.choices[0]?.message?.content?.trim();
    return text || fallbackModuleSummary(category);
  } catch (error) {
    console.error("OpenAI failed, using fallback", error);
    return fallbackModuleSummary(category);
  }
}

export async function summarizeReadme(content: string): Promise<string> {
  const client = getOpenAIClient();
  if (!client) {
    return fallbackReadmeSummary(content);
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 200,
      messages: [
        {
          role: "user",
          content:
            "Summarize this README in 2-3 sentences for a new developer. Cover: what the project does, tech stack, and how to get started.\n" +
            `README: ${content.slice(0, 1500)}`
        }
      ]
    });

    const text = completion.choices[0]?.message?.content?.trim();
    return text || fallbackReadmeSummary(content);
  } catch (error) {
    console.error("OpenAI failed, using fallback", error);
    return fallbackReadmeSummary(content);
  }
}

export async function generateDecisions(
  tree: TreeItem[],
  prs: PRItem[],
  readme: string,
  languages: Record<string, number>
): Promise<ArchitecturalDecision[]> {
  const client = getOpenAIClient();
  if (!client) {
    return fallbackDecisions(tree, prs, languages);
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 400,
      messages: [
        {
          role: "user",
          content:
            "Analyze this software repository and identify 5 key architectural decisions.\n" +
            `Languages: ${JSON.stringify(languages)}\n` +
            `File paths sample: ${tree
              .slice(0, 30)
              .map((item) => item.path)
              .join(", ")}\n` +
            `PR titles: ${prs
              .slice(0, 8)
              .map((pr) => pr.title)
              .join(", ")}\n` +
            `README: ${readme.slice(0, 400)}\n\n` +
            "Return ONLY a JSON array like this:\n" +
            "[{\"title\": string, \"description\": string, \"category\": string, \"inferredFrom\": string}]\n" +
            "No extra text. Only JSON."
        }
      ]
    });

    const text = completion.choices[0]?.message?.content?.trim() ?? "";
    const parsed = parseDecisionsJson(text);
    return parsed.length > 0 ? parsed : fallbackDecisions(tree, prs, languages);
  } catch (error) {
    console.error("OpenAI failed, using fallback", error);
    return fallbackDecisions(tree, prs, languages);
  }
}
