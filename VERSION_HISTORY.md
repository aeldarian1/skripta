# Version History — Skripta (Student Forum)

This document tracks chronological changes to the Skripta project (previously "Student Forum") using semantic versioning (MAJOR.MINOR.PATCH).

**Project:** Skripta (Student Forum)
**Team:** trikostura-jpavic-mlistes-djsartori
**Stack:** Next.js, TypeScript, Supabase, Tailwind CSS

---

## v2.8.0 — PWA Support (BETA) (2026-01-29)

**Release date:** 2026-01-29

### Added

- PWA support (beta): installable app experience for desktop and mobile
  - Service worker powered by Workbox for caching strategies
  - Offline access to cached assets
  - App manifest with icons and shortcuts
  - Install UI (install button visible to admins)
- `next-pwa` integration for automatic service worker generation
- Caching strategies:
  - NetworkFirst for Supabase API calls (TTL: 24h)
  - CacheFirst for images (TTL: 30 days)
  - CacheFirst for Google Fonts (TTL: 1 year)
- Platform-specific install guidance (iOS/Android) via toast notifications
- App icons (192x192, 512x512) with Croatian-inspired design

### Changed

- `manifest.json` updated with correct icon paths
- `layout.tsx` now includes manifest link

### Notes

- BETA feature — install flow is currently experimental
- Service worker is not generated in development mode
- HTTPS required for production PWA features

---

## v2.7.0 — Dependency upgrades & Tailwind CSS v4 (2026-01-28)

**Release date:** 2026-01-28

### Added

- ES Modules support (`type: "module"`)
- Turbopack for faster development builds
- Optimized imports and tree-shaking for 15+ packages
- Parallelized queries with `Promise.all()` to reduce page load times

### Changed

- Next.js → 16.1.6
- React → 19.2.4
- Tailwind CSS → 4.1.18 (migrated from v3)
  - CSS-first config (`@import "tailwindcss"`)
  - PostCSS plugin moved to `@tailwindcss/postcss`
  - Deprecated autoprefixer removed (built into v4)
  - Class name updates to canonical names
- `@supabase/supabase-js` → 2.93.2
- `next.config.js` converted to `next.config.mjs` (ESM)

### Fixed

- TypeScript issues related to missing React imports in UI components
- ES module compatibility (e.g. \_\_dirname polyfills)
- Tailwind v4 deprecation warnings

---

## v0.1.0 — Initial project specification (2025-11-05)

**Release date:** 2025-11-05

### Added

- Initial project specification and requirements

---

## v1.0.0 — Core forum implementation (2025-12-04)

**Release date:** 2025-12-04

### Added

- Core Student Forum implementation
  - Next.js frontend, Supabase backend and auth, TypeScript, Tailwind CSS
- Core features: topic creation, replies, authentication, profiles, categories
- Markdown support, admin moderation panel, profile editing, notifications

### Changed

- README updated with project details

---

## v1.1.0 — Attachments & UI improvements (2025-12-05)

**Release date:** 2025-12-05

### Added

- File attachment support for topics and replies
- Improved media upload handling
- UI enhancements and profile customization

### Fixed

- TypeScript annotations across the codebase
- Supabase client initialization issues
- Storage rules for attachments
- Pre-rendering issues on forum pages

---

## v1.2.0 — Mobile optimization & branding (2025-12-06)

**Release date:** 2025-12-06

### Added

- Full responsive design for mobile
- Profile images and branding scripts (rename to Skripta)
- Custom logo and favicon, dark mode toggle, theme selector
- Security middleware and input sanitization

### Changed

- Home page redesign and Skripta branding
- Admin UI localized to Croatian
- Mobile optimizations for admin and profile pages

### Fixed

- Layout issues on profile pages
- Avatar upload/display problems
- ThemeProvider type imports and avatar removal

---

## v1.3.0 — Advanced features (2025-12-07)

**Release date:** 2025-12-07

### Added

