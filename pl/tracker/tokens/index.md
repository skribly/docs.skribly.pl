# Osobiste tokeny dostępu

> Twórz, ograniczaj, używaj i unieważniaj osobiste tokeny dostępu, które uwierzytelniają skrypty, Skribly Agent i agent-skills w API Skribly Tracker.

Każde żądanie do REST API niesie osobisty token dostępu jako bearer token. Token należy do jednej osoby i działa z rolą tej osoby.

## Tworzenie tokenu

W przeglądarce: **Profil i tokeny API → Tokeny API** (`/profile#tokens`), w sekcji **Ustawienia** paska bocznego albo w menu konta na jego dole.

1. Wpisz nazwę wskazującą, gdzie token jest używany, na przykład „Skribly Agent” lub „CI”.
2. Wybierz uprawnienia:
   - **Odczyt i zapis**: uprawnienia `read` i `write`. Wymagane przez Skribly Agent oraz do publikowania komentarzy z agent-skills.
   - **Tylko odczyt**: uprawnienie `read`. Wystarcza do pobierania zgłoszeń.
3. Opcjonalnie ustaw datę wygaśnięcia.
4. Skopiuj token. **Jest wyświetlany tylko raz.**

Z wiersza poleceń, w folderze Trackera lub w kontenerze aplikacji:

```bash
npm run tracker -- token you@example.com "Skribly Agent"
npm run tracker -- token you@example.com ci --read-only
docker compose exec app node build/server/cli.js token you@example.com "Skribly Agent"
```

Osoba musi już mieć konto. Dodaj `--read-only`, aby token nigdy nie mógł zmieniać danych. Token wygląda tak: `1|` i długi losowy ciąg znaków.

Przez API token może też tworzyć kolejne tokeny: `POST /me/tokens` z polami `name`, `access` (`read` lub `write`) i `expires` (`30`, `90`, `365` albo `never`). Token tworzy tylko token o co najwyżej własnych uprawnieniach i własnym terminie wygaśnięcia: token wygasający za dziesięć dni nie utworzy takiego, który działa 30 dni albo nigdy nie wygasa, a token tylko do odczytu nie utworzy żadnego. W obu przypadkach odpowiedź to `403`. Tokeny utworzone na stronie profilu w zalogowanej sesji nie mają takiego ograniczenia. `GET /me/tokens` wypisuje twoje tokeny po nazwie, nigdy z ich wartością, a `DELETE /me/tokens/{id}` unieważnia jeden z nich.

## Co może zrobić token

Token nigdy nie może zrobić więcej niż jego właściciel:

| Rola właściciela | Z uprawnieniem `read` | Z uprawnieniami `read` i `write` |
| --- | --- | --- |
| Obserwator | Odczyt wszystkiego, co może zobaczyć obserwator | To samo co tylko odczyt |
| Członek zespołu | Odczyt | Tworzenie i zmienianie zgłoszeń, komentowanie, przypisywanie, zmienianie statusu, rejestrowanie czasu, przesyłanie załączników |
| Administrator | Odczyt | Wszystko, co może członek zespołu, a do tego webhooki |

Endpointy, które zmieniają dane, wymagają uprawnienia `write`. Usunięcie zgłoszenia wymaga ponadto, by właściciel był administratorem, kierownikiem projektu tego zgłoszenia albo zgłaszającym to zgłoszenie. Żądanie, na które nie pozwala uprawnienie tokenu lub rola właściciela, zwraca `403`.

## Używanie tokenu

```bash
export TRACKER=http://localhost:8100/api/v1
export TOKEN='1|…'
curl -H "Authorization: Bearer $TOKEN" -H "Accept: application/json" "$TRACKER/me"
```

`GET /me` zwraca właściciela i uprawnienia tokenu:

```json
{ "data": { "id": 1, "name": "Ada Example", "email": "ada@example.com", "role": "admin", "locale": "en", "abilities": ["read", "write"] } }
```

| Narzędzie | Gdzie umieścić token |
| --- | --- |
| Skribly Agent | **Ustawienia → Trackery zadań → Dodaj tracker → Skribly Tracker**, adres URL i token z uprawnieniami do odczytu i zapisu |
| agent-skills | `SKRIBLY_TRACKER_URL` i `SKRIBLY_TRACKER_TOKEN` w `~/.config/agent-skills/credentials.env` |
| `@skribly/core` | `createTrackerClient({ baseUrl, token })`; zobacz [Jak aplikacje nawiązują połączenie](/pl/core/connecting/) |
| Twoje skrypty | Nagłówek `Authorization: Bearer` |

## Uśpiony token

Od wersji 0.9.0 tokeny osoby, która loguje się przez Skribly ID, usypiają, gdy ta osoba nie zaloguje się do Trackera przez 30 dni. Dzięki temu nie zachowa ich ktoś, kto odszedł z organizacji. Nic nie jest usuwane: następne logowanie budzi je z tą samą wartością.

- **Ostrzeżenie.** Przez ostatnie 7 dni każda odpowiedź REST API ma nagłówek `X-Skribly-Token-Rests-At` z tą chwilą.
- **Potem.** API i `/mcp` zwracają `401` z `"reason": "token_rests"` i mówią, kto i gdzie musi się zalogować.
- **Kogo to nie dotyczy.** Kont lokalnych i tokenów instalacji ze Skribly ID. Agent, który tygodniami pracuje bez człowieka, może używać tokenu instalacji.

## Bezpieczne przechowywanie tokenów

- Nigdy nie commituj tokenu, nie wklejaj go do czatu ani do folderu zadania (`.skribly/tasks/`).
- Daj każdemu narzędziu własny token, żeby móc unieważnić jeden bez psucia pozostałych.
- Używaj tokenów tylko do odczytu wszędzie tam, gdzie nic nie trzeba zmieniać.
- Ustawiaj datę wygaśnięcia tokenom na wspólnych komputerach i w CI.
- Unieważnij token na stronie profilu, gdy tylko podejrzewasz wyciek.

Żądania bez tokenu lub z tokenem unieważnionym albo wygasłym zwracają `401`. Więcej niż 240 żądań na minutę od jednego użytkownika zwraca `429`.

## Planowane

Dla całego ekosystemu planowane są krótkotrwałe tokeny dla aplikacji i agentów, ograniczone do wybranych projektów i działań i widoczne jako bot. Zobacz [Architektura ekosystemu](/pl/overview/architecture/#planowane-elementy).

## Czytaj dalej

- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Webhooki i podpisywanie](/pl/tracker/webhooks/)
- [Konfiguracja](/pl/tracker/configuration/)
