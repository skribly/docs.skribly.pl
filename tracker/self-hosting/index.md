# Self-hosting with Docker

> Run Skribly Tracker on your own machine or server with Docker Compose, or without Docker, and keep its data across restarts.

The Tracker ships with a Docker Compose stack: PostgreSQL 18.7 with pgvector 0.8.7 (`pgvector/pgvector:0.8.7-pg18-trixie`), the app, and a worker that delivers webhooks and runs background jobs (pg-boss). The app and the worker run from one Node 26 image. There is no nginx, MySQL, Vite or PHP in the stack.

:::note[The Node edition]
This page describes the Node edition of the Tracker, released from 0.2.0 on. Versions up to 0.1.27 are the Laravel edition, with its own stack.
:::

:::note[Access]
The repository is private for now, so cloning needs access to the Skribly organisation on GitHub.
:::

## Start with Docker

<Steps>

1. Clone the repository. `<tracker-repository>` is its address, which comes with your access:

   ```bash
   git clone <tracker-repository> skribly-tracker
   cd skribly-tracker
   ```

2. Choose a database password. Compose has no default for it, and the database container refuses to start without one:

   ```bash
   export POSTGRES_PASSWORD='a-password-of-your-choice'
   ```

3. Optionally choose the password of the demo logins before the first start. Without it they get the public demo password, so do not expose the install to the internet:

   ```bash
   export TRACKER_ADMIN_PASSWORD='another-password-of-your-choice'
   ```

4. Build and start the database and the app, then the worker:

   ```bash
   docker compose up -d --build --wait app
   docker compose up -d worker
   ```

5. Open `http://localhost:8100` and sign in as `admin@demo.skribly.test`, or with another of the [demo logins](/tracker/#demo-data-and-logins).

</Steps>

On the first start the app command creates the database roles, runs the migrations and seeds the demo data into an empty database: two organisations, one in English and one in Polish, with people in every role, issues in every status, comments and time entries. Every person is made up. Later restarts keep your data: seeding only runs while the database has no users, and never when `APP_ENV` is `production`.

:::caution
The local stack is for trying the Tracker out. It signs people in with the demo accounts and is never meant to face the internet.
:::

## Services

| Service | Address | Notes |
| --- | --- | --- |
| `app` | `http://localhost:8100` | Pages, REST API and MCP endpoint. Change the port with `TRACKER_PORT`. Published on `127.0.0.1` only |
| `worker` | No port | Delivers webhooks: failed deliveries are retried, then given up |
| `db` | `127.0.0.1:5432` | PostgreSQL 18.7 with pgvector 0.8.7. Change the port with `TRACKER_DB_PORT`. Data in the `db-data` volume |

`curl http://127.0.0.1:8100/up` answers when the app is ready. Uploaded files live in the `app-storage` volume, so they survive rebuilds.

## Everyday commands

```bash
docker compose logs -f app worker                                          # follow the app and the worker
docker compose exec app node build/server/cli.js token admin@demo.skribly.test "Skribly Agent"
docker compose stop                                                        # stop; data stays in the volumes
docker compose up -d --build app worker                                    # after pulling a new version
```

The app applies new migrations every time it starts, so upgrading is a pull and a rebuild.

:::danger
`docker compose down -v` deletes the database volume and everything in it. Use `docker compose stop` to stop the stack.
:::

## Without Docker

You need Node.js 26 and a PostgreSQL 18 server with pgvector installed, whose user can create roles and databases. This user must be a superuser: `setup-database` creates the pgvector extension in the database.

```bash
npm ci
npm run setup
export APP_ENV=local DATABASE_URL=postgres://postgres:<password>@127.0.0.1:5432/skribly_tracker
npm run tracker -- setup-database
npm run db:reset
npm run dev
```

`setup-database` creates the database roles and their grants once. `db:reset` migrates the database and writes the demo data; it drops what is there, so use it on an empty database only. `npm run dev` serves the app on port 8100. For a production build run `npm run build && npm start`, and start the worker in a second terminal with `npm run worker`.

## Running it for a team

- Set `APP_ENV=production`, `APP_URL` to the public address, and `TRUSTED_PROXY_HOPS` to the number of reverse proxies in front of the app (`1` for one nginx).
- Put the Tracker behind HTTPS. Tokens travel in the `Authorization` header.
- Production refuses the Tracker's own sign-in and the demo data: people sign in through Skribly ID, so `TRACKER_ID_ISSUER` and `TRACKER_ID_CLIENT_SECRET` are required.
- Give the app, the worker and the migrations their own database logins (`DATABASE_URL`, `DATABASE_SYSTEM_URL`, `DATABASE_MIGRATION_URL`), each with its own long random password.
- Keep the worker running, or webhooks are never delivered and connected calendars are never read.
- Back up the database volume and the storage volume.

All settings are listed in [Configuration](/tracker/configuration/).

## Upgrading

```bash
git pull
docker compose up -d --build app worker
```

Since 0.9.0 the secrets of webhooks are stored encrypted. When you come from an older version, run this once after the new one works, for the webhooks you already have. An older version cannot sign with an encrypted secret.

```bash
docker compose exec app node build/server/cli.js seal-webhook-secrets
```

Release notes are on the [changelog](/changelog/) page.

## Read next

- [Configuration](/tracker/configuration/)
- [Personal access tokens](/tracker/tokens/)
- [REST API guide](/tracker/rest-api/)
