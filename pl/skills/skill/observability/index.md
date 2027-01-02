# Logi, metryki, ślady i alerty

> Skill observability z agent-skills: sprawia, że działający system odpowiada na pytanie „czy coś nie działa, u kogo i dlaczego”: ustrukturyzowane logi z identyfikatorem żądania i bez danych osobowych, kilka metryk, które mają znaczenie, ślady między usługami, cele poziomu usługi (SLO) z budżetem błędów i alerty, na które człowiek może zareagować.

`observability` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/observability`, `$observability` w Codexie |
| Grupa | Jakość i testy |
| Stosy | `backend` |
| Wydanie | agent-skills 0.7.0 |
| Źródło | [skills/observability/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/observability/SKILL.md) |

## Co robi

Sprawia, że działający system odpowiada na pytanie „czy coś nie działa, u kogo i dlaczego”: ustrukturyzowane logi z identyfikatorem żądania i bez danych osobowych, kilka metryk, które mają znaczenie, ślady między usługami, cele poziomu usługi (SLO) z budżetem błędów i alerty, na które człowiek może zareagować. Znajduje w kodzie sekrety trafiające do logów i połknięte błędy.

## Kiedy go używać

Gdy trzeba dodać logi, wybrać to, co warto monitorować, ustawić alerty albo zdefiniować SLO, a także po awarii, której nikt nie zauważył.

Nie służy do szukania jednego błędu (od tego jest `debug`) ani wolnego zapytania (`perf-backend`).

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/observability` |
| Codex CLI | `$observability` albo wybór z `/skills` |
| Cursor | `/observability` w czacie Agent |
| Gemini CLI | `/observability` |
| OpenCode | `/observability` |
| GitHub Copilot | `/observability` w czacie VS Code albo w Copilot CLI |
| Devin | `/observability` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `log-audit.mjs`: `node scripts/log-audit.mjs [files or folders...] [--all] [--base <ref>] [--json]`
- `slo.mjs`: `node scripts/slo.mjs <target percent> [--days 30] [--requests <n>] [--failed <n>] [--elapsed <days>] [--json]`

## Gdzie pasuje

Pasuje do projektów ze znacznikiem stosu `backend` i tylko tam instaluje go `agent-skills init`.
`agent-skills project disable observability` usuwa go z projektu, a `project enable observability` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 144 | 847 | 1000 | 1977 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
