# Model danych i przegląd schematu

> Skill data-modeling z agent-skills: projektuje tabele nowej funkcji albo przegląda istniejący schemat, wychodząc od pytań, które zada aplikacja: encje i relacje, klucze, typy, ograniczenia, indeksy, historia, miękkie usuwanie i podział danych między organizacje.

`data-modeling` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/data-modeling`, `$data-modeling` w Codexie |
| Grupa | Jakość i testy |
| Stosy | `database` |
| Wydanie | agent-skills 0.7.0 |
| Źródło | [skills/data-modeling/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/data-modeling/SKILL.md) |

## Co robi

Projektuje tabele nowej funkcji albo przegląda istniejący schemat, wychodząc od pytań, które zada aplikacja: encje i relacje, klucze, typy, ograniczenia, indeksy, historia, miękkie usuwanie i podział danych między organizacje. Sprawdza w SQL brak klucza głównego, klucz obcy bez indeksu, kwoty zapisane jako float i status, w którym zmieści się wszystko. Rysuje schemat jako diagram Mermaid.

## Kiedy go używać

Gdy projektujesz bazę dla nowej funkcji, przeglądasz schemat, wybierasz między JSON a osobną tabelą albo potrzebujesz diagramu ER.

Nie służy do wprowadzania zmiany w bazie (od tego jest `db-migrations`).

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/data-modeling` |
| Codex CLI | `$data-modeling` albo wybór z `/skills` |
| Cursor | `/data-modeling` w czacie Agent |
| Gemini CLI | `/data-modeling` |
| OpenCode | `/data-modeling` |
| GitHub Copilot | `/data-modeling` w czacie VS Code albo w Copilot CLI |
| Devin | `/data-modeling` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `schema-check.mjs`: `node scripts/schema-check.mjs <schema.sql...> [--mermaid] [--json]`

## Gdzie pasuje

Pasuje do projektów ze znacznikiem stosu `database` i tylko tam instaluje go `agent-skills init`.
`agent-skills project disable data-modeling` usuwa go z projektu, a `project enable data-modeling` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 150 | 857 | 1000 | 2006 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
