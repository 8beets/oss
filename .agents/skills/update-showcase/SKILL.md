---
name: update-showcase
description: Add or update a library, GitHub Action, app or contribution guide, including release checks and browser tests.
---

1. Read the upstream 8beets repository README, package or action metadata, and current release. Use published artifacts. Never expose private project details.
2. Update the projects list in src/main.js. Keep the repository slug stable because it identifies the guide URL. Use GitHub Action as the type for actions, App for applications and Contribution for projects of other owners, with their GitHub name as owner. For an 8beets project with versioned releases, add its version and tag commit to src/releases.json, and read them from there in the examples. A workflow keeps that file current. It does not check that examples still work, so review the guide after a breaking release.
3. Separate installation and example blocks with a blank line. Verify the copyable commands and describe what to expect. Escape any markup inserted through HTML templates.
4. Adjust the filter counts in showcase.spec.js when changing the inventory. Run npm test and npm run build. Check the guide link and copied snippets on the branch preview.
