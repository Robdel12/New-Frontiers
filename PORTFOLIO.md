# Robert DeLuca’s portfolio

## Refresh the timeline from GitHub

I want someone to see what I built and why. A new public repo is a good reason to take a look. Most commits can stay on GitHub.

### Find what’s missing

Run these read-only commands with the GitHub CLI. Replace `2026-11-01` with the last review date. If there’s no review recorded yet, pick a window and say what you covered.

```sh
gh api --paginate 'users/Robdel12/repos?type=owner&sort=updated&per_page=100' \
  --jq '.[] | select(.visibility == "public" and .fork == false) | [.full_name, .created_at[:10], .html_url, .description] | @tsv'

gh search prs --author Robdel12 --visibility public --merged \
  --merged-at '>=2026-11-01' --limit 100 --json url,title \
  --jq '.[] | [.url, .title] | @tsv'
```

- Compare the **whole list** with [projects](src/data/career.js) and [apps](src/data/apps.js). The command skips forks. A repo I made public yesterday might have been created years ago. Check names, URLs, and old names before adding anything.
- Check releases on existing projects too. The repo list covers my account. The PR search also catches work in other organizations. If you hit 100 PRs, split the date range into smaller windows.
- Look for a first release, a tool someone can use, or a contribution worth explaining. Skip routine maintenance, exercises, and duplicate milestones. Keep private work out of the review.

### Draft the entry

Read the README, release notes, or merged PR. A GitHub description is optional. Write a sentence or two in first person about the problem and what changed. If the story’s unclear, ask me or leave it on the shortlist.

Link to the public source. Use the release date for a launch or the merge date for a contribution. A creation date alone can’t tell you when a project went public. Use just the year or month if that’s all you can verify.

For example, here’s how to check OrbitDock’s release history and get the exact date and link for v0.1.0.

```sh
gh release list --repo Robdel12/OrbitDock --exclude-drafts --limit 5 --json tagName,publishedAt
gh release view v0.1.0 --repo Robdel12/OrbitDock --json publishedAt,url
```

Add each milestone once.

- **Project or contribution** — Add it to `projects` in [career.js](src/data/career.js). It shows up on the timeline and the open source page. For a contribution, use the full PR URL.
- **App** — Add or update the record in [apps.js](src/data/apps.js). Give it a `date` and `type: 'open-source'` to show it on all three pages. See OrbitDock for an example with extra links.

Here’s an existing entry from `projects`.

```js
{
  date: '2026-11-23',
  title: 'Review Relay',
  summary:
    'I kept checking GitHub to see if anybody had reviewed my PR. Now the comments come straight to the Claude Code or Codex session I was working in.',
  href: github + 'review-relay',
}
```

### Check the update

Run `npm test`, then `npm run preview`. Open `/?type=open-source#timeline` and `/open-source/`. Search for the title, check the year, and follow the link. Check `/apps/` too if it’s an app. Each page should show that milestone once.

After a review, add a dated note here with the dates covered, what changed, and any open questions. If we ever automate this, start with a shortlist for review. The build can keep reading local files.
