# Configuration

> The environment variables that configure Skribly Tracker - application, databases, sign-in, sessions, the Tracker's own limits, and the extra variables of the Docker Compose stack.

Skribly Tracker reads its settings from the environment. A `.env` file in the folder it starts from is optional: values from the real environment win over it. Start from `.env.example`. The Docker image holds no `.env` file, so Docker Compose passes every variable to the containers itself.

:::note[The Node edition]
This page describes the Node edition of the Tracker (Node 26, PostgreSQL), which is on the `develop` and `main` branches and not yet released. The released version 0.1.27 is the Laravel edition and read other variables.
:::

A value that is missing or invalid stops the start with a message that names the variable. The defaults below are what the app uses when a variable is not set; `.env.example` sets a few of them differently for a local machine, and says so in the last column.

## Tracker

| Variable | Default | What it does |
| --- | --- | --- |
| `PORT` | `8100` | Port the app listens on. Docker Compose publishes it on `127.0.0.1` only, named `TRACKER_PORT` there |
| `TRACKER_ADMIN_PASSWORD` | empty | Password of the demo administrator `admin@demo.skribly.test`. Without it, the seeded demo logins use the public demo password. The demo data is never seeded when `APP_ENV` is `production` |
| `TRACKER_MAX_UPLOAD_KB` | `10240` | Largest attachment, in kilobytes |
| `TRACKER_WEBHOOK_TIMEOUT` | `5` | Seconds a webhook delivery may take before it is abandoned |
| `TRACKER_WEBHOOK_ALLOW_PRIVATE` | `false` | Lets webhooks reach private and local addresses, for development only. The Tracker refuses to start with it set when `APP_ENV` is `production` |
| `TRACKER_STORAGE_PATH` | `storage/app/private` | Folder for uploaded attachments. Docker Compose keeps it in the `app-storage` volume |
| `TRACKER_VERSION` | `0.1.0` | Version shown in the interface and in the webhook `User-Agent` |

## Application

| Variable | Default | What it does |
| --- | --- | --- |
| `APP_NAME` | `Skribly` | Name in the interface and in e-mails; `.env.example` sets `Skribly Tracker` |
| `APP_ENV` | `production` | `production` for a real install, `local` for development; `.env.example` sets `local`. Production turns off the local sign-in and the demo data and requires the Skribly ID variables below |
| `APP_DEBUG` | `false` | Leave it `false` in production |
| `APP_URL` | `http://localhost` | Public address; used in issue and attachment URLs in the API. Without a trailing slash. On an `https` address in production, session cookies are always `Secure` |
| `APP_TIMEZONE` | `UTC` | Time zone of timestamps in the API and webhooks; `.env.example` sets `Europe/Warsaw` |
| `APP_LOCALE` | `en` | Default interface language, `en` or `pl`; people choose their own on the profile page |
| `APP_FALLBACK_LOCALE` | `en` | Language used when a translation is missing |
| `LOG_LEVEL` | `debug` | One of `trace`, `debug`, `info`, `warn`, `error` or `fatal`; `.env.example` sets `info`. Use `info` or higher in production |
| `TRUSTED_PROXY_HOPS` | `0` | How many reverse proxies in front of the app may name the visitor in `X-Forwarded-For`, from 0 to 5. Use `1` behind nginx, or every visitor looks like the proxy |

## Databases

| Variable | Default | What it does |
| --- | --- | --- |
| `DATABASE_URL` | none, required | PostgreSQL connection URL of the app. On a server it is the `tracker_app` login |
| `DATABASE_SYSTEM_URL` | `DATABASE_URL` | URL of the `tracker_system` login, used by the background worker (pg-boss) |
| `DATABASE_MIGRATION_URL` | `DATABASE_URL` | URL of the `tracker_owner` login, used only to run migrations |

Locally the three can be the same superuser URL: requests still run as a restricted database role under row-level security. On a server give each its own login; see [Self-hosting](/tracker/self-hosting/).

## Sign-in and sessions

| Variable | Default | What it does |
| --- | --- | --- |
| `TRACKER_ID_ISSUER` | none | Address of Skribly ID, `https://id.skribly.pl`; plain `http` only on a loopback address |
| `TRACKER_ID_CLIENT_ID` | `tracker` | The client id the Tracker is registered under in Skribly ID |
| `TRACKER_ID_CLIENT_SECRET` | none | The client secret registered in Skribly ID, at least 32 characters. Set it together with the issuer, or neither |
| `TRACKER_LOCAL_SIGN_IN` | on outside production | The Tracker's own e-mail and password sign-in. Refused in production, where people sign in through Skribly ID, and the issuer and the secret are required |
| `SESSION_LIFETIME` | `120` | Minutes until a browser session expires |
| `SESSION_SECURE_COOKIE` | `false` | Marks session cookies `Secure`. Set it to `true` behind HTTPS |

## Docker Compose

The Compose file reads a few more variables. Set them in your shell or in `.env`.

| Variable | Default | What it does |
| --- | --- | --- |
| `POSTGRES_PASSWORD` | none, required | Password of the database container. The container refuses to start without it |
| `POSTGRES_USER` | `postgres` | Database user of the local stack |
| `POSTGRES_DB` | `skribly_tracker` | Database name. It is read only when the volume is created, so an install that already holds data keeps its name |
| `TRACKER_DB_PORT` | `5432` | Host port of the database, published on `127.0.0.1` only |
| `TRACKER_IMAGE` | `skribly-tracker:latest` | Image of the production services |
| `BACKUP_DIR` | `./.data/backups` | Folder that is mounted as `/backups` in the database container |

## Clients

Clients of the Tracker read two variables of their own. Skribly Agent passes them to every agent session, and agent-skills reads them from the environment or its credentials file:

| Variable | Example |
| --- | --- |
| `SKRIBLY_TRACKER_URL` | `http://localhost:8100` |
| `SKRIBLY_TRACKER_TOKEN` | A [personal access token](/tracker/tokens/) |

## Read next

- [Self-hosting with Docker](/tracker/self-hosting/)
- [Personal access tokens](/tracker/tokens/)
- [REST API guide](/tracker/rest-api/)
