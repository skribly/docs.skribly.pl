# Sprawdzenie nowej zależności

> Skill vet-dependency z agent-skills: rozstrzyga, czy dodać nowy pakiet, zanim się go zainstaluje.

`vet-dependency` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/vet-dependency`, `$vet-dependency` w Codexie |
| Grupa | Audyty |
| Stosy | ogólny |
| Wydanie | agent-skills 0.5.0 |
| Źródło | [skills/vet-dependency/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/vet-dependency/SKILL.md) |

## Co robi

Rozstrzyga, czy dodać nowy pakiet, zanim się go zainstaluje. Najpierw sprawdza, czy zadania nie wykona platforma, biblioteka standardowa albo zależność, którą projekt już ma, a potem szuka nazwy w rejestrze (npm, PyPI, Packagist) i w OSV.dev: czy pakiet istnieje, czy nazwa jest zmyślona, wiek, pobrania, złośliwe lub podatne wersje, łudząco podobne nazwy, skrypty instalacyjne, wycofanie i licencja. Pyta, zanim cokolwiek zainstaluje.

## Kiedy go używać

Przed `npm install`, `pip install` lub `composer require` czegoś nowego i gdy agent dodał pakiety do projektu.

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/vet-dependency` |
| Codex CLI | `$vet-dependency` albo wybór z `/skills` |
| Cursor | `/vet-dependency` w czacie Agent |
| Gemini CLI | `/vet-dependency` |
| OpenCode | `/vet-dependency` |
| GitHub Copilot | `/vet-dependency` w czacie VS Code albo w Copilot CLI |
| Devin | `/vet-dependency` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `licence.mjs`: `node scripts/licence.mjs`
- `manifests.mjs`: `node scripts/manifests.mjs`
- `sources.mjs`: `node scripts/sources.mjs`
- `vet.mjs`: `node scripts/vet.mjs <name[@version]>... [--ecosystem npm|pypi|packagist] [--public] [--json] [--project <dir>]`

## Gdzie pasuje

Skill ogólny: pasuje do każdego projektu, więc `agent-skills init` instaluje go zawsze.
`agent-skills project disable vet-dependency` usuwa go z projektu, a `project enable vet-dependency` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 167 | 962 | 1000 | 0 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
