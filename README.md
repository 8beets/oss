# 8beets showcase

One codebase builds two sites:

| Site | Shows | Catalog | Mode |
| --- | --- | --- | --- |
| [oss.8beets.com](https://oss.8beets.com) | Libraries, GitHub Actions and apps, and projects 8beets contributes to | `src/sites/oss.js` | default |
| [projects.8beets.com](https://projects.8beets.com) | Apps and games to use | `src/sites/projects.js` | `projects` |

Each catalog also holds its site's texts and colors. Everything else is shared.

## Develop

Use the Node version in .nvmrc. Run `npm ci` and `npm run dev`, then open http://127.0.0.1:8765.
Run `npm run dev -- --mode projects` for the projects site.
See the [guide maintenance skill](.agents/skills/update-showcase/SKILL.md) to update the catalog.

## Versions

The [Update versions](.github/workflows/versions.yml) workflow checks the latest GitHub releases once a day.
When one is new, it updates `src/releases.json`, runs the build and tests, and commits to main, which deploys the site.
Run it from the Actions tab to update right away, or run `node scripts/update-releases.js` locally.
It does not rewrite guides, so review the examples after a breaking release.
GitHub pauses scheduled workflows after 60 days without commits. Enable it again from the Actions tab.

## Verify

Run `npx playwright install chromium` once or set CHROMIUM_PATH to an installed executable.
Run `npm test` to launch the Vite server directly and test both sites at both viewport sizes. Stop any previous server on ports 8765 and 8766 first.
Run `npm run build` to build both sites and `npm run deploy -- --dry-run` to check the upload. Add `--mode projects` for the projects site.

## Delivery

Cloudflare Workers Builds connects this repository to two Workers, one for each site.
The root directory is / and the build command is empty because cf builds with Vite during deployment.

| Worker | main | Other branches |
| --- | --- | --- |
| 8beets-oss | `npx cf deploy` | `npx cf previews deploy` |
| 8beets-projects | `npx cf deploy --mode projects` | `npx cf previews deploy --mode projects` |

GitHub Actions runs separately. It checks the build, Playwright tests, code quality and workflow security.
Pull requests also check Conventional Commits and titles. Use a branch for review before merging to main.
For rollback, select the previous version under the Worker's Deployments tab and revert the change in Git.

## Contributing and security

See [Contributing](CONTRIBUTING.md) to submit a guide or fix. Follow the [security policy](SECURITY.md) to report vulnerabilities privately.

## License

[Apache License 2.0](LICENSE)
