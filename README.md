# Robert DeLuca’s website

Use Node 24 to match Netlify. Run `npm ci` and `npm run dev` to start Astro. Run `npx playwright install chromium` once, then `npm test` to build the site and exercise it in Chromium. Netlify publishes `dist/` from `npm run build`.

## What goes public?

Keep private notes in the ignored `drafts/` folder. Markdown under `src/content/posts/` goes live unless its frontmatter says `draft: true`. That flag skips the article, listings, redirects, feed, and sitemap. A file committed to a public repo is still public on GitHub.

Everything in `public/` ships, even images you never link to. Check screenshots and photo metadata before adding them. [The build checks](scripts/site-security.js) reject unexpected files, symlinks, and some common token and local path formats. They can’t tell whether the text or a screenshot is private.

Run `npm audit` when updating dependencies. The two overrides in `package.json` keep SVGO 4.1.0 on patched selector dependencies. Recheck them when updating Astro or SVGO.

Use `npm run preview` after a successful build. The preview and Netlify use the same security policy, written to `dist/_headers`. After deploying, check the actual response headers on the homepage, a post, and a missing URL. Test the video and CodePen embeds too.

Keep the dev server on localhost. Anyone who can reach a shared Wi-Fi preview can read the built site. Stop a background preview with `npm run preview -- stop` when you’re done.

## Adding to the timeline

The timeline is static. [Astro combines the entries and posts](src/components/Timeline.astro) at build time. Search and filters run in the browser. Rebuilding the same files won’t pick up a new GitHub repo.

For a GitHub refresh, follow [the portfolio checklist](PORTFOLIO.md#refresh-the-timeline-from-github). Or paste this into a new agent session.

> Read the GitHub checklist in PORTFOLIO.md. Compare my public repos, releases, and merged PRs with the timeline. Show me the missing highlights with dates, source links, and one short draft in my voice for each. Flag anything you can’t verify. Leave the files alone until I pick the entries.

- Add blog posts to `src/content/posts/`. The post URL, timeline, and RSS feed use the same UTC date.
- Add talks and episodes to `src/data/talks.js`. The timeline opens the talk’s `href`. Set `action` if that link goes to something other than slides. Put extra resources in `links`.
- Add apps to `src/data/apps.js`. Include a date and type when there’s a milestone to show on the timeline.
- Add jobs, open source contributions, community events, guest writing, and races to `src/data/career.js`. Use the date precision the source supports, such as `2015`, `2015-11`, or `2015-11-14`.
