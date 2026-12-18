# Skripta

**Full-Stack University Student Forum & Academic Knowledge Platform (Next.js 16 · React 19 · TypeScript · Supabase · PostgreSQL)**

[![Live App](https://img.shields.io/badge/Live%20App-Vercel-000000?logo=vercel&logoColor=white)](https://skripta-five.vercel.app)
[![CI](https://github.com/aeldarian1/skripta/actions/workflows/ci.yml/badge.svg)](https://github.com/aeldarian1/skripta/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-047857)](LICENSE)

> **[Open the Live Platform → https://skripta-five.vercel.app](https://skripta-five.vercel.app)**

**Skripta** is a production student community and academic knowledge-sharing platform built for Croatian universities. It organizes scattered study notes, exam prep, and discussions into a structured **University → Faculty → Study Program → Category** forum backed by **Supabase PostgreSQL**, **Row-Level Security (RLS)**, real-time private messaging, and a full **Admin Moderation & Analytics Suite**.

---

## Preview

**Platform Landing & Overview:**

[![Skripta Landing Preview](.github/assets/skripta_home.png)](https://skripta-five.vercel.app)

**Core Student & Community Features:**

[![Skripta Features Overview](.github/assets/skripta_features.png)](https://skripta-five.vercel.app)

---

## Architecture & Security Model

```mermaid
flowchart LR
    U["Browser Client<br/>(Next.js 16 · React 19 · Tailwind CSS v4)"] -->|"Auth + Bot Protection<br/>(Cloudflare Turnstile)"| SA["Next.js Server Actions<br/>& Route Handlers (Zod v4)"]
    U <-->|"WebSockets"| RT["Supabase Realtime<br/>(Private Messaging & Typing)"]
    SA -->|"Scoped User JWT"| PG["Supabase PostgreSQL<br/>(Row-Level Security Policies)"]
    SA --> ST["Supabase Storage<br/>(Attachments & Profile Images)"]
    VC["Vercel Cron Jobs<br/>(/api/cron/refresh-stats · weekly-maintenance)"] --> PG
```

---

## Key Capabilities

- **Structured Academic Forum Hierarchy:** University, faculty, and category routing (`/forum/[university]/[faculty]/category/[slug]`) with full-text search, topic tagging, polls, voting, emoji reactions, and bookmarks.
- **Real-Time Messaging & Notifications:** Direct private messaging with typing indicators, follow/reply/report notification feeds, and email verification / password reset flows.
- **Academic Profiles & Gamification:** Student profiles linked to university/faculty/study program, reputation scoring, leaderboards, and unlockable achievements.
- **Rich Markdown & Safe Rendering:** GitHub-Flavored Markdown authoring (`react-markdown`, `remark-gfm`), syntax-highlighted code blocks, and strict HTML sanitization (`rehype-sanitize`).
- **Admin Moderation & Operations:** Dedicated `/admin` portal for user management, topic/reply/report moderation, category governance, platform analytics, and database health monitoring.
- **Security & Scheduled Maintenance:** Supabase RLS policies, Cloudflare Turnstile bot protection on authentication, and automated Vercel Cron jobs (`/api/cron/refresh-stats`, `/api/cron/weekly-maintenance`) backed by PL/pgSQL functions.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Radix UI, Lucide Icons, Sonner |
| **Backend & Database** | Next.js Server Actions & Route Handlers, Supabase (PostgreSQL, Auth, Storage, Realtime, RLS), PL/pgSQL migrations |
| **Forms & Content** | React Hook Form, Zod v4, `react-markdown`, `remark-gfm`, `rehype-sanitize`, `react-syntax-highlighter` |
| **Security & Ops** | Cloudflare Turnstile, Vercel Analytics, Vercel Speed Insights, Vercel Cron Jobs, GitHub Actions CI |

---

## Quick Start

### Prerequisites
- **Node.js 22+** and **npm**
- **Supabase** project (PostgreSQL + Auth + Storage)

### Local Setup

```bash
# 1. Clone and install dependencies
git clone https://github.com/aeldarian1/skripta.git
cd skripta
npm ci

# 2. Configure environment variables
cp .env.example .env.local
# Populate NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and optional service/turnstile keys

# 3. Apply SQL schema, university/study-program data & migrations in Supabase SQL Editor:
#    a) supabase/schema.sql                 (base tables, enums & RLS foundation)
#    b) supabase/universities.sql           (Croatian universities & faculties)
#    c) supabase/APPLY_STUDY_PROGRAMS.sql   (study_programs table & seed data)
#    d) supabase/migrations/*.sql           (reputation, messages, moderation, notifications & indexes)
#    e) supabase/storage-policies-fixed.sql & supabase/setup_cron_jobs.sql

# 4. Run development server
npm run dev
```

Open `http://localhost:3000`.

### Verification

```bash
# TypeScript static type-check
npm run type-check

# Production Next.js build
npm run build
```

---

## Repository Structure

```text
skripta/
├── app/
│   ├── forum/             # University/faculty/category/topic routes, search, polls, leaderboard & server actions
│   ├── admin/             # Moderation dashboard (users, topics, replies, reports, analytics, monitoring)
│   ├── auth/              # Login, registration, email verification & password recovery
│   ├── messages/          # Private messaging with real-time indicators
│   ├── notifications/     # User notification center
│   └── api/               # Cron maintenance, health checks & validation route handlers
├── components/            # Modular UI, auth, branding, forum & moderation components
├── hooks/                 # Custom React hooks
├── lib/                   # Supabase clients, validation helpers & shared utilities
├── supabase/              # PostgreSQL schema, universities/study programs SQL & ordered migrations/
├── scripts/               # Study program seeding & schema verification scripts
├── types/                 # Shared TypeScript definitions
├── vercel.json            # Scheduled production cron jobs
└── .github/workflows/     # GitHub Actions CI (Node 22 LTS: type-check + Next.js build)
```

---

## License

MIT — see [LICENSE](LICENSE).
