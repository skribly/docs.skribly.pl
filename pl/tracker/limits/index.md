# Limity API i webhooków

> Limity zapytań, rozmiary żądań, paginacja i limity dostarczania webhooków egzekwowane przez Skribly Tracker.

Każdy limit zapytań i rozmiaru w Skribly Tracker jest identyczny dla każdej organizacji. Każdy wiersz odpowiada `src/api/limits.ts` w repozytorium Trackera.

| Limit | Wartość | Egzekwowane przez |
| --- | --- | --- |
| Zapytania | 240 na minutę na osobę, łącznie po wszystkich tokenach i narzędziach MCP; 429 | `API_LIMIT_PER_MINUTE`, `src/api/guard.ts` i `src/api/tool.ts` |
| Odczyty stron | 1200 na minutę na osobę, odczyty, które strony robią na serwerze; 429 | `PAGE_READ_LIMIT_PER_MINUTE`, `src/api/guard.ts` |
| Zmiana hasła | 10 prób na minutę na osobę; 429 | `PASSWORD_ATTEMPTS_PER_MINUTE`, moduł dostępu |
| Logowanie | 10 prób na minutę na adres e-mail i adres klienta; 429 | `LOGIN_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Potwierdzenie hasła | 10 prób na minutę na osobę; 429 | `CONFIRM_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Treść żądania | 1 MB; powyżej 413 | `JSON_BODY_LIMIT`, `src/api/body-limit.ts` |
| Treść wysyłki pliku | 20 MB; powyżej 413 | `UPLOAD_BODY_LIMIT`, `src/api/body-limit.ts` |
| Plik załącznika | 10 MB (`TRACKER_MAX_UPLOAD_KB`); powyżej 422 | Schemat środowiska Trackera w core, moduł załączników |
| Import zgłoszeń z CSV | 2000 wierszy, 100 kolumn, 2 MB; 60 żądań, potem 150 na minutę | `ISSUE_IMPORT_*` w `src/api/limits.ts`, strona `/issues/import` |
| Rozmiar strony (`per_page`) | od 1 do 100, domyślnie 25; poza zakresem 422 | `MAX_PER_PAGE`, `DEFAULT_PER_PAGE` w kontraktach core |
| Wyniki wyszukiwania (`limit`) | od 1 do 100, domyślnie 50; poza zakresem 422 | `DEFAULT_SEARCH_LIMIT` i `SearchQuerySchema` w kontraktach core |
| Strona synchronizacji zmian (`limit`) | od 1 do 500, domyślnie 100; poza zakresem 422 | `DELTA_LIMIT_MAX`, `DELTA_LIMIT_DEFAULT` w API core, trasy `/sync/*` |
| Lista skrzynki | pierwsze 100 pozycji osoby | `INBOX_PAGE_MAX` w kontraktach core, moduł skrzynki |
| Drzewo projektów | 5 poziomów; powyżej 422 | `PROJECT_DEPTH_MAX` w kontraktach core, `src/modules/projects/tree.ts` |
| Wiki projektu | 500 stron, 6 poziomów, treść do 65000 znaków; powyżej 422 | `WIKI_PAGES_MAX`, `WIKI_DEPTH_MAX`, `WIKI_BODY_MAX` w kontraktach core, moduł wiki |
| Pola własne | 50 na projekt, 100 opcji na pole, nazwy do 60 znaków; powyżej 422 | `CUSTOM_FIELDS_MAX`, `CUSTOM_FIELD_OPTIONS_MAX`, `CUSTOM_FIELD_NAME_MAX` w kontraktach core |
| Tekst w polu własnym | 255 znaków, długi tekst 10000, link 2000; powyżej 422 | `readCustomFieldValue` w kontraktach core, moduł zgłoszeń |
| Liczba w polu własnym | do 999999999999 w obie strony, ułamek z 3 miejscami; poza zakresem 422 | `readCustomFieldValue` w kontraktach core, moduł zgłoszeń |
| Tekst aktywności agenta | 64 KiB UTF-8, liczone w bajtach; powyżej 422 | `AGENT_ACTIVITY_TEXT_MAX_BYTES` w kontraktach core |
| Plan agenta | 50 kroków po najwyżej 200 znaków; powyżej 422 | `AGENT_PLAN_STEPS_MAX`, `AGENT_PLAN_STEP_TITLE_MAX` w kontraktach core |
| Aktywność sesji agenta | ostatnie 100 wpisów sesji | `AGENT_SESSION_ACTIVITY_LIST_MAX` w kontraktach core, moduł sesji agentów |
| `Idempotency-Key` | do 255 znaków, przechowywany przez 72 godziny | `IDEMPOTENCY_KEY_MAX_LENGTH`, `IDEMPOTENCY_KEY_TTL_SECONDS` w API core |
| Limit czasu webhooka | 5 sekund (`TRACKER_WEBHOOK_TIMEOUT`) | Schemat środowiska Trackera w core |
| Próby dostarczenia webhooka | 3 próby, po 10 i po 60 sekundach | `WEBHOOK_DELIVERY_POLICY` w core |
| Dziennik dostarczeń webhooka | ostatnie 50 prób na webhook | `DELIVERY_LOG_LIMIT`, moduł webhooków |
| Klucz sekretu webhooka | od 24 do 64 bajtów dla Standard Webhooks; nowe sekrety mają 32 | `STANDARD_WEBHOOK_SECRET_BYTES` w core, `standardSecretOf` |
| Tolerancja znacznika czasu webhooka | 5 minut w obie strony, sprawdzane po stronie odbiornika | `STANDARD_WEBHOOK_TOLERANCE_SECONDS` w weryfikatorze core |

## Limity spoza tabeli

- **Zgłoszenia przesuwane razem.** Zmiana daty, która przesunęłaby ponad 200 [następnych zgłoszeń](/pl/tracker/planning/#zgłoszenia-które-idą-po-sobie), jest odrzucana z 422 i nic się nie zapisuje.
- **Zapisy pracy.** Sesja agenta przyjmuje wpisy przez 24 godziny po zakończeniu; późniejsze dostają 422. [Zapis pracy](/pl/tracker/agent-work/) pokazuje 200 najnowszych wpisów każdego rodzaju w sesji, a liczy wszystkie.
- **Limity, które ustawia projekt.** Projekt może mieć [miesięczny limit](/pl/tracker/agent-work/#ustaw-miesięczny-limit) kosztu i sesji swoich agentów. Po jego wyczerpaniu nowa sesja dostaje 409, a trwająca działa dalej.

## Czytaj dalej

- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Webhooki i podpisy](/pl/tracker/webhooks/)
- [Konfiguracja](/pl/tracker/configuration/)
