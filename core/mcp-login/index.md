# Sign in with skribly-mcp login

> skribly-mcp login signs you in to the Skribly MCP gateway through Skribly ID, so your agents see the gateway's tools next to the local ones - the organisation, SKRIBLY_ORG, --local-only, the doctor, error codes and where the sign-in is stored. In the next release.

`skribly-mcp` is the local MCP server of the Skribly workspace. Your agents start it over standard input and output, and it answers read-only tools about the workspace, its plan and its repositories, with no network of its own. `skribly-mcp login` signs you in to [the MCP gateway](/core/mcp-gateway/) once; from then on the same server also lists the gateway's tools and calls them with your rights.

This page is about the sign-in. The MCP server of Skribly Agent, `skribly mcp`, is another server, described in [The Skribly MCP server](/agent/skribly-mcp/).

<Aside type="note" title="In the next release">
`skribly-mcp login`, `logout` and the gateway tools are finished on the development line of `skribly-mcp`. The gateway runs, but Skribly ID does not take this sign-in yet; everything on this page opens with the next release. `skribly-mcp` is not published as a package yet: from a checkout of its repository the command is `node scripts/skribly-mcp.mjs`.
</Aside>

## Before you start

- `skribly-mcp` is installed for your agents. `skribly-mcp install` writes one entry named `skribly` into every agent it finds: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Copilot in VS Code, and Skribly Agent through Claude Code's entry. `--dry-run` shows what would change.
- You have an account at Skribly ID and belong to an organisation. Its id is on your Skribly ID account page.

## How to sign in

<Steps>

1. Run the login with your organisation:

   ```bash
   skribly-mcp login --org <organisation id>
   ```

2. The command prints a Skribly ID address and waits five minutes. Open the address in your browser, sign in and agree to the scopes the gateway asks for. Nothing opens a browser for you.

3. The browser comes back to `http://127.0.0.1:47823/callback`, and the command says where it stored the sign-in.

4. Restart your agent. `skribly-mcp` now lists the gateway's tools after its own.

</Steps>

| Option | What it does | Default |
| --- | --- | --- |
| `--org <organisation id>` | The organisation your calls act in. Without one the apps refuse most calls, and the command says so | None |
| `--gateway <url>` | Another gateway, an `https` address without a query | `SKRIBLY_MCP_GATEWAY`, else `https://mcp.skribly.pl` |
| `--port <n>` | Another port for the callback; Skribly ID must list it | `47823` |
| `--lang pl` | Polish output; also `SKRIBLY_MCP_LANG` | English |

The sign-in uses the authorization code flow with PKCE, as a public client without a secret. The callback listens on `127.0.0.1` only and takes the one answer that belongs to this login.

## Where the sign-in is stored

One JSON file of mode 0600, in a folder of mode 0700, that only your user can read:

| System | File |
| --- | --- |
| macOS and Linux | `$XDG_CONFIG_HOME/skribly-mcp/credentials.json`, else `~/.config/skribly-mcp/credentials.json` |
| Windows | `%APPDATA%\skribly-mcp\credentials.json` |
| Any | The file `SKRIBLY_MCP_CREDENTIALS` names |

It holds the addresses of the gateway and of Skribly ID, the access token and when it ends, the refresh token, the scopes and the organisation. A file that is a link, sits in a folder that is a link, or can be read by other users is refused and never used; the local tools keep working and one notice says why. Like the sign-ins of ssh and other command-line tools, the file can be read by any program you run as yourself.

The server refreshes the access token by itself a minute before it ends, or after the gateway refuses it. Several servers of yours share one refresh, so none of them spends the refresh token twice. An unused sign-in ends after 14 days. No command, notice or tool answer shows a token.

## Choose the organisation

The organisation you gave at login is stored with the sign-in. `SKRIBLY_ORG` overrides it for a server started with that variable. Many agents pass only `PATH` and `HOME` to the servers they start, so put `SKRIBLY_ORG` in the `env` of the `skribly` entry if you rely on it. A value that is not an organisation id turns the gateway tools off with one notice; the local tools keep working. To switch organisations, run the login again or change `SKRIBLY_ORG`.

