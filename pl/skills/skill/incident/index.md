# Awaria i analiza po niej

> Skill incident z agent-skills: prowadzi przez awarię albo nieudane wydanie: ocenia, jak jest źle, najpierw zatrzymuje szkody (wycofanie, wyłączenie funkcji, więcej zasobów), prowadzi jedną spisaną oś czasu i pisze komunikaty zrozumiałe dla ludzi, a potem analizę bez szukania winnych, z przyczynami i zadaniami, które zostaną zrobione.

`incident` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/incident`, `$incident` w Codexie |
| Grupa | Przepływ pracy |
| Stosy | ogólny |
| Wydanie | agent-skills 0.7.0 |
| Źródło | [skills/incident/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/incident/SKILL.md) |

## Co robi

Prowadzi przez awarię albo nieudane wydanie: ocenia, jak jest źle, najpierw zatrzymuje szkody (wycofanie, wyłączenie funkcji, więcej zasobów), prowadzi jedną spisaną oś czasu i pisze komunikaty zrozumiałe dla ludzi, a potem analizę bez szukania winnych, z przyczynami i zadaniami, które zostaną zrobione. Wypisuje, co wydano, zanim się zaczęło. Nigdy nie rusza produkcji bez zgody.

## Kiedy go używać

Gdy produkcja nie działa, strona zepsuła się po wdrożeniu, użytkownicy zgłaszają błędy, trzeba zdecydować o wycofaniu wydania albo napisać analizę po awarii.

Nie służy do błędu, na którego naprawę nikt nie czeka (od tego jest `debug`).

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/incident` |
| Codex CLI | `$incident` albo wybór z `/skills` |
| Cursor | `/incident` w czacie Agent |
| Gemini CLI | `/incident` |
| OpenCode | `/incident` |
| GitHub Copilot | `/incident` w czacie VS Code albo w Copilot CLI |
| Devin | `/incident` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `timeline.mjs`: `node scripts/timeline.mjs <notes.md...> --date <YYYY-MM-DD> [--offset +02:00] [--hours 24] [--json]`

## Gdzie pasuje

Skill ogólny: pasuje do każdego projektu, więc `agent-skills init` instaluje go zawsze.
`agent-skills project disable incident` usuwa go z projektu, a `project enable incident` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 138 | 876 | 1050 | 1550 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
