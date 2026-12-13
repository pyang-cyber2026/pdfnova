# Kukureku Migration Task Queue

Last updated: 2026-12-13

## Global status
Current phase: READ-ONLY DISCOVERY
Production: Keep Vercel live and unchanged.
Cloudflare: New zone is pending nameserver activation. Do not change nameservers.

## READY — Claude (read-only only)

### CF-03 — Preserve and inspect Cloudflare DNS inventory
- Export all currently visible DNS records with record ID, type, name, content, proxy status, TTL, and priority where applicable.
- Preserve the raw export and report the record count and any pagination/200-record cap.
- Identify wildcard records and generic hostnames, but do not delete, edit, or disable anything.
- Do not assume that an IP belongs to Vercel without authoritative verification.
- Record whether email-related records are present or absent; do not change them.

### GH-04 — Verify vinext/static-export evidence
- Inspect GitHub Actions runs and logs for the relevant Cloudflare/vinext evaluation branch.
- Report build, local Worker startup, browser/Playwright, PDF, qpdf/WASM, OCR, and forms test outcomes as PASS, FAIL, SKIPPED, NOT RUN, or BLOCKED.
- Inspect the six PDF.js worker URL constructions, static-export configuration, _headers, package/bundle impact, stable dependency versions, Next.js security advisories, IndexNow root file, and workflows that target kukureku.com.
- Separate directly verified results from assumptions.
- Do not install, upgrade, edit, commit, push, deploy, or change settings.

## BLOCKED — requires authoritative Vercel information
### DNS-05 — Reconcile Cloudflare against Vercel DNS
Do not start until the complete authoritative Vercel DNS record inventory is available. Compare every record before proposing any cutover.

### HOST-06 — Final hosting choice
Do not decide until static export and vinext/Workers evidence, current Cloudflare limits/pricing, and complete app compatibility results are documented.

## Owner approval required
Any DNS/nameserver changes, Cloudflare writes, Worker/Pages creation or modification, deployment, Vercel changes, purchases, or secret/permission changes require separate explicit owner approval. No approval is implied by this task list.
