# Skribly Tracker

> Tracker zgłoszeń w ekosystemie Skribly — przestrzenie, projekty, zgłoszenia, przepływy pracy, role, tablice, komentarze i rejestry czasu, z REST API zaprojektowanym dla agentów programujących.

**Skribly Tracker** planuje pracę, którą realizuje reszta Skribly: projekty, zgłoszenia z kluczami takimi jak `AGENT-12`, tablice Kanban, komentarze i rejestry czasu. Działa w przeglądarce, a jego REST API powstało tak samo dla agentów programujących, jak dla ludzi.

![Tablica Kanban przykładowego projektu z czterema kolumnami: To do, In progress, Review i Done](../../../../assets/screens/tracker-board.webp)

:::note[Stan]
Te strony opisują edycję Node (Node.js 26, Next.js 16, Hono i PostgreSQL 18), która jest kodem na `main` i `develop` od 11 listopada 2026 r. Przechodzi audyt odbiorczy i nie ma jeszcze wydania. Zachowuje REST API v1 edycji Laravel, z każdą operacją objętą testami kontraktowymi, i dodaje endpointy projektów, przepływów pracy, etykiet, osób, własnych tokenów i dziennika dostarczeń webhooków. Na produkcji logowanie odbywa się przez Skribly ID; lokalna instalacja loguje [kontami demo](#dane-i-konta-demo). Wydaną wersją jest nadal 0.1.27, ostatnia edycji Laravel (PHP 8.4, Laravel 12, MySQL 8.4), oznaczona tagiem `laravel-final` 7 listopada 2026 r. i zachowana bez zmian na gałęzi `legacy/laravel`.
:::

## Podstawowe pojęcia

| Pojęcie | Co to jest |
| --- | --- |
| **Przestrzeń** | Najwyższy poziom, który zawiera projekty i osoby. Każda organizacja ma własną, a żadne żądanie, zadanie w tle ani wiersz nie sięga do danych innej organizacji |
| **Projekt** | Zbiór zgłoszeń z krótkim kluczem, takim jak `AGENT` lub `WEB`, własnym przepływem pracy, etykietami i członkami |
| **Zadanie** | Jednostka pracy z kluczem złożonym z klucza projektu i numeru, na przykład `AGENT-12`. Ma typ, status, priorytet, etykiety, osobę przypisaną, zgłaszającego, szacunek, termin, zgłoszenie nadrzędne i podzadania. |
| **Typ zgłoszenia** | `task`, `bug` lub `feature` |
| **Priorytet** | `lowest`, `low`, `medium`, `high` lub `urgent` |
| **Status** | Kolumna przepływu pracy projektu. Domyślnie: *To do, In progress, Review, Done*. |
| **Kategoria statusu** | Każdy status należy do kategorii `todo`, `in_progress` lub `done`. „Otwarte” oznacza zgłoszenie, które nie jest zrobione. |
| **Komentarz** | Tekst w Markdown przy zgłoszeniu |
| **Wpis czasu** | Godziny zarejestrowane przy zgłoszeniu, z datą, komentarzem i czynnością: `development`, `review`, `testing`, `design`, `meeting` lub `other` |
| **Osoba obserwująca** | Ktoś, kto śledzi zgłoszenie, choć nie jest do niego przypisany |
| **Załącznik** | Plik dołączony do zgłoszenia, domyślnie do 10 MB |
| **Dziennik aktywności** | Każda zmiana zgłoszenia, z informacją, kto ją zrobił i kiedy |

## Przepływ pracy

Każdy projekt ma własny przepływ pracy w **Projekt → Ustawienia → Przepływ pracy**. Administratorzy mogą zmieniać nazwy i kolejność statusów, dodawać je i usuwać oraz przypisywać każdemu kategorię; statusu, którego używają jeszcze zgłoszenia, ani ostatniego statusu nie da się usunąć. Zgłoszeniu można nadać dowolny status jego projektu; nie ma ustalonych przejść.

## Role

| Rola | Co może robić |
| --- | --- |
| **Administrator** | Wszystko, a do tego projekty, przepływy pracy, osoby i webhooki |
| **Członek zespołu** | Tworzyć zgłoszenia i pracować nad nimi: edytować, komentować, przypisywać, zmieniać status, rejestrować czas |
| **Obserwator** | Tylko odczyt |

Tokeny API działają z rolą właściciela i dodatkowo można je ograniczyć do odczytu. Zobacz [Osobiste tokeny dostępu](/pl/tracker/tokens/).

## Widoki

| Widok | Co pokazuje |
| --- | --- |
| **Pulpit** | Twoje otwarte zgłoszenia, obserwowane zgłoszenia, ostatnia aktywność i projekty jako karty |
| **Tablica** | Tablica Kanban przepływu pracy projektu. Karty przesuwa się między kolumnami i w obrębie kolumny wskaźnikiem albo klawiaturą, a każde przesunięcie jest ogłaszane czytnikom ekranu. Obserwatorzy nie przesuwają kart. |
| **Lista** | Wszystkie zgłoszenia albo zgłoszenia projektu, z filtrami (tekst, status, osoba przypisana, typ), sortowaniem i stronami, takimi samymi jak w API |
| **Zadanie** | Opis Markdown, podzadania, szczegóły, komentarze, rejestr czasu, załączniki i historia, która otwiera się na najnowszych zmianach. Stąd obserwujesz zgłoszenie, zmieniasz status albo przypisujesz je do siebie. |
| **Wyszukiwanie** | Klucz zgłoszenia otwiera zgłoszenie; słowa przeszukują tytuły i opisy |
| **Profil i tokeny API** | Twoje imię i nazwisko, język, hasło i [osobiste tokeny dostępu](/pl/tracker/tokens/) |
| **Preferencje** | Język, motyw (jasny, ciemny, wysoki kontrast albo systemowy) i ustawienia dostępności: rozmiar tekstu, ograniczenie ruchu, wyraźniejsza ramka fokusu i podkreślone linki |
| **Ustawienia projektu** | Tylko administratorzy: dane projektu, archiwizacja, przepływ pracy i etykiety |
| **Administracja** | Tylko administratorzy: osoby i ich role oraz [webhooki](/pl/tracker/webhooks/) |

Interfejs jest po polsku i po angielsku, a motyw podąża za systemem, dopóki nie wybierzesz innego w **Preferencjach**. Celem jest WCAG 2.2 AA.

## Nawigacja

Strony po zalogowaniu mają jeden pasek boczny, wąską szynę po lewej:

- **Start** otwiera pulpit.
- **Treść** otwiera panel z moimi zadaniami, wszystkimi zadaniami, wyszukiwaniem, wszystkimi projektami i pierwszymi sześcioma aktywnymi projektami. Projekt otwiera swoją tablicę, listę i, dla administratorów, ustawienia w wysuwanym panelu obok.
- **Ustawienia** otwiera panel z profilem i tokenami API, preferencjami i, dla administratorów, administracją.
- Znak Trackera na górze szyny prowadzi do pulpitu, a menu konta na jej dole zawiera profil, preferencje, administrację i **Wyloguj**.

Panel sekcji unosi się nad stroną albo, przypięty pinezką, zostaje otwarty obok niej. Na telefonie przycisk menu w górnym pasku otwiera te same sekcje jako szufladę, której poziomy wsuwają się jak kolejne ekrany.

Górny pasek zawiera wyszukiwanie, które otwiera paletę poleceń, oraz **Utwórz** dla nowego zgłoszenia (nie dla obserwatorów). Naciśnij <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> na Macu) w dowolnym miejscu, aby otworzyć paletę: prowadzi do każdej strony i do tablicy każdego aktywnego projektu, zaczyna nowe zgłoszenie lub projekt i wylogowuje.

