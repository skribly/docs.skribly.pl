# Własny hosting z Dockerem

> Uruchom Skribly Tracker na własnym komputerze lub serwerze z Docker Compose albo bez Dockera i zachowaj dane między restartami.

Tracker ma gotowy stos Docker Compose: PostgreSQL 18.7 z pgvector 0.8.7 (`pgvector/pgvector:0.8.7-pg18-trixie`), aplikację i workera, który dostarcza webhooki i wykonuje zadania w tle (pg-boss). Aplikacja i worker działają z jednego obrazu Node 26. W stosie nie ma nginx, MySQL, Vite ani PHP.

:::note[Wersja Node]
Ta strona opisuje wersję Trackera na Node, wydawaną od 0.2.0. Wersje do 0.1.27 to wersja Laravel z własnym stosem.
:::

:::note[Dostęp]
Repozytorium jest na razie prywatne, więc klonowanie wymaga dostępu do organizacji Skribly na GitHubie.
:::

## Start z Dockerem

<Steps>

1. Sklonuj repozytorium. `<tracker-repository>` to jego adres, który dostajesz razem z dostępem:

   ```bash
   git clone <tracker-repository> skribly-tracker
   cd skribly-tracker
   ```

2. Wybierz hasło do bazy danych. Compose nie ma dla niego wartości domyślnej, a kontener bazy odmawia startu bez niego:

   ```bash
   export POSTGRES_PASSWORD='haslo-wedlug-twojego-wyboru'
   ```

3. Opcjonalnie wybierz hasło kont demonstracyjnych przed pierwszym startem. Bez niego mają publiczne hasło demo, więc nie wystawiaj instalacji do internetu:

   ```bash
   export TRACKER_ADMIN_PASSWORD='inne-haslo-wedlug-twojego-wyboru'
   ```

4. Zbuduj i uruchom bazę danych oraz aplikację, a potem workera:

   ```bash
   docker compose up -d --build --wait app
   docker compose up -d worker
   ```

5. Otwórz `http://localhost:8100` i zaloguj się jako `admin@demo.skribly.test` albo innym z [kont demo](/pl/tracker/#dane-i-konta-demo).

</Steps>

Przy pierwszym starcie polecenie aplikacji tworzy role bazy danych, uruchamia migracje i zasila pustą bazę danymi demonstracyjnymi: dwie organizacje, jedna po angielsku i jedna po polsku, z osobami w każdej roli, zgłoszeniami w każdym statusie, komentarzami i wpisami czasu. Wszystkie osoby są zmyślone. Kolejne restarty zachowują dane: zasilanie działa tylko, dopóki baza nie ma użytkowników, i nigdy, gdy `APP_ENV` to `production`.

:::caution
Stos lokalny służy do wypróbowania Trackera. Loguje przez konta demonstracyjne i nigdy nie powinien być wystawiony do internetu.
:::

## Usługi

| Usługa | Adres | Uwagi |
| --- | --- | --- |
| `app` | `http://localhost:8100` | Strony, REST API i endpoint MCP. Port zmienisz przez `TRACKER_PORT`. Publikowany tylko na `127.0.0.1` |
| `worker` | Brak portu | Dostarcza webhooki: nieudane dostawy są ponawiane, a potem porzucane |
| `db` | `127.0.0.1:5432` | PostgreSQL 18.7 z pgvector 0.8.7. Port zmienisz przez `TRACKER_DB_PORT`. Dane w wolumenie `db-data` |

`curl http://127.0.0.1:8100/up` odpowiada, gdy aplikacja jest gotowa. Przesłane pliki leżą w wolumenie `app-storage`, więc przetrwają przebudowanie.

## Codzienne polecenia

```bash
docker compose logs -f app worker                                          # śledź aplikację i workera
docker compose exec app node build/server/cli.js token admin@demo.skribly.test "Skribly Agent"
docker compose stop                                                        # zatrzymaj; dane zostają w wolumenach
docker compose up -d --build app worker                                    # po pobraniu nowej wersji
```

Aplikacja stosuje nowe migracje przy każdym starcie, więc aktualizacja to pobranie zmian i przebudowanie.

:::danger
`docker compose down -v` usuwa wolumen bazy danych i wszystko, co w nim jest. Do zatrzymania stosu używaj `docker compose stop`.
:::

## Bez Dockera

Potrzebujesz Node.js 26 i serwera PostgreSQL 18 z zainstalowanym pgvector, którego użytkownik może tworzyć role i bazy danych. Ten użytkownik musi być superużytkownikiem: `setup-database` tworzy rozszerzenie pgvector w bazie danych.

```bash
npm ci
npm run setup
export APP_ENV=local DATABASE_URL=postgres://postgres:<password>@127.0.0.1:5432/skribly_tracker
npm run tracker -- setup-database
npm run db:reset
npm run dev
```

`setup-database` tworzy raz role bazy danych i ich uprawnienia. `db:reset` migruje bazę i zapisuje dane demonstracyjne; usuwa to, co jest w bazie, więc używaj go tylko na pustej bazie. `npm run dev` uruchamia aplikację na porcie 8100. Dla wersji produkcyjnej uruchom `npm run build && npm start`, a workera w drugim terminalu poleceniem `npm run worker`.

## Uruchomienie dla zespołu

- Ustaw `APP_ENV=production`, `APP_URL` na publiczny adres i `TRUSTED_PROXY_HOPS` na liczbę reverse proxy przed aplikacją (`1` dla jednego nginx).
- Postaw Tracker za HTTPS. Tokeny podróżują w nagłówku `Authorization`.
- Produkcja odrzuca własne logowanie Trackera i dane demonstracyjne: ludzie logują się przez Skribly ID, więc `TRACKER_ID_ISSUER` i `TRACKER_ID_CLIENT_SECRET` są wymagane.
- Daj aplikacji, workerowi i migracjom osobne loginy bazy danych (`DATABASE_URL`, `DATABASE_SYSTEM_URL`, `DATABASE_MIGRATION_URL`), każdy z własnym długim losowym hasłem.
- Utrzymuj działającego workera, bo inaczej webhooki nigdy nie są dostarczane, a podłączone kalendarze nie są czytane.
- Rób kopie zapasowe wolumenu bazy danych i wolumenu plików.

Wszystkie ustawienia są wypisane na stronie [Konfiguracja](/pl/tracker/configuration/).

## Aktualizacja

```bash
git pull
docker compose up -d --build app worker
```

Od wersji 0.9.0 sekrety webhooków są zapisane w postaci zaszyfrowanej. Gdy przechodzisz ze starszej wersji, uruchom to raz, gdy nowa już działa, dla webhooków, które masz. Starsza wersja nie podpisze niczego zaszyfrowanym sekretem.

```bash
docker compose exec app node build/server/cli.js seal-webhook-secrets
```

Notatki o wydaniach są na stronie [dziennika zmian](/pl/changelog/).

## Czytaj dalej

- [Konfiguracja](/pl/tracker/configuration/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
