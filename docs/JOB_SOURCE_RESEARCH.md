# Job Source Research — Phase 0 feasibility spike

**Status:** Research plan, not completed research or approved integrations. Jooble Poland and Greenhouse are initial candidates, not a binding source selection. Complete this spike before committing to real discovery adapters. Synthetic adapters and unrelated foundation work may proceed.

## Goal and scope

Find reliable, authorized, maintainable ways to collect relevant jobs in Poland and internationally, especially stable remote employment and long-term contracts. Do not limit the product to the Polish market. Short freelance gigs (e.g. Upwork-style marketplaces) are not the target. Remote worldwide, remote within Europe, country-specific remote and hybrid are different eligibility categories; a remote label alone is insufficient. Search preferences must remain configurable, and the system must preserve unknowns.

## Candidates to investigate

| Candidate | Why investigate | Access hypothesis to verify |
| --- | --- | --- |
| Jooble Poland | Broad Polish-market aggregator; initial candidate | Official search API, credentials, country coverage, full text/links, quotas and storage conditions |
| Greenhouse | Direct employer postings; initial candidate | Public employer job boards, company board identifiers, permitted use and remote eligibility |
| Just Join IT | Polish technology roles | Official API/feeds, approved data provider, permitted browser retrieval or partnership |
| No Fluff Jobs | Technology roles, salary and work model | Official/approved access, feeds, permitted retrieval, data use |
| LinkedIn | International professional roles and remote jobs | Official/partner access, allowed integrations, permitted user-assisted workflows and account restrictions |
| Lever / Ashby | Direct employer career pages | Documented job posting feeds/API; company watchlist coverage and terms |
| Indeed / Adzuna / Pracuj.pl | Alternative market coverage | Approved search APIs or data providers, geographic coverage and terms |
| Global remote job boards | International stable remote roles | Investigate Remote OK, We Work Remotely, Remotive and alternatives; verify actual feeds/API, terms, freshness, geography and job types |
| External search/data providers | Reduce bespoke integration maintenance | Provider authorization for upstream data, coverage, cost, rate limits, privacy and contractual data rights |

These are hypotheses and research targets, not verified claims of access or availability. Employer-specific feeds do not automatically provide comprehensive market-wide search. The initial board/company list should be configurable rather than hardcoded into core matching logic.

## Retrieval strategy options

1. Prefer documented official APIs, public feeds and employer-authorized job listing endpoints.
2. Evaluate legitimate licensed/approved data providers if direct platform access is insufficient. Cloud integrations may be invoked from the local backend; no hosted application is required.
3. Evaluate browser automation with Playwright for sources where automated access is permitted. Browser collection is a separate adapter strategy, not a mandatory dependency of every search. Keep sessions isolated, protect credentials/cookies, obey terms, limit rates and stop on access challenges or explicit prohibitions. Do not circumvent anti-bot controls, CAPTCHAs, authentication or access restrictions.
4. Consider user-assisted import of a job URL, pasted description or permitted export as a fallback for sources that cannot support unattended collection. Do not treat user-assisted import as equivalent to automatic discovery or use it to bypass restrictions.
5. Investigate AI-assisted parsing/extraction of legitimately obtained listing content. Keep search planning and navigation bounded and validated by the backend. The OpenAI SDK/API key does not grant access to the user's logged-in ChatGPT browser or job-platform accounts. A supported browser/computer-use integration, if later justified, requires separate feasibility, permissions, isolation, cost and security review. Do not provide AI with passwords, session cookies or arbitrary browsing/network authority.

## Evidence required per candidate

Record date checked, official documentation/terms links, supported access method, approval/credentials required, restrictions on collection/storage/reuse, quotas and pricing, geography and remote eligibility, search capabilities and pagination, listing fields/full description availability, stable IDs and original/application URLs, closure/freshness signals, observed result quality, failure behavior, maintenance burden and testability. Record uncertainty and evidence rather than assuming a site is accessible because it can be opened in a browser.

Run a small, explicitly authorized local smoke test where feasible; avoid real paid API calls or account access without authorization. Use representative role/skill queries, Poland and international remote filters, and synthetic cross-source duplicate fixtures. Do not store credentials, private responses or personal data in Git; use sanitized evidence/fixtures. If access is blocked or not permitted, record that outcome and move to an alternative rather than trying to defeat the restriction.

## Decision and exit criteria

- Select at least one approved, viable real source for MVP. A second source is desirable to exercise deduplication; select it on demonstrated value, not just popularity.
- Record primary and fallback source choices, access strategy, required local configuration, expected limitations and estimated operational cost. Distinguish verified facts from assumptions.
- Demonstrate a small real sample with stable identity, usable description and original link when authorized. Verify that filters do not silently exclude unknown attributes or assume remote eligibility.
- If no viable source is available, mark discovery feasibility blocked. Continue synthetic work only as appropriate; do not claim real discovery is ready.
- Update `ARCHITECTURE.md`, `REQUIREMENTS.md` and `ROADMAP.md` if research changes accepted decisions. Do not implement all candidates or provision paid services automatically.
