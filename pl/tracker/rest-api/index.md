# Przewodnik po REST API

> Jak używać REST API Skribly Tracker v1 — uwierzytelnianie, konwencje, obiekt zgłoszenia, filtry, przykłady curl dla każdego typowego zadania i mapowanie na klienta trackera w Skribly Agent.

Adres bazowy w stosie Docker to `http://localhost:8100/api/v1`; wszystkie poniższe ścieżki są względem niego. JSON na wejściu i na wyjściu. Każda operacja, parametr i schemat są w wygenerowanej [dokumentacji API](/pl/tracker/api/), zbudowanej z opisu API w OpenAPI 3.1.

## Pierwsze żądania

<Steps>

1. Utwórz [osobisty token dostępu](/pl/tracker/tokens/). Wybierz **Odczyt i zapis**, jeśli będziesz zmieniać zgłoszenia.

2. Ustaw adres bazowy i token, a potem je sprawdź: `/me` zwraca właściciela tokenu i jego uprawnienia.

   ```bash
   export TRACKER=http://localhost:8100/api/v1
   export TOKEN='1|…'
   curl -H "Authorization: Bearer $TOKEN" -H "Accept: application/json" "$TRACKER/me"
   ```

3. Znajdź projekt i sprawdź, co może mieć zgłoszenie w nim:

   ```bash
   curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects"
   curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects/WEB/meta"
   ```

4. Utwórz zgłoszenie; wymagane są tylko `project` i `title`:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     "$TRACKER/issues" -d '{"project": "WEB", "title": "Saved filters in the sidebar"}'
   # 201 {"data": {"key": "WEB-9", …}}
   ```

5. Skomentuj zgłoszenie i zamknij je:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     "$TRACKER/issues/WEB-9/comments" -d '{"body": "Gotowe w panelu bocznym."}'
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     "$TRACKER/issues/WEB-9/transitions" -d '{"status": "Done"}'
   ```

</Steps>

Poniższe sekcje opisują każde pole i filtr.

## Uwierzytelnianie

Utwórz osobisty token dostępu w swoim profilu i wysyłaj go jako token typu bearer. Token działa z rolą swojego właściciela: obserwatorzy mogą tylko czytać, członkowie i administratorzy mogą zmieniać zgłoszenia, a webhooki są dla administratorów. Endpointy zmieniające dane wymagają też uprawnienia `write` tokenu.

## Konwencje

- **Klucze zgłoszeń** mają postać `WEB-12`. Nie rozróżniają wielkości liter, początkowy `#` jest ignorowany, a działa też numeryczne `id`.
- **Opcje** są obiektami `{ "id": "…", "name": "…" }`: `type` (`task`, `bug`, `feature`), `priority` (`lowest`, `low`, `medium`, `high`, `urgent`) oraz `activity` wpisu czasu (`development`, `review`, `testing`, `design`, `meeting`, `other`). Id statusów to liczby, w `transitions` wysyłane jako stringi; status można też podać nazwą, na przykład `"Review"`.
- **Kategoria statusu** to `todo`, `in_progress` lub `done`. `status=open` oznacza „nie zrobione”.
- **Markdown**: `description` i `body` komentarza to Markdown, zwracany tak, jak go zapisano. Interfejs WWW renderuje go z zescapowanym surowym HTML.
- **Daty**: znaczniki czasu w ISO 8601 z offsetem; `YYYY-MM-DD` dla `due_date` i `date` wpisu czasu. Wysyłana data musi być w ISO 8601 i wskazywać istniejący dzień: dowolny tekst, słowa takie jak `yesterday` i dni takie jak `2026-02-30` dostają `422`.
- **Stronicowanie**: endpointy list zwracają `data`, `links` i `meta { current_page, last_page, per_page, total }`. `per_page` przyjmuje wartości od 1 do 100 (domyślnie 25), a `page` zaczyna się od 1.
- **Limit żądań**: 240 żądań na minutę na użytkownika, z `X-RateLimit-Limit` i `X-RateLimit-Remaining` w każdej odpowiedzi oraz `Retry-After` przy `429`.
- **Rozmiar treści**: najwyżej 1 MB, a 20 MB przy przesyłaniu pliku; większa treść dostaje `413`. Sam załącznik ma domyślnie limit 10 MB.
- **Id żądania i cache**: każda odpowiedź ma `X-Request-Id` (krótkie id, które wysłano, albo nowe) i `Cache-Control: private, no-store`.
- **Bezpieczne ponawianie**: zapisy wykonywane przez strony WWW (profil, ustawienia projektu, statusy, etykiety, przesunięcia na tablicy, obserwowanie, usunięcie komentarza lub tokenu, testowe dostarczenie webhooka) przyjmują nagłówek `Idempotency-Key`. Ponowienie z tym samym kluczem i treścią w ciągu 72 godzin dostaje pierwszą odpowiedź i niczego nie zapisuje; ten sam klucz z inną treścią dostaje `422`, a `409`, póki pierwsze żądanie jeszcze trwa. Pozostałe zapisy pomijają ten nagłówek.

