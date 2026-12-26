# Export and import

> Export an organisation's Tracker data as JSON Lines with verified attachment hashes and restore it into an empty instance.

Skribly Tracker exports every table of a single organisation to a JSON Lines archive (`.jsonl`) using `@skribly/core/export` and restores that archive into a clean, empty instance.

## Export an organisation

```sh
npm run export -- --org <organisation-uuid> --out ./backup/org.jsonl
```

The command writes:

- `./backup/org.jsonl` — one schema-validated JSON record per line: a `meta` header, every tenant table row in foreign-key order, and an `attachment` entry with a SHA-256 digest for each file.
- `./backup/org.jsonl.attachments/` — copies of the organisation's attachment files from `TRACKER_STORAGE_PATH` (created when at least one attachment file is present).

### Time entries

`time.time_entries` is omitted by default and noted in both the archive metadata and CLI output. Pass `--include-time` when exporting an instance where time tracking is enabled:

```sh
npm run export -- --org <organisation-uuid> --out ./backup/org.jsonl --include-time
```

## Import into an empty instance

Run migrations on the target database first, then import the archive:

```sh
npm run db:migrate
npm run import -- --in ./backup/org.jsonl
```

Safety checks enforced on import:

- **Empty instance only** — import refuses to run if the target database already has any workspace or user row.
- **Attachment integrity** — every attachment file's SHA-256 digest and path boundary are verified before writing to `TRACKER_STORAGE_PATH`.
- **Transactional restore** — rows are inserted in foreign-key order inside `db.tx(orgId, ...)` and PostgreSQL identity sequences are advanced to `MAX(id)`.

An imported organisation keeps its agent sessions, links and history. In 0.6.0 the lists that ask only for changes, such as the agent sessions on the issue page, stay empty after an import. The fix is on the development line and ships with the next release.

## Keep the archive safe

The archive holds everything of the organisation, also the hashes of passwords and tokens, the open sessions and the secrets of webhooks. Keep it where you would keep a backup of the database, and delete it after the import.
