# API and webhook limits

> Rate limits, payload size limits, pagination caps, and webhook delivery limits enforced by Skribly Tracker.

Every rate limit and size limit in Skribly Tracker is identical for every organisation and does not vary by account. Each row matches `src/api/limits.ts` in the Tracker repository.

| Limit | Value | Enforced by |
| --- | --- | --- |
| Requests | 240 a minute per person, across all their tokens and the MCP tools; 429 | `API_LIMIT_PER_MINUTE`, `src/api/guard.ts` and `src/api/tool.ts` |
| Password change | 10 attempts a minute per person; 429 | `PASSWORD_ATTEMPTS_PER_MINUTE`, the access module |
| Sign-in | 10 attempts a minute per e-mail address and client address; 429 | `LOGIN_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Password confirmation | 10 attempts a minute per person; 429 | `CONFIRM_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Request body | 1 MB; 413 above it | `JSON_BODY_LIMIT`, `src/api/body-limit.ts` |
| Upload body | 20 MB; 413 above it | `UPLOAD_BODY_LIMIT`, `src/api/body-limit.ts` |
| Attachment file | 10 MB (`TRACKER_MAX_UPLOAD_KB`); 422 above it | Core tracker environment schema, the attachments module |
| Page size (`per_page`) | 1 to 100, default 25; 422 outside | `MAX_PER_PAGE`, `DEFAULT_PER_PAGE` of core contracts |
| Search results (`limit`) | 1 to 100, default 50; 422 outside | `DEFAULT_SEARCH_LIMIT` and `SearchQuerySchema` of core contracts |
| `Idempotency-Key` | up to 255 characters, kept for 72 hours | `IDEMPOTENCY_KEY_MAX_LENGTH`, `IDEMPOTENCY_KEY_TTL_SECONDS` of core API |
| Webhook request timeout | 5 seconds (`TRACKER_WEBHOOK_TIMEOUT`) | Core tracker environment schema |
| Webhook delivery tries | 3 tries, 10 and then 60 seconds apart | `WEBHOOK_DELIVERY_POLICY` of core |
| Webhook delivery log | the last 50 attempts per webhook | `DELIVERY_LOG_LIMIT`, the webhooks module |
| Webhook secret key | 24 to 64 bytes for Standard Webhooks; new secrets have 32 | `STANDARD_WEBHOOK_SECRET_BYTES` of core, `standardSecretOf` |
| Webhook timestamp tolerance | 5 minutes either way, checked by the receiver | `STANDARD_WEBHOOK_TOLERANCE_SECONDS` of core verifier |

## Read next

- [REST API guide](/tracker/rest-api/)
- [Webhooks and signing](/tracker/webhooks/)
- [Configuration](/tracker/configuration/)
