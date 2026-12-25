# AGENTS.md — SACE Software Engineering Roadmap

## Identity

Independent SACE student-learning initiative. This repository does not represent Zand Institute or another institution.

## Canonical content and generated files

- track.json is the canonical curriculum data: stages, hours, tasks, outcomes and source references.
- index.html and stages.html are committed static presentation files.
- docs/todo.md is a maintained status snapshot.
- The historical generator path referenced in older documentation is outside this repository and is not available in a clean clone. There is currently no local generator script. Do not claim that a clean clone can regenerate the pages.
- Until a repository-local generator is added, changes to track.json must be reviewed and manually synchronized with index.html, stages.html, README.md and docs/todo.md.
- assets/sace-pathway.css, assets/sace-diag.js and assets/fonts.css are shared SACE roadmap assets. Changes to shared assets must be tracked and synchronized deliberately.

## Runtime

- Static Persian RTL website, published by GitHub Pages.
- No backend or server-rendered fragment endpoint exists in this repository.
- Do not add Go or htmx to the website runtime merely to standardize the stack.
- The curriculum may teach Go 1.27.5, TypeScript 7.1.2 and htmx 4.0.2 in an optional capstone; they are learning tools, not dependencies of the static site.
- The shared diagnostic renderer must use DOM construction and textContent, never innerHTML for configuration or user-facing text. Outbound links are HTTPS-only and use rel=noopener noreferrer.
- The eight-question diagnostic is an orientation aid, not a standardized assessment or evidence of mastery.

## Local preview and verification

Node.js 24+ and npm are required for checks; the published site remains static HTML/CSS/JS and does not bundle TypeScript into runtime code.

```bash
npm ci
npm run check
python3 -m http.server 8000
```

Open http://localhost:8000/index.html. The `check` script type-checks the shared diagnostic engine and validates stage count, hours, question/answer parity between `track.json` and `index.html`, page navigation and safe rendering expectations. It does not test live outbound HTTP links; that remains a separate link-audit task.

Before merging curriculum edits, compare track.json with both HTML pages and docs/todo.md. Update the validator when the curriculum changes, and record the check date for external sources.

## Curriculum quality

- The path has eight stages and 76 planned hours.
- Six weeks means an intensive schedule of about 12–13 hours/week; offer a 10–13 week part-time interpretation for 6–8 hours/week.
- Every stage should have a concrete artifact and acceptance evidence.
- No paid or KYC-only service may be a prerequisite.
- Distinguish public documentation, free accounts, free compute quotas and paid services.
- AI may critique, test and ask questions; learners must author, run and explain their own work.

## Wants workflow

Read this file, README.md, AI-LEARNING.md and wants/README.md before work. Claim one open item, write only to its declared target_path, cite primary sources with URLs and access dates, and mark unverified access/cost as OPEN. Update wants.json and wants/README.md only after acceptance criteria are met.
