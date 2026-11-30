# Chrome Web Store submission kit (NicheSpark)

Copy each block into the matching field in the Developer Dashboard.

## Package

- Upload: `site/downloads/nichespark-<version>.zip` (built by `npm run package`;
  production build, no dev auto-reload code).

## Store listing tab

**Name** (from the manifest): NicheSpark

**Summary** (manifest `description`, max 132 characters):

> Discover Keywords. Uncover Opportunities. Collect Google Autocomplete suggestions for SEO niche research.

**Description** (updated for v0.5.0; paste this into the Store listing tab):

```
NicheSpark collects the real suggestions Google Autocomplete shows and turns them into an organized keyword list for your niche — then lets you pull the headings, paragraphs and meta data off any page with one click. It's built for SEO researchers, bloggers and site owners who want long-tail keywords and on-page SEO details without typing queries, copying suggestions, or opening "View Source" by hand.

HOW IT WORKS
1. Create a project from a seed keyword, for example "mobile car detailing".
2. Choose a research method: A to Z, prefix, suffix, questions or your own templates.
3. Click Start. NicheSpark opens Google Search in a background tab, enters each query and reads the suggestions Google displays.
4. Review, filter, copy and export your keywords.

Or skip straight to on-page SEO: open the popup on any website and click "Analyze this page" to see its headings, paragraphs, meta tags and word counts in a new tab.

RESEARCH METHODS
• A to Z: seed + every letter (start from any letter)
• Prefix: your words before the seed (best, cheap, affordable…)
• Suffix: your words after the seed (near me, cost, prices…)
• Questions: how, what, why, can and other question words before the seed
• Templates: your own patterns with {seed} and {letter}
• Ready-made prefix and suffix lists (Pricing, Local, Commercial, Learning…)
Every query can be previewed before collection starts.

FEATURES
• Page Analyzer: click "Analyze this page" on any website to pull its headings, paragraphs, meta data (description, canonical, Open Graph, Twitter card) and word counts into a dashboard view you can copy from or export as JSON. Runs only on the tab you're viewing, only when you click it.
• Real suggestions only. Nothing is invented or shown as sample data.
• Automatic saving after every query, with deduplication (case and spacing ignored)
• Source tracking: see which queries and methods found each keyword
• Pause, resume, cancel and retry failed queries. Completed queries are skipped.
• Honest status: each query is marked done, empty or failed, with the reason
• Search, filter by method or source query, and sort six ways
• Copy all, filtered or selected keywords (one per line)
• CSV export (all, filtered or selected) and JSON backup and restore
• Keyword grouping by theme (price, local, questions, business…) and by modifier
• Multiple projects, 18 Google domains, any interface language
• Free account (Google or email): projects sync to every computer where you sign in
• Light and dark theme

RESPECTFUL BY DESIGN
• Collection is always started by you, runs one query at a time, and waits at least 2 seconds between queries.
• If Google shows a verification (CAPTCHA) or consent page, NicheSpark stops and waits for you. It never tries to get around it.
• Your own search-history entries in the dropdown are recognized and never saved.

PRIVATE
• Your projects and keywords sync only to your own NicheSpark account. Other users can't see them.
• No ads, no tracking, and your research is never sold.
• Keyword collection runs only on Google Search pages. Page Analyzer reads the page you're viewing only when you click "Analyze this page" — never automatically, never in the background, and that page's content is never saved or sent anywhere; it's just shown to you.
• No access to your browsing history or cookies, on Google or any other site.

Note: suggestions reflect what Google shows in your browser at that moment, which can vary by location, language and sign-in state. NicheSpark does not show search volume or difficulty.

Website: https://nichespark.tech
```

**Category**: Productivity → Tools (or the closest "Tools" category offered)

**Language**: English

**Graphics** (see `store-assets/`):

| Asset | Size | File |
| --- | --- | --- |
| Store icon | 128×128 | `public/icons/icon-128.png` |
| Screenshots (1–5) | 1280×800 | `store-assets/screenshot-*.png` |
| Small promo tile | 440×280 | `store-assets/promo-small-440x280.png` |
| Marquee promo tile (optional) | 1400×560 | `store-assets/promo-marquee-1400x560.png` |

**Official URL / Homepage**: https://nichespark.tech

**Support URL**: https://nichespark.tech/#faq

## Privacy practices tab

> The answers below are for v0.2–v0.3.1. **For v0.4.0 (accounts and sync), use
> "Privacy practices for v0.4.0" further down instead.**

**Single purpose**:

```
NicheSpark helps users research SEO keywords by collecting the Google Autocomplete suggestions shown for queries the user chooses, and saving them in a local, organized keyword list.
```

**Permission justifications**:

