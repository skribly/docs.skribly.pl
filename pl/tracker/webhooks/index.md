# Webhooki i podpisywanie

> Odbieraj zdarzenia Skribly Tracker jako podpisane CloudEvents — zdarzenia, żądanie, podpisy Standard Webhooks, ochrona przed powtórzeniem, ponawianie prób i zmiana sekretu.

Webhook wysyła podpisane żądanie `POST` na Twój adres URL, gdy coś się dzieje ze zgłoszeniem. Treścią jest zdarzenie CloudEvent z katalogu zdarzeń Skribly, podpisane według Standard Webhooks v1. Administratorzy dodają webhooki w **Administracja → Webhooki** (`/settings`) lub przez API.

## Zdarzenia

| Zdarzenie | Kiedy | `data` |
| --- | --- | --- |
| `issue.created` | Zgłoszenie zostaje utworzone | `issueId`, `issueKey`, `projectId`, `type`, `statusId`, `statusCategory`, `priority`, `assigneeId`, `reporterId`, `parentKey` |
| `issue.updated` | Zmieniają się pola, status, osoba przypisana lub delegat albo zgłoszenie przechodzi do innej kolumny tablicy | pola `issue.created` oraz `changes` i `updatedFrom` |
| `issue.deleted` | Zgłoszenie zostaje usunięte | `issueId`, `issueKey`, `projectId` |
| `comment.created` | Zostaje dodany komentarz | `issueId`, `issueKey`, `projectId`, `commentId`, `authorId` |

`data` zawiera tylko identyfikatory i wartości z zamkniętych list, nigdy tytuł, opis ani treść komentarza: odczytaj je przez [REST API](/pl/tracker/rest-api/) własnym tokenem. Webhook może nasłuchiwać wybranych zdarzeń i jednego projektu albo wszystkiego.

## Dodawanie webhooka

<Steps>

1. Weź [osobisty token dostępu](/pl/tracker/tokens/) administratora z uprawnieniem `write` i ustaw adres bazowy API:

   ```bash
   export TRACKER=http://localhost:8100/api/v1
   export TOKEN='1|…'
   ```

2. Dodaj webhook z adresem URL odbiornika, zdarzeniami i, jeśli chcesz, jednym projektem:

   ```bash
   curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" "$TRACKER/webhooks" \
     -d '{"url": "https://example.com/hooks/skribly", "events": ["issue.updated", "comment.created"], "project": "WEB"}'
   # 201 … "secret": "whsec_…"   (shown once)
   ```

3. Zapisz `secret` z odpowiedzi tam, gdzie Twój odbiornik może go odczytać. **Jest pokazywany tylko raz.**

