# Ensign Key Projects - Read-Only MCP Server (`mcp-readonly/`)

A standalone, zero-mutation MCP server (`stdio` transport only) backed directly by the authoritative SQLite database (`~/Local-Infra/data/key-projects.sqlite`) rather than legacy `data/projects.json`.

## Security & Authorization Boundaries

- **True read-only SQLite:** Opens `KEY_PROJECTS_DB` with `new DatabaseSync(path, { readOnly: true })` and `PRAGMA query_only = ON`.
- **Fail-closed on missing/stale data:** If `KEY_PROJECTS_DB` is missing, unreadable, or lacks the `projects` table, every tool fails closed with an error. It **never** falls back to repo `data/projects.json`.
- **Zero mutation surface:** Exposes only 7 read-only tools (`list_key_projects`, `search_key_projects`, `get_project_status`, `get_user_quadrants`, `get_role_summary`, `get_mikes_1on1_report`, `get_data_health`). Any write/mutation tool name fails closed.
- **Explicit local single-user boundary:** Role filters (`user`, `role`) are UI views, not authentication. Access is gated on local `stdio` transport plus OS user check (`KEY_PROJECTS_MCP_ALLOWED_OS_USER`, default `robbagley`). Optional `KEY_PROJECTS_MCP_SCOPED_PERSON` locks a session to one coworker and denies cross-user or department-wide queries.
- **No public exposure / no private logs:** Never binds an HTTP port and never logs project titles, descriptions, or credentials to stderr.

## Limitations

- **ChatGPT custom apps currently unavailable:** This server provides verified local MCP functionality (`stdio`) for Codex, Antigravity, and Claude Code. Connecting it to a ChatGPT workspace agent remains blocked until custom ChatGPT apps/MCP connections are available on the account and an approved authenticated transport is reviewed.
- **Not yet registered or live:** Per review gates, this server is staged on branch `antigravity/key-projects-readonly-mcp` and has NOT been registered in `mcp_config.json` or restarted into any live service.

## Rollback

No live services, databases, or `mcp_config.json` entries were modified. To remove this staged implementation completely, delete the worktree and branch:

```bash
git -C /Users/robbagley/CCowork-Local-Apps/ensign-key-projects-dashboard worktree remove /Users/robbagley/Local-Infra/worktrees/key-projects-readonly-mcp
git -C /Users/robbagley/CCowork-Local-Apps/ensign-key-projects-dashboard branch -D antigravity/key-projects-readonly-mcp
```
