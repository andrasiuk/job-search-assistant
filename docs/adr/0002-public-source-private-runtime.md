# ADR 0002: Public source and private runtime data

- Status: Accepted.
- Context: The source repository is public while the first application deployment is a local single-user installation.
- Decision: Commit source, documentation, placeholder configuration and synthetic fixtures only. Keep credentials, personal profile/CV files, generated application documents, databases, backups, uploads and private logs outside Git and Docker build contexts. Runtime data uses private persistent storage.
- Consequences: Ignore rules, Docker build-context exclusions, environment validation and secret scanning are mandatory. Public visibility never implies public runtime data.
