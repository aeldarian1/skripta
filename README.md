# Skripta

Student community platform for university collaboration across Croatia.

Built as a full-stack web application with Next.js App Router and Supabase, focused on structured academic discussions, private messaging, moderation, and community engagement.

## Why This Project

Skripta solves a common student pain point: useful information is scattered across chats and social networks. This platform centralizes student knowledge into searchable, faculty-organized discussions with clear moderation and profile-based identity.

## Core Capabilities

- Faculty-based forum structure (universities, faculties, categories)
- Topic and reply workflows with voting, reactions, and bookmarks
- Private messaging and notification system
- Profile system with academic context and gamification
- Admin tools for moderation and analytics
- Responsive UI with light/dark theme support
- Markdown authoring and rich content interactions

## Tech Stack

- Frontend: Next.js 16, React 19, TypeScript
- Backend: Supabase (PostgreSQL, Auth, Storage, RLS)
- Styling: Tailwind CSS v4, Radix UI, shadcn-style component patterns
- Validation and forms: Zod, React Hook Form
- Content: react-markdown, remark-gfm, rehype-sanitize
- Deployment target: Vercel

## Repository Structure

- app: Next.js App Router pages, layouts, route handlers
- components: reusable UI and feature components
- lib: shared business logic, services, and utilities
- hooks: reusable React hooks
- supabase: SQL schema, migrations, and maintenance scripts
- scripts: automation and verification scripts
- types: TypeScript type definitions

## Local Setup

1. Install dependencies.

```bash
npm install
```

2. Create environment file.

```bash
cp .env.example .env.local
```

3. Set required variables in .env.local.

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

4. Apply database SQL from supabase directory.

5. Start development server.

```bash
npm run dev
```

## Quality and Engineering Standards

- Type-safe codebase with TypeScript
- Linting and formatting workflow in place
- Modular feature organization
- Production build validated

## Documentation Index

- SPECS.md
- FEATURE_IMPLEMENTATION.md
- IMPLEMENTATION_SUMMARY.md
- ROUTING_SPECS.md
- AUTOMATION_COMPLETE.md
- PROJECT_ONE_PAGER.md

## Current Status

Active and maintained. Core product functionality is implemented and documented, with focus on performance, reliability, and maintainability.
