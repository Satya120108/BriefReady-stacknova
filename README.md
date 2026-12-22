# BriefReady

**Stop guessing what your client really meant.**

- Live app: https://satya120108.github.io/BriefReady-stacknova/
- Source code: https://github.com/Satya120108/BriefReady-stacknova

BriefReady turns a vague client request into a draft project brief. Paste what the client wrote, and it separates:

- **Confirmed:** clearly stated, shown with the client's exact quote
- **Unclear:** vague wording such as "modern" or "ASAP", shown with a reason
- **Missing:** important decisions the request never mentions

It then drafts an editable brief (Confirmed points only), a deliverables checklist and a ranked list of questions for the client. It never fills a gap by guessing.

Built for solo freelancers, small studios and early-career developers. Team STACKNOVA, Round 2 build.

## Try it in 30 seconds

1. Open the live app. No login or install is needed.
2. Click **Try a sample now**, or paste your own request and click **Review request**.
3. Read the highlighted request, the labelled findings and the clarity score.
4. Relabel or dismiss any finding that looks wrong.
5. Edit the brief, checklist and questions in the tabs, then use the copy buttons.

## Features

- One-click review with Confirmed, Unclear and Missing labels, each with the client's exact quote and a reason
- Verifier that checks every quote against the original text; a quote that is not found can never stay Confirmed
- Highlighted original request beside the findings, and a live clarity score
- Vague-word lexicon (about 60 terms) and missing-decision checklists for 8 project types: website, app, logo, design, video, writing, dashboard, API
- Editable draft brief, deliverables checklist and ranked client questions, in tabs with copy and regenerate buttons
- Relabel, dismiss or restore any finding; a Missing point cannot be marked Confirmed
- Four sample requests: bakery website, logo, mobile app, video promo
- Emails and phone numbers are redacted before analysis; work is autosaved in your browser
- Landing page with sticky menu, hero example, "How it works", "Why it's different" and a limits box
- Responsive layout, keyboard access, light and dark mode, and reduced-motion support

## How it works

```
paste request -> redact() -> analyze() -> verify() -> gen() -> editable brief, checklist, questions
```

- `redact()` replaces emails and phone numbers with placeholders.
- `analyze()` proposes labelled points using patterns, the lexicon and per-project-type checklists.
- `verify()` checks that each quote appears in the original text and downgrades any that do not.
- `gen()` builds the brief, checklist and questions.

Everything runs in the browser. There is no server, no database, no account and no network request. Work is saved only in your own browser.

## Tech

- One self-contained `index.html` with plain JavaScript and CSS
- No libraries, no APIs, no datasets, no templates and no AI model at runtime
- The word lists, checklists and sample requests were written by the team
- Hosted on GitHub Pages

## Run it locally

Download `index.html` and open it in any modern browser. No build step is needed.

## Known limits

- The analyser is rule-based and English-only, so it can over-label or miss unusual wording. Check every finding.
- It does not set prices, write contracts, judge feasibility or talk to the client.
- No AI analysis, no text-file download and no automatic test suite yet.
- User testing is not finished, so accuracy on real requests has not been measured.

## Team

STACKNOVA (team of 1): Talla Satya Saketh