- `storage`:
  ```
  Saves small interface preferences (such as the last opened project) and the progress of the current collection job, so collection can continue after the popup is closed.
  ```
- `unlimitedStorage`:
  ```
  Keyword projects are stored locally in IndexedDB and can grow to many thousands of keywords. This prevents the browser's default quota from deleting or blocking the user's saved research.
  ```
- Host permissions (the listed `https://www.google.*/*` Google Search domains):
  ```
  The content script runs only on Google Search pages. When the user starts a collection, it enters the user's chosen queries into the Google search box and reads the visible autocomplete suggestions. No other sites are accessed, and no other page content is read.
  ```

**Remote code**: No, I am not using remote code. (All JavaScript is bundled in the package; nothing is loaded from external servers.)

**Data usage**: tick **none** of the data categories. NicheSpark does not
collect or transmit user data. Research data stays on the device.

Certify all three statements:
- I do not sell or transfer user data to third parties, outside of the approved use cases.
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose.
- I do not use or transfer user data to determine creditworthiness or for lending purposes.

**Privacy policy URL**: https://nichespark.tech/privacy.html

## Privacy practices for v0.4.0

**Single purpose**:

```
NicheSpark helps users research SEO keywords by collecting the Google Autocomplete suggestions shown for queries the user chooses, and saving them in an organized keyword list that is synced to the user's NicheSpark account.
```

**New permission justifications** (keep the earlier ones):

- `identity`:
  ```
  Opens the Google sign-in window when the user chooses "Continue with Google" to sign in to their NicheSpark account.
  ```
- `alarms`:
  ```
  Runs a sync every few minutes so the user's projects and keywords stay up to date between their computers.
  ```

**Data usage**: tick
- **Personally identifiable information** (email address and name for the account),
- **Authentication information** (password, sent over HTTPS to create or sign in to the account; stored only as a hash),
- **Website content** (the Google Autocomplete suggestions the user collects, saved to their account).

Certify the same three statements as before, and keep the privacy policy URL
(the policy was updated for accounts on 2026-10-12).

**Test instructions** (Distribution or "Test instructions" field): reviewers need
an account because the extension cannot be used without signing in. Create one
for them (any email and password) and paste:

```
Sign in with email: <test email>  Password: <test password>
Or click "Create an account" to make a new one. Google sign-in also works.
```

## Privacy practices for v0.5.0

**Single purpose** (replaces the v0.4.0 wording):

```
NicheSpark helps users research SEO keywords and on-page content by collecting the Google Autocomplete suggestions shown for queries the user chooses, and, when the user asks, by extracting headings, paragraphs and meta data from the page they're currently viewing — saving both to an organized view that is synced to the user's NicheSpark account where applicable.
```

**New permission justifications** (keep the earlier ones):

- `activeTab`:
  ```
  Lets the user's own click on "Analyze this page" in the popup read headings, paragraphs and meta data from the tab they are currently viewing. Grants access only to that one tab, only after that click; the extension cannot read any tab the user hasn't explicitly asked it to.
  ```
- `scripting`:
  ```
  Injects the Page Analyzer's read-only extraction code into the active tab (under the activeTab grant above) to collect headings, paragraphs, meta tags, and image/link counts. Nothing is modified on the page; nothing is read without the user's click.
  ```

**Data usage**: add to the ticked categories —
- **Website content** now also covers the headings, paragraphs and meta data a
  user chooses to extract with Page Analyzer, in addition to the Google
  Autocomplete suggestions. This data is shown to the user and held only in
  `chrome.storage.session` (cleared when the browser closes); it is never
  written to the account, synced, or sent anywhere.

Certify the same three statements as before.

## Distribution tab

- Visibility: **Public** (or **Unlisted** for a soft launch, where only people with the link can install)
- Regions: all regions
- Pricing: free

## Review risk to know about

The extension types queries into Google Search and reads the suggestions.
Google's own Terms of Service restrict automated access to its services, and
reviewers may look closely at this. The listing is written to be accurate:
collection is user-started, slow, one query at a time, and stops at any
verification page. If the review raises this, reply plainly with how it
works; do not change the description to hide it.

## Screenshots (ready)

All 1280×800, rendered from the real built dashboard and popup using real
Google Autocomplete data collected on 2026-10-12 (33 queries, 316 keywords;
`store-assets/src/real-data-backup.json`). Regenerate with
`node store-assets/src/capture.mjs store-assets/src/real-data-backup.json`.

Suggested upload order:
1. `screenshot-1-keywords.png`: keyword table with sources
2. `screenshot-2-filters-export.png`: filters, selection, copy and CSV
3. `screenshot-5-popup.png`: popup with one-click start
4. `screenshot-3-project.png`: project overview and finished job
5. `screenshot-4-queries.png`: suffix list and per-query status
