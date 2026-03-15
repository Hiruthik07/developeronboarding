# DevOnboard

DevOnboard is a production-ready full-stack developer onboarding platform built with Next.js App Router. It connects to GitHub repositories, analyzes architecture, highlights important pull requests, and generates role-specific onboarding checklists.

## Tech Stack

- Next.js 14 (App Router, server components, route handlers)
- TypeScript (strict mode)
- Tailwind CSS
- Prisma ORM + SQLite
- NextAuth.js v4 (GitHub OAuth + credentials)
- GitHub REST API (fetch)
- React Flow (`@xyflow/react`)
- Zod validation
- Lucide React icons
- shadcn-style UI primitives (Button, Card, Badge, Input, Select, Progress, Tabs, Tooltip, Dialog, Sheet, Separator, Avatar, ScrollArea)

## Prerequisites

- Node.js 18+
- Git

## Installation

1. Clone and enter project:
   - `git clone <your-repo-url>`
   - `cd developer-onboarding-app`
2. Install dependencies:
   - `npm install`
3. Configure environment:
   - `cp .env.example .env`
   - Fill in all required values
4. Prepare database:
   - `npx prisma generate`
   - `npx prisma db push`
   - `npx prisma db seed` (optional, loads demo data)
5. Start development server:
   - `npm run dev`

## GitHub OAuth Setup

1. Go to GitHub **Settings → Developer settings → OAuth Apps**.
2. Create a new OAuth app.
3. Set:
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Copy the Client ID and Client Secret into `.env` as:
   - `GITHUB_ID`
   - `GITHUB_SECRET`
5. Set `NEXTAUTH_SECRET` and `NEXTAUTH_URL`.

## Features

- Secure authentication with credentials and GitHub OAuth
- Repository connection and metadata sync
- Codebase map visualization with category clusters
- PR insights with important-change detection
- Rule-based module summaries and architectural decisions
- Role-based onboarding checklists with progress tracking
- Protected dashboard pages with recent activity and quick actions

## Folder Structure

```text
developer-onboarding-app/
├── app/
├── components/
├── lib/
├── prisma/
├── types/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── .env.example
```

## Demo Credentials

After running seed:
- Email: `demo@devonboard.com`
- Password: `demo123`
