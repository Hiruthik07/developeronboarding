module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/developer-onboarding-app/lib/analyzer.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzeStructure",
    ()=>analyzeStructure,
    "buildFileTree",
    ()=>buildFileTree
]);
const RULES = [
    {
        test: /(auth|login|session)/i,
        category: "Authentication",
        color: "#EF4444",
        importance: "critical"
    },
    {
        test: /(api|routes|endpoints)/i,
        category: "API Layer",
        color: "#3B82F6",
        importance: "critical"
    },
    {
        test: /(prisma|db|database|models|schema)/i,
        category: "Database",
        color: "#8B5CF6",
        importance: "critical"
    },
    {
        test: /(components|ui|views|pages)/i,
        category: "UI Components",
        color: "#10B981",
        importance: "important"
    },
    {
        test: /(lib|utils|helpers|hooks)/i,
        category: "Utilities",
        color: "#F59E0B",
        importance: "important"
    },
    {
        test: /(config|\.config\.|env|settings)/i,
        category: "Configuration",
        color: "#F97316",
        importance: "important"
    },
    {
        test: /(test|spec|__tests__|e2e)/i,
        category: "Testing",
        color: "#6B7280",
        importance: "normal"
    },
    {
        test: /(public|assets|static|images)/i,
        category: "Static Assets",
        color: "#64748B",
        importance: "normal"
    },
    {
        test: /(types|interfaces|dto)/i,
        category: "Types",
        color: "#EC4899",
        importance: "normal"
    },
    {
        test: /(styles|css|scss|sass)/i,
        category: "Styles",
        color: "#06B6D4",
        importance: "normal"
    }
];
function classifyPath(path) {
    for (const rule of RULES){
        if (rule.test.test(path)) {
            return {
                category: rule.category,
                color: rule.color,
                importance: rule.importance
            };
        }
    }
    return {
        category: "Core",
        color: "#6366F1",
        importance: "normal"
    };
}
function extensionToLanguage(filePath) {
    const ext = filePath.split(".").pop()?.toLowerCase();
    if (!ext) return null;
    const map = {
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
function buildFileTree(items) {
    const root = {
        name: "root",
        path: "",
        type: "folder",
        children: []
    };
    const sorted = [
        ...items
    ].sort((a, b)=>a.path.localeCompare(b.path));
    for (const item of sorted){
        const parts = item.path.split("/").filter(Boolean);
        let cursor = root;
        for(let i = 0; i < parts.length; i += 1){
            const name = parts[i];
            const path = parts.slice(0, i + 1).join("/");
            const isLast = i === parts.length - 1;
            const existing = cursor.children.find((child)=>child.path === path);
            if (existing) {
                cursor = existing;
                continue;
            }
            const node = {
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
async function analyzeStructure(tree) {
    const categories = {};
    const topLevelFolders = new Map();
    const categoryBuckets = new Map();
    let totalFiles = 0;
    let totalFolders = 0;
    const languageSet = new Set();
    for (const item of tree){
        const classification = classifyPath(item.path);
        categories[item.path] = {
            category: classification.category,
            importance: classification.importance,
            color: classification.color
        };
        const top = item.path.split("/")[0] || "root";
        if (!topLevelFolders.has(top)) {
            topLevelFolders.set(top, {
                children: new Set(),
                files: 0,
                category: classifyPath(top)
            });
        }
        const topFolder = topLevelFolders.get(top);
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
    const mainCategory = [
        ...categoryBuckets.entries()
    ].sort((a, b)=>b[1].length - a[1].length)[0]?.[0] ?? "Core";
    const nodes = [];
    const edges = [];
    const categoriesOrdered = [
        ...new Set([
            ...topLevelFolders.values()
        ].map((entry)=>entry.category.category))
    ];
    const centerX = 520;
    const centerY = 420;
    const radius = 320;
    categoriesOrdered.forEach((category, index)=>{
        const angle = 2 * Math.PI * index / Math.max(categoriesOrdered.length, 1);
        const cx = centerX + Math.cos(angle) * radius;
        const cy = centerY + Math.sin(angle) * radius;
        const rule = classifyPath(category);
        const categoryNodeId = `category:${category}`;
        nodes.push({
            id: categoryNodeId,
            type: "categoryNode",
            position: {
                x: cx,
                y: cy
            },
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
    const foldersByCategory = new Map();
    for (const [name, value] of topLevelFolders.entries()){
        const row = foldersByCategory.get(value.category.category) ?? [];
        row.push({
            name,
            children: [
                ...value.children
            ].slice(0, 12),
            files: value.files,
            rule: value.category
        });
        foldersByCategory.set(value.category.category, row);
    }
    for (const category of categoriesOrdered){
        const cluster = foldersByCategory.get(category) ?? [];
        const categoryNodeId = `category:${category}`;
        const categoryNode = nodes.find((node)=>node.id === categoryNodeId);
        const baseX = categoryNode?.position.x ?? centerX;
        const baseY = categoryNode?.position.y ?? centerY;
        cluster.forEach((folder, folderIndex)=>{
            const col = folderIndex % 3;
            const row = Math.floor(folderIndex / 3);
            const folderId = `folder:${folder.name}`;
            nodes.push({
                id: folderId,
                type: "folderNode",
                position: {
                    x: baseX + col * 170 - 170,
                    y: baseY + 120 + row * 120
                },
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
            folder.children.slice(0, 9).forEach((childPath, childIndex)=>{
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
            languages: [
                ...languageSet
            ],
            mainCategory
        }
    };
}
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/querystring [external] (querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[project]/developer-onboarding-app/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/developer-onboarding-app/node_modules/@prisma/client)");
;
const prisma = global.prisma || new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
    log: ("TURBOPACK compile-time truthy", 1) ? [
        "error",
        "warn"
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) {
    global.prisma = prisma;
}
}),
"[project]/developer-onboarding-app/lib/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "authOptions",
    ()=>authOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/bcryptjs/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/next-auth/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2d$auth$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/next-auth/providers/credentials.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2d$auth$2f$providers$2f$github$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/next-auth/providers/github.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
;
;
;
const credentialsSchema = __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().email(),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(6)
});
const authOptions = {
    session: {
        strategy: "jwt"
    },
    pages: {
        signIn: "/auth/signin"
    },
    providers: [
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2d$auth$2f$providers$2f$github$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            clientId: process.env.GITHUB_ID ?? "",
            clientSecret: process.env.GITHUB_SECRET ?? ""
        }),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2d$auth$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            name: "Credentials",
            credentials: {
                email: {
                    label: "Email",
                    type: "email"
                },
                password: {
                    label: "Password",
                    type: "password"
                }
            },
            async authorize (credentials) {
                const parsed = credentialsSchema.safeParse(credentials);
                if (!parsed.success) {
                    return null;
                }
                const user = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                    where: {
                        email: parsed.data.email.toLowerCase()
                    }
                });
                if (!user?.password) {
                    return null;
                }
                const isValid = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compare(parsed.data.password, user.password);
                if (!isValid) {
                    return null;
                }
                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    image: user.image,
                    role: user.role
                };
            }
        })
    ],
    callbacks: {
        async jwt ({ token, user }) {
            if (user) {
                token.id = user.id;
                token.role = user.role ?? "fullstack";
            }
            if (token.email) {
                const dbUser = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                    where: {
                        email: token.email.toLowerCase()
                    }
                });
                if (dbUser) {
                    token.id = dbUser.id;
                    token.role = dbUser.role;
                }
            }
            return token;
        },
        async session ({ session, token }) {
            if (session.user) {
                session.user.id = token.id ?? "";
                session.user.role = token.role ?? "fullstack";
            }
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET
};
function auth() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerSession"])(authOptions);
}
}),
"[project]/developer-onboarding-app/lib/github.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "consumeGitHubMockState",
    ()=>consumeGitHubMockState,
    "getCommits",
    ()=>getCommits,
    "getContributors",
    ()=>getContributors,
    "getFileTree",
    ()=>getFileTree,
    "getLanguages",
    ()=>getLanguages,
    "getPullRequests",
    ()=>getPullRequests,
    "getReadme",
    ()=>getReadme,
    "getRepoDetails",
    ()=>getRepoDetails
]);
const GITHUB_API = "https://api.github.com";
class GitHubApiError extends Error {
    code;
    constructor(code, message){
        super(message);
        this.code = code;
    }
}
let usingMockData = false;
function consumeGitHubMockState() {
    const current = usingMockData;
    usingMockData = false;
    return current;
}
function markMock() {
    usingMockData = true;
}
function buildHeaders(token) {
    return {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "DevOnboard-App",
        ...token ? {
            Authorization: `Bearer ${token}`
        } : {}
    };
}
async function requestGitHubJson(url, token, allowTokenRetry = true) {
    try {
        const response = await fetch(url, {
            headers: buildHeaders(token),
            cache: "no-store"
        });
        if (response.status === 401 && token && allowTokenRetry) {
            return requestGitHubJson(url, undefined, false);
        }
        if (response.status === 404) {
            throw new GitHubApiError("NOT_FOUND", "Repository not found");
        }
        if (response.status === 403) {
            throw new GitHubApiError("RATE_LIMITED", "GitHub API rate limit reached");
        }
        if (!response.ok) {
            throw new GitHubApiError("UNKNOWN", `GitHub API failed with status ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        if (error instanceof GitHubApiError) {
            throw error;
        }
        throw new GitHubApiError("UNKNOWN", error instanceof Error ? error.message : "GitHub fetch failed");
    }
}
function normalizeRepo(fullName, owner, repo) {
    const [fullOwner, fullRepo] = fullName.split("/");
    return {
        owner: fullOwner || owner,
        repo: fullRepo || repo,
        fullName: fullName || `${owner}/${repo}`
    };
}
function mockRepoDetails(owner, repo) {
    return {
        id: Math.abs(`${owner}/${repo}`.split("").reduce((sum, ch)=>sum + ch.charCodeAt(0), 0)),
        owner,
        name: repo,
        fullName: `${owner}/${repo}`,
        description: "A modern open source project",
        stars: 1250,
        forks: 340,
        watchers: 420,
        openIssues: 18,
        language: "TypeScript",
        topics: [
            "web",
            "typescript",
            "nextjs",
            "developer-tooling"
        ],
        url: `https://github.com/${owner}/${repo}`,
        defaultBranch: "main",
        updatedAt: new Date().toISOString(),
        license: "MIT",
        size: 58200,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 365).toISOString(),
        homepage: null,
        isPrivate: false,
        ownerInfo: {
            login: owner,
            avatar_url: `https://avatars.githubusercontent.com/${owner}`
        }
    };
}
function mockFileTree() {
    const items = [
        "app",
        "app/api",
        "app/api/auth",
        "app/api/auth/route.ts",
        "app/api/repo",
        "app/api/repo/connect.ts",
        "app/api/repo/analyze.ts",
        "app/api/users",
        "app/api/users/route.ts",
        "app/dashboard",
        "app/dashboard/page.tsx",
        "app/layout.tsx",
        "app/page.tsx",
        "app/providers.tsx",
        "components",
        "components/ui",
        "components/ui/button.tsx",
        "components/ui/card.tsx",
        "components/ui/input.tsx",
        "components/layout",
        "components/layout/Navbar.tsx",
        "components/layout/Sidebar.tsx",
        "components/repo",
        "components/repo/RepoConnectForm.tsx",
        "components/repo/RepoOverview.tsx",
        "components/map",
        "components/map/CodebaseMap.tsx",
        "components/map/NodeDetailsPanel.tsx",
        "lib",
        "lib/auth.ts",
        "lib/github.ts",
        "lib/analyzer.ts",
        "lib/summarizer.ts",
        "lib/pr-insights.ts",
        "lib/utils.ts",
        "prisma",
        "prisma/schema.prisma",
        "prisma/seed.ts",
        "public",
        "public/logo.svg",
        "public/hero.png",
        "types",
        "types/index.ts",
        "utils",
        "utils/parse-repo.ts",
        "utils/date.ts",
        "styles",
        "styles/globals.css",
        "README.md",
        "package.json",
        "tsconfig.json",
        "tailwind.config.ts",
        "next.config.js",
        "postcss.config.js",
        ".github",
        ".github/workflows",
        ".github/workflows/ci.yml"
    ];
    return items.map((path)=>{
        const isTree = !path.includes(".") || path.endsWith("/workflows");
        return {
            path,
            type: isTree ? "tree" : "blob",
            size: isTree ? undefined : Math.max(120, path.length * 17),
            sha: Buffer.from(path).toString("hex").slice(0, 40)
        };
    });
}
function mockPullRequests(count) {
    return Array.from({
        length: Math.max(25, count)
    }).slice(0, count).map((_, index)=>{
        const number = 1000 + index;
        return {
            number,
            title: index % 5 === 0 ? `feat: implement onboarding analytics module ${index + 1}` : index % 4 === 0 ? `refactor: redesign API structure ${index + 1}` : `chore: maintenance update ${index + 1}`,
            body: "Improves architecture and developer onboarding flow for repository analysis.",
            state: index % 3 === 0 ? "open" : "closed",
            author: `contributor${index % 8 + 1}`,
            labels: index % 2 === 0 ? [
                "enhancement",
                "architecture"
            ] : [
                "maintenance"
            ],
            mergedAt: index % 3 === 0 ? null : new Date(Date.now() - index * 86400000).toISOString(),
            createdAt: new Date(Date.now() - (index + 1) * 86400000).toISOString(),
            htmlUrl: `https://github.com/mock/repo/pull/${number}`
        };
    });
}
function mockCommits(count) {
    return Array.from({
        length: Math.max(15, count)
    }).slice(0, count).map((_, index)=>{
        const sha = Buffer.from(`commit-${index}`).toString("hex").slice(0, 40);
        return {
            sha,
            shortSha: sha.slice(0, 7),
            message: `Implement module update ${index + 1}`,
            author: `dev${index % 5 + 1}`,
            authorAvatar: `https://avatars.githubusercontent.com/u/${20000 + index}`,
            date: new Date(Date.now() - index * 3600000).toISOString(),
            htmlUrl: `https://github.com/mock/repo/commit/${sha}`
        };
    });
}
function mockContributors(owner) {
    return Array.from({
        length: 8
    }).map((_, index)=>({
            login: `${owner}-dev-${index + 1}`,
            avatarUrl: `https://avatars.githubusercontent.com/u/${30000 + index}`,
            contributions: 220 - index * 19,
            profileUrl: `https://github.com/${owner}-dev-${index + 1}`
        }));
}
function mockReadme(owner, repo) {
    return `# ${repo}\n\n${owner}/${repo} is a modern open source project designed to help teams ship scalable software quickly. It includes a modular architecture with API routes, reusable components, and strong developer tooling support. This repository emphasizes maintainable patterns, automated workflows, and practical onboarding for new contributors.`;
}
function mockLanguages() {
    return {
        TypeScript: 712340,
        JavaScript: 145820,
        CSS: 48220,
        Prisma: 11240
    };
}
function shouldExcludePath(path) {
    return path.includes("node_modules/") || path.includes(".git/") || path.includes("dist/") || path.includes("build/");
}
async function getRepoDetails(owner, repo, token) {
    try {
        const data = await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}`, token);
        const normalized = normalizeRepo(data.full_name, owner, repo);
        return {
            id: data.id,
            owner: normalized.owner,
            name: normalized.repo,
            fullName: normalized.fullName,
            description: data.description,
            stars: data.stargazers_count,
            forks: data.forks_count,
            language: data.language,
            topics: data.topics ?? [],
            defaultBranch: data.default_branch,
            openIssues: data.open_issues_count,
            watchers: data.watchers_count,
            url: data.html_url,
            updatedAt: data.updated_at,
            license: data.license?.spdx_id ?? null,
            size: data.size,
            createdAt: data.created_at,
            homepage: data.homepage,
            isPrivate: data.private,
            ownerInfo: data.owner
        };
    } catch (error) {
        console.error("getRepoDetails failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockRepoDetails(owner, repo);
    }
}
async function getFileTree(owner, repo, token) {
    try {
        const data = await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}/git/trees/HEAD?recursive=1`, token);
        return data.tree.filter((item)=>!shouldExcludePath(item.path)).map((item)=>({
                path: item.path,
                type: item.type,
                size: item.size,
                sha: item.sha
            }));
    } catch (error) {
        console.error("getFileTree failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockFileTree();
    }
}
async function getPullRequests(owner, repo, token, count = 30) {
    try {
        const data = await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}/pulls?state=all&per_page=${count}`, token);
        return data.map((pr)=>({
                number: pr.number,
                title: pr.title,
                body: pr.body,
                state: pr.state,
                author: pr.user.login,
                labels: pr.labels.map((label)=>label.name),
                mergedAt: pr.merged_at,
                createdAt: pr.created_at,
                htmlUrl: pr.html_url
            }));
    } catch (error) {
        console.error("getPullRequests failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockPullRequests(count);
    }
}
async function getCommits(owner, repo, token, count = 15) {
    try {
        const data = await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}/commits?per_page=${count}`, token);
        return data.map((item)=>({
                sha: item.sha,
                shortSha: item.sha.slice(0, 7),
                message: item.commit.message,
                author: item.author?.login ?? "unknown",
                authorAvatar: item.author?.avatar_url,
                date: item.commit.author.date,
                htmlUrl: item.html_url
            }));
    } catch (error) {
        console.error("getCommits failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockCommits(count);
    }
}
async function getContributors(owner, repo, token) {
    try {
        const data = await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}/contributors?per_page=10`, token);
        return data.map((item)=>({
                login: item.login,
                avatarUrl: item.avatar_url,
                contributions: item.contributions,
                profileUrl: item.html_url
            }));
    } catch (error) {
        console.error("getContributors failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockContributors(owner);
    }
}
async function getReadme(owner, repo, token) {
    try {
        const data = await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}/readme`, token);
        if (data.encoding !== "base64") {
            return data.content.slice(0, 2000);
        }
        return Buffer.from(data.content, "base64").toString("utf8").slice(0, 2000);
    } catch (error) {
        console.error("getReadme failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockReadme(owner, repo).slice(0, 2000);
    }
}
async function getLanguages(owner, repo, token) {
    try {
        return await requestGitHubJson(`${GITHUB_API}/repos/${owner}/${repo}/languages`, token);
    } catch (error) {
        console.error("getLanguages failed", error);
        if (error instanceof GitHubApiError && error.code === "NOT_FOUND") {
            throw error;
        }
        markMock();
        return mockLanguages();
    }
}
}),
"[project]/developer-onboarding-app/lib/gemini.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "analyzePRsWithGemini",
    ()=>analyzePRsWithGemini,
    "generateWelcomeInsight",
    ()=>generateWelcomeInsight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash"
});
function parseJsonObject(text) {
    const trimmed = text.trim();
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
        return null;
    }
    try {
        const parsed = JSON.parse(trimmed.slice(start, end + 1));
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            return null;
        }
        return parsed;
    } catch  {
        return null;
    }
}
function fallbackPRAnalysis(prs) {
    const importantPRNumbers = prs.filter((pr)=>/(feat|feature|breaking|major|refactor|migrate|architecture|upgrade)/i.test(pr.title)).slice(0, 10).map((pr)=>pr.number);
    const decisions = importantPRNumbers.slice(0, 3).map((number)=>{
        const pr = prs.find((item)=>item.number === number);
        return {
            title: `PR #${number} architectural impact`,
            description: pr ? `${pr.title} appears to introduce a meaningful architecture or feature change.` : "Significant PR detected.",
            category: "Architecture",
            inferredFrom: `PR #${number}`
        };
    });
    return {
        importantPRNumbers,
        decisions
    };
}
async function analyzePRsWithGemini(prs) {
    if (!process.env.GEMINI_API_KEY) {
        return fallbackPRAnalysis(prs);
    }
    try {
        const prompt = "Analyze these GitHub pull requests.\n" + `${JSON.stringify(prs.slice(0, 15).map((pr)=>({
                number: pr.number,
                title: pr.title,
                labels: pr.labels
            })))}\n\n` + "Return ONLY this JSON format:\n" + "{\n" + "  \"importantPRNumbers\": [array of PR numbers that contain major features, breaking changes, or architectural decisions],\n" + "  \"decisions\": [{\"title\": string, \"description\": string, \"category\": string, \"inferredFrom\": string}]\n" + "}\n" + "Only JSON. No explanation.";
        const response = await model.generateContent(prompt);
        const text = response.response.text();
        const parsed = parseJsonObject(text);
        if (!parsed) {
            return fallbackPRAnalysis(prs);
        }
        const importantRaw = parsed.importantPRNumbers;
        const decisionsRaw = parsed.decisions;
        const importantPRNumbers = Array.isArray(importantRaw) ? importantRaw.filter((value)=>typeof value === "number") : [];
        const decisions = Array.isArray(decisionsRaw) ? decisionsRaw.map((value)=>{
            if (!value || typeof value !== "object" || Array.isArray(value)) {
                return null;
            }
            const row = value;
            if (typeof row.title !== "string" || typeof row.description !== "string" || typeof row.category !== "string" || typeof row.inferredFrom !== "string") {
                return null;
            }
            return {
                title: row.title,
                description: row.description,
                category: row.category,
                inferredFrom: row.inferredFrom
            };
        }).filter((value)=>value !== null) : [];
        if (importantPRNumbers.length === 0 && decisions.length === 0) {
            return fallbackPRAnalysis(prs);
        }
        return {
            importantPRNumbers,
            decisions
        };
    } catch (error) {
        console.error("Gemini failed, using fallback", error);
        return fallbackPRAnalysis(prs);
    }
}
async function generateWelcomeInsight(repoName, language, moduleCount) {
    const fallback = `Welcome to ${repoName}. Start your first week by understanding the main modules, API routes, and database flow built with ${language}. ` + "Focus on one feature path end-to-end so you can ship confidently.\n\n" + "You are joining a codebase with clear structure and strong growth potential. Ask questions early, keep notes on architecture decisions, and aim for small, high-quality pull requests in your first week.";
    if (!process.env.GEMINI_API_KEY) {
        return fallback;
    }
    try {
        const prompt = `Write a friendly 2 paragraph welcome message for a new developer joining the ${repoName} project.\n` + `It is built with ${language} and has ${moduleCount} main modules.\n` + "Paragraph 1: What to focus on first week.\n" + "Paragraph 2: Encouragement and tips.\n" + "Keep it warm, practical and under 100 words.";
        const response = await model.generateContent(prompt);
        const text = response.response.text().trim();
        return text || fallback;
    } catch (error) {
        console.error("Gemini failed, using fallback", error);
        return fallback;
    }
}
}),
"[project]/developer-onboarding-app/lib/pr-insights.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "extractDecisions",
    ()=>extractDecisions,
    "identifyImportantPRs",
    ()=>identifyImportantPRs,
    "identifyImportantPRsWithAI",
    ()=>identifyImportantPRsWithAI
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$gemini$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/gemini.ts [app-route] (ecmascript)");
;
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
const IMPORTANT_LABELS = [
    "breaking-change",
    "major",
    "enhancement",
    "architecture",
    "migration",
    "feature"
];
function identifyImportantPRs(prs) {
    return prs.map((pr)=>{
        const title = pr.title.toLowerCase();
        const labels = pr.labels.map((label)=>label.toLowerCase());
        const reasons = [];
        if (IMPORTANT_TITLE_KEYWORDS.some((word)=>title.includes(word))) {
            reasons.push("High-impact title keyword");
        }
        if (labels.some((label)=>IMPORTANT_LABELS.includes(label))) {
            reasons.push("Critical label");
        }
        if (reasons.length === 0) {
            return null;
        }
        return {
            ...pr,
            isImportant: true,
            importanceReason: reasons
        };
    }).filter((pr)=>pr !== null);
}
function extractDecisions(prs, readme, tree) {
    const decisions = [];
    const readmeLower = readme.toLowerCase();
    const lowerPaths = tree.map((item)=>item.path.toLowerCase());
    const push = (title, description, inferredFrom, category, icon)=>{
        decisions.push({
            title,
            description,
            inferredFrom,
            category,
            icon
        });
    };
    if (lowerPaths.some((path)=>path.includes("auth") || path.includes("session"))) {
        push("Authentication architecture", "Repository includes dedicated auth/session modules to protect resources and user flows.", "File Structure", "Auth", "shield");
    }
    if (lowerPaths.some((path)=>path.includes("prisma") || path.includes("schema") || path.includes("db"))) {
        push("Data persistence strategy", "Database-focused folders indicate a structured persistence layer and model-driven storage.", "File Structure", "Database", "database");
    }
    if (lowerPaths.some((path)=>path.includes("/api/") || path.startsWith("api/"))) {
        push("Service API layer", "Route-driven API organization suggests modular backend contracts for frontend and integrations.", "File Structure", "API Design", "server");
    }
    if (readmeLower.includes("redux") || readmeLower.includes("zustand") || lowerPaths.some((path)=>path.includes("store"))) {
        push("Centralized state handling", "State-related signals suggest a deliberate state management strategy for application behavior.", "README/File Structure", "State Management", "workflow");
    }
    if (readmeLower.includes("docker") || lowerPaths.some((path)=>path.includes("dockerfile") || path.startsWith(".github/workflows"))) {
        push("Delivery automation", "Container/workflow assets indicate CI/CD and repeatable deployment processes.", "README/File Structure", "Deployment", "rocket");
    }
    identifyImportantPRs(prs).slice(0, 6).forEach((pr)=>{
        push(`PR #${pr.number} decision`, `${pr.title} was flagged as high impact and likely influenced architectural direction.`, `PR #${pr.number}`, "Architecture", "git-pull-request");
    });
    return decisions;
}
async function identifyImportantPRsWithAI(prs) {
    try {
        const ai = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$gemini$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["analyzePRsWithGemini"])(prs);
        const aiNumbers = new Set(ai.importantPRNumbers);
        const importantPRs = prs.filter((pr)=>aiNumbers.has(pr.number)).map((pr)=>({
                ...pr,
                isImportant: true,
                importanceReason: [
                    "Gemini architectural significance"
                ]
            }));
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
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/punycode [external] (punycode, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("punycode", () => require("punycode"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/node:stream/web [external] (node:stream/web, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:stream/web", () => require("node:stream/web"));

module.exports = mod;
}),
"[project]/developer-onboarding-app/lib/summarizer.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateDecisions",
    ()=>generateDecisions,
    "summarizeModule",
    ()=>summarizeModule,
    "summarizeReadme",
    ()=>summarizeReadme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/openai/index.mjs [app-route] (ecmascript) <locals>");
;
let openaiClient = null;
function getOpenAIClient() {
    if (!process.env.OPENAI_API_KEY) {
        return null;
    }
    if (!openaiClient) {
        openaiClient = new __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$openai$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"]({
            apiKey: process.env.OPENAI_API_KEY
        });
    }
    return openaiClient;
}
function fallbackModuleSummary(category) {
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
function fallbackReadmeSummary(content) {
    const cleaned = content.replace(/\s+/g, " ").trim();
    if (!cleaned) {
        return "This project contains a full stack application with organized modules for feature delivery.";
    }
    return cleaned.slice(0, 240);
}
function fallbackDecisions(tree, prs, languages) {
    const decisions = [];
    const paths = tree.map((item)=>item.path.toLowerCase());
    const topLanguage = Object.entries(languages).sort((a, b)=>b[1] - a[1])[0]?.[0] ?? "Unknown";
    if (paths.some((path)=>path.includes("auth"))) {
        decisions.push({
            title: "Authentication module separation",
            description: "Authentication concerns are separated into dedicated modules for login and session handling.",
            category: "Auth",
            inferredFrom: "auth paths"
        });
    }
    if (paths.some((path)=>path.includes("prisma") || path.includes("schema"))) {
        decisions.push({
            title: "ORM-based persistence",
            description: "The project uses Prisma for database schema and data access consistency.",
            category: "Database",
            inferredFrom: "prisma/schema files"
        });
    }
    if (paths.some((path)=>path.includes("api"))) {
        decisions.push({
            title: "Route-driven API architecture",
            description: "API endpoints are organized by feature-specific route handlers.",
            category: "API Design",
            inferredFrom: "api routes"
        });
    }
    if (prs.length > 0) {
        decisions.push({
            title: "PR-driven architecture evolution",
            description: "Pull requests show incremental changes that shape project structure and technical decisions.",
            category: "Deployment",
            inferredFrom: "recent PRs"
        });
    }
    decisions.push({
        title: `Primary language: ${topLanguage}`,
        description: `${topLanguage} appears to be the dominant implementation language in this repository.`,
        category: "Architecture",
        inferredFrom: "language stats"
    });
    return decisions.slice(0, 5);
}
function parseDecisionsJson(content) {
    const trimmed = content.trim();
    const start = trimmed.indexOf("[");
    const end = trimmed.lastIndexOf("]");
    if (start === -1 || end === -1 || end <= start) {
        return [];
    }
    try {
        const parsed = JSON.parse(trimmed.slice(start, end + 1));
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed.map((item)=>{
            if (!item || typeof item !== "object") return null;
            const row = item;
            if (typeof row.title !== "string" || typeof row.description !== "string" || typeof row.category !== "string" || typeof row.inferredFrom !== "string") {
                return null;
            }
            return {
                title: row.title,
                description: row.description,
                category: row.category,
                inferredFrom: row.inferredFrom
            };
        }).filter((item)=>item !== null).slice(0, 5);
    } catch  {
        return [];
    }
}
async function summarizeModule(path, category, fileList) {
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
                    content: "You are a senior developer explaining code to a new team member.\n" + `Module: ${path}\n` + `Category: ${category}\n` + `Files: ${fileList.join(", ")}\n` + "Explain what this module does in 2-3 sentences.\n" + "Use simple, practical language."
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
async function summarizeReadme(content) {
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
                    content: "Summarize this README in 2-3 sentences for a new developer. Cover: what the project does, tech stack, and how to get started.\n" + `README: ${content.slice(0, 1500)}`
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
async function generateDecisions(tree, prs, readme, languages) {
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
                    content: "Analyze this software repository and identify 5 key architectural decisions.\n" + `Languages: ${JSON.stringify(languages)}\n` + `File paths sample: ${tree.slice(0, 30).map((item)=>item.path).join(", ")}\n` + `PR titles: ${prs.slice(0, 8).map((pr)=>pr.title).join(", ")}\n` + `README: ${readme.slice(0, 400)}\n\n` + "Return ONLY a JSON array like this:\n" + "[{\"title\": string, \"description\": string, \"category\": string, \"inferredFrom\": string}]\n" + "No extra text. Only JSON."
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
}),
"[project]/developer-onboarding-app/app/api/repo/analyze/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/analyzer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/github.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$pr$2d$insights$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/pr-insights.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$gemini$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/gemini.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$summarizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/summarizer.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
const schema = __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    repositoryId: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1)
});
function errorResponse(error, code, status) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error,
        code
    }, {
        status
    });
}
async function POST(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
        if (!session?.user?.id) {
            return errorResponse("Unauthorized", "UNAUTHORIZED", 401);
        }
        const body = await request.json();
        const parsed = schema.safeParse(body);
        if (!parsed.success) {
            return errorResponse("Invalid payload", "BAD_REQUEST", 400);
        }
        const repository = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].repository.findFirst({
            where: {
                id: parsed.data.repositoryId,
                userId: session.user.id
            }
        });
        if (!repository) {
            return errorResponse("Repository not found", "NOT_FOUND", 404);
        }
        const [tree, languages, prs, readme] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFileTree"])(repository.owner, repository.name, repository.githubToken ?? undefined),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLanguages"])(repository.owner, repository.name, repository.githubToken ?? undefined),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getPullRequests"])(repository.owner, repository.name, repository.githubToken ?? undefined, 30),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getReadme"])(repository.owner, repository.name, repository.githubToken ?? undefined)
        ]);
        const analysis = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["analyzeStructure"])(tree);
        const structure = (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildFileTree"])(tree);
        const importantPRs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$pr$2d$insights$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["identifyImportantPRs"])(prs);
        const decisions = [
            ...await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$summarizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateDecisions"])(tree, prs, readme, languages),
            ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$pr$2d$insights$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractDecisions"])(prs, readme, tree)
        ];
        const topLevel = structure.children.filter((node)=>node.type === "folder").slice(0, 20);
        const summaries = await Promise.all(topLevel.map(async (node)=>{
            const category = analysis.categories[node.path]?.category ?? "Core";
            const summaryText = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$summarizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["summarizeModule"])(node.path || node.name, category, node.children.map((child)=>child.path));
            return {
                path: node.path,
                type: node.type,
                summary: summaryText,
                importance: analysis.categories[node.path]?.importance ?? "normal",
                category,
                repositoryId: repository.id
            };
        }));
        const readmeSummary = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$summarizer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["summarizeReadme"])(readme);
        const welcomeMessage = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$gemini$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateWelcomeInsight"])(repository.name, Object.keys(languages)[0] ?? "TypeScript", topLevel.length).catch(()=>"");
        await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].moduleSummary.deleteMany({
            where: {
                repositoryId: repository.id
            }
        });
        if (summaries.length > 0) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].moduleSummary.createMany({
                data: summaries
            });
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].analysisResult.upsert({
            where: {
                repositoryId: repository.id
            },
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
        const usingMock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["consumeGitHubMockState"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
            aiSummaries: summaries.map((s)=>({
                    path: s.path,
                    summary: s.summary
                }))
        }, {
            status: 200,
            headers: usingMock ? {
                "X-Using-Mock": "true"
            } : undefined
        });
    } catch (error) {
        console.error("POST /api/repo/analyze", error);
        if (error instanceof Error && error.message.toLowerCase().includes("rate limit")) {
            return errorResponse("GitHub rate limit reached. Add a token for real data.", "RATE_LIMITED", 429);
        }
        return errorResponse("Failed to analyze repository", "SERVER_ERROR", 500);
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__14b65529._.js.map