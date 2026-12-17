# gavinrouse.com

Gavin Rouse's personal site. Plain static HTML, no build step, hosted on GitHub Pages.

## Deploy
- Repo `rousegavin/gavinrouse.com`, Pages serves branch `master` from the repo root and uses a custom domain (`CNAME`).
- **Pushing to `master` makes the change live** at https://gavinrouse.com in about a minute. Nothing else is needed.
- Pages runs Jekyll (legacy build). `_config.yml` keeps repo-only files (this file, README, `_design/`) from being served. Anything else you commit **is public**.
- The GitHub repo itself is **public**. `_design/` and this file can be read on GitHub even though Pages doesn't serve them. Private notes go in `..\_notes\` (local, outside git).
- Check a deploy: `gh api repos/rousegavin/gavinrouse.com/pages/builds/latest --jq .status`, then load the page.

## Layout
| Path | What | Listed? |
|---|---|---|
| `index.html` | Main site, single page | Public, in sitemap |
| `writing/*.html` | Essays. HTML is the only source (no markdown copies). | **Unlisted on purpose**: `noindex`, not in sitemap, not linked |
| `quorum/` | Quorum, parliamentary meeting tool (single large HTML file) | Unlisted, `noindex` |
| `doh-slpi/` | DOH SLPI records and analysis. Public on purpose. | Unlisted, `noindex` |
| `_design/` | Logo sources (.xcf/.png/.svg), branding experiments. In git, **not served**. | — |
| `og_image.png`, `gr-shield-*.svg`, `GR logo transparent.png` | Live assets referenced by pages | — |

New unlisted pages follow the same pattern: add `<meta name="robots" content="noindex, nofollow">`, leave them out of `sitemap.xml`, and don't link them from `index.html`.

## Design system (light theme)
White/paper backgrounds. Blue `#1c3fd6` is the main accent, with sparse gold `#c9a84c`. Headings in Space Grotesk, body in Inter. Pill-shaped buttons, 16–22px card radius. `quorum/` matches. Read the `:root` block in `index.html` before restyling.

## Working rules
- YouTube videos use the `lite-youtube` thumbnail pattern on purpose (fast load). Keep it; don't switch to eager `<iframe>` embeds. To add a video, copy an existing `lite-youtube` block and change the video ID.
- Small content edits (copy, links, a new item in a list) go straight to `master`.
- Layout or design changes, or anything touching several pages, go on a branch with a PR so Gavin can look first.
- Edit with Python or the Edit tool, not `sed`, for any text containing non-ASCII characters (em dashes etc.).
- Commit messages are short and say what changed on the site.
