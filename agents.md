# Working on WISPCheck

Read [decisions.md](decisions.md) for scope and [status.md](status.md) for current capabilities before editing.

## Public site

This repository serves wispcheck.com. Help small tax and accounting practices understand a Written Information Security Plan (WISP), take the free assessment and decide whether to request help from HarrisFCS.

- Keep the assessment and report available without a portal account. Preserve the distinction between answering questions and choosing to contact HarrisFCS.
- Keep answers in the browser. Exclude answers and report contents from analytics, URLs and logs. Use fictional examples for testing.
- Keep customer workspaces, authentication, billing, evidence and device integrations out of this public site. Never commit secrets, client records, leads or internal planning material.
- Write in plain language. Verify regulatory statements against primary sources. Distinguish requirements from recommendations. Avoid promises of certification or guaranteed compliance.
- Treat brainstorms as ideas until approved. Update decisions when a direction changes and status when a feature ships.

## Check changes

Serve the repository root locally, for example with `python3 -m http.server 8000`. Check affected routes on desktop and mobile. Test shared navigation, keyboard access and theme switching when changing shared assets.

For assessment changes, complete a fictional assessment, inspect the downloaded report and verify the optional review link. Inspect network requests for unintended disclosure. Stop before submitting a real inquiry or booking a meeting.
