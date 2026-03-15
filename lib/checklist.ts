import type { ChecklistItemTemplate, RepoAnalysis } from "@/types";

const frontendTasks: Omit<ChecklistItemTemplate, "order">[] = [
  {
    title: "Understand the component library and design system",
    description: "Review reusable UI patterns and component conventions under components/.",
    category: "Frontend"
  },
  {
    title: "Review the routing structure and page layouts",
    description: "Trace route groups and layout nesting in app/ or pages/.",
    category: "Frontend"
  },
  {
    title: "Learn state management patterns used",
    description: "Identify where local state, server state, and shared stores are managed.",
    category: "Frontend"
  },
  {
    title: "Explore styling conventions (CSS modules, Tailwind, etc.)",
    description: "Understand utility usage, theme tokens, and responsive breakpoints.",
    category: "Frontend"
  },
  {
    title: "Review API integration patterns and data fetching",
    description: "Inspect how frontend layers request and cache backend data.",
    category: "Frontend"
  },
  {
    title: "Understand form validation approach",
    description: "Document how form schemas and validation errors are handled.",
    category: "Frontend"
  },
  {
    title: "Learn the testing patterns for UI components",
    description: "Study test structure, fixtures, and expectations for visual and behavioral correctness.",
    category: "Frontend"
  },
  {
    title: "Review accessibility standards in use",
    description: "Evaluate semantic markup, keyboard support, and aria usage.",
    category: "Frontend"
  }
];

const backendTasks: Omit<ChecklistItemTemplate, "order">[] = [
  {
    title: "Understand the database schema and relationships",
    description: "Inspect model associations, constraints, and migrations under prisma/ or db/.",
    category: "Backend"
  },
  {
    title: "Review all API endpoints and their contracts",
    description: "Map request/response formats and authorization requirements.",
    category: "Backend"
  },
  {
    title: "Learn authentication and authorization flow",
    description: "Trace session creation, token handling, and role enforcement.",
    category: "Backend"
  },
  {
    title: "Understand middleware and request lifecycle",
    description: "Follow how requests are validated, transformed, and handled.",
    category: "Backend"
  },
  {
    title: "Review error handling and logging patterns",
    description: "Identify global error boundaries, structured logs, and fallback behavior.",
    category: "Backend"
  },
  {
    title: "Learn data validation approach",
    description: "Understand schema-based validation for payloads and domain data.",
    category: "Backend"
  },
  {
    title: "Understand deployment and environment configuration",
    description: "Review environment variable strategy and runtime-specific config.",
    category: "Backend"
  },
  {
    title: "Review background jobs or queue setup if any",
    description: "Document async workers, schedules, and retry behavior.",
    category: "Backend"
  }
];

const qaTasks: Omit<ChecklistItemTemplate, "order">[] = [
  {
    title: "Review test directory structure and naming conventions",
    description: "Identify how unit, integration, and e2e tests are organized.",
    category: "QA"
  },
  {
    title: "Understand the CI/CD pipeline and test automation",
    description: "Trace when tests run and what quality gates are enforced.",
    category: "QA"
  },
  {
    title: "Map all user-facing features for test coverage",
    description: "Create feature-to-test matrix for critical workflows.",
    category: "QA"
  },
  {
    title: "Review error states and edge case handling",
    description: "Ensure API failures and empty/loading scenarios are covered.",
    category: "QA"
  },
  {
    title: "Understand the staging/QA environment setup",
    description: "Document configuration differences and available test data.",
    category: "QA"
  },
  {
    title: "Learn how to run tests locally",
    description: "Validate local test commands and debugging workflow.",
    category: "QA"
  },
  {
    title: "Review existing bug reports and known issues",
    description: "Prioritize recurring regressions and risk areas.",
    category: "QA"
  }
];

export function generateChecklist(role: string, repoAnalysis: RepoAnalysis): ChecklistItemTemplate[] {
  const normalizedRole = role.toLowerCase();

  let tasks: Omit<ChecklistItemTemplate, "order">[] = [];

  if (normalizedRole === "frontend") {
    tasks = frontendTasks;
  } else if (normalizedRole === "backend") {
    tasks = backendTasks;
  } else if (normalizedRole === "qa") {
    tasks = qaTasks;
  } else {
    tasks = [...frontendTasks, ...backendTasks];

    if (repoAnalysis.importantPRs.length > 0) {
      tasks.push({
        title: "Review high-impact pull requests first",
        description: "Start with important PRs to quickly understand major architectural choices.",
        category: "Cross-functional"
      });
    }
  }

  return tasks.map((task, index) => ({
    ...task,
    order: index + 1
  }));
}
