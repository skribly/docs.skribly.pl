# Skribly CLI

> Command-line interface for searching, inspecting, linking, and updating the Skribly work graph over the MCP gateway.

The Skribly CLI (`skribly`, package `@skribly/cli`) provides terminal access to the shared Skribly work graph over the Skribly MCP gateway (`https://mcp.skribly.pl/mcp`) using the same OAuth 2.1 device-flow login, scopes, and audit trail as MCP clients.

:::note[Not released yet]
The CLI is in development and is not published as a package. The sign-in it needs is not open yet either, see [The MCP gateway](/core/mcp-gateway/). This page describes how it will work.
:::

## Requirements and sign-in

- **Runtime:** Node 26 or newer.
- **Sign-in:** run `skribly login` to reuse the Skribly ID device-flow login. Access tokens are never printed to stdout or stderr and are never written to plain project files.
- **Environment:** point to a custom gateway with `SKRIBLY_MCP_URL` (defaults to `https://mcp.skribly.pl/mcp`).

## Commands

| Command | Purpose |
| :--- | :--- |
| `skribly search <query>` | Discover issues, sessions, and related work-graph items via `tracker.graph.search`. |
| `skribly get <type> <id>` | Fetch full details for a work-graph item via `tracker.graph.get`. |
| `skribly issues [query]` | Search issues in the work graph. |
| `skribly sessions [query]` | Search coding-agent sessions in the work graph. |
| `skribly link <from> <to>` | Link two work-graph items (mutating command). |
| `skribly update <id> <fields>` | Update a work-graph item (mutating command). |

## Output modes and write safety

- **Human and script output:** every command prints human-readable plain text by default and machine-readable JSON when `--json` is passed.
- **Write confirmation:** every mutating command (`link`, `update`) asks for interactive confirmation in a terminal and refuses non-interactive execution unless `--yes` is explicitly passed.
