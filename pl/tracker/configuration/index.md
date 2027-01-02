# Konfiguracja

> Zmienne środowiskowe, które konfigurują Skribly Tracker: aplikację, bazy danych, logowanie, sesje, własne limity trackera oraz dodatkowe zmienne stosu Docker Compose.

Skribly Tracker odczytuje ustawienia ze środowiska. Plik `.env` w folderze, z którego startuje aplikacja, jest opcjonalny: wartości z prawdziwego środowiska mają pierwszeństwo przed nim. Zacznij od `.env.example`. Obraz Dockera nie zawiera pliku `.env`, więc Docker Compose przekazuje kontenerom każdą zmienną sam.

:::note[Wersja Node]
Ta strona opisuje wersję Trackera na Node (Node 26, PostgreSQL), wydawaną od 0.2.0. Wersje do 0.1.27 to wersja Laravel i czytały inne zmienne.
:::

Brakująca lub niepoprawna wartość zatrzymuje start komunikatem z nazwą zmiennej. Poniższe wartości domyślne to te, których aplikacja używa, gdy zmienna nie jest ustawiona; `.env.example` ustawia kilka z nich inaczej na komputer lokalny i mówi o tym w ostatniej kolumnie.

## Tracker

| Zmienna | Wartość domyślna | Działanie |
| --- | --- | --- |
| `PORT` | `8100` | Port, na którym nasłuchuje aplikacja. Docker Compose publikuje go tylko na `127.0.0.1`, a nazywa się tam `TRACKER_PORT` |
| `TRACKER_ADMIN_PASSWORD` | pusty | Hasło każdego konta demo, na przykład `admin@demo.skribly.test` (zobacz [Dane i konta demo](/pl/tracker/#dane-i-konta-demo)). Bez niego mają publiczne hasło deweloperskie. Dane demo nigdy nie są zasilane, gdy `APP_ENV` to `production` |
| `TRACKER_MAX_UPLOAD_KB` | `10240` | Maksymalny rozmiar załącznika w kilobajtach |
| `TRACKER_WEBHOOK_TIMEOUT` | `5` | Ile sekund może trwać dostarczenie webhooka, zanim zostanie porzucone |
| `TRACKER_WEBHOOK_ALLOW_PRIVATE` | `false` | Pozwala webhookom sięgać do adresów prywatnych i lokalnych, tylko do developmentu. Tracker odmawia startu z tą zmienną, gdy `APP_ENV` to `production` |
| `TRACKER_STORAGE_PATH` | `storage/app/private` | Folder na wgrane załączniki. Docker Compose trzyma go w wolumenie `app-storage` |
| `TRACKER_VERSION` | `0.1.0` | Wersja wyświetlana w interfejsie i w nagłówku `User-Agent` webhooka |

## Aplikacja

| Zmienna | Wartość domyślna | Działanie |
| --- | --- | --- |
| `APP_NAME` | `Skribly` | Nazwa w interfejsie i w wiadomościach e-mail; `.env.example` ustawia `Skribly Tracker` |
| `APP_ENV` | `production` | `production` dla prawdziwej instalacji, `local` do developmentu; `.env.example` ustawia `local`. Produkcja wyłącza własne logowanie i dane demo oraz wymaga poniższych zmiennych Skribly ID |
| `APP_DEBUG` | `false` | W środowisku produkcyjnym zostaw `false` |
| `APP_URL` | `http://localhost` | Publiczny adres używany w adresach URL zgłoszeń i załączników w API. Bez ukośnika na końcu. Na adresie `https` w produkcji ciasteczka sesji zawsze mają flagę `Secure` |
| `APP_TIMEZONE` | `UTC` | Strefa czasowa znaczników czasu w API i webhookach; `.env.example` ustawia `Europe/Warsaw` |
| `APP_LOCALE` | `en` | Domyślny język interfejsu: `en` lub `pl`; każda osoba wybiera własny na stronie profilu |
| `APP_FALLBACK_LOCALE` | `en` | Język używany w przypadku braku tłumaczenia |
| `LOG_LEVEL` | `debug` | Jedna z wartości `trace`, `debug`, `info`, `warn`, `error` lub `fatal`; `.env.example` ustawia `info`. W środowisku produkcyjnym użyj `info` lub wyższego |
| `TRUSTED_PROXY_HOPS` | `0` | Ile reverse proxy przed aplikacją może wskazywać odwiedzającego w `X-Forwarded-For`, od 0 do 5. Za nginx użyj `1`, bo inaczej każdy odwiedzający wygląda jak proxy. Tracker nie uruchomi się z `0`, gdy `APP_ENV` to `production` |

## Bazy danych

| Zmienna | Wartość domyślna | Działanie |
| --- | --- | --- |
| `DATABASE_URL` | brak, wymagana | Adres połączenia z PostgreSQL używany przez aplikację. Na serwerze to login `tracker_app` |
| `DATABASE_SYSTEM_URL` | `DATABASE_URL` | Adres loginu `tracker_system`, którego używa worker w tle (pg-boss) |
| `DATABASE_MIGRATION_URL` | `DATABASE_URL` | Adres loginu `tracker_owner`, używany tylko do uruchamiania migracji |

Lokalnie wszystkie trzy mogą wskazywać tego samego superużytkownika: żądania i tak działają jako ograniczona rola bazy z zabezpieczeniem na poziomie wierszy. Na serwerze daj każdemu osobny login; zobacz [Self-hosting](/pl/tracker/self-hosting/).

## Logowanie i sesje

| Zmienna | Wartość domyślna | Działanie |
| --- | --- | --- |
| `TRACKER_ID_ISSUER` | brak | Adres Skribly ID, `https://id.skribly.pl`; zwykły `http` tylko na adresie pętli zwrotnej |
| `TRACKER_ID_CLIENT_ID` | `tracker` | Identyfikator klienta, pod którym Tracker jest zarejestrowany w Skribly ID |
| `TRACKER_ID_CLIENT_SECRET` | brak | Sekret klienta zarejestrowany w Skribly ID, co najmniej 32 znaki. Ustaw go razem z wystawcą albo wcale. Szyfruje też adresy [podłączonych kalendarzy](/pl/tracker/calendar/) i sekrety webhooków; po jego zmianie ludzie wklejają adresy kalendarzy ponownie, a każdy webhook potrzebuje nowego sekretu |
| `TRACKER_ID_API_URL` | wystawca | Adres, pod którym odpowiada sprawdzanie tokenów Skribly ID (`GET /api/v1/tokens/current`), gdy Tracker sprawdza token instalacji Skribly ID. Puste oznacza origin wystawcy, który obsługuje oba |
| `TRACKER_ID_TOKEN_CHECK_SECONDS` | `60` | Jak długo, od 0 do 60 sekund, przechowywana jest odpowiedź tego sprawdzania o ważnym tokenie, więc token instalacji unieważniony w Skribly ID jest odrzucany najpóźniej po tym czasie. `0` sprawdza każde żądanie |
| `TRACKER_MCP_GATEWAY_CLIENT_ID` | `mcp-gateway` | Identyfikator klienta bramki MCP w Skribly ID. `/mcp` przyjmuje token Skribly ID tylko wtedy, gdy Skribly ID wymieniło go dla tego klienta |
| `TRACKER_HUB_CLIENT_ID` | `hub-widgets` | Identyfikator klienta widżetów Hubu w Skribly ID. Punkt widżetów przyjmuje token Skribly ID tylko wtedy, gdy Skribly ID wymieniło go dla tego klienta, z organizacją, dla odbiorcy `APP_URL/widgets` |
| `TRACKER_LOCAL_SIGN_IN` | włączone poza produkcją | Własne logowanie e-mailem i hasłem Trackera. W produkcji jest odrzucane: ludzie logują się przez Skribly ID, a wystawca i sekret są wymagane |
| `SESSION_LIFETIME` | `120` | Minuty do wygaśnięcia sesji przeglądarki |
| `SESSION_SECURE_COOKIE` | `false` | Oznacza ciasteczka sesji flagą `Secure`. Za HTTPS ustaw `true` |

## Model do sugerowanych podsumowań

Sugerowane podsumowanie zgłoszenia ([przewodnik po REST API](/pl/tracker/rest-api/#proponowane-podsumowanie)) korzysta z modelu przez zmienne `AI_*` pakietu `@skribly/core` ([modele lokalne](/pl/core/local-models/)). Bez adresu bazowego funkcja jest ukryta.

| Zmienna | Wartość domyślna | Działanie |
| --- | --- | --- |
| `AI_BASE_URL` | brak | Endpoint zgodny z OpenAI, http albo https, zwykle zakończony `/v1`. Brak oznacza brak modelu. Host spoza tej maszyny i jej sieci prywatnej zatrzymuje start, chyba że `AI_ALLOW_REMOTE=true` |
| `AI_MODEL` | brak | Model czatu, który pisze podsumowanie |
| `AI_EMBEDDING_MODEL` | `AI_MODEL` | Model embeddingów; Tracker nie używa go do podsumowania |
| `AI_API_KEY` | brak | Sekret wysyłany jako `Authorization: Bearer`, nigdy niezapisywany w logu; lokalne serwery go nie potrzebują |
| `AI_ALLOW_REMOTE` | `false` | Tylko `true` albo `false`. `true` dopuszcza zdalny endpoint, wyłącznie przez https, a tekst zgłoszenia opuszcza tę maszynę i jej sieć prywatną |
| `AI_LOCAL_HOSTS` | puste | Rozdzielone przecinkami nazwy hostów, które uznajesz za lokalne, na przykład usługa Compose `ollama` |
| `AI_MAX_CONCURRENT` | `2` | Wywołania modelu całego procesu naraz, od 1 do 99; każda organizacja dostaje też jedno naraz |
| `AI_ENABLED` | `false` | Przełącznik `ai.enabled` całej aplikacji. Podsumowanie wymaga adresu bazowego i wartości `true` |

## Docker Compose

Plik Compose czyta kilka dodatkowych zmiennych. Ustaw je w powłoce lub w `.env`.

| Zmienna | Wartość domyślna | Działanie |
| --- | --- | --- |
| `POSTGRES_PASSWORD` | brak, wymagana | Hasło kontenera bazy danych. Kontener odmawia startu bez niej |
| `POSTGRES_USER` | `postgres` | Użytkownik bazy lokalnego stosu |
| `POSTGRES_DB` | `skribly_tracker` | Nazwa bazy. Jest czytana tylko przy tworzeniu wolumenu, więc instalacja z danymi zachowuje swoją nazwę |
| `TRACKER_DB_PORT` | `5432` | Port bazy na hoście, publikowany tylko na `127.0.0.1` |
| `TRACKER_IMAGE` | `skribly-tracker:latest` | Obraz usług produkcyjnych |
| `BACKUP_DIR` | `./.data/backups` | Folder montowany jako `/backups` w kontenerze bazy |

## Klienci

Klienci trackera czytają dwie własne zmienne. Skribly Agent przekazuje je do każdej sesji agenta, a agent-skills odczytuje je ze środowiska lub pliku poświadczeń:

| Zmienna | Przykład |
| --- | --- |
| `SKRIBLY_TRACKER_URL` | `http://localhost:8100` |
| `SKRIBLY_TRACKER_TOKEN` | [Osobisty token dostępu](/pl/tracker/tokens/) |

## Czytaj dalej

- [Własny hosting z Dockerem](/pl/tracker/self-hosting/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
