# resumemandy

A résumé and portfolio website built as a static React SPA. GitHub is the source of truth for independent development. The [live site](https://resumemandy.vercel.app/) is online. The security and SEO changes for v1.0.0 are prepared locally and still need an approved Vercel Preview and Production release.

## Stack

| Area | Verified version |
| --- | --- |
| Runtime and package manager | Node.js 24.x required. Node.js 24.16.0 and npm 11.13.0 used for local validation |
| UI and routing | React / React DOM 18.3.1, React Router 7.18.7, shadcn/ui components |
| Build and styling | Vite 6.4.6, React SWC plugin 3.11.0, Tailwind CSS and Tailwind Vite plugin 4.1.15 |
| Language and lint | TypeScript 5.8.3, ESLint 9.32.0, typescript-eslint 8.74.0 |

## Local development

Clone the repository with your GitHub access, then run these commands in the project directory. Use npm and review `package.json` and `package-lock.json` together for dependency changes.

```sh
node --version
npm --version
npm ci
npm run dev -- --host 127.0.0.1
```

Open `http://localhost:8080` for Vite HMR. The application currently requires no environment variables. Keep local environment files and Vercel link data out of Git.

## Validation

```sh
npm exec -- tsc --noEmit -p tsconfig.app.json
npm exec -- tsc --noEmit -p tsconfig.node.json
npm run lint
npm test
npm run build
npm audit
npm audit --omit=dev
git diff --check
npm run preview -- --host 127.0.0.1
```

`npm test` uses Node.js 24's built-in test runner and TypeScript support. The production build is written to `dist/`. Phase 8A uses an isolated `npm ci --ignore-scripts` for local release verification. Review the default install behavior and lifecycle-script warnings in the approved Vercel Preview.

## Git and Vercel

- Keep `main` as the stable production branch. Release preparation is on `migration/lovable-exit`. Use short-lived task branches for follow-up work.
- Review the approved migration SHA in Preview before merging the PR into `main`. Connect GitHub to Vercel only after approval and after verifying that `main` contains the independent version. Confirm the target and SHA before assigning the Production domain.
- Vercel uses the Vite preset, Node.js 24.x, `npm ci`, `npm run build`, and `dist`. Exercise direct `/style-guide` navigation, refresh, React NotFound, and static asset HTTP 404s on Preview. Record Production smoke checks before tagging v1.0.0.

## Assets and repository history

Store website images in `public/images/` and reference them with root-relative `/images/…` paths. The 53 website images include Entrepreneurship slides 1–50. Preserve gallery ordering, the initial three thumbnails, and the full lightbox sequence.

`.lovable/` and legacy `src/assets/**/*.asset.json` pointers are retained as migration records. The `tailwind-plus` folder, when available, contains design references. See [AGENTS.md](AGENTS.md) for repository rules.

## Reports

- [Initial assessment](PROJECT_ANALYSIS.md) · [Migration](docs/PHASE_02_MIGRATION_REPORT.md) · [Code quality](docs/PHASE_05_CODE_QUALITY_REPORT.md)
- [Dependency analysis](docs/PHASE_06_DEPENDENCY_ANALYSIS.md) · [Dependency cleanup](docs/PHASE_06A_DEPENDENCY_CLEANUP_REPORT.md) · [CSS dependency cleanup](docs/PHASE_06B_CSS_DEPENDENCY_CLEANUP_REPORT.md)
- [Deployment preparation](docs/PHASE_07A_DEPLOYMENT_PREPARATION_REPORT.md) · [Vercel deployment guide](docs/DEPLOYMENT_GUIDE.md)
- [Security audit](docs/PHASE_07C_SECURITY_AUDIT_REPORT.md) · [Remediation](docs/PHASE_07D_SECURITY_REMEDIATION_REPORT.md) · [Major security upgrades](docs/PHASE_07E_MAJOR_SECURITY_UPGRADE_REPORT.md)
- [Release preparation and current deployment checklist](docs/PHASE_08A_RELEASE_PREPARATION_REPORT.md) · [Changelog](CHANGELOG.md)

## Known limitations and backlog

- ESLint reports eight existing Fast Refresh warnings. The unit test covers one portfolio data assertion. Review the warnings and expand regression coverage in separate tasks.
- Confirm the default Vercel install, earlier install-script and `cache-dir` warnings, real-device mobile behavior, and the public image content before promotion.
- Revisit dependency and Vite support status regularly. A dedicated social sharing image and a sitemap can be considered when the site has approved sharing artwork or more independently indexed pages.
