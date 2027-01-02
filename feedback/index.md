# Skribly Feedback

> Public roadmap, product boards, Skribly ID voting, idea submission, moderated comments, follows with RFC 8058 unsubscribe, PL/EN public copy, RSS/JSON feeds, and read-only MCP tools.

Skribly Feedback (`feedback.skribly.pl`) publishes the public roadmap of Skribly products directly from Skribly Tracker without exposing internal issue descriptions, assignees, or reporters.

:::note[Live since 26 December 2026]
The roadmap, voting, comments, the changelog and the feeds work. Three parts below are built and not switched on yet: the form for ideas (write by e-mail or on Discord until then), following a card and the MCP tools.
:::

## Public roadmap and product boards

- **Three columns:** `Planned`, `In progress`, and `Shipped` projected from Tracker issues carrying the public roadmap label (`public:roadmap`).
- **Product boards:** filter the roadmap by public product (`/roadmap?board=<id>`) derived from `@skribly/core/registry`.
- **PL and EN public copy:** maintainers (`roadmap.copy:admin`) can write Polish and English titles and summaries per card on `/roadmap/<KEY>`, served publicly via `GET /api/v1/roadmap/copy` with zero personal identifiers.
- **Shipped changelog links:** `done` items tagged with `release:<tag>` link directly to the corresponding anchor on `docs.skribly.pl/changelog/`.

## Voting, ideas, follows, and moderated comments

- **Upvotes and vote-union merge:** sign in with Skribly ID to cast one idempotent upvote per account per roadmap item. Aggregate counts (`GET /api/v1/votes/counts`) and top open ideas (`GET /api/v1/votes/top`) are public with no account identifiers. Admins can merge duplicate items in a single transaction (`POST /api/v1/votes/merge`) while deduplicating overlapping voters.
- **Ideas and optional duplicate suggestions:** signed-in visitors can propose features at `/ideas/new`. Submissions are rate-limited, protected by Turnstile, and forwarded to Skribly Tracker as issues. Optional full-text duplicate suggestions run only when explicitly enabled.
- **Explicit follows and RFC 8058 one-click unsubscribe:** signed-in users can opt into status-change updates from `/roadmap/<KEY>` (`POST /api/v1/roadmap/follows`; voting never auto-follows) and unsubscribe in one click via HMAC-signed tokens (`POST /api/v1/roadmap/unsubscribe`).
- **Moderated comments and reporting:** comments submitted on `/roadmap/<KEY>` start in `pending` state and never appear publicly until approved on `/moderation` (where moderators can record a statement of reasons on rejection). Signed-in users can report approved comments for re-review (`POST /api/v1/comments/report`).
- **GDPR export and erasure:** account data export and erasure remove personal votes and comments and anonymise submitted ideas.

## Feeds, webhooks, embeds, and MCP

- **Localized feeds:** RSS (`/en/feed.xml`, `/pl/feed.xml`) and JSON Feed (`/en/feed.json`, `/pl/feed.json`) with `<link rel="alternate">` auto-discovery.
- **Tracker sync:** a 10-minute idempotent reconciliation service with bounded retries and snapshot expiry, paired with a signed Standard Webhooks receiver at `POST /api/v1/roadmap/webhook` (HMAC-SHA256, 5-minute replay window).
- **Sandboxed embeds:** `GET /embed/roadmap` serves a zero-script, zero-tracking HTML view with an explicit HTTPS `frame-ancestors` CSP, `Referrer-Policy: no-referrer`, and origin-checked `postMessage` validation.
- **Read-only MCP tools:** `/mcp` exposes three tools behind the Skribly MCP gateway, with no voter identities. The gateway publishes each one with the prefix `feedback.`.
  - `items.list`: lists public roadmap cards a page at a time. Optional inputs: `status` (`planned`, `in_progress` or `done`), `product` (the id of an app, such as `tracker`), `sort` (`updated`, the default, or `votes`; the latest or the highest first), `limit` (1 to 50, default 20) and `cursor` (the `nextCursor` of the previous page, with the same `sort`).
  - `items.get`: reads one public card and its newest approved comments by `slug`, as `items.list` returns it.
  - `votes.summary`: sums up the votes of each column and the ten cards with the most votes, optionally for one `product`.
