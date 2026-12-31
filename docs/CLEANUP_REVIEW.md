# Repository cleanup checkpoint

Branch: `feature/website-redesign`. The cleanup was reviewed locally before implementation and is kept in a separate commit when publishing the approved work.

This cleanup was completed and verified before homepage implementation.

## Scope

- Removed 882 generated files under `node_modules` from Git tracking; the local dependency installation remains available and ignored. These deletions were prepared with `git rm --cached`, separately from application changes.
- Added `.gitignore` for dependencies, build outputs, local environment files, and test reports.
- Added `.nvmrc` for the validated Node 24.22.3 runtime and a Node 24 engine constraint.
- Corrected package repository, issues and homepage metadata; marked the app private and aligned it with ES modules.
- Added missing React type declarations and configured TypeScript for Vite bundler resolution and CSS imports through `vite/client`.
- Added a typecheck command; production builds now type-check before bundling.

## Evidence

A fresh `npm ci`, `npm run typecheck`, and `npm run build` all passed before adding routing, icons, browser tests, or the homepage.

For this review session, the dependency-removal file list and the pre-homepage cleanup patch were saved outside the checkout:

- `/workspace/review/01-untracked-dependencies.txt`
- `/workspace/review/01-repository-cleanup.patch`

The patch covers package/lockfile and TypeScript changes; `.gitignore` and `.nvmrc` are also part of the cleanup. The final package and lockfile additionally include the approved foundation dependencies: React Router, Lucide, and Playwright.

Useful review commands:

```sh
git diff --cached --stat
git diff HEAD -- package.json package-lock.json tsconfig.json
cat .gitignore .nvmrc
```

No history rewrite or branch deletion was performed. The owner subsequently approved committing and pushing the feature branch. No PR, merge or deployment is included in that authorization.
