# Projekt API i zmiany niezgodne wstecz

> Skill api-design z agent-skills: projektuje API HTTP albo GraphQL, zanim powstanie, albo przegląda istniejące: zasoby i nazwy, błędy, stronicowanie, idempotentne zapisy i wersje.

`api-design` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/api-design`, `$api-design` w Codexie |
| Grupa | Jakość i testy |
| Stosy | `backend` |
| Wydanie | agent-skills 0.7.0 |
| Źródło | [skills/api-design/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/api-design/SKILL.md) |

## Co robi

Projektuje API HTTP albo GraphQL, zanim powstanie, albo przegląda istniejące: zasoby i nazwy, błędy, stronicowanie, idempotentne zapisy i wersje. Zapisuje kontrakt jako dokument OpenAPI, porównuje dwie jego wersje i wymienia wszystko, co straciłby starszy klient.

## Kiedy go używać

Gdy projektujesz endpointy, przeglądasz plik OpenAPI, wycofujesz endpoint albo chcesz wiedzieć, czy zmiana zepsuje istniejących klientów.

Nie służy do pisania testów API (od tego jest `api-tests`).

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/api-design` |
| Codex CLI | `$api-design` albo wybór z `/skills` |
| Cursor | `/api-design` w czacie Agent |
| Gemini CLI | `/api-design` |
| OpenCode | `/api-design` |
| GitHub Copilot | `/api-design` w czacie VS Code albo w Copilot CLI |
| Devin | `/api-design` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `openapi-review.mjs`: `node scripts/openapi-review.mjs <spec> [--against <old spec> | --base <ref>] [--json]`

## Gdzie pasuje

Pasuje do projektów ze znacznikiem stosu `backend` i tylko tam instaluje go `agent-skills init`.
`agent-skills project disable api-design` usuwa go z projektu, a `project enable api-design` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 129 | 808 | 950 | 2005 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
