# Skripta Technical Specification

**Project:** Skripta (Student Community Forum)  
**Version:** 2.8.x  
**Last Updated:** May 2026

---

## 1) Overview

Skripta is a full-stack student platform built with Next.js App Router and Supabase. It supports faculty-based discussions, private messaging, notifications, moderation workflows, and administrative analytics.

The architecture is designed for:

- strong developer velocity (TypeScript + Server Actions),
- secure data access (RLS + server-side auth checks),
- scalable read performance (caching, materialized views, query/index optimization),
- responsive UX (real-time updates and optimistic client interactions).

---

## 2) Core Stack

### Frontend & Runtime

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4 + PostCSS
- shadcn/ui + Radix primitives

### Backend & Data

- Supabase (PostgreSQL, Auth, Realtime, Storage)
- `@supabase/supabase-js` + `@supabase/ssr`
- Server Actions for mutations and privileged operations

### Content & Forms

- `react-hook-form` + Zod
- `react-markdown`, `remark-gfm`, `rehype-sanitize`

### Monitoring & Quality

- Vercel Analytics + Speed Insights
- ESLint + Prettier
- Optional automation via Vercel Cron + `pg_cron`

---

## 3) Application Architecture

### Routing model

The project uses App Router with route groups for:

- authentication (`/auth/*`),
- forum flows (`/forum/*`),
- admin panel (`/admin/*`),
- messaging and notifications.

### Rendering strategy

- **Server Components (default):** data fetch + initial render.
- **Client Components:** interactive UI (forms, toggles, real-time UX).
- **Server Actions:** validated writes and role-protected mutations.
- **Revalidation/ISR:** selected pages use timed cache refresh.

### Data flow

1. Server components fetch initial data with server Supabase client.
2. Client components subscribe to updates (where needed).
3. Mutations run through server actions.
4. UI uses optimistic state where appropriate.

---

## 4) Security Model

### Authentication

- Supabase Auth is the source of identity.
- Admin routes are server-protected before rendering.

### Authorization

- RLS policies enforce row-level access boundaries.
- Admin operations are validated server-side, never client-trusted.

### Input and content safety

- User inputs are validated with Zod and sanitization helpers.
- Markdown rendering is sanitized to reduce XSS risk.

---

## 5) Primary Domain Model (High Level)

Core entities include:

- `profiles`
- `universities`, `faculties`, `categories`
- `topics`, `replies`, `votes`
- `notifications`, `messages` and conversation data
- feature tables for reactions, polls, typing indicators

All critical read paths are indexed and optimized for forum-scale querying (topic lists, category feeds, profile lookups, activity summaries).

---

## 6) Performance Principles

- Use server rendering for first paint and SEO-critical pages.
- Keep query count low (parallelized queries + RPC helpers).
- Use indexed filters for hot paths.
- Use materialized/cached aggregate data where useful.
- Apply automatic maintenance (vacuum/refresh/cleanup patterns).

---

## 7) Operational Setup

### Environments

- Local development: `.env.local`
- Production: Vercel environment variables + Supabase project secrets

### Automation options

- Vercel Cron routes for periodic tasks.
- `pg_cron` jobs for database-native scheduling.
- Admin monitoring page for live checks and maintenance visibility.

---

## 8) Build, Quality, and Release

### Standard checks

```bash
npm run lint
npm run build
```

### Release guidance

- Keep migration scripts atomic and reversible where possible.
- Validate RLS changes in staging before production rollout.
- Track performance impact after each schema/query change.

---

## 9) Summary

Skripta is a production-grade academic community platform with a modern SSR architecture, secure server-driven writes, and practical performance optimizations. It is structured to support both product growth and maintainable engineering workflows.