- Advanced search capabilities
- Reputation system, editing for topics & replies
- Trending topics, content filters, pagination
- Warnings and user timeouts, private messages, following system
- Bookmarks, reporting, admin bans, solution marking, mentions

### Changed

- Notifications improved with real-time updates
- Mobile experience improved, redundant UI elements removed

### Fixed

- Dark mode visibility issues and avatar rendering in mobile menu
- Text overflow and ambiguous reputation column references
- Redirect issues after profile edits and other bug fixes

---

## v2.0.0 — Password reset & email system (2025-12-07)

**Release date:** 2025-12-07

### Added

- Full password reset flow with secure email links
- Email verification flow and auth callback handlers
- PKCE support for authentication flows and branded email templates
- Base64 embedded logo for email compatibility
- Accessibility improvements

### Changed

- Moved from Resend to Nodemailer with Gmail SMTP
- Renamed sender from "Student Forum" to "Skripta"

### Fixed

- PKCE-compatible reset flow, RLS rules for token ops
- Serverless email transporter initialization and trailing slash redirects

---

## v2.1.0 — Performance & analytics (2025-12-08)

**Release date:** 2025-12-08

### Added

- Vercel Analytics and Speed Insights integration
- Unique per-user/session view tracking
- Breadcrumb navigation and visual feedback elements
- Advanced search UX and improved topic page visuals

### Changed

- Major UI improvements and auth refactor
- DB query optimizations (3–5x faster) and parallelized queries

### Fixed

- 404 errors and cookie handling in server components
- Metadata generation bugs and slow page loads

---

## v2.2.0 — Gamification system (2025-12-11)

**Release date:** 2025-12-11

### Added

- Full gamification system: achievements, leaderboards, activity tracking
- Auto-check achievements on profile visit and dashboard stats

### Changed

- Split client/server achievement logic for performance

### Fixed

- TypeScript issues and query optimizations (60–85% improvements)

---

## v2.3.0 — Content moderation & refinements (2025-12-12)

**Release date:** 2025-12-12

### Added

- Comprehensive content moderation: spam detection, rate limiting, filtering
- Polls, reactions, admin alerting, error boundaries, client-side filters

### Changed

- Moderation content localized to Croatian
- Auth action optimizations and TypeScript improvements

### Fixed

- Linter and TypeScript fixes for polls and reactions
- Server-side import issues and RLS-blocked operations

---

## v2.4.0 — AI Assistant (2025-12-12)

**Release date:** 2025-12-12

### Added

- Learning assistant powered by Google Gemini (trial tier)
- Auto-thread titling, conversation management, delete conversations
- Floating assistant button and typing indicators in messages

### Changed

- Switched from Claude 3.5 Sonnets to Google Gemini for cost reasons

### Fixed

- API compatibility, floating button UX, and console noise

### Removed

- AI Assistant functionality (fully removed after testing)

---

## v2.5.0 — Registration & auth polish (2025-12-13)

**Release date:** 2025-12-13

### Added

- Real-time email availability checks during signup
- Username character counter and consistent placeholders
- Terms of Service and Privacy Policy pages
- Testimonial slider and enforced email verification

### Changed

- Improved registration flow, session handling, and UX

### Fixed

- Turnstile site key handling and form preservation

### Removed

- Turnstile captcha UI and server verification

---

## v2.5.1 — Dependency lockfile update (2025-12-13)

**Release date:** 2025-12-13

### Changed

- Updated `package-lock.json` to include required dependencies for first-time install

### Fixed

- Dependency issues during initial `npm install`
- Conflicts in `package-lock.json`

---

## v2.6.0 — Hierarchical forum structure (2025-12-21)

**Release date:** 2025-12-21

### Added

- Hierarchical forum structure with universities and faculties:
  - 4 universities: Zagreb, Split, Rijeka, Osijek
  - 12 faculties (3 per university)
  - 72 categories (6 per faculty): General, Questions, Study, Career, Technology, Off-topic
- Navigation flows for university → faculty → category
- Profile academic fields with cascading dropdowns (university → faculty)
- Database migrations: `universities.sql`, `categories-per-faculty.sql`, `add-profile-university-faculty.sql`
- Updated testimonials on the homepage to reflect real faculties