## Błędy

Błędy mają typ `application/problem+json` (RFC 9457), z `message` i, przy walidacji, `errors` obok standardowych pól:

```json
{
  "type": "about:blank",
  "title": "Unprocessable Content",
  "status": 422,
  "detail": "The title field is required.",
  "message": "The title field is required.",
  "errors": { "title": ["The title field is required."] }
}
```

| Status | Znaczenie |
| --- | --- |
| `401` | Brak tokenu albo token jest nieprawidłowy, unieważniony lub wygasł |
| `403` | Rola właściciela lub uprawnienia tokenu nie zezwalają na tę operację |
| `404` | Nie ma takiego zgłoszenia, projektu ani zasobu |
| `409` | Żądanie z tym samym `Idempotency-Key` jeszcze trwa |
| `413` | Treść jest większa niż 1 MB, a przy przesyłaniu pliku 20 MB |
| `422` | Walidacja się nie powiodła; `errors` zawiera nazwy pól |
| `429` | Ponad 240 żądań na minutę |

## Obiekt zgłoszenia

```json
{
  "id": 13,
  "key": "AGENT-1",
  "number": 1,
  "title": "Skribly Tracker as the default tracker",
  "description": "Add a `skribly` TrackerClient…",
  "type": { "id": "feature", "name": "Feature" },
  "status": { "id": 6, "name": "In progress", "category": "in_progress" },
  "priority": { "id": "urgent", "name": "Urgent" },
  "labels": ["trackers"],
  "assignee": { "id": 1, "name": "Ada Example", "email": "ada@example.com" },
  "reporter": { "id": 1, "name": "Ada Example", "email": "ada@example.com" },
  "project": { "id": 2, "key": "AGENT", "name": "Skribly Agent" },
  "parent": null,
  "subtasks": [{ "key": "AGENT-4", "title": "…", "status": "To do" }],
  "estimate_hours": 8,
  "spent_hours": 1.5,
  "due_date": "2026-11-03",
  "url": "http://localhost:8100/issues/AGENT-1",
  "created_at": "2026-10-03T09:12:00+01:00",
  "updated_at": "2026-10-29T20:10:36+01:00",
  "closed_at": null,
  "comments": [
    { "id": 6, "author": { "id": 5, "name": "Skribly Agent" }, "body": "Started on the adapter.",
      "created_at": "…", "updated_at": "…" }
  ],
  "attachments": [
    { "id": 3, "name": "screen.png", "size": 48213, "type": "image/png",
      "url": "http://localhost:8100/api/v1/attachments/3" }
  ]
}
```

`comments` i `attachments` są dołączane tylko do odpowiedzi `GET /issues/{key}`. `labels` zawiera nazwy. Adresy URL załączników wymagają tego samego tokenu bearer.

## Endpointy

