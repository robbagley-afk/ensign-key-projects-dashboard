# Ensign Key Projects - Read-Only MCP Server (`mcp-readonly/`)

A standalone, zero-mutation MCP server (`stdio` transport only) backed directly by the authoritative SQLite database (`~/Local-Infra/data/key-projects.sqlite`) rather than legacy `data/projects.json`.

## Security & Authorization Boundaries

- **True read-only SQLite:** Opens `KEY_PROJECTS_DB` with `new DatabaseSync(path, { readOnly: true })` and `PRAGMA query_only = ON`.
- **Fail-closed on unavailable data:** If `KEY_PROJECTS_DB` is missing, unreadable, or lacks the `projects` table, every tool fails closed with an error. It **never** falls back to repo `data/projects.json`.
- **Zero mutation surface:** Exposes only 7 read-only tools (`list_key_projects`, `search_key_projects`, `get_project_status`, `get_user_quadrants`, `get_role_summary`, `get_mikes_1on1_report`, `get_data_health`). Any write/mutation tool name fails closed.
- **Explicit local single-user boundary:** Role filters (`user`, `role`) are UI views, not authentication. Access is gated on local `stdio` transport plus OS user check (`KEY_PROJECTS_MCP_ALLOWED_OS_USER`, default `robbagley`). Optional `KEY_PROJECTS_MCP_SCOPED_PERSON` limits rows to exact canonical assignments for one coworker, including health counts and freshness. Organization-wide reports and direct-report expansion are unavailable in scoped mode. Set a specific coworker or leave the variable unset for authorized local team-wide use.
- **No public exposure / no private logs:** Never binds an HTTP port and never logs project titles, descriptions, or credentials to stderr.

## Local registration

Register an absolute Node executable and the absolute path to `mcp-readonly/index.js` from a reviewed release checkout. Configure the expected local OS user and database path in the client entry. Keep personal workspaces and network transports separate from the local Ensign registration. After changing the entry, verify the client starts the server and lists only the read tools. Use health metadata and fictional fixtures for release checks.

To roll back a registration, remove the new entry or disable it in the client and restore a previously approved configuration. An MCP configuration change does not require a dashboard restart or data migration.