4. W odbiorniku [sprawdź dostarczenie](#sprawdzanie-dostarczenia) na surowej treści żądania i odpowiedz `2xx` w ciągu 5 sekund; pracę wykonaj potem.

5. Zmień zgłoszenie w projekcie, na przykład jego priorytet, i sprawdź, czy odbiornik dostał dostawę `issue.updated`. Gdy worker nie działa, nic nie jest dostarczane. Aby najpierw sprawdzić adres i sekret, wyślij [testowe dostarczenie](#testowe-dostarczenie-i-dziennik-dostarczeń).

</Steps>

Bez `secret` w żądaniu Tracker tworzy sekret `whsec_`: `whsec_` i base64 z 32 losowych bajtów. Własny musi mieć od 16 do 80 znaków. Sekret zwraca tylko to żądanie.

| Wywołanie | Co robi |
| --- | --- |
| `GET /webhooks` | Wypisuje webhooki z ich zdarzeniami, projektem, `active`, `last_status` i `last_delivered_at`, nigdy z sekretem |
| `GET /webhooks/{id}` | Pokazuje jeden webhook |
| `PATCH /webhooks/{id}` | Zmienia wysłane pola: `url`, `events`, `project`, `secret` i `active` (`false` wstrzymuje webhook) |
| `DELETE /webhooks/{id}` | Usuwa webhook |

Wszystkie wymagają tokenu administratora, a zmiany także uprawnienia `write`.

## Żądanie

```http
POST /hooks/skribly
Content-Type: application/cloudevents+json; charset=utf-8
User-Agent: SkriblyTracker/0.1.0
webhook-id: 0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60
webhook-timestamp: 1765447200
webhook-signature: v1,<base64 HMAC-SHA256 of "<webhook-id>.<webhook-timestamp>.<raw body>">
X-Skribly-Event: issue.updated
X-Skribly-Signature: sha256=<hex HMAC-SHA256 of the raw body>

{"specversion":"1.0","id":"0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60","source":"/skribly/tracker","type":"issue.updated","time":"2026-12-11T10:00:00+01:00","subject":"DOCS-3","datacontenttype":"application/json","orgid":"…","actor":"12","actortype":"user","data":{"issueId":"3","issueKey":"DOCS-3","projectId":"1","statusId":"2","changes":["statusId"],…}}
```

| Nagłówek | Znaczenie |
| --- | --- |
| `webhook-id` | `id` zdarzenia, takie samo przy każdej próbie dostarczenia; użyj go jako klucza idempotencji |
| `webhook-timestamp` | Czas próby w pełnych sekundach od początku epoki Unix; każda próba jest podpisywana od nowa |
| `webhook-signature` | Rozdzielona spacjami lista wpisów `v1,<base64>`; przyjmij żądanie, gdy pasuje którykolwiek wpis |
| `X-Skribly-Event`, `X-Skribly-Signature` | Nagłówki 0.2.0, wycofywane od train 0.5: wciąż wysyłane, znikną najwcześniej 15 grudnia 2027 |

Treść to zdarzenie z katalogu, takie, jakie opublikowała zmiana; `parseCatalogueEventJson` z `@skribly/core/events` je parsuje i sprawdza. Treść 0.2.0 (`{ id, event, sent_at, data: { issue } }`) nie jest już wysyłana.

## Dostarczanie i ponawianie prób

Dostarczenia trafiają do kolejki w bazie danych i wysyła je worker (pg-boss):

| | |
| --- | --- |
| Liczba prób | 3 |
| Odstępy między próbami | 10 sekund, następnie 60 sekund |
| Limit czasu | 5 sekund na próbę (`TRACKER_WEBHOOK_TIMEOUT`) |
| Ponowna próba | Tylko gdy nie przyszła żadna odpowiedź: przekroczony limit czasu, odrzucone połączenie albo host, którego nazwa się nie rozwiązuje |
| Przekierowania | Nigdy nie są wykonywane; `3xx` trafia do dziennika jako odpowiedź |

Każda odpowiedź HTTP kończy dostarczenie, więc `4xx` lub `5xx` trafia do dziennika i nie jest wysyłana ponownie. Odpowiedz szybko `2xx`, a pracę wykonaj potem. Gdy worker nie działa, nic nie jest dostarczane.

## Testowe dostarczenie i dziennik dostarczeń

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" "$TRACKER/webhooks/3/test"
# {"data":{"status_class":"2xx","error":null,"duration_ms":84}}
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/webhooks/3/deliveries"
# {"data":[{"id":17,"event":"ping","status":200,"error":null,"duration_ms":84,"test":true,"created_at":"…"},…]}
```

`POST /webhooks/{id}/test` wysyła od razu, poza kolejką, zdarzenie CloudEvent `webhook.ping` z `{"webhookId": "…"}` jako `data` i nagłówkiem `X-Skribly-Event: ping`, podpisane tak samo. Odpowiada tylko klasą statusu (od `2xx` do `5xx` albo `null`, gdy nie przyszła odpowiedź), błędem i czasem trwania. `webhook.ping` nigdy nie jest wysyłany przy prawdziwej zmianie i webhook nie może go subskrybować.

`GET /webhooks/{id}/deliveries` wypisuje ostatnie 50 prób, od najnowszej, łącznie z testowymi (`test: true`). `status` ma wartość `null`, gdy nie przyszła odpowiedź, a `error` jest jednym z:

| `error` | Znaczenie |
| --- | --- |
| `blocked_address` | Adres wskazuje sieć wewnętrzną (zob. niżej); nigdy nie jest ponawiany |
| `unresolved_host` | Nazwa hosta się nie rozwiązała |
| `timeout` | Brak odpowiedzi w limicie czasu |
| `connection_failed` | Połączenie się nie udało |

Dziennik nigdy nie przechowuje treści odpowiedzi, treści błędu sieci ani sekretu.

## Adresy wewnętrzne są odrzucane

Webhook nigdy nie sięga do sieci wewnętrznej:

- Adres, którego hostem jest `localhost` albo adres pętli zwrotnej, prywatny, lokalny dla łącza lub unikalny lokalny (`127.0.0.1`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `[::1]`, `fc00::/7`, `fe80::/10`), jest odrzucany z `422` przy zapisie.
- Przed każdym dostarczeniem nazwa hosta jest rozwiązywana ponownie, a dostarczenie jest odrzucane z `blocked_address`, gdy którykolwiek z jej adresów jest wewnętrzny. Połączenie trafia tylko na adres, który to samo rozwiązanie właśnie sprawdziło, więc nazwa nie może w międzyczasie przełączyć się na adres wewnętrzny.
- Adresy IPv6 niosące wewnętrzny adres IPv4 (mapowane, NAT64, 6to4) liczą się jako wewnętrzne.

Tylko do lokalnej pracy `TRACKER_WEBHOOK_ALLOW_PRIVATE=true` wyłącza tę regułę; Tracker odmawia startu z nią, gdy `APP_ENV` ma wartość `production`. Zobacz [Konfiguracja](/pl/tracker/configuration/).

## Sprawdzanie dostarczenia

Z `@skribly/core` (Node, przeglądarki i workery; `@skribly/core/webhooks/standard` nie importuje żadnego modułu Node):

```ts

const replayGuard = createMemoryReplayGuard()

export async function receive(request: Request, secret: string): Promise<Response> {
  const body = await request.text()
  const verdict = await verifyStandardWebhook(body, request.headers, secret, { replayGuard })
  if (!verdict.ok) return new Response(null, { status: 400 })
  await handle(JSON.parse(body), verdict.id)
  return new Response(null, { status: 204 })
}
```

<Steps>

1. **Odczytaj surową treść.** Podpis obejmuje bajty przesłane w żądaniu; nigdy nie weryfikuj ponownie zserializowanego obiektu.

2. **Weryfikuj weryfikatorem z core** (`verifyStandardWebhook`), który porównuje każdy wpis podpisu w stałym czasie.

3. **Odrzuć znacznik czasu odległy o ponad 5 minut** od Twojego zegara, w którąkolwiek stronę. Weryfikator robi to, zanim policzy podpis.

4. **Zapamiętuj widziane `webhook-id` przez to okno** i odrzucaj powtórzenia. `createMemoryReplayGuard` trzyma je w jednym procesie przez 5 minut; przy kilku instancjach przekaż w `replayGuard` wspólny magazyn. Prawdziwe ponowienie ma to samo id i nowy znacznik czasu, więc przechodzi: o tym, czy działać ponownie, decyduje Twoja idempotencja po `webhook-id`.

5. **Odpowiedz `2xx` szybko**, w ciągu 5 sekund próby.

</Steps>

Przekaż weryfikatorowi sekret dokładnie taki, jaki zwrócił Tracker. Sekret jest czytany tak, jak czyta go specyfikacja Standard Webhooks: jako base64 klucza, z prefiksem `whsec_` lub bez, a klucz musi mieć od 24 do 64 bajtów. Każda biblioteka Standard Webhooks zweryfikuje te same dostarczenia tym samym sekretem.

## Zmiana sekretu

Tracker trzyma jeden sekret na webhook. Aby go zmienić bez utraty dostarczenia:

<Steps>

1. Utwórz nowy sekret (`whsec_` i 32 losowe bajty w base64) i niech odbiornik przyjmuje oba: `verifyStandardWebhook(body, headers, [oldSecret, newSecret])` dopasowuje każdy wpis do każdego sekretu.

2. Wyślij `PATCH /webhooks/{id}` z `{"secret": "<new secret>"}`. Dostarczenia podpisywane od tej chwili używają nowego.

3. Po ostatniej próbie starych dostarczeń (około 70 sekund) usuń stary sekret z odbiornika.

</Steps>

## Wycofywane: nagłówki 0.2.0

`X-Skribly-Event` i `X-Skribly-Signature` (`sha256=` i szesnastkowy HMAC-SHA256 surowej treści z kluczem z bajtów UTF-8 sekretu) są wciąż wysyłane obok nagłówków Standard Webhooks, więc odbiornik na `verifyWebhookRequest` z core weryfikuje dalej w trakcie przejścia. Są wycofywane i znikną najwcześniej 15 grudnia 2027. Sekret, który nie jest zapisem base64 klucza o długości od 24 do 64 bajtów, z przedrostkiem `whsec_` lub bez niego, nadal działa i dostaje tylko nagłówki 0.2.0, więc zmień go na sekret `whsec_`. `verifyStandardWebhook(body, headers, secret, { acceptLegacy: true })` czyta je tylko wtedy, gdy brak nagłówków Standard Webhooks, więc żądanie nie może obniżyć poziomu weryfikacji.

## Czytaj dalej

- [Limity API i webhooków](/pl/tracker/limits/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Zdarzenia](/pl/core/events/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
