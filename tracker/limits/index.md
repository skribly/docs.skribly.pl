# API and webhook limits

> Rate limits, payload size limits, pagination caps, and webhook delivery limits enforced by Skribly Tracker.

Every rate limit and size limit in Skribly Tracker is identical for every organisation and does not vary by account. Each row matches `src/api/limits.ts` in the Tracker repository.

| Limit | Value | Enforced by |
| --- | --- | --- |
| Requests | 240 a minute per person, across all their tokens and the MCP tools; 429 | `API_LIMIT_PER_MINUTE`, `src/api/guard.ts` and `src/api/tool.ts` |
| Page reads | 1200 a minute per person, the reads the pages make on the server; 429 | `PAGE_READ_LIMIT_PER_MINUTE`, `src/api/guard.ts` |
| Password change | 10 attempts a minute per person; 429 | `PASSWORD_ATTEMPTS_PER_MINUTE`, the access module |
| Sign-in | 10 attempts a minute per e-mail address and client address; 429 | `LOGIN_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Password confirmation | 10 attempts a minute per person; 429 | `CONFIRM_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Request body | 1 MB; 413 above it | `JSON_BODY_LIMIT`, `src/api/body-limit.ts` |
| Upload body | 20 MB; 413 above it | `UPLOAD_BODY_LIMIT`, `src/api/body-limit.ts` |
| Attachment file | 10 MB (`TRACKER_MAX_UPLOAD_KB`); 422 above it | Core tracker environment schema, the attachments module |
| CSV import of issues | 2000 rows, 100 columns, 2 MB; 60 requests, then 150 a minute | `ISSUE_IMPORT_*` of `src/api/limits.ts`, the page `/issues/import` |
| Page size (`per_page`) | 1 to 100, default 25; 422 outside | `MAX_PER_PAGE`, `DEFAULT_PER_PAGE` of core contracts |
| Search results (`limit`) | 1 to 100, default 50; 422 outside | `DEFAULT_SEARCH_LIMIT` and `SearchQuerySchema` of core contracts |
| Delta sync page (`limit`) | 1 to 500, default 100; 422 outside | `DELTA_LIMIT_MAX`, `DELTA_LIMIT_DEFAULT` of core API, the `/sync/*` routes |
| Inbox list | the first 100 items of the person | `INBOX_PAGE_MAX` of core contracts, the inbox module |
| Project tree | 5 levels; 422 above it | `PROJECT_DEPTH_MAX` of core contracts, `src/modules/projects/tree.ts` |
| Wiki of a project | 500 pages, 6 levels, a text of up to 65000 characters; 422 above it | `WIKI_PAGES_MAX`, `WIKI_DEPTH_MAX`, `WIKI_BODY_MAX` of core contracts, the wiki module |
| Custom fields | 50 a project, 100 options a field, names of up to 60 characters; 422 above it | `CUSTOM_FIELDS_MAX`, `CUSTOM_FIELD_OPTIONS_MAX`, `CUSTOM_FIELD_NAME_MAX` of core contracts |
| Custom field text | 255 characters, a long text 10000, a link 2000; 422 above it | `readCustomFieldValue` of core contracts, the issues module |
| Custom field number | up to 999999999999 either way, a decimal with 3 places; 422 outside | `readCustomFieldValue` of core contracts, the issues module |
| Agent activity text | 64 KiB of UTF-8, counted in bytes; 422 above it | `AGENT_ACTIVITY_TEXT_MAX_BYTES` of core contracts |
| Agent plan | 50 steps of up to 200 characters; 422 above it | `AGENT_PLAN_STEPS_MAX`, `AGENT_PLAN_STEP_TITLE_MAX` of core contracts |
| Agent session activity | the last 100 entries of a session | `AGENT_SESSION_ACTIVITY_LIST_MAX` of core contracts, the agent-sessions module |
| `Idempotency-Key` | up to 255 characters, kept for 72 hours | `IDEMPOTENCY_KEY_MAX_LENGTH`, `IDEMPOTENCY_KEY_TTL_SECONDS` of core API |
| Webhook request timeout | 5 seconds (`TRACKER_WEBHOOK_TIMEOUT`) | Core tracker environment schema |
| Webhook delivery tries | 3 tries, 10 and then 60 seconds apart | `WEBHOOK_DELIVERY_POLICY` of core |
| Webhook delivery log | the last 50 attempts per webhook | `DELIVERY_LOG_LIMIT`, the webhooks module |
| Webhook secret key | 24 to 64 bytes for Standard Webhooks; new secrets have 32 | `STANDARD_WEBHOOK_SECRET_BYTES` of core, `standardSecretOf` |
| Webhook timestamp tolerance | 5 minutes either way, checked by the receiver | `STANDARD_WEBHOOK_TOLERANCE_SECONDS` of core verifier |

## Limits outside the table

- **Issues that move together.** A change of a date that would move more than 200 [following issues](/tracker/planning/#issues-that-follow-each-other) is refused with 422, and nothing is written.
- **Work records.** A session of an agent takes entries for 24 hours after it ends; later ones get 422. The [work record](/tracker/agent-work/) shows the newest 200 entries of each kind in a session and counts all of them.
- **Limits a project sets itself.** A project may have a [monthly limit](/tracker/agent-work/#set-a-monthly-limit) on the cost and the sessions of its agents. At the limit a new session gets 409 and a running one goes on.

## Read next

- [REST API guide](/tracker/rest-api/)
- [Webhooks and signing](/tracker/webhooks/)
- [Configuration](/tracker/configuration/)
