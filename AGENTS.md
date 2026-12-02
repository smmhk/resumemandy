# AGENTS.md — resumemandy

## Project Overview

- Maintain the existing `resumemandy` GitHub repository as the source of truth for an independently managed resume and portfolio website.
- The original site was created in Lovable. The user reports disconnecting the project from GitHub; do not reconnect Lovable or create a replacement repository without approval.
- Preserve the original Lovable project and verified baseline history. Do not delete, recreate, or move baseline or release tags without approval.
- The application is a React/Vite SPA with static TypeScript portfolio data. The 2026-12-02 initial analysis found no application DB, authentication, API backend, or required app environment variables. Recheck if the architecture changes.
- Vercel is the planned independent hosting target; production deployment is not assumed complete.

## Development Environment

- Use React, TypeScript, Vite, React SWC, Tailwind CSS, and the existing UI conventions. Do not upgrade or replace the stack without approval.
- Use npm as the standard package manager. Keep `package.json` and `package-lock.json` synchronized; use `npm ci` for clean installations. Check for remaining Bun-dependent workflows before removing `bun.lockb`.
- Do not introduce Lovable-specific runtime or development dependencies. Verify references before removing existing plugins or configuration; preserve ordinary Vite HMR, aliases, and styling.

## Architecture

| Path | Responsibility |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | Application entry, providers, routing |
| `src/pages/` | Home, StyleGuide, NotFound |
| `src/components/sections/`, `src/components/timeline/` | Resume and portfolio sections |
| `src/components/` | Shared UI, galleries, navigation and layout |
| `src/data/portfolio-data.ts`, `src/types/portfolio.ts` | Static portfolio content and types |
| `public/images/` | Local website image assets |
| `src/assets/` | Legacy asset pointers, if still present |
| `tests/` | Existing portfolio data checks |

## Functional and Asset Invariants

- Use the same ProjectsSection renderer for featured and other projects, selected through its featuredOnly prop, to preserve consistent project content and links without duplication.
- Keep optional initial thumbnail limits in ImageGallery while retaining all images in its lightbox, so collapsed galleries preserve full navigation.
- Preserve the current website design, content, navigation, gallery behavior, theme behavior, and responsive layouts unless the user requests changes.
- Maintain website image assets under `public/images/` and use root-relative `/images/...` paths for the planned root-domain deployment. Check real files and exact filename casing.
- The user reported converting image references to local paths. The original analysis inventoried 53 references including 50 Entrepreneurship slides. Slides 4–50 were intentionally skipped during manual download, not established as lost. Reconcile the current inventory before claiming completion; do not generate replacements or silently remove gallery content. Verify any remaining missing assets before production release or record an explicit user-approved exception.
- Do not delete legacy Lovable asset pointers or historical documentation until current references and rollback requirements have been checked.
- Do not add a database or external runtime service merely to replace Lovable; first establish a real need.

## Commands and Validation

| Purpose | Command |
| --- | --- |
| Clean installation | `npm ci` |
| Local development | `npm run dev` |
| Application type check | `npx --no-install tsc --noEmit -p tsconfig.app.json` |
| Vite / Node type check | `npx --no-install tsc --noEmit -p tsconfig.node.json` |
| Lint | `npm run lint` |
| Production build | `npm run build` |
| Local build preview | `npm run preview` |

- Verify current scripts and installed tools before running commands. The initial analysis reported TypeScript checks passing, ESLint 5 errors and 9 warnings, and a test import-resolution failure with no npm test script. These are historical baseline results, not claims about the current working tree. Use the verified test command once the test runner is configured.
- Check profile and project images, gallery ordering, initial thumbnail limits, full lightbox navigation, keyboard interaction, theme, mobile layout, and external links as relevant to the change.
- Verify standard HMR after removing Lovable plugins and clean installation after lockfile changes.
- For Vercel, verify the Vite preset, `dist` output, supported Node version, and SPA fallback for direct `/style-guide` navigation. Ensure actual static assets are served correctly rather than hidden by an HTML fallback.
- Update canonical, OG, Twitter, and JSON-LD URLs to the approved production domain when ready; do not assume the domain is already assigned.

## Git and Release Workflow

- Use `main` as the stable production branch. The agreed migration branch name is `migration/lovable-exit`; verify whether it exists before assuming the current branch.
- Use short-lived task branches after migration. Do not introduce a permanent `develop` branch for this project.
- Before editing, inspect branch, status, and relevant diffs. If the current branch is `main` or unrelated to the task, notify the user and wait for an appropriate branch selection before editing.
- The user manages branch changes, staging, commits, pushes, pull requests, merges, tags, and deployment; do not perform these actions without explicit approval.
- Review local validation and Vercel Preview evidence before merging to `main` or publishing production. Preserve the original Lovable site until the replacement has been accepted.

## Documentation

- Preserve existing `README.md`, `SPECIFICATION.md`, `roadmap.md`, and historical migration documentation when relevant; verify current paths before relying on them.
- Use the initial `PROJECT_ANALYSIS.md` and subsequent migration reports as historical evidence, not as substitutes for inspecting the latest source.
- For handoff, summarize changed files, validation commands and results, remaining assets or issues, and next steps. Report in Korean unless the user requests otherwise.
- Follow the global AI collaboration, Git, security, and validation rules. Keep changes small and preserve existing user modifications; never expose secrets or private configuration values.
