# 8beets open source

[oss.8beets.com](https://oss.8beets.com) catalogs 8beets libraries and GitHub Actions. Edit the projects array in index.html to update the guides.

## Preview

Run `python3 -m http.server 8765 --bind 127.0.0.1` from this directory and open http://127.0.0.1:8765.

With Python Playwright and Chromium at /usr/bin/chromium installed, run `python3 smoke.py` in another terminal while the server is running.

## Deploy

Run `python3 build.py` to generate worker.mjs from index.html, then `npx wrangler deploy` with access to the 8beets Cloudflare account. This updates the production Worker.
