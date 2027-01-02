# Jak łączą się aplikacje

> Która aplikacja Skribly rozmawia z którą, przez co i z jakimi poświadczeniami — oraz jak połączyć własną usługę ze Skribly Tracker.

Aplikacje nigdy nie importują się nawzajem. Rozmawiają przez HTTP, a kształty przesyłanych danych są zdefiniowane raz, w `@skribly/core`.

## Połączenia

| Z | Do | Przez co | Poświadczenia |
| --- | --- | --- | --- |
| Skribly Agent | Skribly Tracker | REST API v1: zadania, komentarze, status i czas oraz jego [sesje agentów](/pl/tracker/mission-control/), gdy włączysz ich raportowanie | [Osobisty token dostępu](/pl/tracker/tokens/) z odczytem i zapisem, zapisany zaszyfrowany w systemowym pęku kluczy |
| Skribly Agent | Jira, Redmine, GitHub, GitLab, Linear | Własne API każdego trackera | Token danego trackera, przechowywany w ten sam sposób |
| Skribly Agent | sesje agentów | Zmienne środowiskowe | `SKRIBLY_TRACKER_URL`, `SKRIBLY_TRACKER_TOKEN` oraz zmienne, których agent-skills oczekuje dla innych trackerów |
| Skribly Agent | agent-skills | `git clone`, `skills.json`, CLI agent-skills | Brak dla repozytorium, które możesz czytać |
| agent-skills | projekt | `.skribly/project.json` w schemacie `@skribly/core` oraz `.skribly/lessons.md` | Brak |
| agent-skills | Skribly Tracker i pięć innych trackerów | REST API, tylko do odczytu, chyba że opublikujesz komentarz albo, dla Skribly Tracker, włączysz [zapis pracy](/pl/releases/agent-skills-0-6/) | Zmienne środowiskowe lub `~/.config/agent-skills/credentials.env` |
| Skribly Tracker, Skribly Hub | [Skribly ID](/pl/account/) | Logowanie OpenID Connect | Klient każdej aplikacji w Skribly ID, z własnym sekretem |
| Skribly Hub | Skribly ID | API administracyjne Skribly ID: członkowie, dostęp i lista audytu | Krótkotrwały token zalogowanej osoby |
| Skribly Tracker | dowolna usługa | [Podpisane webhooki](/pl/tracker/webhooks/) | Osobny sekret dla każdego webhooka |
| Skrypty i agenci | Skribly Agent | Lokalne API sterowania na `127.0.0.1`, CLI `skribly` oraz `skribly mcp` | Losowy token w `~/.skribly/control.json`, nowy przy każdym uruchomieniu |
| Agenci, przez `skribly-mcp` | Skribly Tracker, Skribly ID i newsletter | _W następnym wydaniu._ [Brama MCP](/pl/core/mcp-gateway/) pod `mcp.skribly.pl` | Twoje logowanie Skribly ID z [`skribly-mcp login`](/pl/core/mcp-login/), wymieniane przez Skribly ID na token jednej aplikacji naraz |

## Zadanie od początku do końca

1. Tworzysz `WEB-12` w Skribly Tracker.
2. Skribly Agent wyświetla je w sekcji **Zadania** za pomocą `GET /issues?assignee=me&status=open`.
3. **Zacznij z agentem** zapisuje `.skribly/tasks/WEB-12/TASK.md` i `STATE.md`, tworzy gałąź oraz uruchamia agenta ze zmiennymi `SKRIBLY_TRACKER_URL` i `SKRIBLY_TRACKER_TOKEN` w środowisku.
4. W sesji skill `task` z agent-skills może odświeżyć zadanie poleceniem `agent-skills tasks fetch WEB-12`, które wypisuje tylko to, co się zmieniło.
5. Agent pracuje, uruchamia sprawdzenia i po Twoim „ok” robi commit, bez stopek AI.
6. Skribly Agent dodaje komentarz, ustawia status i rejestruje czas przez API.
7. Tracker wysyła webhook `comment.created` dla komentarza i `issue.updated` dla statusu do każdej usługi, która nasłuchuje. Zarejestrowany czas nie wysyła żadnego.

## Połącz własną usługę

Aby czytać lub zmieniać zgłoszenia, użyj [REST API](/pl/tracker/rest-api/) z tokenem albo `@skribly/core` w Node.js i przeglądarkach.

<Steps>

1. Utwórz [osobisty token dostępu](/pl/tracker/tokens/) i przekaż usłudze adres Trackera oraz token:

   ```bash
   export SKRIBLY_TRACKER_URL=http://localhost:8100
   export SKRIBLY_TRACKER_TOKEN='1|…'
   ```

