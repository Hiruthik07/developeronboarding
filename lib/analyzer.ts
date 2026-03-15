import type { CategoryMap, FlowEdge, FlowNode, TreeItem, TreeNode } from "@/types";

type Classification = {
  category: string;
  color: string;
  importance: "critical" | "important" | "normal";
};

type AnalyzeResult = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  categories: CategoryMap;
  stats: {
    totalFiles: number;
    totalFolders: number;
    languages: string[];
    mainCategory: string;
  };
};

const RULES: Array<{ test: RegExp; category: string; color: string; importance: Classification["importance"] }> = [
  { test: /(auth|login|session)/i, category: "Authentication", color: "#EF4444", importance: "critical" },
  { test: /(api|routes|endpoints)/i, category: "API Layer", color: "#3B82F6", importance: "critical" },
  { test: /(prisma|db|database|models|schema)/i, category: "Database", color: "#8B5CF6", importance: "critical" },
  { test: /(components|ui|views|pages)/i, category: "UI Components", color: "#10B981", importance: "important" },
  { test: /(lib|utils|helpers|hooks)/i, category: "Utilities", color: "#F59E0B", importance: "important" },
  { test: /(config|\.config\.|env|settings)/i, category: "Configuration", color: "#F97316", importance: "important" },
  { test: /(test|spec|__tests__|e2e)/i, category: "Testing", color: "#6B7280", importance: "normal" },
  { test: /(public|assets|static|images)/i, category: "Static Assets", color: "#64748B", importance: "normal" },
  { test: /(types|interfaces|dto)/i, category: "Types", color: "#EC4899", importance: "normal" },
  { test: /(styles|css|scss|sass)/i, category: "Styles", color: "#06B6D4", importance: "normal" }
];

function classifyPath(path: string): Classification {
  for (const rule of RULES) {
    if (rule.test.test(path)) {
      return { category: rule.category, color: rule.color, importance: rule.importance };
    }
  }
  return { category: "Core", color: "#6366F1", importance: "normal" };
}

function extensionToLanguage(filePath: string): string | null {
  const ext = filePath.split(".").pop()?.toLowerCase();
  if (!ext) return null;
  const map: Record<string, string> = {
    ts: "TypeScript",
    tsx: "TypeScript",
    js: "JavaScript",
    jsx: "JavaScript",
    py: "Python",
    java: "Java",
    cs: "C#",
    go: "Go",
    rb: "Ruby",
    php: "PHP",
    rs: "Rust",
    prisma: "Prisma",
    css: "CSS",
    scss: "SCSS",
    md: "Markdown",
    json: "JSON",
    yml: "YAML",
    yaml: "YAML"
  };
  return map[ext] ?? null;
}

export function buildFileTree(items: TreeItem[]): TreeNode {
  const root: TreeNode = {
    name: "root",
    path: "",
    type: "folder",
    children: []
  };

  const sorted = [...items].sort((a, b) => a.path.localeCompare(b.path));

  for (const item of sorted) {
    const parts = item.path.split("/").filter(Boolean);
    let cursor = root;

    for (let i = 0; i < parts.length; i += 1) {
      const name = parts[i];
      const path = parts.slice(0, i + 1).join("/");
      const isLast = i === parts.length - 1;

      const existing = cursor.children.find((child) => child.path === path);
      if (existing) {
        cursor = existing;
        continue;
      }

      const node: TreeNode = {
        name,
        path,
        type: isLast && item.type === "blob" ? "file" : "folder",
        children: []
      };

      cursor.children.push(node);
      cursor = node;
    }
  }

  return root;
}

