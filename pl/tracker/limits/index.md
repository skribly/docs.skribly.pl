# Limity API i webhooków

> Limity zapytań, rozmiary żądań, paginacja i limity dostarczania webhooków egzekwowane przez Skribly Tracker.

Każdy limit zapytań i rozmiaru w Skribly Tracker jest identyczny dla każdej organizacji. Każdy wiersz odpowiada `src/api/limits.ts` w repozytorium Trackera.

| Limit | Wartość | Egzekwowane przez |
| --- | --- | --- |
| Zapytania | 240 na minutę na osobę, łącznie po wszystkich tokenach i narzędziach MCP; 429 | `API_LIMIT_PER_MINUTE`, `src/api/guard.ts` i `src/api/tool.ts` |
| Zmiana hasła | 10 prób na minutę na osobę; 429 | `PASSWORD_ATTEMPTS_PER_MINUTE`, moduł dostępu |
| Logowanie | 10 prób na minutę na adres e-mail i adres klienta; 429 | `LOGIN_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Potwierdzenie hasła | 10 prób na minutę na osobę; 429 | `CONFIRM_LIMIT_PER_MINUTE`, `src/server/web.ts` |
| Treść żądania | 1 MB; powyżej 413 | `JSON_BODY_LIMIT`, `src/api/body-limit.ts` |
| Treść wysyłki pliku | 20 MB; powyżej 413 | `UPLOAD_BODY_LIMIT`, `src/api/body-limit.ts` |
| Plik załącznika | 10 MB (`TRACKER_MAX_UPLOAD_KB`); powyżej 422 | Schemat środowiska Trackera w core, moduł załączników |
| Rozmiar strony (`per_page`) | od 1 do 100, domyślnie 25; poza zakresem 422 | `MAX_PER_PAGE`, `DEFAULT_PER_PAGE` w kontraktach core |
| Wyniki wyszukiwania (`limit`) | od 1 do 100, domyślnie 50; poza zakresem 422 | `DEFAULT_SEARCH_LIMIT` i `SearchQuerySchema` w kontraktach core |
| `Idempotency-Key` | do 255 znaków, przechowywany przez 72 godziny | `IDEMPOTENCY_KEY_MAX_LENGTH`, `IDEMPOTENCY_KEY_TTL_SECONDS` w API core |
| Limit czasu webhooka | 5 sekund (`TRACKER_WEBHOOK_TIMEOUT`) | Schemat środowiska Trackera w core |
| Próby dostarczenia webhooka | 3 próby, po 10 i po 60 sekundach | `WEBHOOK_DELIVERY_POLICY` w core |
| Dziennik dostarczeń webhooka | ostatnie 50 prób na webhook | `DELIVERY_LOG_LIMIT`, moduł webhooków |
| Klucz sekretu webhooka | od 24 do 64 bajtów dla Standard Webhooks; nowe sekrety mają 32 | `STANDARD_WEBHOOK_SECRET_BYTES` w core, `standardSecretOf` |
| Tolerancja znacznika czasu webhooka | 5 minut w obie strony, sprawdzane po stronie odbiornika | `STANDARD_WEBHOOK_TOLERANCE_SECONDS` w weryfikatorze core |

## Czytaj dalej

- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Webhooki i podpisy](/pl/tracker/webhooks/)
- [Konfiguracja](/pl/tracker/configuration/)