### Changed

- Forum routing updated (`/forum` → `/forum/select-university`, new URL format `/forum/[university]/[faculty]/...`)
- Removed global "New Topic" button; topics are created within faculty context
- Profile edit form now uses cascading dropdowns for academic fields
- README and database setup instructions updated with new migrations

### Fixed

- Profile academic data display and TypeScript types for extended profile fields

### Removed

- Admin category management (categories are now permanent and generated automatically)

---

## v2.6.1 — Bot users for testing (2025-12-23)

**Release date:** 2025-12-23

### Added

- SQL scripts to generate bot users and content:
  - `create_bots_with_content.sql` (creates 60 bots with content)
  - `create_bot_users.sql`, `create_bot_content.sql`, `delete_bot_users.sql`
- Automated content generation (topics, replies, votes) and localized names/content

### Changed

- README updated with optional bot-creation step

### Fixed

- Placeholder substitution and generation issues in bot content

---

## v2.6.2 — Reporting & Notifications (2025-12-26)

**Release date:** 2025-12-26

### Added

- Complete reporting and moderation workflows:
  - Admin reports dashboard (`/admin/reports`), admin alerts for reports
  - Notification types for warns, bans, and timeouts
  - Service-role client to bypass RLS for admin notifications
- Timeout and ban enforcement checks before content creation
- Breadcrumb context preservation and preselected category on "New Topic"
- DB migrations for notification enum and trigger fixes

### Changed

- Notification fetching pattern and icon for 'report' type
- Admin action notification structure standardized (`title` + `message`)

### Fixed

- Empty notifications page despite existing notifications
- RLS blocking admin notifications (now using service role)
- Foreign key join issues and enum updates for `notification_type`
- Persistent "mark all read" and other notification bugs

---

## v2.6.3 — Documentation & Developer Experience (2026-01-01)

**Release date:** 2026-01-01

### Added

- `scripts/tsconfig.json` for improved TypeScript support in scripts
  - Node.js types, CommonJS support for scripts
- `ROUTING_SPECS.md` documenting Next.js routing, Server vs Client components, and examples
- Extensive inline comments across admin TypeScript files and components (35 files documented)

### Changed

- Improved code readability and IDE support via TypeScript config

### Fixed

- TypeScript errors in scripts folder caused by missing Node types

---

## Summary Statistics

- **Total commits:** 261+
- **Development period:** 2025-11-05 → 2026-01-01 (≈57 days)
- **Major releases:** 3
- **Minor releases:** 11
- **Patch releases:** 4
- **Primary stack:** Next.js, TypeScript, Supabase, Tailwind CSS
- **Key features:** Hierarchical forum, gamification, content moderation, mobile-first design

---

## Key Milestones

| Date       | Version | Milestone                    |
| ---------- | ------- | ---------------------------- |
| 2025-11-05 | v0.1.0  | Project specification        |
| 2025-12-03 | v1.0.0  | Core forum implementation    |
| 2025-12-06 | v1.2.0  | Rebranded to "Skripta"       |
| 2025-12-07 | v2.0.0  | Full authentication system   |
| 2025-12-11 | v2.2.0  | Gamification launched        |
| 2025-12-12 | v2.4.0  | AI assistant (later removed) |
| 2025-12-13 | v2.5.1  | Registration improvements    |
| 2025-12-21 | v2.6.0  | Hierarchical forum release   |
| 2025-12-23 | v2.6.1  | Bot users for testing        |
| 2025-12-26 | v2.6.2  | Reporting and notifications  |
| 2026-01-01 | v2.6.3  | Documentation & developer DX |

---

## Versioning Guidelines

This project follows [Semantic Versioning](https://semver.org/):

- **MAJOR** (X.0.0): incompatible API or architecture changes
- **MINOR** (0.X.0): new backwards-compatible features
- **PATCH** (0.0.X): bug fixes and minor backward-compatible improvements

---

_Last updated: 2026-01-01_