## How the gateway tools appear

- Before it answers the agent, the server lists the gateway's tools, waiting at most five seconds in all. If the gateway answers later, the tools are added then and the agent is told that the list changed.
- The gateway's tools come after the local tools, under the gateway's names such as `tracker.issues.list-issues` and `id.me.list-my-organisations`, with their own schemas and annotations. A local tool keeps its name if a gateway tool has the same one.
- The list is read again every ten minutes, and the agent is told when it changed.
- Each call opens one connection to `https://mcp.skribly.pl/mcp?org=<organisation id>` with your token and nothing else of yours, follows no redirect, and stops when the agent cancels the call.
- A tool that changes something asks you to confirm through your agent before it runs.
- Without a stored sign-in the server is exactly the local server, with only its local tools.

## Local tools only

`skribly-mcp serve --local-only` leaves the gateway out for one run, even when you are signed in. Add `--local-only` to the arguments of the `skribly` entry of an agent that should see only the local tools.

## Check the sign-in

`skribly-mcp doctor` starts the server, checks every agent's entry and ends with one `gateway` line:

```text
ok         gateway        signed in to https://mcp.skribly.pl, organisation <organisation id>
none       gateway        not signed in; run skribly-mcp login for the gateway tools
broken     gateway        <why the stored sign-in cannot be used>
```

The organisation it shows is `SKRIBLY_ORG` when set, else the stored one.

## Sign out

`skribly-mcp logout` revokes the sign-in at Skribly ID and deletes the file. If Skribly ID cannot be reached, the file is deleted anyway and the command says so; the sign-in then ends on its own within 14 days.

## When a gateway tool fails

The local tools keep working whatever the gateway does. A gateway that does not answer at start leaves only the local tools and one notice. A failed call answers a tool error with a problem and one of these codes:

| Code | Status | What happened | What to do |
| --- | --- | --- | --- |
| `signed-out` | 401 | There is no sign-in, or Skribly ID ended it | Run `skribly-mcp login` again |
| `unauthorized` | 401 | The gateway refused the token even after a refresh | Run `skribly-mcp login` again |
| `forbidden` | 403 | Your scopes or your role in the organisation do not allow the tool | Ask an admin of the organisation |
| `refused` | 4xx | The gateway refused the call; its own reason, at most 300 characters, is in `detail` | Read the detail |
| `rate-limited` | 429 | Too many calls; `retryAfter` says how long to wait | Wait and try again |
| `unreachable` | 503 | The gateway cannot be reached | Try again later |
| `refresh-failed` | 503 | Skribly ID could not renew the sign-in; the stored sign-in is kept | Try again later |
| `timeout` | 504 | No answer in time | Try again later |
| `protocol` | 502 | The answer was not valid MCP | Report it |

## Variables

| Variable | What it does |
| --- | --- |
| `SKRIBLY_ORG` | The organisation of the calls, over the stored one |
| `SKRIBLY_MCP_GATEWAY` | The gateway the login uses, such as a test host |
| `SKRIBLY_MCP_CLIENT_ID` | Another client id at Skribly ID than `skribly-mcp` |
| `SKRIBLY_MCP_CREDENTIALS` | Another file for the sign-in |
| `SKRIBLY_MCP_LANG` | `pl` for Polish output |

## Related pages

<CardGrid>
  <LinkCard title="The Skribly MCP gateway" href="/core/mcp-gateway/" description="What the gateway is and which apps are behind it." />
  <LinkCard title="Tracker MCP tools" href="/tracker/rest-api/#mcp-tools" description="The Tracker's own tools and the REST calls they mirror." />
  <LinkCard title="The Skribly MCP server" href="/agent/skribly-mcp/" description="The MCP server of Skribly Agent, another server." />
  <LinkCard title="How apps connect" href="/core/connecting/" description="Which app talks to which, over what, with which credentials." />
</CardGrid>
