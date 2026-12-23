# Working on the showcase

Use Node from .nvmrc and npm ci. This installs the commit hook unless a custom hook already exists.
Use Conventional Commits for non-merge commits and squash titles. Never bypass the hook.
Examples include `feat(guides): add an OPML example` and `fix: restore guide navigation`.
Other accepted types include build, chore, ci, docs, perf, refactor, revert, style and test.

Follow .agents/skills/update-showcase/SKILL.md for catalog changes.
Run npm test and npm run build before pushing. Keep GitHub Actions pinned to full commit SHAs.
Cloudflare Workers Builds handles deployments. Keep production credentials out of GitHub.