## Dane i konta demo

Lokalna instalacja wypełnia pustą bazę danymi demo: dwiema organizacjami, każda we własnej przestrzeni, ze zmyślonymi osobami, projektami, zgłoszeniami w każdej kategorii statusu, komentarzami i zarejestrowanym czasem.

| Login | Rola | Organizacja |
| --- | --- | --- |
| `admin@demo.skribly.test` | Administrator | Skribly, po angielsku |
| `anna@demo.skribly.test` | Członek zespołu | Skribly |
| `guest@demo.skribly.test` | Obserwator | Skribly |
| `ewa@demo.skribly.test` | Administrator | Pracownia, po polsku |
| `olga@demo.skribly.test` | Obserwator | Pracownia |

Skribly ma jeszcze trzech członków zespołu, w tym konto Skribly Agent, i trzy projekty ekosystemu, wśród nich `AGENT` i `TRACKER`. Pracownia ma członka zespołu i jeden projekt, `WWW`, swoją stronę internetową. Każda osoba demo ma to samo hasło: `TRACKER_ADMIN_PASSWORD`, gdy jest ustawione, a w przeciwnym razie publiczne hasło deweloperskie, więc nigdy nie wystawiaj instalacji demo do internetu. Każde konto widzi tylko swoją organizację. Dane demo nigdy nie są zapisywane, gdy `APP_ENV` to `production`. Zobacz [Własny hosting](/pl/tracker/self-hosting/).

## Połącz pozostałe narzędzia

### Skribly Agent

Skribly Tracker jest domyślnym trackerem Skribly Agent. Dodaj konto Skribly Tracker z adresem i tokenem do odczytu i zapisu. Zadania przypisane do Ciebie pojawiają się w aplikacji, która może komentować, zmieniać status, przypisywać i rejestrować czas. Zobacz [Osobiste tokeny dostępu](/pl/tracker/tokens/).

### agent-skills

Skill `task` czyta ten tracker tak samo jak każdy inny. Wpisz adres i token do `~/.config/agent-skills/credentials.env`:

```bash
SKRIBLY_TRACKER_URL=http://localhost:8100
SKRIBLY_TRACKER_TOKEN=...
```

Potem uruchom `agent-skills tasks check` oraz `/task AGENT-12` w swoim agencie. Zobacz [Trackery](/pl/skills/trackers/#skribly-tracker).

## Z myślą o agentach

- REST API odwzorowuje jedno wywołanie na jedną metodę klienta trackera w Skribly Agent i na skill `task` z agent-skills. Zobacz [odwzorowanie](/pl/tracker/rest-api/#mapowanie-na-skribly-agent).
- Klucze zgłoszeń nie rozróżniają wielkości liter, a początkowy `#` jest ignorowany, więc agent może wkleić to, co przeczytał.
- Opisy i komentarze są w Markdown i wracają dokładnie tak, jak je zapisano.
- `updated_since` pozwala klientowi tanio odpytywać o zmiany (polling).
- Podpisane [webhooki](/pl/tracker/webhooks/) informują dowolną usługę o zmianach w zgłoszeniach.

## Czytaj dalej

- [Własny hosting z Dockerem](/pl/tracker/self-hosting/)
- [Konfiguracja](/pl/tracker/configuration/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
- [Przewodnik po REST API](/pl/tracker/rest-api/) i wygenerowana [dokumentacja API](/pl/tracker/api/)
- [Webhooki i podpisywanie](/pl/tracker/webhooks/)
