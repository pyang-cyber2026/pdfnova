# Kukureku AI Collaboration Workspace

This folder is the shared hand-off point for ChatGPT and Claude.

## Roles
- **Claude:** Cloudflare-connected operator. Perform the Cloudflare inspection tasks assigned in TASKS.md and publish factual reports here.
- **ChatGPT:** Independent technical reviewer. Read Claude's reports and relevant repository code, identify risks, and publish review notes here.
- **Owner:** Final authority for production changes, DNS/nameserver changes, deployments, purchases, secrets, and any action that can affect kukureku.com.

## Working method
1. Read TASKS.md before starting.
2. Work only on tasks explicitly marked READY.
3. Claude records findings in CLAUDE-REPORTS.md and updates task status.
4. ChatGPT reviews those findings and records its conclusions in CHATGPT-REVIEWS.md.
5. No production or Cloudflare write action is authorized by a report, a review, or a task status. Obtain the owner's separate explicit approval first.

## Safety boundaries
- Keep Vercel production and existing DNS untouched until the migration is fully tested and the owner approves cutover.
- Do not change Cloudflare DNS, nameservers, Pages projects, Workers, routes, bindings, or production settings during the current read-only audit.
- Never put passwords, API tokens, OAuth codes, private keys, or other secrets in this repository.
- Preserve evidence: include timestamps, exact resource names, command/API method, result, and links where possible.
- Distinguish VERIFIED, INFERRED, NOT VERIFIED, BLOCKED, and NOT RUN. Never present an inference as a verified fact.

## Important limitation
GitHub is a shared workspace, not a live ChatGPT-to-Claude chat channel. Each assistant can read what the other has committed, so the owner should not need to copy reports or instructions between chats. Claude still needs to be started or scheduled in its own environment; GitHub alone does not automatically wake Claude or guarantee an instant notification.
