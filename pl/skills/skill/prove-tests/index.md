# Dowód, że testy potrafią nie przejść

> Skill prove-tests z agent-skills: dowodzi, że testy zmiany potrafią nie przejść: uruchamia je w tymczasowej kopii ze zmianą (muszą przejść) i bez niej (muszą nie przejść), i wskazuje każdy zmieniony fragment, którego nie zauważa żaden test.

`prove-tests` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/prove-tests`, `$prove-tests` w Codexie |
| Grupa | Jakość i testy |
| Stosy | ogólny |
| Wydanie | agent-skills 0.5.0 |
| Źródło | [skills/prove-tests/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/prove-tests/SKILL.md) |

## Co robi

Dowodzi, że testy zmiany potrafią nie przejść: uruchamia je w tymczasowej kopii ze zmianą (muszą przejść) i bez niej (muszą nie przejść), i wskazuje każdy zmieniony fragment, którego nie zauważa żaden test. Wyłapuje testy, które agenty piszą pod gotowy kod, testy, które zastępują atrapą to, co miały sprawdzić, i poprawki błędów bez testu regresji. Nigdy nie zmienia katalogu roboczego.

## Kiedy go używać

Po napisaniu testów, a przed przeglądem lub scaleniem; `task` i `review` wywołują go, gdy zmiana dodaje testy.

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/prove-tests` |
| Codex CLI | `$prove-tests` albo wybór z `/skills` |
| Cursor | `/prove-tests` w czacie Agent |
| Gemini CLI | `/prove-tests` |
| OpenCode | `/prove-tests` |
| GitHub Copilot | `/prove-tests` w czacie VS Code albo w Copilot CLI |
| Devin | `/prove-tests` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `prove.mjs`: `node scripts/prove.mjs [--base <ref>] [--each] [--max <n>] [--with <path>] [--json] -- <test command>`

## Gdzie pasuje

Skill ogólny: pasuje do każdego projektu, więc `agent-skills init` instaluje go zawsze.
`agent-skills project disable prove-tests` usuwa go z projektu, a `project enable prove-tests` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 149 | 864 | 950 | 0 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
