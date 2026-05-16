# Routing & Architecture Specification

This document defines how routing is structured in Skripta and how route behavior aligns with Next.js App Router architecture.

---

## 1) Routing Approach

Skripta uses **Next.js App Router** with file-system routing.

### Primary route domains

- `/` and informational pages
- `/auth/*` for authentication flows
- `/forum/*` for discovery, topics, user profiles, and posting
- `/admin/*` for moderation and platform management
- `/messages` and `/notifications` for user communication
- `/api/*` for scheduled tasks and internal endpoints

---

## 2) Route Composition Rules

### `page.tsx`

Defines the route content and data entry point.

### `layout.tsx`

Provides shared wrappers, navigation shells, and role-aware structure.

### `loading.tsx`

Provides route-level loading fallbacks.

### `error.tsx`

Provides localized route error boundaries.

### `actions.ts`

Houses server actions for route-scoped mutations.

---

## 3) Rendering Strategy by Route Type

### Public content routes

- Primarily server-rendered for fast first paint and SEO
- Cached/revalidated where data staleness tolerance is acceptable

### Interactive routes

- Client components for inputs, live updates, and local state
- Server actions for validated writes

### Admin routes

- Server-side authentication and role checks at route boundaries
- No client-trusted privilege logic

---

## 4) Dynamic Routing

Dynamic segments are used for forum entities:

- topic by slug
- user profile by username
- university/faculty scoped views

Slug-based URLs improve readability, discoverability, and link sharing.

---

## 5) Navigation and UX Contracts

- Use `next/link` for declarative navigation.
- Use server redirects for secure flow control (auth/role gates).
- Keep route transitions predictable and state-safe.

---

## 6) Security Expectations in Routing

- Auth-protected routes fail closed.
- Admin routes enforce role checks before rendering children.
- Sensitive data fetches are server-side by default.

---

## 7) Performance Considerations

- Keep route bundles focused by splitting interactive components.
- Prefer server components for data-heavy pages.
- Use targeted revalidation rather than global cache invalidation.

---

## 8) Practical Guidance for New Routes

When adding a new route:

1. Define whether it is public, authenticated, or admin-only.
2. Decide server vs client component boundaries early.
3. Add server actions for writes; avoid client-only privileged mutations.
4. Add loading and error states for non-trivial data fetching.
5. Validate SEO and caching strategy for discoverable pages.

---

## Summary

Skripta’s routing structure is intentionally aligned with modern Next.js full-stack patterns: secure server-gated paths, scalable dynamic routing, and clear separation between data-rendering and interactive client behavior.
