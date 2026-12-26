# Jak łączą się aplikacje

> Która aplikacja Skribly rozmawia z którą, przez co i z jakimi poświadczeniami — oraz jak połączyć własną usługę ze Skribly Tracker.

Aplikacje nigdy nie importują się nawzajem. Rozmawiają przez HTTP, a kształty przesyłanych danych są zdefiniowane raz, w `@skribly/core`.

## Połączenia

| Z | Do | Przez co | Poświadczenia |
| --- | --- | --- | --- |
| Skribly Agent | Skribly Tracker | REST API v1 | [Osobisty token dostępu](/pl/tracker/tokens/) z odczytem i zapisem, zapisany zaszyfrowany w systemowym pęku kluczy |
| Skribly Agent | Jira, Redmine, GitHub, GitLab, Linear | Własne API każdego trackera | Token danego trackera, przechowywany w ten sam sposób |
| Skribly Agent | sesje agentów | Zmienne środowiskowe | `SKRIBLY_TRACKER_URL`, `SKRIBLY_TRACKER_TOKEN` oraz zmienne, których agent-skills oczekuje dla innych trackerów |
| Skribly Agent | agent-skills | `git clone`, `skills.json`, CLI agent-skills | Brak dla repozytorium, które możesz czytać |
| agent-skills | projekt | `.skribly/project.json` w schemacie `@skribly/core` oraz `.skribly/lessons.md` | Brak |
| agent-skills | Skribly Tracker i pięć innych trackerów | REST API, tylko do odczytu, chyba że opublikujesz komentarz | Zmienne środowiskowe lub `~/.config/agent-skills/credentials.env` |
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
7. Każda zmiana sprawia, że Tracker wysyła webhooki `comment.created` i `issue.updated` do każdej usługi, która nasłuchuje.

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

4. Aby reagować na zmiany, [dodaj webhook](/pl/tracker/webhooks/#dodawanie-webhooka) z adresem URL usługi i zachowaj jego sekret jako `WEBHOOK_SECRET`.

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

</Steps>

Bez `@skribly/core` zadziała dowolny język: zobacz przykłady weryfikacji podpisu w [Webhooki i podpisywanie](/pl/tracker/webhooks/#sprawdzanie-dostarczenia).

## Planowane

- **Tokeny aplikacji z ograniczonym zakresem.** Krótkotrwałe tokeny dla aplikacji i agentów, ograniczone do wybranych projektów i działań. Skribly ID potrafi je wydawać, w formacie zakresów z [`@skribly/core`](/pl/core/#tożsamość-i-zakresy); Skribly Agent używa jeszcze osobistego tokenu.
- **Jeden strumień zdarzeń.** Webhooki Trackera wysyłają wspólny envelope; jeden strumień dla wszystkich aplikacji jest planowany. Zobacz [Zdarzenia](/pl/core/events/#wspólny-envelope-zdarzeń).
- **Jeden adres MCP dla wszystkich aplikacji.** Tracker udostępnia dziś własne narzędzia dla klientów MCP pod `/mcp`; zobacz [Narzędzia MCP](/pl/tracker/rest-api/#narzędzia-mcp). Dostęp do nich przez [bramę MCP](/pl/core/mcp-gateway/) pojawi się w następnym wydaniu.
- **agent-skills oparte na `@skribly/core`.** Klient Skribly Trackera w Skribly Agent jest zbudowany na `createTrackerClient` z `@skribly/core/client`. agent-skills rozmawia z Trackerem własnym klientem, który trzyma się tego samego API; przeniesienie go na wspólny pakiet jest planowane.

Pełna lista jest w [Architektura ekosystemu](/pl/overview/architecture/#planowane-elementy).

## Czytaj dalej

- [Kontrakty i klient Trackera](/pl/core/contracts/)
- [Zdarzenia](/pl/core/events/)
- [Pakiety Core](/pl/core/)
