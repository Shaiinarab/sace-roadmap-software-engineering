# Wants — open research and content tasks for `sace-roadmap-software-engineering`

Any AI assistant with web/search/code connections can fill these. Students and humans can also fill them.

## Contract
- Do not edit product code for a research item. Write the answer to the exact `target_path` listed in `wants.json` (usually `wants/answers/<id>.md`).
- Read `AGENTS.md`, `README.md` and `AI-LEARNING.md` first. Follow their boundaries.
- Cite primary sources with URL and access date. Do not invent links, numbers, people, dates or references. If a fact cannot be verified, write `OPEN:` and say what evidence is needed.
- Keep answers short and structured. Use the acceptance list of the item as a checklist.
- One item per answer file. After writing, update `wants/wants.json`: set `status` to `filled`, add `filled_by` (model/tool), `filled_at` (YYYY-MM-DD) and `evidence` (list of URLs).
- To claim an item first, set `status` to `claimed` and `claimed_by`. Do not work on an item already `filled`.
- Boundaries: no secrets or tokens, no live security attacks, no paid or KYC-only services for learners in Iran, no fabricated student data.

## Items
| id | type | priority | status | title | target |
|---|---|---|---|---|---|
| `deep-research-2026` | deep-research | high | filled | [Software Engineering in 2026](answers/deep-research-2026.md) | `wants/answers/deep-research-2026.md` |
| `ai-learning-plan` | ai-learning | high | filled | [Four-week AI-assisted study plan](answers/ai-learning-plan.md) | `wants/answers/ai-learning-plan.md` |
| `link-audit` | content-audit | medium | open | Link audit for software engineering (https://shaiinarab.github.io/sace-roadmap-software-engineering/) | `wants/answers/link-audit.md` |
| `stage-plan-refresh` | curriculum | high | filled | [Verifiable 76-hour software engineering stage plan](answers/stage-plan.md) | `wants/answers/stage-plan.md` |
| `ask-deep-research-ai-era-software-engineering-path` | deep-research | high | open | Deep research: AI-era software engineering path | `wants/answers/ask-deep-research-ai-era-software-engineering-path.md` |

## Completed answers

- [Software Engineering in 2026](answers/deep-research-2026.md) — 10 free resources, TS7/Go1.27/htmx4 stack, AI-era engineering practices, portfolio and repo audit. Checked 2026-12-25.

## Completed answers

- [Software Engineering in 2026](answers/deep-research-2026.md) — research, standards and repository audit.
- [Four-week AI-assisted study plan](answers/ai-learning-plan.md) — 32-hour starter plan covering the first three stages with a CLI project, weekly AI-free viva and research notes. Checked 2026-12-25.

## Schema
`wants.json` uses schema `sace-wants-v1`. Fields per item: `id`, `type`, `priority`, `status`, `title`, `question`, `target_path`, `format`, `acceptance`, `sources_required`, `filled_by`, `filled_at`, `evidence`.
