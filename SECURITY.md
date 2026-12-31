# Security policy

This policy covers the current production versions of [oss.8beets.com](https://oss.8beets.com) and [projects.8beets.com](https://projects.8beets.com), their source and its deployment workflows. For a vulnerability in a featured library or action, follow that project's security policy.

## Report a vulnerability

Use [Report a vulnerability](https://github.com/8beets/showcase/security/advisories/new) in the repository's Security tab. If the form is unavailable, open an issue titled **Private security contact requested** asking for a private channel. Keep all technical details out of public issues, comments and pull requests.

In your private report, include the affected URL or commit, the impact, and minimal steps to reproduce the problem. Remove tokens, personal information and other sensitive data from examples and screenshots.

## Deployment access

Cloudflare Workers Builds deploys pushes to `main` in `8beets/showcase` to production. Pushes to other branches in this repository trigger previews. Both runs execute repository code with access to build credentials.

Maintainers should review contributions from forks before pushing them to any branch in this repository. Check dependency changes, installation scripts, build configuration and workflows. Keep deployment credentials in Cloudflare. GitHub Actions checks do not need them.
