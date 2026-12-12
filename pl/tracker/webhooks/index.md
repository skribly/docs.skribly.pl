# Webhooki i podpisywanie

> Odbieraj zdarzenia Skribly Tracker jako podpisane webhooki JSON — zdarzenia, ładunek (payload), nagłówki, ponawianie prób i weryfikacja podpisu HMAC-SHA256.

Webhook wysyła podpisane żądanie `POST` z JSON-em na Twój adres URL, gdy coś się dzieje ze zgłoszeniem. Administratorzy dodają webhooki w **Administracja → Webhooki** (`/settings`) lub przez API.

## Zdarzenia

| Zdarzenie | Kiedy | `data` |
| --- | --- | --- |
| `issue.created` | Zgłoszenie zostaje utworzone | `{ issue }`, pełny [obiekt zgłoszenia](/pl/tracker/rest-api/#obiekt-zgłoszenia) |
| `issue.updated` | Zmieniają się pola, status lub osoba przypisana albo zgłoszenie przechodzi do innej kolumny tablicy | `{ issue }` |
| `issue.deleted` | Zgłoszenie zostaje usunięte | `{ issue: { key, title }, actor }` |
| `comment.created` | Zostaje dodany komentarz | `{ issue, comment: { id, author, body } }` |

Webhook może nasłuchiwać wybranych zdarzeń i jednego projektu albo wszystkiego.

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
   # 201 … "secret": "…"   (shown once)
   ```

3. Zapisz `secret` z odpowiedzi tam, gdzie Twój odbiornik może go odczytać. **Jest pokazywany tylko raz.**

4. W odbiorniku [zweryfikuj podpis](#weryfikacja-podpisu) na surowej treści żądania i odpowiedz `2xx` w ciągu 5 sekund; pracę wykonaj potem.

5. Zmień zgłoszenie w projekcie, na przykład jego priorytet, i sprawdź, czy odbiornik dostał dostawę `issue.updated`. Gdy worker nie działa, nic nie jest dostarczane. Aby najpierw sprawdzić adres i sekret, wyślij [testowe dostarczenie](#testowe-dostarczenie-i-dziennik-dostarczeń).

</Steps>

Bez `secret` w żądaniu Tracker tworzy sekret z 40 losowych liter i cyfr; własny musi mieć od 16 do 80 znaków. Sekret zwraca tylko to żądanie.

| Wywołanie | Co robi |
| --- | --- |
| `GET /webhooks` | Wypisuje webhooki z ich zdarzeniami, projektem, `active`, `last_status` i `last_delivered_at`, nigdy z sekretem |
| `GET /webhooks/{id}` | Pokazuje jeden webhook |
| `PATCH /webhooks/{id}` | Zmienia wysłane pola: `url`, `events`, `project`, `secret` i `active` (`false` wstrzymuje webhook) |
| `DELETE /webhooks/{id}` | Usuwa webhook |

Wszystkie wymagają tokenu administratora, a zmiany także uprawnienia `write`.

## Żądanie

> **Odbiorniki 0.2.0:** Istniejące odbiorniki sprawdzające `X-Skribly-Signature` nadal otrzymują dotychczasowe nagłówki aż do wydania train 0.6, ale treść żądania jest już zawsze zdarzeniem CloudEvent (`application/cloudevents+json`), a nie dawnym ładunkiem `{ id, event, sent_at, data: { issue } }`.

```http
POST /hooks/skribly
Content-Type: application/cloudevents+json; charset=utf-8
User-Agent: SkriblyTracker/0.1.0
webhook-id: 0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60
webhook-timestamp: 1765447200
webhook-signature: v1,<base64 HMAC-SHA256 of "<webhook-id>.<webhook-timestamp>.<raw body>">
X-Skribly-Event: issue.updated
X-Skribly-Signature: sha256=<hex HMAC-SHA256 of the raw body>

{"specversion":"1.0","id":"0193b8a4-7c2e-4f6a-9d3b-2a1c5e8f7d60","source":"/skribly/tracker","type":"issue.updated","time":"2026-12-11T10:00:00+01:00","subject":"DOCS-3","datacontenttype":"application/json","orgid":"…","actor":"12","actortype":"user","data":{"issueId":"3","issueKey":"DOCS-3","projectId":"1","statusId":"2","changes":["statusId"]}}
```

| Nagłówek | Znaczenie |
| --- | --- |
| `webhook-id` | Identyfikator zdarzenia (stały między ponowieniami; klucz idempotencji) |
| `webhook-timestamp` | Znacznik czasu próby w pełnych sekundach Unix (tolerancja 5 minut) |
| `webhook-signature` | Rozdzielone spacją podpisy Standard Webhooks v1 `v1,<base64>` (HMAC-SHA256) |
| `X-Skribly-Event`, `X-Skribly-Signature` | Dotychczasowe nagłówki 0.2.0 utrzymane do train 0.6 |

Odbiorniki powinny weryfikować `webhook-id`, `webhook-timestamp` i `webhook-signature` zgodnie ze Standard Webhooks v1 (`verifyStandardWebhook` / `verifyWebhookRequest` w `@skribly/core/webhooks`) oraz parsować treść CloudEvent funkcją `parseCatalogueEventJson` z `@skribly/core/events`.

## Dostarczanie i ponawianie prób

Dostarczenia trafiają do kolejki w bazie danych, a wysyła je worker (pg-boss):

| | |
| --- | --- |
| Liczba prób | 3 |
| Odstępy między próbami | 10 sekund, następnie 60 sekund |
| Limit czasu | 5 sekund na próbę (`TRACKER_WEBHOOK_TIMEOUT`) |
| Ponowna próba | Tylko gdy nie przyszła żadna odpowiedź: przekroczony limit czasu, odrzucone połączenie albo host, którego nazwa się nie rozwiązuje |
| Przekierowania | Nigdy nie są wykonywane; `3xx` trafia do dziennika jako odpowiedź |

Każda odpowiedź HTTP kończy dostarczenie, więc `4xx` lub `5xx` trafia do dziennika i nie jest wysyłane ponownie. Odpowiadaj szybko kodem `2xx`, a resztę pracy wykonaj potem. Jeśli worker nie działa, nic nie jest dostarczane.

## Testowe dostarczenie i dziennik dostarczeń

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" "$TRACKER/webhooks/3/test"
# {"data":{"status_class":"2xx","error":null,"duration_ms":84}}
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/webhooks/3/deliveries"
# {"data":[{"id":17,"event":"ping","status":200,"error":null,"duration_ms":84,"test":true,"created_at":"…"},…]}
```

`POST /webhooks/{id}/test` wysyła od razu, poza kolejką, podpisane dostarczenie zdarzenia `ping` z `{"webhook_id": …}` jako `data`. Odpowiada tylko klasą statusu (od `2xx` do `5xx` albo `null`, gdy nie przyszła żadna odpowiedź), błędem i czasem trwania. `ping` nigdy nie jest wysyłany przy prawdziwej zmianie i webhook nie może go subskrybować.

`GET /webhooks/{id}/deliveries` wypisuje ostatnie 50 prób, od najnowszej, razem z testowymi (`test: true`). `status` ma wartość `null`, gdy nie przyszła żadna odpowiedź, a `error` to jedno z:

| `error` | Znaczenie |
| --- | --- |
| `blocked_address` | Adres wskazuje sieć wewnętrzną (zobacz niżej); nigdy nie jest ponawiany |
| `unresolved_host` | Nazwa hosta się nie rozwiązała |
| `timeout` | Brak odpowiedzi w limicie czasu |
| `connection_failed` | Połączenie się nie udało |

Dziennik nigdy nie przechowuje treści odpowiedzi, treści błędu sieci ani sekretu.

## Adresy wewnętrzne są odrzucane

Webhook nigdy nie sięga do sieci wewnętrznej:

- Adres, którego hostem jest `localhost` albo adres pętli zwrotnej, prywatny, lokalny dla łącza lub unikalny lokalny (`127.0.0.1`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `[::1]`, `fc00::/7`, `fe80::/10`), jest odrzucany z `422` przy zapisie.
- Przed każdym dostarczeniem host jest rozwiązywany ponownie, a dostarczenie zostaje odrzucone z `blocked_address`, gdy którykolwiek z jego adresów jest wewnętrzny. Połączenie idzie tylko na adres, który to samo wyszukiwanie właśnie sprawdziło, więc nazwa nie może w międzyczasie przełączyć się na adres wewnętrzny.
- Adresy IPv6, które niosą wewnętrzny adres IPv4 (mapowane, NAT64, 6to4), liczą się jako wewnętrzne.

Wyłącznie do pracy lokalnej `TRACKER_WEBHOOK_ALLOW_PRIVATE=true` wyłącza tę regułę; Tracker nie uruchomi się z nią, gdy `APP_ENV` to `production`. Zobacz [Konfiguracja](/pl/tracker/configuration/).

## Weryfikacja podpisu

Podpis to `sha256=` i HMAC-SHA256 zapisany małymi literami szesnastkowymi (hex), liczony z **surowej treści żądania** z sekretem webhooka jako kluczem. Licz go z otrzymanych bajtów, nigdy z ponownie zserializowanego obiektu, a porównuj w stałym czasie.

### Node.js, bez zależności

```js

export function verify(rawBody, signatureHeader, secret) {
  const expected = 'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex')
  const given = String(signatureHeader ?? '')
  return given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected))
}
```

### Z `@skribly/core`

```ts

if (verifyWebhookRequest(rawBody, request.headers, secret)) {
  const delivery = parseWebhookBody(rawBody)
  if (delivery.event === 'issue.updated') console.log(delivery.data.issue.key)
}
```

`verifyWebhookRequest` czyta dowolną z dwóch par nagłówków, a `parseWebhookBody` sprawdza ładunek względem wspólnego [kontraktu](/pl/core/contracts/).

### PHP

```php
$expected = 'sha256=' . hash_hmac('sha256', file_get_contents('php://input'), $secret);
$valid = hash_equals($expected, $_SERVER['HTTP_X_SKRIBLY_SIGNATURE'] ?? '');
```

### Python

```python

def verify(raw_body: bytes, signature: str, secret: str) -> bool:
    expected = "sha256=" + hmac.new(secret.encode(), raw_body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature or "")
```

## Standard Webhooks v1 i CloudEvents

Każde dostarczenie jest podpisywane w standardzie Standard Webhooks v1 (`webhook-id`, `webhook-timestamp`, `webhook-signature`) i przenosi kopertę CloudEvents v1.0 w JSON. Dotychczasowe nagłówki `X-Skribly-Signature` pozostają obok nich do wydania train 0.6. Zobacz [Zdarzenia](/pl/core/events/) oraz [Limity API i webhooków](/pl/tracker/limits/).

## Czytaj dalej

- [Limity API i webhooków](/pl/tracker/limits/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Zdarzenia](/pl/core/events/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
