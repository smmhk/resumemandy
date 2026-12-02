# resumemandy

A portfolio and résumé website. GitHub is the single source of truth. The site uses React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Local development

Install Node.js and npm. Phase 2 was validated with Node.js 24.16.0 and npm 11.13.0. Use npm for dependency changes and review `package.json` and `package-lock.json` together.

```sh
git clone https://github.com/smmhk/resumemandy.git
cd resumemandy
npm ci
npm run dev
```

Open `http://localhost:8080`. Vite provides hot module replacement. For a dev server bound to loopback only, use `npm run dev -- --host 127.0.0.1`.

## Validation

```sh
npm exec -- tsc --noEmit -p tsconfig.app.json
npm exec -- tsc --noEmit -p tsconfig.node.json
npm run lint
npm test
npm run build
npm run preview
```

`npm test` uses Node.js 24's built-in test runner and TypeScript support. `npm run build` writes production files to `dist/`. See [the Phase 2 migration report](docs/PHASE_02_MIGRATION_REPORT.md) for the baseline and [the Phase 5 code quality report](docs/PHASE_05_CODE_QUALITY_REPORT.md) for the updated validation results.

## Assets and repository history

Store website images in `public/images/` and use root-relative `/images/…` URLs. Keep Entrepreneurship slides numbered 1–50. The initial three thumbnails and full lightbox sequence are part of the existing user experience.

`.lovable/` and the legacy `src/assets/**/*.asset.json` pointers are retained as migration records. See [AGENTS.md](AGENTS.md) for development guidance. Hosting changes and deployment require explicit approval.

## `tailwind-plus` folder

The `tailwind-plus` folder contains Tailwind components and themes to be used as inspiration for the project. Do not remove the folder unless specifically asked.
