# Skribly Feedback

> Publiczna mapa drogowa, tablice produktów, głosowanie przez Skribly ID, zgłaszanie pomysłów, obserwowanie z wypisaniem RFC 8058, moderowane komentarze, opisy PL/EN, kanały RSS/JSON i narzędzia MCP tylko do odczytu.

Skribly Feedback (`feedback.skribly.pl`) publikuje publiczną mapę drogową produktów Skribly bezpośrednio ze Skribly Trackera, nigdy nie ujawniając wewnętrznych opisów zadań, osób przypisanych ani zgłaszających.

:::note[Działa od 26 grudnia 2026]
Mapa drogowa, głosowanie, komentarze, dziennik zmian i kanały działają. Trzy części z tego opisu są gotowe, ale jeszcze nie włączone: formularz pomysłów (na razie prosimy o e-mail albo wiadomość na Discordzie), obserwowanie karty i narzędzia MCP.
:::

## Publiczna mapa drogowa i tablice produktów

- **Trzy kolumny:** `Planowane`, `W trakcie` i `Zrealizowane`, rzutowane z zadań Trackera oznaczonych publiczną etykietą (`public:roadmap`).
- **Tablice produktów:** filtrowanie mapy po produkcie (`/roadmap?board=<id>`) na podstawie rejestru `@skribly/core/registry`.
- **Publiczne opisy PL i EN:** opiekunowie (`roadmap.copy:admin`) mogą edytować polskie i angielskie tytuły oraz opisy każdej karty na `/roadmap/<KLUCZ>`, udostępniane publicznie przez `GET /api/v1/roadmap/copy` bez żadnych danych osobowych.
- **Linki do zmian (changelog):** wydane pozycje z etykietą `release:<tag>` linkują bezpośrednio do właściwej sekcji na `docs.skribly.pl/changelog/`.

## Głosowanie, pomysły, obserwowanie i moderowane komentarze

- **Głosy i łączenie duplikatów:** po zalogowaniu przez Skribly ID można oddać jeden idempotentny głos na pozycję. Zbiorcze liczniki (`GET /api/v1/votes/counts`) i ranking otwartych pomysłów (`GET /api/v1/votes/top`) są publiczne i nie zawierają identyfikatorów kont. Administratorzy mogą scalać duplikaty w jednej transakcji (`POST /api/v1/votes/merge`) z deduplikacją głosujących.
- **Pomysły i opcjonalne podpowiedzi duplikatów:** zalogowani użytkownicy mogą zgłaszać propozycje pod `/ideas/new`. Formularz jest objęty limitem zapytań, weryfikacją Turnstile i tworzy zadanie w Skribly Trackerze. Opcjonalne podpowiedzi duplikatów uruchamiają się wyłącznie po jawnym włączeniu.
- **Obserwowanie i wypisanie jednym kliknięciem (RFC 8058):** zalogowani użytkownicy mogą jawnie obserwować zmiany statusu na `/roadmap/<KLUCZ>` (`POST /api/v1/roadmap/follows`; samo głosowanie nigdy nie zapisuje do powiadomień) i wypisać się jednym kliknięciem podpisanym tokenem HMAC (`POST /api/v1/roadmap/unsubscribe`).
- **Moderowane komentarze i zgłaszanie nadużyć:** komentarze na `/roadmap/<KLUCZ>` trafiają w stan `pending` i pojawiają się publicznie dopiero po zatwierdzeniu w kolejce `/moderation` (gdzie moderator może zapisać uzasadnienie odrzucenia). Zalogowani użytkownicy mogą zgłaszać zatwierdzone komentarze do ponownej oceny (`POST /api/v1/comments/report`).
- **Eksport i usuwanie danych (RODO):** eksport i usunięcie konta kasują głosy oraz komentarze i anonimizują zgłoszone pomysły.

## Kanały, webhooki, osadzanie i MCP

- **Zlokalizowane kanały:** RSS (`/pl/feed.xml`, `/en/feed.xml`) i JSON Feed (`/pl/feed.json`, `/en/feed.json`) z auto-discovery `<link rel="alternate">`.
- **Synchronizacja z Trackerem:** idempotentna rekoncyliacja co 10 minut z ponowieniami i wygasaniem snapshotu oraz podpisany odbiornik Standard Webhooks pod `POST /api/v1/roadmap/webhook` (HMAC-SHA256, 5-minutowe okno replay).
- **Bezpieczne osadzanie:** `GET /embed/roadmap` serwuje widok HTML bez skryptów i śledzenia, ze ścisłą listą HTTPS `frame-ancestors` w CSP, `Referrer-Policy: no-referrer` oraz weryfikacją pochodzenia `postMessage`.
- **Narzędzia MCP tylko do odczytu:** `/mcp` udostępnia trzy narzędzia za bramką Skribly MCP i nie podaje żadnych danych głosujących. Bramka publikuje każde z nich z przedrostkiem `feedback.`.
  - `items.list`: wyświetla stronami publiczne karty planu prac. Opcjonalne parametry: `status` (`planned`, `in_progress` lub `done`), `product` (identyfikator aplikacji, na przykład `tracker`), `sort` (`updated`, domyślnie, lub `votes`; najpierw ostatnio zmienione lub z największą liczbą głosów), `limit` (od 1 do 50, domyślnie 20) i `cursor` (`nextCursor` z poprzedniej strony, przy tym samym `sort`).
  - `items.get`: odczytuje jedną publiczną kartę i jej najnowsze zatwierdzone komentarze na podstawie `slug`, takiego jak zwraca `items.list`.
  - `votes.summary`: podsumowuje głosy w każdej kolumnie i podaje dziesięć kart z największą liczbą głosów, opcjonalnie dla jednego `product`.
