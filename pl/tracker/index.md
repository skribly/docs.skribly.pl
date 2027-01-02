# Skribly Tracker

> Tracker zgłoszeń w ekosystemie Skribly - przestrzenie, projekty, zgłoszenia, przepływy pracy, role, tablice, komentarze i rejestry czasu, z REST API zaprojektowanym dla agentów programujących.

**Skribly Tracker** planuje pracę, którą realizuje reszta Skribly: projekty, zgłoszenia z kluczami takimi jak `AGENT-12`, tablice Kanban, komentarze i rejestry czasu. Działa w przeglądarce, a jego REST API powstało tak samo dla agentów programujących, jak dla ludzi.

![Tablica Kanban przykładowego projektu z czterema kolumnami: To do, In progress, Review i Done](../../../../assets/screens/tracker-board.webp)

:::note[Stan]
Te strony opisują Skribly Tracker 0.10.0, wydany 31 grudnia 2026 r. To edycja Node (Node.js 26, Next.js 16, Hono i PostgreSQL 18), wydawana od wersji 0.2.0, i działa pod adresem [tracker.skribly.pl](https://tracker.skribly.pl/). Tam logujesz się [kontem Skribly ID](/pl/account/), a w lokalnej instalacji [kontami demo](#dane-i-konta-demo). Zachowuje REST API v1 edycji Laravel, z każdą operacją objętą testami kontraktowymi. Edycja Laravel skończyła się na 0.1.27 z 7 listopada 2026 r. i jest zachowana bez zmian na gałęzi `legacy/laravel`.
:::

## Podstawowe pojęcia

| Pojęcie | Co to jest |
| --- | --- |
| **Przestrzeń** | Najwyższy poziom, który zawiera projekty i osoby. Każda organizacja ma własną, a żadne żądanie, zadanie w tle ani wiersz nie sięga do danych innej organizacji |
| **Projekt** | Zbiór zgłoszeń z krótkim kluczem, takim jak `AGENT` lub `WEB`, własnym przepływem pracy, etykietami, członkami i wiki. Może leżeć pod innym projektem. Zobacz [Projekty, członkowie i wiki](/pl/tracker/projects/). |
| **Zadanie** | Jednostka pracy z kluczem złożonym z klucza projektu i numeru, na przykład `AGENT-12`. Ma typ, status, priorytet, etykiety, osobę przypisaną, zgłaszającego, szacunek, termin, zgłoszenie nadrzędne i podzadania. |
| **Typ zgłoszenia** | `task`, `bug` lub `feature` |
| **Priorytet** | `lowest`, `low`, `medium`, `high` lub `urgent` |
| **Status** | Kolumna przepływu pracy projektu. Domyślnie: *To do, In progress, Review, Done*. |
| **Kategoria statusu** | Każdy status należy do kategorii `todo`, `in_progress` lub `done`. „Otwarte” oznacza zgłoszenie, które nie jest zrobione. |
| **Komentarz** | Tekst w Markdown przy zgłoszeniu |
| **Wpis czasu** | Godziny zarejestrowane przy zgłoszeniu, z datą, komentarzem i czynnością: `development`, `review`, `testing`, `design`, `meeting` lub `other` |
| **Osoba obserwująca** | Ktoś, kto śledzi zgłoszenie, choć nie jest do niego przypisany |
| **Załącznik** | Plik dołączony do zgłoszenia, domyślnie do 10 MB |
| **Sesja agenta** | Praca agenta programującego nad zgłoszeniem, z jej stanem i planem. Zobacz [Ocena pracy agentów](/pl/tracker/agent-work/). |
| **Dziennik aktywności** | Każda zmiana zgłoszenia, z informacją, kto ją zrobił i kiedy |

## Przepływ pracy

Każdy projekt ma własny przepływ pracy w **Projekt → Ustawienia → Przepływ pracy**. Kierownicy projektu i administratorzy mogą zmieniać nazwy i kolejność statusów, dodawać je i usuwać oraz przypisywać każdemu kategorię; statusu, którego używają jeszcze zgłoszenia, ani ostatniego statusu nie da się usunąć. Domyślnie zgłoszenie może przejść z każdego statusu do każdego innego; dla każdego typu można te przejścia [ograniczyć](/pl/tracker/issues/#który-status-może-nastąpić-po-którym).

## Role

| Rola | Co może robić |
| --- | --- |
| **Administrator** | Wszystko, a do tego projekty, przepływy pracy, osoby i webhooki |
| **Członek zespołu** | Tworzyć zgłoszenia i pracować nad nimi: edytować, komentować, przypisywać, zmieniać status, rejestrować czas |
| **Obserwator** | Tylko odczyt |

To rola w organizacji. Projekt może dać osobie [inną rolę](/pl/tracker/projects/#nadaj-osobie-rolę) u siebie albo ukryć się przed wszystkimi, którzy nie są jego członkami.

Tokeny API działają z rolą właściciela i dodatkowo można je ograniczyć do odczytu. Zobacz [Osobiste tokeny dostępu](/pl/tracker/tokens/).

## Widoki

| Widok | Co pokazuje |
| --- | --- |
| **Start** | Twoje otwarte zgłoszenia ze statusem i priorytetem zmienianym w wierszu, terminy na siedem dni, zgłoszenia utworzone i zamknięte w kolejnych tygodniach, otwarte według statusu, projekty i ostatnia aktywność |
| **Przegląd** | Projekt w liczbach: zgłoszenia otwarte, rozpoczęte, po terminie i zamknięte, dwa wykresy, ostatnia aktywność i podprojekty |
| **Tablica** | Tablica Kanban przepływu pracy projektu. Karty przesuwa się między kolumnami i w obrębie kolumny wskaźnikiem albo klawiaturą, a każde przesunięcie jest ogłaszane czytnikom ekranu. Obserwatorzy nie przesuwają kart. |
| **Lista** | Wszystkie zgłoszenia albo zgłoszenia projektu, z filtrami, zapisanymi widokami, grupami, kolumnami, skrótami klawiszowymi, zmianą wielu zgłoszeń naraz i eksportem CSV. Zobacz [Praca ze zgłoszeniami](/pl/tracker/issues/). |
| **Plan wersji** | Wersje projektu z datami, postępem i zgłoszeniami. Zobacz [Planowanie wersji i czas pracy](/pl/tracker/planning/). |
| **Gantt** | Zaplanowane zgłoszenia jako paski na sześć tygodni, kwartał lub rok, z tym, co na co czeka. Paski można [przesuwać](/pl/tracker/planning/#przesuń-zgłoszenie-na-wykresie), a następne zgłoszenia przesuwają się razem z nimi. |
| **Kalendarz** | Twoje zgłoszenia z terminem obok wydarzeń z Kalendarza Google, Outlooka lub iCloud, w widoku miesiąca, tygodnia albo listy. Zobacz [Kalendarz](/pl/tracker/calendar/). Karta **Kalendarz** w projekcie pokazuje miesiąc z dniami, w których jego zgłoszenia się zaczynają i mają termin |
| **Dziś i jutro** | To, co spóźnione, i to, co ma termin dziś i jutro, z polem do odhaczenia, oraz Twoje wydarzenia z tych dni. Strona na telefon |
| **Do zatwierdzenia** | Skończona praca agentów, której nikt jeszcze nie ocenił, z ostatnią wiadomością i przyciskami **Zatwierdź** i **Popraw**. Strona na telefon |
| **Wiki** | Strony projektu w drzewie, z każdą wersją każdej z nich. Zobacz [Prowadź wiki](/pl/tracker/projects/#prowadź-wiki). |
| **Skrzynka** | To, co wymaga Twojej uwagi: agenci czekający na odpowiedź, wzmianki, przypisania i zmiany statusu Twoich zgłoszeń |
| **Agenci AI** | To, co czeka na Twoją odpowiedź, trwające sesje, praca do zatwierdzenia i to, co skończyło się dziś, oraz **Zapisy pracy**: koszt, sprawdzenia i decyzja człowieka |
| **Czas pracy** | Godziny organizacji według projektu, zgłoszenia, osoby, czynności lub wersji, z eksportem CSV |
| **Zadanie** | Opis Markdown, podzadania, powiązane zgłoszenia, powiązany kod, szczegóły, komentarze, rejestr czasu, załączniki i historia, która otwiera się na najnowszych zmianach. Stąd obserwujesz zgłoszenie, zmieniasz status albo przypisujesz je do siebie. |
| **Wyszukiwanie** | Klucz zgłoszenia otwiera zgłoszenie; słowa przeszukują tytuły i opisy |
| **Profil i tokeny API** | Twoje imię i nazwisko, język, hasło i [osobiste tokeny dostępu](/pl/tracker/tokens/) |
| **Preferencje** | Język, motyw (jasny, ciemny, wysoki kontrast albo systemowy) i ustawienia dostępności: rozmiar tekstu, ograniczenie ruchu, wyraźniejsza ramka fokusu i podkreślone linki |
| **Ustawienia projektu** | Kierownicy projektu i administratorzy: dane, członkowie i dostęp, przepływ pracy, etykiety, pola własne i limity agentów |
| **Administracja** | Tylko administratorzy: osoby i ich role oraz [webhooki](/pl/tracker/webhooks/) |

Interfejs jest po polsku i po angielsku, a motyw podąża za systemem, dopóki nie wybierzesz innego w **Preferencjach**. Celem jest WCAG 2.2 AA.

## Nawigacja

Strony po zalogowaniu mają jeden pasek boczny po lewej, w trzech częściach:

- Na górze Twoja praca: **Start**, **Dziś i jutro**, **Kalendarz**, **Skrzynka**, **Do zatwierdzenia**, **Moje zadania** z liczbą otwartych, **Wszystkie zadania**, **Czas pracy** i **Agenci AI**.
- **Projekty:** pierwsze osiem aktywnych projektów, **Wszystkie projekty** i, dla administratorów, **Nowy projekt**. Projekt otwiera się na tablicy i ma karty **Przegląd**, **Tablica**, **Lista**, **Plan wersji**, **Gantt**, **Kalendarz**, **Wiki** oraz, dla osób, które nim zarządzają, **Ustawienia**.
- **Ustawienia:** **Profil i tokeny API**, **Preferencje** i, dla administratorów, **Administracja**.

Przycisk obok wyszukiwania albo klawisz <kbd>[</kbd> zwija pasek do samych ikon, a przeglądarka to pamięta. Na telefonie przycisk menu otwiera pasek jako szufladę.

Górny pasek zawiera wyszukiwanie, **Nowe zadanie** (nie dla obserwatorów), skrzynkę, inne aplikacje Skribly i Twoje konto. W menu konta są motyw, język, **Wyloguj** oraz, w części **Konto Skribly**, linki do Twoich danych, hasła, logowania dwuetapowego i zalogowanych urządzeń w Skribly ID. Naciśnij <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> na Macu) w dowolnym miejscu, aby otworzyć paletę poleceń: prowadzi do każdej strony i do tablicy każdego aktywnego projektu, zaczyna nowe zgłoszenie lub projekt i wylogowuje.

## Dane i konta demo

Lokalna instalacja wypełnia pustą bazę danymi demo: dwiema organizacjami, każda we własnej przestrzeni, ze zmyślonymi osobami, projektami, zgłoszeniami w każdej kategorii statusu, komentarzami i zarejestrowanym czasem. Daty kończą się w dniu zapisania danych, więc wykresy nigdy nie są puste.

| Login | Rola | Organizacja |
| --- | --- | --- |
| `anna.nowak@demo.skribly.test` | Administrator | Pracownia Lipowa, po polsku |
| `ben.carter@demo.skribly.test` | Administrator | Pracownia Lipowa |
| `celina.wojcik@demo.skribly.test` | Członek zespołu | Pracownia Lipowa |
| `marta.lis@demo.skribly.test` | Członek zespołu | Pracownia Lipowa |
| `ewa.zielinska@demo.skribly.test` | Administrator | Fernway Studio, po angielsku |
| `oliver.hughes@demo.skribly.test` | Administrator | Fernway Studio |
| `frank.miller@demo.skribly.test` | Członek zespołu | Fernway Studio |

Pracownia Lipowa ma projekty `WEB`, `APP` i `TEAM`, a Fernway Studio `BRAND` i `DESK`, razem 38 zgłoszeń. Daniel Brooks jest obserwatorem w pierwszej organizacji i członkiem zespołu w drugiej; osoba w dwóch organizacjach loguje się przez Skribly ID, które pozwala je przełączać. Każda osoba demo ma to samo hasło: `TRACKER_ADMIN_PASSWORD`, gdy jest ustawione, a w przeciwnym razie publiczne hasło deweloperskie, więc nigdy nie wystawiaj instalacji demo do internetu. Każde konto widzi tylko swoją organizację. Dane demo nigdy nie są zapisywane, gdy `APP_ENV` to `production`. Zobacz [Własny hosting](/pl/tracker/self-hosting/).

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

## Czas pracy i agenci AI

- **Stoper na żywo i raport czasu (`/time`):** Uruchamiaj i zatrzymuj stoper bezpośrednio na karcie zadania lub wpisuj czas ręcznie. Raport czasu organizacji sumuje godziny według projektu, zgłoszenia, osoby, czynności lub wersji. Zobacz [Raport czasu](/pl/tracker/planning/#raport-czasu).
- **Agenci AI (`/agents`):** Strona, z której prowadzisz swoich agentów, i trzy kroki, które łączą Claude Code, Codexa albo Skribly Agent. Zobacz [Prowadź agentów z jednej strony](/pl/tracker/mission-control/#prowadź-agentów-z-jednej-strony).
- **Zapisy pracy (`/agents/records`):** Co agenci zrobili przy każdym zgłoszeniu, ile to kosztowało i czy człowiek to przyjął. Zobacz [Ocena pracy agentów](/pl/tracker/agent-work/).

## Z myślą o agentach

- REST API odwzorowuje jedno wywołanie na jedną metodę klienta trackera w Skribly Agent i na skill `task` z agent-skills. Zobacz [odwzorowanie](/pl/tracker/rest-api/#mapowanie-na-skribly-agent).
- Klucze zgłoszeń nie rozróżniają wielkości liter, a początkowy `#` jest ignorowany, więc agent może wkleić to, co przeczytał.
- Opisy i komentarze są w Markdown i wracają dokładnie tak, jak je zapisano.
- `updated_since` pozwala klientowi tanio odpytywać o zmiany (polling).
- Podpisane [webhooki](/pl/tracker/webhooks/) informują dowolną usługę o zmianach w zgłoszeniach.

## Czytaj dalej

- [Praca ze zgłoszeniami](/pl/tracker/issues/)
- [Planowanie wersji i czas pracy](/pl/tracker/planning/)
- [Kalendarz](/pl/tracker/calendar/)
- [Projekty, członkowie i wiki](/pl/tracker/projects/)
- [Ocena pracy agentów](/pl/tracker/agent-work/)
- [Własny hosting z Dockerem](/pl/tracker/self-hosting/)
- [Konfiguracja](/pl/tracker/configuration/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
- [Przewodnik po REST API](/pl/tracker/rest-api/) i wygenerowana [dokumentacja API](/pl/tracker/api/)
- [Webhooki i podpisywanie](/pl/tracker/webhooks/)
