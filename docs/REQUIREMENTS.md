# Requirements

Stable requirement IDs are provided for implementation tasks and acceptance tests. **MVP** means required for the complete initial product, not necessarily for the first implementation milestone. Proposed defaults may be revised explicitly before implementation.

## Functional requirements

| ID | Requirement |
| --- | --- |
| PROF-01 | The web UI provides resumable onboarding, CV upload (PDF/DOCX), extracted draft review and manual entry. |
| PROF-02 | The user can enrich work experience, projects, responsibilities, skills, achievements, education, certifications and languages. |
| PROF-03 | An AI interview proposes relevant clarifications and profile changes; confirmed facts require user review. |
| PROF-04 | Persist a verified, editable professional profile and its relevant revisions. Retain original CVs. |
| CV-01 | Generate an optimized base CV with preview, edits, PDF and DOCX export, revision history and an explanation of changes. |
| CV-02 | Perform lightweight file/text checks and assess grammar, readability, content quality, achievement evidence, consistency, seniority and factual grounding. No dedicated ATS simulator is required. |
| SRCH-01 | Configure search roles, skills, geography, work model, salary, contract, seniority, language, exclusions, enabled sources and schedule/timezone. |
| SRCH-02 | Support scheduled and manual searches, pause/resume and a per-source run report. Default proposed schedule: twice daily, configurable. |
| SRCH-03 | Each platform has an isolated adapter implementing its own legitimate access method, search strategy, pagination and normalization. At least one verified real source is required; a second is desirable to exercise cross-source behavior. Complete the source feasibility spike before committing to real adapters. |
| SRCH-05 | Support Poland and international remote stable roles; capture country eligibility, timezone/work authorization constraints when known. Exclude short freelance gig marketplaces by default; unknown eligibility is not assumed. |
| SRCH-04 | Source errors are isolated. A partial failure is distinct from an empty successful result. Concurrent triggers must not duplicate the same logical run. |
| JOB-01 | Normalize results into a common job representation; retain source IDs, listing/apply URLs and known provenance. Unknown data remains unknown. |
| JOB-02 | Deduplicate within and across platforms. Keep multiple source listings for a canonical job. Do not merge solely by title and company. |
| JOB-03 | Apply deterministic explicit hard filters, then AI-based semantic matching to remaining candidates. Store score, rationale, strengths, required/preferred gaps and analysis versions. |
| JOB-04 | Persist every eligible matched job and rank the pending review pool; do not limit it to the first notification batch. |
| JOB-05 | Reuse unchanged matching results when the job content, relevant profile, search inputs and analysis configuration have not changed. Re-evaluate meaningful changes as needed. |
| JOB-06 | Track availability separately from user interaction. Treat missing from one search as insufficient proof of closure; avoid presenting known closed jobs as active. |
| TG-01 | Authorize a single configured Telegram user/private chat; provide original listing links and concise match summaries. |
| TG-02 | Send batches of configurable size (default five); accept validated number selections, all, skip, pause, continue, details, status and manual search. |
| TG-03 | Persist immutable batch membership and bind selections to the intended batch. Reject invalid or stale responses without advancing. |
| TG-04 | On confirmation, durably record selections and preparation tasks, then send the next batch without waiting for generation. Continue until all eligible jobs are reviewed or review is paused. |
| TG-05 | New search results join the pending queue without rewriting delivered batches. Ranking must include an aging/fairness mechanism. |
| TG-06 | Non-selected jobs remain available in the UI subject to retention; explicit dismissal is distinct from not selecting. Duplicate deliveries/updates must not create duplicate applications. |
| APP-01 | Selecting a job from Telegram or web creates or reuses its application and schedules preparation. The interfaces share authoritative backend state. |
| APP-02 | Generate a CV fit report with actionable advice, tailored CV in both PDF and DOCX, cover letter, match report and concise job preparation report from the confirmed profile, base CV and job snapshot. |
| APP-03 | Analyze actual base and tailored CV content against the same job requirements/rubric; identify evidence, gaps and changes. Validate claims against confirmed facts and cap regeneration attempts. Perform basic parse/text/section checks on both final files; no full ATS simulator. |
| APP-04 | Support document review, manual editing, export, copying cover letters, retry and explicit regeneration; retain previous versions and provenance. |
| APP-05 | Record generation status and surface errors; notify when ready. A failure must not discard selection or previous successful documents. |
| APP-06 | Provide the original application link. Only the user's explicit action marks an application as submitted; store the date, URL and actual document versions if known. No automated form filling or submission in MVP. |
| UI-01 | Provide access to onboarding/profile, base CV, dashboard, all matched jobs, selected jobs/packages, application history, search settings and integrations. Views may be combined. |
| UI-02 | Provide filtering/sorting, loading/empty/error states, preparation progress and meaningful recovery actions. |
| UI-03 | A selection made in the UI updates the Telegram queue; a stale active batch preserves number mapping and handles already selected or closed jobs safely. |
| DATA-01 | Store canonical jobs, source listings, per-user matches, review state, applications, revisions, search runs and durable tasks independently where their lifecycles differ. |
| DATA-02 | Implement scheduled retention cleanup with a proposed 60-day window for inactive/unselected job data and longer compact deduplication history; preserve selected/applied records and document snapshots. |
| DATA-03 | Provide local data backup/restore and a deliberate local reset/deletion procedure. Never silently wipe existing user data. |

## Non-functional requirements

