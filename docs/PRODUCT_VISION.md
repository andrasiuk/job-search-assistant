# Product Vision

**Status:** Product baseline, v0.4. Technical baseline accepted; source feasibility and implementation details remain open.

## Problem and value proposition

Job searching is repetitive: candidates visit multiple boards, inspect duplicates, assess their fit, tailor CVs and write cover letters. The application reduces that workload while keeping the candidate in control of professional facts, job selection and actual submission.

The primary user is initially the project owner operating a local, single-user installation. Public SaaS, payments and multi-tenant operations are not prerequisites.

## Product principles

- **Human in control:** a job is not an application until selected; submission is manual in the MVP.
- **Verified professional profile:** the user's confirmed experience, skills, projects and achievements are the source of truth. CVs are derived, versioned documents. Never invent experience to improve a score.
- **Platform-specific discovery:** a new platform requires its own search strategy and integration. Common downstream processing must not depend on platform-specific formats.
- **Complete, paced review:** deliver all eligible matching vacancies, not only a fixed top five per day. Rank them, then review in user-driven batches. Closed or expired jobs are removed from the pending queue.
- **AI where useful:** use AI for semantic understanding, writing and analysis. Prefer deterministic software for scheduling, state transitions, collection, validation, deduplication and workflow control wherever practical.
- **Local hosting, external services allowed:** Docker Compose is the target for local deployment. Remote APIs and cloud tools are legitimate integrations when justified; calls requiring secrets or private context originate from the backend. No cloud hosting requirement for the application itself.
- **Public code, private runtime data:** publish source, documentation and synthetic fixtures, never credentials, personal CVs, application documents or private logs.
- **Explainability:** job matching and CV-to-job fit assessments are internal estimates with reasons and gaps, not hiring probabilities or guarantees of ATS acceptance. Basic document sanity checks are separate.

## MVP capabilities

| Domain | Scope |
| --- | --- |
| Professional Profile | Web onboarding, PDF/DOCX upload, extraction, manual enrichment, AI professional interview, confirmation and editing |
| CV Management | Original CV, optimized base CV, checks, revision history, preview/edit/export |
| Job Discovery | Search configuration, scheduled/manual runs, one or more verified sources, platform-specific adapters, Poland and international remote search (stable roles; freelance gig marketplaces excluded by default) |
| Job Intelligence | Normalization, cross-source deduplication, hard filters, semantic matching, ranking, persistent storage |
| Telegram Review | Authorized bot, interactive batches, original listing links, numeric selection, automatic next batch, skip/pause/resume |
| Application Assistant | Job-specific CV fit analysis and advice, tailored CV in PDF and DOCX, simple format checks, cover letter, match report and concise job preparation report |
| Web Application | Dashboard, all matched jobs, selected jobs, documents, settings, profile and basic application history |
| Local Infrastructure | Docker Compose, persistent database and files, local scheduler, durable tasks, safe configuration, external API integrations |

## Product boundaries

The MVP does **not** fill or submit employer application forms, deploy to a managed cloud, operate multiple tenants, train custom models, require a vector database, implement complex multi-agent orchestration, or provide full mock interviews. A lightweight preparation report is included instead of an interview coaching product.

Advanced analytics, full application tracking, screening questions, company research, recruiter outreach and email integrations are planned extensions. Skill gap analysis and full application tracking are early post-MVP priorities; auto-apply is last and only for supported, authorized workflows.

## Success measures

The end-to-end experience is the main acceptance measure: a real supported source yields jobs; the user reviews them in Telegram, selects some, receives truthful tailored documents in the UI and records a manual submission. The application survives restart without losing profile, jobs, review progress or documents.

During local testing, measure discovery yield and source failures, duplicate rate, selection rate, document generation failures, estimated AI spend and time from selection to package readiness. Establish numerical targets only after real baseline observations. A high AI score alone is not a success criterion.

## Assumptions and unresolved decisions

The user has an OpenAI API key and a Telegram bot token, obtained privately. Jooble Poland and Greenhouse are initial candidates, subject to the pre-implementation [source feasibility spike](JOB_SOURCE_RESEARCH.md), which also investigates Just Join IT, No Fluff Jobs, LinkedIn and international remote sources. Docker Compose and the stack in [foundation architecture snapshot](ARCHITECTURE.md) are accepted. Model IDs, license, actual sources, retention exceptions and budget limits remain open or proposed defaults.
