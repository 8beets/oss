# Contributing to the 8beets showcase

For a typo or broken example, send a pull request directly. For a new section or a large redesign, open an issue first so we can agree on the approach. For vulnerabilities, follow the [security policy](SECURITY.md).

## Run the site

Use the Node.js version in [.nvmrc](.nvmrc). From your fork, create a branch and run the following commands.

```sh
npm ci
npx playwright install chromium
npm run dev
```

Open http://127.0.0.1:8765. Local development works without Cloudflare credentials.

## Update a guide

Edit the project list in [src/main.js](src/main.js). Keep the repository slug stable so existing links still work. Check commands against the upstream README and published release, and link to that release in your pull request. Include an expected result that readers can verify.

When adding a project, update the filter counts in [showcase.spec.js](showcase.spec.js). See the [guide checklist](.agents/skills/update-showcase/SKILL.md) for the full process.

## Submit a change

Stop the development server before testing. Playwright starts its own server on port 8765.

```sh
npm test
npm run build
```

Use [Conventional Commits](https://www.conventionalcommits.org/) for commits and the pull request title. For example, use `docs(feedkit): explain relative URLs` or `fix: restore guide navigation`. The install step sets up a commit hook unless you already have custom hooks.

Target `main`. Describe what you tested and include desktop and mobile screenshots for visual changes. Contributors working from forks can use local screenshots without deploying a preview.

By contributing, you agree to license your work under the [Apache License 2.0](LICENSE).