| ID | Requirement |
| --- | --- |
| OPS-01 | One root Docker Compose configuration builds and starts the local application stack; two initial services (web and api), with embedded SQLite and persistent volumes; no separate database service. |
| OPS-02 | No managed hosting, public ingress or cloud account is mandatory for hosting the application. External APIs and optional cloud tools may be used where useful. |
| OPS-03 | Persist database and document data outside ephemeral containers; ordinary rebuilds/restarts and Compose down/up preserve data. |
| OPS-04 | Provide health checks, startup/config validation, migration strategy, graceful shutdown, clear logs and documented start/stop/backup operations. |
| OPS-05 | Recover interrupted durable tasks and review sessions. Perform at most one catch-up search after downtime, subject to schedule, pause and cost settings. |
| SEC-01 | Public Git contains no secrets, real user records, original/generated CVs, private logs, cookies, database dumps or credentials. Use placeholders and synthetic fixtures. |
| SEC-02 | API keys, bot tokens and integration credentials are backend-only; never include them in browser bundles, API responses, logs, build args, image layers or tracked files. |
| SEC-03 | Bind host-facing ports to loopback by default; do not publish database ports unnecessarily. No public webhook or tunnel by default. Protect local write APIs against untrusted browser origins; authenticate Telegram actions. |
| SEC-04 | Validate uploads, input schemas and file paths; use bounded parsing, timeouts and size limits. Never execute content from CVs or job listings. |
| SEC-05 | Treat external documents, job descriptions and AI outputs as untrusted data. AI cannot acquire secrets, execute arbitrary commands, change application state directly or make unapproved outbound requests. |
| SEC-06 | Minimize personal information shared with external providers; disclose external processing and avoid transmitting contact details for matching. Sanitize logs and provide secret scanning. |
| SEC-07 | Respect platform access permissions, terms, rate limits and data-use constraints. No access-control, CAPTCHA or anti-bot circumvention. |
| AI-01 | Use OpenAI API through backend integration initially. Validate structured responses, handle invalid outputs/rate limits/errors, version prompt and model configuration. |
| AI-02 | Track AI execution metadata and token usage where available, estimate spend, cap concurrency and retries, and support a configurable local daily budget/usage ceiling. |
| AI-03 | Internal CV-fit and job matching scores, when used, are explainable estimates, not guarantees, and must not reward fabricated skills or experience. |
| REL-01 | Use durable task state, bounded retries/backoff and idempotent handlers. Recovery must not duplicate logical applications or document revisions for the same request. |
| REL-02 | Failures in optional integrations do not erase data or block unrelated workflows. Report partial success and preserve actionable errors. |
| DX-01 | Document environment setup, commands, development workflow and runtime storage paths. Use linting, formatting, type checks, tests and reproducible dependency installation. |
| DX-02 | CI uses synthetic fixtures and mocked external integrations by default; no personal secrets or live paid calls in ordinary CI. No automatic deployment from GitHub. |
| DX-04 | Use Vitest unit tests plus critical SQLite integration tests; no full automated browser E2E suite initially. CI gates lint, formatting, typecheck, tests, build and secret scanning. Protect main through required PR checks/rulesets where available; no required external reviewer for solo development. |
| DX-03 | Prefer simple modular design and meaningful tests over speculative abstractions. Add infrastructure only for demonstrated requirements. |

## Acceptance scenarios

| ID | Scenario and expected result |
| --- | --- |
| AC-01 | Fresh install: after implementation, configure local credentials and start via Compose; UI/backend become usable without cloud hosting or manual database provisioning. |
| AC-02 | Onboarding: upload a synthetic CV, confirm/correct extracted facts, enrich profile, generate and export a base CV without overwriting original. |
| AC-03 | Search: run a real authorized source and store normalized jobs with links; verify a failure of another source does not lose successful results. |
| AC-04 | Deduplication: feed the same requisition via two synthetic sources; one canonical job with two source listings appears. Distinct same-title requisitions remain distinct. |
| AC-05 | Fifty matching jobs: first batch contains five; replying 1,3,5 records three selections, queues three preparations and delivers the next five. Remaining 45 are not discarded. |
| AC-06 | Review completion: exhaust eligible pool including a final short batch; no empty notification. Skip is not negative feedback. Pausing and resuming retain batch mapping. |
| AC-07 | Concurrent search: insert new jobs while a batch is active. Original mapping is unchanged; stale replies do not select newer jobs. Duplicate updates create no duplicate application. |
| AC-08 | Generation: obtain a CV fit analysis with actionable advice, truthful tailored PDF and DOCX, and reports for a selected job; verify both exports parse and preserve key content, inspect/edit/retry. Compare base and tailored CV with the same rubric; an absent required skill remains a gap. |
| AC-09 | Submission: opening listing or downloading CV does not mark Applied. Explicit user confirmation records submission independently of document readiness/availability. |
| AC-10 | Recovery: restart/rebuild containers during review or queued generation; profile, jobs, files, active batch and task state survive. Interrupted work is recovered safely. |
| AC-11 | Downtime: simulate multiple missed searches; on restart at most one catch-up is scheduled, with normal schedule restored. |
| AC-12 | Retention: expire old unselected listings without losing application history or causing immediate duplicate recommendations for a known requisition. |
| AC-13 | Security: verify no real secrets or personal files are tracked, no credentials enter frontend assets or Docker image layers, and unauthorized bot actions are rejected. |
| AC-14 | Cost/error control: mock rate limits, invalid AI output and budget exhaustion; bounded retries and understandable failure/paused states result. |

## Acceptance boundary

The complete MVP satisfies the applicable requirements and end-to-end scenarios above, verified by unit tests, critical integration tests and manual local acceptance. This does not mandate an automated browser E2E suite. A real-source smoke test is a separate, explicitly authorized local test. Mock-only sources are suitable for CI and initial vertical slices, but do not alone prove that job discovery is production-capable. No numeric quality or cost claims are established until measured.
