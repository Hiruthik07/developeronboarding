export interface RepoDetails {
  id?: number;
  owner: string;
  name: string;
  fullName: string;
  description?: string | null;
  stars: number;
  forks: number;
  watchers: number;
  openIssues: number;
  language?: string | null;
  topics: string[];
  url: string;
  defaultBranch: string;
  updatedAt: string;
}

export interface TreeItem {
  path: string;
  type: "blob" | "tree";
  sha?: string;
  size?: number;
}

export interface PRItem {
  number: number;
  title: string;
  body?: string | null;
  state: string;
  author: string;
  authorAvatar?: string;
  labels: string[];
  mergedAt?: string | null;
  createdAt: string;
  changedFiles?: number;
  additions?: number;
  deletions?: number;
}

export interface CommitItem {
  sha: string;
  message: string;
  author: string;
  authorAvatar?: string;
  date: string;
}

export interface ContributorItem {
  login: string;
  avatarUrl?: string;
  contributions: number;
}

export interface FlowNode {
  id: string;
  type?: string;
  position: { x: number; y: number };
  data: NodeData;
  parentId?: string;
  draggable?: boolean;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
  type?: string;
}

export interface CategoryMap {
  [path: string]: {
    category: string;
    importance: string;
    color: string;
  };
}

export interface TreeNode {
  name: string;
  path: string;
  type: "file" | "folder";
  children: TreeNode[];
}

export interface ModuleSummaryText {
  title: string;
  summary: string;
  keyPoints: string[];
}

export interface Decision {
  id: string;
  title: string;
  description: string;
  source: "README" | "PR" | "File Structure";
  category: "Auth" | "Database" | "API Design" | "State Management" | "Deployment" | "Architecture";
  evidence?: string;
}

export interface ArchitecturalDecision {
  title: string;
  description: string;
  inferredFrom: string;
  category: "Auth" | "Database" | "API Design" | "State Management" | "Deployment" | "Architecture";
}

export interface ImportantPR extends PRItem {
  importanceReason: string[];
}

export interface ChecklistItemTemplate {
  title: string;
  description: string;
  category: string;
  order: number;
}

export interface RepoAnalysis {
  tree: TreeItem[];
  categories: CategoryMap;
  decisions: Decision[];
  importantPRs: ImportantPR[];
}

export interface NodeData {
  label: string;
  path: string;
  category: string;
  importance: string;
  color: string;
  type: "file" | "folder" | "category";
  summary?: string;
  relatedFiles?: string[];
}

export interface UserSession {
  user: {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role: string;
  };
}