2. [Zainstaluj `@skribly/core`](/pl/core/#instalacja) w usłudze.

3. Odczytaj swoje otwarte zgłoszenia:

   ```ts
   import { createTrackerClient, defineEnv, trackerClientEnvSchema } from '@skribly/core'

   const env = defineEnv(trackerClientEnvSchema)
   const tracker = createTrackerClient({ baseUrl: env.SKRIBLY_TRACKER_URL, token: env.SKRIBLY_TRACKER_TOKEN })

   for (const issue of (await tracker.mine()).data) console.log(issue.key, issue.title)
   ```

4. Aby reagować na zmiany, [dodaj webhook](/pl/tracker/webhooks/#dodawanie-webhooka) z adresem URL usługi i zachowaj jego sekret jako `WEBHOOK_SECRET`. Pomiń `secret` w żądaniu, wtedy Tracker utworzy sekret Standard Webhooks: Twój własny, który nie jest base64 z 24 do 64 bajtów, dostaje tylko [stare nagłówki](/pl/core/events/#dostarczenia-020), a kod poniżej je odrzuca.

5. Weryfikuj każde dostarczenie, odpowiadaj od razu, a pracę wykonuj potem:

   ```ts
   import { parseCatalogueEventJson } from '@skribly/core/events'
   import { createMemoryReplayGuard, verifyStandardWebhook } from '@skribly/core/webhooks/standard'

   const replayGuard = createMemoryReplayGuard()

   app.post('/hooks/skribly', async (c) => {
     const raw = await c.req.text()
     const verdict = await verifyStandardWebhook(raw, c.req.raw.headers, process.env.WEBHOOK_SECRET!, { replayGuard })
     if (!verdict.ok) return c.body(null, 401)
     const event = parseCatalogueEventJson(raw)
     queueMicrotask(() => handle(event))
     return c.body(null, 204)
   })
   ```

   Ponowiona próba ma to samo `event.id`, więc obsłuż każdy identyfikator raz. Pomijaj typ, którego nie znasz: [testowe dostarczenie](/pl/tracker/webhooks/#testowe-dostarczenie-i-dziennik-dostarczeń) ma typ `webhook.ping`, a później mogą dojść nowe typy.

</Steps>

Bez `@skribly/core` zadziała dowolny język. Ten przykład w Pythonie korzysta tylko z biblioteki standardowej. Przekaż mu bajty surowej treści oraz nagłówki żądania (`webhook-id`, `webhook-timestamp`, `webhook-signature`), a także sekret dokładnie taki, jaki podał Tracker:

```python

def verify(body: bytes, headers: dict[str, str], secret: str) -> bool:
    headers = {name.lower(): value for name, value in headers.items()}
    event_id = headers.get("webhook-id", "")
    timestamp = headers.get("webhook-timestamp", "")
    signatures = headers.get("webhook-signature", "")
    if not re.fullmatch(r"[\x21-\x2d\x2f-\x7e]{1,256}", event_id):
        return False
    if not re.fullmatch(r"[0-9]{1,15}", timestamp) or not signatures:
        return False
    if abs(int(time.time()) - int(timestamp)) > 300:
        return False
    key = base64.b64decode(secret.removeprefix("whsec_"), validate=True)
    if not 24 <= len(key) <= 64:
        raise ValueError("Sekret webhooka musi być zapisem base64 od 24 do 64 bajtów.")
    content = f"{event_id}.{timestamp}.".encode("ascii") + body
    expected = base64.b64encode(hmac.new(key, content, hashlib.sha256).digest())
    matched = False
    for entry in signatures.split(" "):
        matched |= hmac.compare_digest(entry.encode("utf-8"), b"v1," + expected)
    return matched
```

Przykład sprawdza tylko podpis Standard Webhooks. Gdy zwróci `True`, odrzuć powtórzone dostarczenie i obsłuż każdy `webhook-id` raz, tak jak opisano w [Webhooki i podpisywanie](/pl/tracker/webhooks/#sprawdzanie-dostarczenia).

Aplikacja zbudowana na zestawie serwerowym `@skribly/core` może też dać agentom własne narzędzia: `defineTool` z `@skribly/core/server/mcp` opisuje narzędzie z jego zakresem, wejściem i wyjściem, a `createApp` z `@skribly/core/server/app` udostępnia narzędzia wszystkich modułów pod `/mcp`. Przyjmuje tylko tokeny bearer, a narzędzie, które coś zmienia, działa dopiero po potwierdzeniu.

## Planowane

- **Tokeny aplikacji z ograniczonym zakresem.** Krótkotrwałe tokeny dla aplikacji i agentów, ograniczone do wybranych projektów i działań. Skribly ID potrafi je wydawać, w formacie zakresów z [`@skribly/core`](/pl/core/#tożsamość-i-zakresy), a Skribly Tracker przyjmuje je w części swojego API; Skribly Agent używa jeszcze osobistego tokenu.
- **Jeden strumień zdarzeń.** Webhooki Trackera wysyłają wspólny envelope, a te same zdarzenia zasilają jego skrzynkę odbiorczą; jeden strumień dla wszystkich aplikacji jest planowany. Zobacz [Zdarzenia](/pl/core/events/#wspólny-envelope-zdarzeń).
- **Jeden adres MCP dla wszystkich aplikacji.** Tracker udostępnia dziś własne narzędzia dla klientów MCP pod `/mcp`; zobacz [Narzędzia MCP](/pl/tracker/rest-api/#narzędzia-mcp). Dostęp do nich przez [bramę MCP](/pl/core/mcp-gateway/) pojawi się w następnym wydaniu.
- **agent-skills oparte na `@skribly/core`.** Klient Skribly Trackera w Skribly Agent jest zbudowany na `createTrackerClient` z `@skribly/core/client`. agent-skills rozmawia z Trackerem własnym klientem, który trzyma się tego samego API; przeniesienie go na wspólny pakiet jest planowane.

Pełna lista jest w [Architektura ekosystemu](/pl/overview/architecture/#planowane-elementy).

## Czytaj dalej

- [Kontrakty i klient Trackera](/pl/core/contracts/)
- [Zdarzenia](/pl/core/events/)
- [Pakiety Core](/pl/core/)
