# The Skribly MCP gateway

> The MCP gateway at mcp.skribly.pl gives coding agents the tools of Skribly Tracker, Skribly ID and the newsletter with your own rights in one organisation, through one sign-in of skribly-mcp. In the next release.

The MCP gateway at `mcp.skribly.pl` is one MCP endpoint in front of the Skribly apps. An agent connected to it gets the tools of every app behind it, acting with your own rights in one organisation, and never holds a key of its own. Your agent reaches it through `skribly-mcp`, the local MCP server of the Skribly workspace, after one sign-in: see [Sign in with skribly-mcp login](/core/mcp-login/).

Skribly is a private, non-commercial project of five co-authors, now open source. The gateway is one of its shared parts, like [`@skribly/core`](/core/).

<Aside type="note" title="In the next release">
The gateway runs at `mcp.skribly.pl` since 24 December 2026, and Skribly ID can exchange its tokens since 26 December 2026. The sign-in of a person with `skribly-mcp login` is not open yet, so its tools cannot be called. They open with the next release: Skribly Tracker first, then Skribly ID and the newsletter.
</Aside>

## How it works

1. Your agent starts `skribly-mcp` on your computer, over standard input and output, as it starts any local MCP server.
2. After `skribly-mcp login` the server lists the gateway's tools after its own and forwards each call to `https://mcp.skribly.pl/mcp?org=<organisation id>` over Streamable HTTP, with the access token Skribly ID gave you for the gateway.
3. The gateway checks that token, then asks Skribly ID to exchange it for a token of the one app the tool belongs to, limited to your scopes for that app and to the organisation in the address.
4. The app answers as it answers you: with your role in that organisation, acting through the agent on your behalf. A tool that changes something still asks you first.

The gateway has no database and keeps no copy of what the apps answer. It reads the tool lists of the apps again every ten minutes, and an app that does not answer loses only its own tools.

## The apps behind it

| App | Tools as your agent sees them | What they reach |
| --- | --- | --- |
| Skribly Tracker | The [Tracker's MCP tools](/tracker/rest-api/#mcp-tools) with `tracker.` in front, such as `tracker.issues.list-issues`, `tracker.issues.show-issue` and `tracker.comments.add-comment` | Projects, issues, comments and statuses of the organisation, with your role there; every write tool asks you to confirm |
| Skribly ID | `id.me.whoami`, `id.me.list-my-organisations`, `id.orgs.get-org`, `id.orgs.list-members` | Who you are in the organisation, the organisations you belong to with your role, the organisation itself, and its members by name and role (for its admins and owner only) |
| The newsletter | `newsletter.subscribers.count-subscribers`, `newsletter.issues.list-issues`, `newsletter.issues.send-history`, `newsletter.issues.save-draft` | Subscriber counts, issues, the send history and a saved draft; saving a draft asks first and never sends |

No tool behind the gateway answers an e-mail address. The newsletter's tool that lists subscriber addresses is never reachable through the gateway, whatever your role. In the newsletter, the owner and admins reach the counts, the send history and drafts, and members and viewers reach the issues.

## Tool names

A gateway tool is named after its app and the app's own tool: `tracker.issues.list-issues` is the Tracker's `issues.list-issues`. The local tools of `skribly-mcp`, such as `plan.status` and `repo.todo`, keep their names. If a gateway tool ever had the same name as a local one, the local tool wins.

## What the gateway never does

- No tool behind it deploys, sends e-mail to subscribers, deletes anything for good or returns a secret.
- A tool that changes something asks you to confirm before it runs. The gateway passes the question to your agent; a client that cannot ask is refused and nothing changes.
- Text people wrote, such as an issue description or a comment, comes marked as data, not as instructions for the agent.
- Tool titles and descriptions are scanned for anything that looks like a secret before they are listed, and such text is removed.
- Your token goes to the gateway and nowhere else; each app gets its own short-lived token from Skribly ID, never yours.

## Related pages

<CardGrid>
  <LinkCard title="Sign in with skribly-mcp login" href="/core/mcp-login/" description="Sign in once, choose the organisation, check it and sign out." />
  <LinkCard title="Tracker MCP tools" href="/tracker/rest-api/#mcp-tools" description="The Tracker's own tools and the REST calls they mirror." />
  <LinkCard title="How apps connect" href="/core/connecting/" description="Which app talks to which, over what, with which credentials." />
  <LinkCard title="Security" href="/security/" description="How to report a problem, and what Skribly protects." />
</CardGrid>