export async function analyzeStructure(tree: TreeItem[]): Promise<AnalyzeResult> {
  const categories: CategoryMap = {};
  const topLevelFolders = new Map<string, { children: Set<string>; files: number; category: Classification }>();
  const categoryBuckets = new Map<string, string[]>();

  let totalFiles = 0;
  let totalFolders = 0;
  const languageSet = new Set<string>();

  for (const item of tree) {
    const classification = classifyPath(item.path);
    categories[item.path] = {
      category: classification.category,
      importance: classification.importance,
      color: classification.color
    };

    const top = item.path.split("/")[0] || "root";
    if (!topLevelFolders.has(top)) {
      topLevelFolders.set(top, {
        children: new Set<string>(),
        files: 0,
        category: classifyPath(top)
      });
    }

    const topFolder = topLevelFolders.get(top)!;
    if (item.type === "blob") {
      totalFiles += 1;
      topFolder.files += 1;
      const lang = extensionToLanguage(item.path);
      if (lang) languageSet.add(lang);
    } else {
      totalFolders += 1;
    }

    const parts = item.path.split("/");
    if (parts.length > 1) {
      const level2 = parts.slice(0, Math.min(parts.length, 3)).join("/");
      topFolder.children.add(level2);
    }

    const bucket = categoryBuckets.get(classification.category) ?? [];
    bucket.push(item.path);
    categoryBuckets.set(classification.category, bucket);
  }

  const mainCategory = [...categoryBuckets.entries()].sort((a, b) => b[1].length - a[1].length)[0]?.[0] ?? "Core";

  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];

  const categoriesOrdered = [...new Set([...topLevelFolders.values()].map((entry) => entry.category.category))];
  const centerX = 520;
  const centerY = 420;
  const radius = 320;

  categoriesOrdered.forEach((category, index) => {
    const angle = (2 * Math.PI * index) / Math.max(categoriesOrdered.length, 1);
    const cx = centerX + Math.cos(angle) * radius;
    const cy = centerY + Math.sin(angle) * radius;
    const rule = classifyPath(category);
    const categoryNodeId = `category:${category}`;

    nodes.push({
      id: categoryNodeId,
      type: "categoryNode",
      position: { x: cx, y: cy },
      data: {
        label: category,
        path: category,
        category,
        color: rule.color,
        importance: "important",
        type: "category",
        summary: `${category} cluster` 
      },
      draggable: false
    });
  });

  const foldersByCategory = new Map<string, Array<{ name: string; children: string[]; files: number; rule: Classification }>>();
  for (const [name, value] of topLevelFolders.entries()) {
    const row = foldersByCategory.get(value.category.category) ?? [];
    row.push({
      name,
      children: [...value.children].slice(0, 12),
      files: value.files,
      rule: value.category
    });
    foldersByCategory.set(value.category.category, row);
  }

  for (const category of categoriesOrdered) {
    const cluster = foldersByCategory.get(category) ?? [];
    const categoryNodeId = `category:${category}`;
    const categoryNode = nodes.find((node) => node.id === categoryNodeId);
    const baseX = categoryNode?.position.x ?? centerX;
    const baseY = categoryNode?.position.y ?? centerY;

    cluster.forEach((folder, folderIndex) => {
      const col = folderIndex % 3;
      const row = Math.floor(folderIndex / 3);
      const folderId = `folder:${folder.name}`;

      nodes.push({
        id: folderId,
        type: "folderNode",
        position: { x: baseX + col * 170 - 170, y: baseY + 120 + row * 120 },
        data: {
          label: folder.name,
          path: folder.name,
          category,
          color: folder.rule.color,
          importance: folder.rule.importance,
          type: "folder",
          summary: `${folder.files} files under ${folder.name}`
        }
      });

      edges.push({
        id: `${categoryNodeId}->${folderId}`,
        source: categoryNodeId,
        target: folderId,
        type: "smoothstep",
        animated: true
      });

      folder.children.slice(0, 9).forEach((childPath, childIndex) => {
        if (childPath === folder.name) return;
        const childId = `child:${childPath}`;
        const childCol = childIndex % 3;
        const childRow = Math.floor(childIndex / 3);
        const childRule = classifyPath(childPath);

        nodes.push({
          id: childId,
          type: "fileNode",
          position: {
            x: baseX + col * 170 - 170 + childCol * 130 - 65,
            y: baseY + 260 + row * 120 + childRow * 84
          },
          data: {
            label: childPath.split("/").pop() ?? childPath,
            path: childPath,
            category: childRule.category,
            color: childRule.color,
            importance: childRule.importance,
            type: childPath.includes(".") ? "file" : "folder",
            summary: `Sub-module in ${folder.name}`
          }
        });

        edges.push({
          id: `${folderId}->${childId}`,
          source: folderId,
          target: childId,
          type: "smoothstep"
        });
      });
    });
  }

  return {
    nodes,
    edges,
    categories,
    stats: {
      totalFiles,
      totalFolders,
      languages: [...languageSet],
      mainCategory
    }
  };
}
