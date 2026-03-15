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
"[project]/developer-onboarding-app/lib/checklist.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "generateChecklist",
    ()=>generateChecklist
]);
const frontendTasks = [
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
const backendTasks = [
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
const qaTasks = [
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
function generateChecklist(role, repoAnalysis) {
    const normalizedRole = role.toLowerCase();
    let tasks = [];
    if (normalizedRole === "frontend") {
        tasks = frontendTasks;
    } else if (normalizedRole === "backend") {
        tasks = backendTasks;
    } else if (normalizedRole === "qa") {
        tasks = qaTasks;
    } else {
        tasks = [
            ...frontendTasks,
            ...backendTasks
        ];
        if (repoAnalysis.importantPRs.length > 0) {
            tasks.push({
                title: "Review high-impact pull requests first",
                description: "Start with important PRs to quickly understand major architectural choices.",
                category: "Cross-functional"
            });
        }
    }
    return tasks.map((task, index)=>({
            ...task,
            order: index + 1
        }));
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
"[project]/developer-onboarding-app/app/api/checklist/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/developer-onboarding-app/node_modules/zod/v3/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/analyzer.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$checklist$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/checklist.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/github.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/developer-onboarding-app/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
const createSchema = __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    repositoryId: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    role: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(2)
});
const patchSchema = __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    itemId: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1),
    completed: __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$zod$2f$v3$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean()
});
async function GET(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
        if (!session?.user?.id) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unauthorized"
        }, {
            status: 401
        });
        const { searchParams } = new URL(request.url);
        const repositoryId = searchParams.get("repositoryId");
        const role = searchParams.get("role") ?? "fullstack";
        if (!repositoryId) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Missing repositoryId"
        }, {
            status: 400
        });
        const checklist = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklist.findUnique({
            where: {
                userId_repositoryId_role: {
                    userId: session.user.id,
                    repositoryId,
                    role
                }
            },
            include: {
                items: {
                    orderBy: {
                        order: "asc"
                    }
                }
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            checklist
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch checklist"
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
        if (!session?.user?.id) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unauthorized"
        }, {
            status: 401
        });
        const body = await request.json();
        const parsed = createSchema.safeParse(body);
        if (!parsed.success) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Invalid payload"
        }, {
            status: 400
        });
        const repository = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].repository.findFirst({
            where: {
                id: parsed.data.repositoryId,
                userId: session.user.id
            },
            include: {
                pullRequests: true,
                analysisResult: true
            }
        });
        if (!repository) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Repository not found"
        }, {
            status: 404
        });
        const tree = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$github$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFileTree"])(repository.owner, repository.name, repository.githubToken ?? undefined);
        const analysis = (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$analyzer$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["analyzeStructure"])(tree);
        const templates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$checklist$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateChecklist"])(parsed.data.role, {
            tree,
            categories: analysis.categories,
            decisions: [],
            importantPRs: repository.pullRequests.filter((pr)=>pr.isImportant).map((pr)=>({
                    number: pr.number,
                    title: pr.title,
                    body: pr.body,
                    state: pr.state,
                    author: pr.author,
                    labels: JSON.parse(pr.labels),
                    mergedAt: pr.mergedAt?.toISOString() ?? null,
                    createdAt: pr.createdAt.toISOString(),
                    importanceReason: [
                        "Persisted as important"
                    ]
                }))
        });
        const checklist = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklist.upsert({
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
        await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklistItem.deleteMany({
            where: {
                checklistId: checklist.id
            }
        });
        if (templates.length > 0) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklistItem.createMany({
                data: templates.map((item)=>({
                        title: item.title,
                        description: item.description,
                        category: item.category,
                        order: item.order,
                        checklistId: checklist.id
                    }))
            });
        }
        const refreshed = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklist.findUnique({
            where: {
                id: checklist.id
            },
            include: {
                items: {
                    orderBy: {
                        order: "asc"
                    }
                }
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            checklist: refreshed
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to generate checklist"
        }, {
            status: 500
        });
    }
}
async function PATCH(request) {
    try {
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["auth"])();
        if (!session?.user?.id) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unauthorized"
        }, {
            status: 401
        });
        const body = await request.json();
        const parsed = patchSchema.safeParse(body);
        if (!parsed.success) return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Invalid payload"
        }, {
            status: 400
        });
        const item = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklistItem.findUnique({
            where: {
                id: parsed.data.itemId
            },
            include: {
                checklist: true
            }
        });
        if (!item || item.checklist.userId !== session.user.id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Item not found"
            }, {
                status: 404
            });
        }
        const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].checklistItem.update({
            where: {
                id: parsed.data.itemId
            },
            data: {
                completed: parsed.data.completed
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            item: updated
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$developer$2d$onboarding$2d$app$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to update checklist item"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4ef26426._.js.map