| Metoda | Ścieżka | Zastosowanie |
| --- | --- | --- |
| GET | `/me` | Właściciel tokenu i jego uprawnienia |
| GET | `/users` | Osoby, którym można przypisać zgłoszenie |
| GET | `/projects` | Aktywne projekty z `open_issues` |
| GET | `/projects/{key}` | Projekt z jego statusami, etykietami, typami i priorytetami |
| GET | `/projects/{key}/meta` | Z czego można wybierać przy tworzeniu zgłoszenia |
| GET | `/issues` | Filtrowana lista ze stronicowaniem |
| POST | `/issues` | Utworzenie (zapis) |
| GET | `/issues/{key}` | Pojedyncze zgłoszenie z komentarzami i załącznikami |
| PATCH | `/issues/{key}` | Zmiana wybranych pól (zapis) |
| DELETE | `/issues/{key}` | Usunięcie (kierownik projektu, administrator lub zgłaszający; zapis) |
| GET | `/issues/{key}/transitions` | Statusy projektu z oznaczonym `current` |
| POST | `/issues/{key}/transitions` | Zmiana statusu (zapis) |
| POST | `/issues/{key}/assign` | Przypisanie lub usunięcie przypisania (zapis) |
| GET | `/issues/{key}/comments` | Komentarze, od najstarszego |
| POST | `/issues/{key}/comments` | Dodanie komentarza w Markdown (zapis) |
| GET | `/issues/{key}/time-entries` | Zarejestrowany czas |
| POST | `/issues/{key}/time-entries` | Rejestracja czasu (zapis) |
| POST | `/issues/{key}/attachments` | Przesłanie pliku w polu multipart `file` (zapis) |
| GET | `/attachments/{id}` | Pobranie pliku |
| GET | `/time-activities` | Czynności dla wpisów czasu |
| GET | `/search` | Wyszukiwanie tekstowe; dokładny klucz pojawia się jako pierwszy |
| GET, POST | `/webhooks` | Lista lub dodawanie webhooków (administrator; zapis) |
| DELETE | `/webhooks/{id}` | Usunięcie webhooka (administrator; zapis) |
| GET | `/issues/{key}/history` | Jego zmiany, od najstarszej, ze stronicowaniem |
| GET | `/issues/{key}/summary` | Podsumowanie zaproponowane przez własny model organizacji, nigdy nie zapisywane |
| GET | `/issues/{key}/task.md` | Zgłoszenie jako `TASK.md` dla agenta programującego, w Markdown; zobacz [Pobierz plik zadania](/pl/tracker/mission-control/#pobierz-plik-zadania) |
| POST | `/issues/similar` | Otwarte zgłoszenia, które mogą być tym samym co szkic, znalezione przez własny model organizacji, nigdy nie zapisywane |
| POST | `/issues/{key}/move` | Przesunięcie na tablicy do statusu i miejsca (zapis) |
| POST, DELETE | `/issues/{key}/watch` | Obserwowanie albo jego zakończenie (zapis) |
| DELETE | `/comments/{id}` | Usunięcie komentarza (autor, kierownik projektu lub administrator; zapis) |
| GET | `/issue-types`, `/priorities` | Typy zgłoszeń oraz priorytety z oznaczonym domyślnym |
| POST | `/projects` | Utworzenie projektu z domyślnymi statusami (administrator; zapis) |
| PATCH | `/projects/{key}` | Zmiana nazwy, opisu lub repozytorium (kierownik projektu lub administrator; zapis) |
| POST | `/projects/{key}/archive` | Zdjęcie projektu z listy projektów (administrator; zapis) |
| POST | `/projects/{key}/restore` | Przywrócenie zarchiwizowanego projektu (administrator; zapis) |
| GET | `/projects/{key}/members` | Osoby projektu z ich rolami |
| GET | `/projects/{key}/statuses` | Statusy projektu w kolejności tablicy |
| POST | `/projects/{key}/statuses` | Dodanie statusu na końcu przepływu pracy (kierownik projektu lub administrator; zapis) |
| PATCH | `/projects/{key}/statuses` | Zmiana nazw, kategorii i kolejności statusów w jednym wywołaniu (kierownik projektu lub administrator; zapis) |
| DELETE | `/projects/{key}/statuses/{id}` | Usunięcie statusu, którego nie używa żadne zgłoszenie (kierownik projektu lub administrator; zapis) |
| GET | `/projects/{key}/labels` | Etykiety projektu |
| POST | `/projects/{key}/labels` | Dodanie etykiety (kierownik projektu lub administrator; zapis) |
| DELETE | `/projects/{key}/labels/{id}` | Usunięcie etykiety i zdjęcie jej ze zgłoszeń (kierownik projektu lub administrator; zapis) |
| PATCH | `/me` | Zmiana imienia i nazwiska lub języka (zapis) |
| POST | `/me/password` | Zmiana hasła (zapis) |
| GET, POST | `/me/tokens` | Lista twoich tokenów albo utworzenie nowego (tworzenie: zapis) |
| DELETE | `/me/tokens/{id}` | Unieważnienie jednego z twoich tokenów (zapis) |
| POST | `/users` | Utworzenie osoby (administrator; zapis; token bez daty wygaśnięcia) |
| PATCH | `/users/{id}` | Zmiana roli osoby (administrator; zapis; token bez daty wygaśnięcia) |
| GET, PATCH | `/webhooks/{id}` | Podgląd lub zmiana webhooka (administrator; zapis) |
| GET | `/webhooks/{id}/deliveries` | Dziennik dostarczeń webhooka, od najnowszego (administrator) |
| POST | `/webhooks/{id}/test` | Natychmiastowe wysłanie podpisanego `ping` (administrator; zapis) |

## Lista i filtrowanie zgłoszeń

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues?assignee=me&status=open&sort=-updated&per_page=100"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues?updated_since=2026-10-29T12:00:00Z&status=all"
```

| Parametr | Wartości |
| --- | --- |
| `assignee` | `me`, `none`, identyfikator użytkownika lub adres e-mail |
| `reporter`, `watching` | `me` |
| `status` | `open` (nieukończone), `closed`, `all`, identyfikator statusu lub nazwa |
| `project` | Klucz lub kilka kluczy rozdzielonych przecinkami (`WEB,AGENT`) |
| `type`, `priority` | Identyfikator opcji lub kilka identyfikatorów rozdzielonych przecinkami |
| `label` | Nazwa etykiety |
| `q` | Tekst w tytule lub opisie albo dokładny klucz |
| `updated_since` | Znacznik czasu ISO 8601, do odpytywania (polling) |
| `subprojects` | `1`: razem z `project` także zadania aktywnych projektów poniżej niego; `0` (domyślnie) je pomija |
| `parent` | `none` dla zadań bez zadania nadrzędnego albo klucz lub identyfikator zadania, którego bezpośrednie zadania podrzędne mają się pokazać |
| `version` | `none` dla zadań bez wersji albo identyfikator wersji |
| `custom_fields` | Obiekt JSON od identyfikatora lub nazwy pola niestandardowego do szukanej wartości: fragment tekstu, identyfikator lub nazwa opcji albo osoby, `yes` lub `no`, liczba albo dzień, także jako zakres (`3..8`, `2026-12-01..`), `none` dla braku wartości lub `any` dla dowolnej wartości |
| `sort` | `-updated` (domyślnie), `updated`, `-created`, `created`, `-priority`, `priority`, `key`, `-key`, `due`, `-due` albo `cf_<id>` i `-cf_<id>` dla pola niestandardowego; zadania bez wartości są wtedy na końcu |
| `per_page`, `page` | Stronicowanie |

## Tworzenie zgłoszenia

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" "$TRACKER/issues" -d '{
  "project": "WEB",
  "title": "Saved filters in the sidebar",
  "description": "Save the list filters under a name.\n\n- [ ] UI\n- [ ] API",
  "type": "feature",
  "priority": "medium",
  "labels": ["ui"],
  "assignee": "me",
  "status": "To do",
  "parent": "WEB-5",
  "estimate_hours": 4,
  "due_date": "2026-11-30"
}'
# 201 {"data": {"key": "WEB-9", …}}
```

Wymagane są tylko `project` i `title`. Nieznane nazwy etykiet są tworzone w projekcie. Nowe zgłoszenie dostaje kolejny numer w swoim projekcie.

## Aktualizacja zgłoszenia

```bash
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-9" -d '{"priority": "high", "labels": ["ui", "api"], "due_date": null}'
```

Akceptuje te same pola co tworzenie, z wyjątkiem `project`. Zmieniają się tylko przesłane pola, a każda zmiana trafia do historii zgłoszenia.

## Zmiana statusu

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/transitions"
# {"data":[{"id":"1","name":"To do","category":"todo","current":false},
#          {"id":"2","name":"In progress","category":"in_progress","current":false},
#          {"id":"3","name":"Review","category":"in_progress","current":true},
#          {"id":"4","name":"Done","category":"done","current":false}]}

curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/transitions" -d '{"status": "Done"}'      # albo {"status": "4"}
```

## Historia

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/history?per_page=100"
# {"data":[{"id":41,"action":"created","user":{"id":3,"name":"Anna"},"field":null,"from":null,"to":null,"detail":null,"created_at":"…"},
#          {"id":42,"action":"status_changed","user":{"id":3,"name":"Anna"},"field":"status","from":"To do","to":"Review","detail":null,"created_at":"…"}],
#  "links":{…},"meta":{"current_page":1,"last_page":1,"per_page":100,"total":2}}
```

Każda zmiana, od najstarszej, w takich samych stronach jak lista zgłoszeń. `action` to `created`, `status_changed`, `assigned`, `unassigned`, `field_changed`, `commented`, `time_logged` lub `attached`. `field` podaje zmienione pole, `from` i `to` są tekstem, a `detail` to godziny zarejestrowanego czasu albo nazwa dołączonego pliku. `user` ma wartość `null`, gdy osobę usunięto.

## Proponowane podsumowanie

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/summary"
# {"data":{"summary":"The sign-in page forgets the chosen language after a failed password.",
#          "open_questions":["Does the same happen on the Skribly ID sign-in?"],"model":"qwen3:4b","generated_by":"model"}}
```

Podsumowanie do 280 znaków i najwyżej trzy otwarte pytania, napisane przez model, który organizacja uruchamia sama, na maszynie Trackera albo w jej sieci prywatnej ([Lokalne modele](/pl/core/local-models/)). Model czyta tytuł, opis i ostatnie pięć komentarzy, przycięte do 12 000 znaków, jako dane, a nie polecenia. Nic nie zostaje zapisane, a `generated_by` to zawsze `model`: to propozycja, którą osoba czyta i sprawdza. Operator Trackera włącza ją zmiennymi `AI_BASE_URL`, `AI_MODEL` i `AI_ENABLED=true`; tekst zgłoszenia opuszcza tę sieć tylko wtedy, gdy operator ustawi też `AI_ALLOW_REMOTE=true`. Bez modelu wywołanie odpowiada `404` i niczego nie wysyła; gdy model nie odpowiada albo odpowiada poza schematem, jest `503` z powodem w `detail`.

## Podpowiedzi duplikatów

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/similar" -d '{"project": "WEB", "title": "Language lost after a wrong password", "description": null}'
# {"data":{"issues":[{"id":3,"key":"WEB-3","title":"The sign-in page forgets the chosen language","status":"Review","similarity":0.86}],
#          "model":"nomic-embed-text","generated_by":"model"}}
```

Najwyżej trzy otwarte zgłoszenia tego samego projektu, których zapisane wektory są co najmniej w 0,8 podobne do tytułu i opisu szkicu, od najbliższego, znalezione przez model embeddingów, który organizacja uruchamia sama ([Lokalne modele](/pl/core/local-models/)). To odczyt wysyłany przez `POST`: szkic nigdy nie zostaje zapisany, nic nie jest scalane ani zamykane, może o to zapytać obserwator, a `Idempotency-Key` nie jest potrzebny. `generated_by` to zawsze `model`, a formularz nowego zgłoszenia pokazuje te same podpowiedzi jako „Może to samo co”, gdy osoba pisze. Operator Trackera włącza je zmiennymi `AI_BASE_URL`, `AI_EMBEDDING_MODEL` (inaczej `AI_MODEL`; model, który odpowiada 768 liczbami) i `AI_ENABLED=true`. Bez modelu wywołanie odpowiada `404`; gdy model nie odpowiada, jest `503` z kodem błędu.

## Przypisywanie

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/assign" -d '{"assignee": "me"}'     # "me", id użytkownika, e-mail albo null, aby usunąć przypisanie
```

## Komentarz

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/comments" -d '{"body": "## Done\n- LCP 1.6 s\n\n## How to check\n1. `npm run build`"}'
```

## Rejestrowanie czasu

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/time-activities"
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/time-entries" -d '{"hours": 1.5, "comment": "Profiling", "date": "2026-10-29", "activity": "development"}'
```

`hours` jest wymagane, więcej niż 0 i co najwyżej 24. `date` domyślnie oznacza dzień dzisiejszy, a `activity` to `development`.

## Załączniki

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -F "file=@screen.png" "$TRACKER/issues/WEB-3/attachments"
curl -H "Authorization: Bearer $TOKEN" -o screen.png "$TRACKER/attachments/3"
```

## Wyszukiwanie

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/search?q=login&project=WEB&limit=20"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/search?q=web-3"   # dokładny klucz jest pierwszy
```

Wyszukiwanie obejmuje wszystkie statusy; przekaż `status=open`, aby je zawęzić.

## Projekty i metadane tworzenia

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/projects/WEB/meta"
# {"data":{"types":[{"id":"task","name":"Task"},…],"priorities":[…,{"id":"medium","name":"Medium","current":true},…],
#          "labels":[{"id":"1","name":"backend"},…],"statuses":[…],"members":[{"id":"1","name":"Ada Example"},…]}}
```

## Przesunięcia na tablicy i obserwowanie

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/move" -d '{"status_id": 23, "index": 0}'     # 200 zgłoszenie
curl -X POST -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/watch"     # 204
curl -X DELETE -H "Authorization: Bearer $TOKEN" "$TRACKER/issues/WEB-3/watch"   # 204
curl -X DELETE -H "Authorization: Bearer $TOKEN" "$TRACKER/comments/12"          # 204
```

`move` umieszcza zgłoszenie w kolumnie `status_id`, czyli statusie jego projektu, na miejscu `index` liczonym od 0; większy indeks stawia je na końcu. Przesunięcie do innej kolumny trafia do historii i wysyła `issue.updated` tak jak zmiana statusu; przesunięcie w obrębie kolumny niczego nie wysyła. Obserwatorzy nie przesuwają zgłoszeń. Ponowne obserwowanie albo ponowne zakończenie obserwowania niczego nie zmienia. Komentarz usuwa jego autor, kierownik projektu albo administrator.

## Projekty, statusy i etykiety

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects" -d '{"key": "DOCS", "name": "Documentation"}'
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects/DOCS/statuses" -d '{"name": "QA", "category": "in_progress"}'
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects/DOCS/statuses" -d '{"statuses": [{"id": 21, "name": "Backlog", "category": "todo", "position": 0}]}'
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/projects/DOCS/labels" -d '{"name": "Frontend", "color": "#16A34A"}'
```

- Klucz projektu ma od 2 do 10 liter i cyfr, zaczyna się literą, jest zapisywany wielkimi literami i musi być unikalny bez względu na wielkość liter. Nowy projekt dostaje cztery domyślne statusy. `description`, `repository` i `workspace_id` są opcjonalne.
- Zarchiwizowany projekt znika z `GET /projects`, ale nadal otwiera się po kluczu; `restore` go przywraca.
- Nowy status trafia za ostatni. `PATCH .../statuses` zmienia statusy wskazane przez `id` i zostawia pozostałe; dwa statusy mogą zamienić się nazwami w jednym wywołaniu.
- Statusu nie da się usunąć, póki używają go zgłoszenia, ani gdy jest ostatni (`422`).
- Nazwa etykiety ma najwyżej 40 znaków i jest zapisywana małymi literami; `color` ma postać `#rrggbb`. Nazwa, którą projekt już ma, bez względu na wielkość liter, dostaje `422`.
- Role są takie same w każdym projekcie organizacji, więc `GET /projects/{key}/members` wymienia każdą osobę z jej rolą.

## Osoby i twoje konto

```bash
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/me" -d '{"name": "Ada Example", "locale": "pl"}'
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/me/password" -d '{"current_password": "…", "password": "…", "password_confirmation": "…"}'   # 204
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/users" -d '{"name": "Grace Hopper", "email": "grace@example.com", "role": "member", "password": "…"}'
curl -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/users/4" -d '{"role": "viewer"}'
```

- Hasło ma co najmniej 10 znaków i zmienia się tylko z podaniem obecnego; osoba ma 10 prób na minutę łącznie ze wszystkich swoich tokenów.
- Tworzenie osoby i zmiana roli wymagają tokenu administratora z uprawnieniem `write` i bez daty wygaśnięcia. Adres e-mail, który już istnieje, bez względu na wielkość liter, dostaje `422`, podobnie jak administrator, który odbiera rolę administratora samemu sobie.
- Żadna odpowiedź nie zawiera hasła ani jego skrótu. Twoje własne tokeny opisuje strona [Osobiste tokeny dostępu](/pl/tracker/tokens/#tworzenie-tokenu).

## Zadania w tle (administrator)

Tracker dostarcza webhooki i liczy wektory podpowiedzi duplikatów w zadaniach w tle. Administrator organizacji może je przeglądać i działać na jednym zadaniu pod `/api/admin/jobs`, obok API v1, a nie w nim:

```bash
curl -H "Authorization: Bearer $TOKEN" "http://localhost:8100/api/admin/jobs?state=failed&limit=20"
curl -H "Authorization: Bearer $TOKEN" "http://localhost:8100/api/admin/jobs/stats"
curl -X POST -H "Authorization: Bearer $TOKEN" "http://localhost:8100/api/admin/jobs/deliver-webhook/{id}/retry"
```

| Metoda | Ścieżka | Zastosowanie |
| --- | --- | --- |
| GET | `/api/admin/jobs` | Zadania, od najnowszego; filtry `queue`, `state`, `createdAfter`, `createdBefore` i `hasError`, stronicowanie przez `limit` i `cursor` |
| GET | `/api/admin/jobs/stats` | Dla każdej kolejki: liczba zadań, najstarsze czekające zadanie i odsetek błędów z ostatniej godziny |
| GET | `/api/admin/jobs/{queue}/{id}` | Jedno zadanie |
| POST | `/api/admin/jobs/{queue}/{id}/retry`, `cancel`, `resume` | Ponowienie, anulowanie albo wznowienie jednego zadania (zapis) |

- Przechodzi tylko administrator organizacji; każdy inny, bot instalacji i agent dostają `403`. Wymieniane i zmieniane są tylko zadania własnej organizacji.
- Zadanie pokazuje nazwy kluczy swoich danych, nigdy ich wartości, i komunikat błędu skrócony do 200 znaków.
- Każde działanie trafia do dziennika audytu. Działanie, które nie pasuje do stanu zadania, dostaje `409`; tam, gdzie nie działa kolejka zadań, na przykład na wbudowanej bazie deweloperskiej, działania dostają `503`, a odczyty nadal działają.

## Narzędzia MCP

Ten sam token otwiera narzędzia dla klientów MCP pod `/mcp` (Streamable HTTP). Każde narzędzie wykonuje zapytanie lub polecenie swojego wywołania REST z tymi samymi danymi wejściowymi i tymi samymi kontrolami, liczy się do tego samego limitu żądań i zwraca dane, które podają osoby tylko przez id i imię z nazwiskiem.

| Narzędzie | To samo co |
| --- | --- |
| `projects.list-projects`, `projects.show-project`, `projects.show-project-meta` | `GET /projects`, `/projects/{key}`, `/projects/{key}/meta` |
| `projects.list-statuses`, `projects.list-labels`, `projects.list-versions`, `projects.list-custom-fields`, `projects.get-workflow` | `GET /projects/{key}/statuses`, `/projects/{key}/labels`, `/projects/{key}/versions`, `/projects/{key}/custom-fields`, `/projects/{key}/workflow` |
| `issues.list-issues`, `issues.show-issue`, `issues.history` | `GET /issues`, `/issues/{key}`, `/issues/{key}/history` |
| `issues.search-issues`, `issues.list-transitions` | `GET /search`, `/issues/{key}/transitions` |
| `comments.list-comments` | `GET /issues/{key}/comments` |
| `issues.summarise-issue` | `GET /issues/{key}/summary` |
| `issues.create-issue`, `issues.transition-issue`, `comments.add-comment` | `POST /issues`, `/issues/{key}/transitions`, `/issues/{key}/comments` |
| `issues.update-issue`, `issues.assign-issue`, `issues.delegate-issue` | `PATCH /issues/{key}`, `POST /issues/{key}/assign`, `/issues/{key}/delegate` |
| `graph.search`, `graph.get-node` | `GET /graph/search`, `/graph/nodes/{kind}/{id}` |
| `graph.add-link` | `POST /issues/{key}/links` |
| `wiki.list-pages`, `wiki.show-page` | `GET /projects/{key}/wiki`, `/projects/{key}/wiki/{page}` |
| `inbox.list-inbox` | `GET /inbox` |
| `calendar.read-calendar` | `GET /calendar` |
| `agent-sessions.list-sessions` | `GET /issues/{key}/agent-sessions` |
| `agent-sessions.start-session`, `agent-sessions.post-activity`, `agent-sessions.finish-session` | `POST /issues/{key}/agent-sessions`, `/agent-sessions/{id}/activity`, `/agent-sessions/{id}/finish` |

Narzędzia zapisu proszą o potwierdzenie, zanim się wykonają; klient, który nie umie zapytać, dostaje `403` i nic nie zostaje zapisane. Do pozostałych wystarczy token tylko do odczytu. Bez tokenu `/mcp` odpowiada `401` z adresem swoich metadanych chronionego zasobu, `/.well-known/oauth-protected-resource/mcp`.

```json
{
  "mcpServers": {
    "skribly-tracker": {
      "type": "http",
      "url": "http://localhost:8100/mcp",
      "headers": { "Authorization": "Bearer ${SKRIBLY_TRACKER_TOKEN}" }
    }
  }
}
```

## Mapowanie na Skribly Agent

API jest wzorowane na `TrackerClient` Skribly Agent, więc klient mapuje jedną metodę na jedno wywołanie. `@skribly/core` nazywa metody klienta tak samo jak odpowiadające im operacje.

| TrackerClient | Wywołanie | Uwagi |
| --- | --- | --- |
| `whoami()` | `GET /me` | Zwraca `data.name` |
| `mine()` | `GET /issues?assignee=me&status=open&sort=-updated&per_page=100` | |
| `get(key)` | `GET /issues/{key}` | Z komentarzami |
| `comment(key, md)` | `POST /issues/{key}/comments {body}` | Markdown bez zmian |
| `statuses(key)` | `GET /issues/{key}/transitions` | Już w postaci `{id, name, current}` |
| `setStatus(key, id)` | `POST /issues/{key}/transitions {status: id}` | |
| `assign(key, to)` | `POST /issues/{key}/assign {assignee}` | `"me"`, `null` lub identyfikator |
| `projects()` | `GET /projects` | `{id: key, key, name}` |
| `createMeta(project)` | `GET /projects/{key}/meta` | Typy, priorytety, etykiety |
| `create(input)` | `POST /issues {project, title, description, type, priority, labels}` | |
| `logTime(key, entry)` | `POST /issues/{key}/time-entries {hours, comment, date, activity}` | |
| `activities()` | `GET /time-activities` | |
| `search(q, project)` | `GET /search?q=&project=` | |

## OpenAPI

Tracker generuje swój opis OpenAPI 3.1 z obsługiwanych tras i ze schematów wspólnego kontraktu w `@skribly/core`, a jego testy nie przechodzą, gdy plik i kod się różnią. Z tego pliku powstaje [dokumentacja API](/pl/tracker/api/), a testy kontraktowe wykonują każdą operację klientem z `@skribly/core`, więc kontrakt, klient i ta dokumentacja nie mogą po cichu się rozjechać.

## Czytaj dalej

- [Wygenerowana dokumentacja API](/tracker/api/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
- [Webhooki i podpisywanie](/pl/tracker/webhooks/)
