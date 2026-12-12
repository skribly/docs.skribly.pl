# Audyt konfiguracji agentów

> Skill agent-config-audit z agent-skills: sprawdza konfigurację agentów w repozytorium: pliki serwerów MCP (.mcp.json, .cursor/mcp.json, .vscode/mcp.json, .gemini/settings.json), ustawienia uprawnień i hooków Claude Code, Codex i Gemini CLI oraz rozmiar i zasięg AGENTS.md, CLAUDE.md i GEMINI.md.

`agent-config-audit` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/agent-config-audit`, `$agent-config-audit` w Codexie |
| Grupa | Audyty |
| Stosy | ogólny |
| Wydanie | W przygotowaniu, wejdzie do następnego wydania |
| Źródło | [skills/agent-config-audit/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/agent-config-audit/SKILL.md) |

## Co robi

Sprawdza konfigurację agentów w repozytorium: pliki serwerów MCP (.mcp.json, .cursor/mcp.json, .vscode/mcp.json, .gemini/settings.json), ustawienia uprawnień i hooków Claude Code, Codex i Gemini CLI oraz rozmiar i zasięg AGENTS.md, CLAUDE.md i GEMINI.md. Szuka sekretów wpisanych wprost, serwerów MCP bez przypiętej wersji, zwykłego HTTP, uprawnień pozwalających na wszystko, hooków uruchamiających pobrany kod i nieaktualnych instrukcji. Każde znalezisko podaje z wagą i konkretną poprawką. Tylko do odczytu.

## Kiedy go używać

Przed zatwierdzeniem ustawień agentów i po sklonowaniu repozytorium, które je ma.

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/agent-config-audit` |
| Codex CLI | `$agent-config-audit` albo wybór z `/skills` |
| Cursor | `/agent-config-audit` w czacie Agent |
| Gemini CLI | `/agent-config-audit` |
| OpenCode | `/agent-config-audit` |
| GitHub Copilot | `/agent-config-audit` w czacie VS Code albo w Copilot CLI |
| Devin | `/agent-config-audit` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `config-scan.mjs`: `node scripts/config-scan.mjs [project] [--json]. Exit 0 with no finding at medium or above, 1 with one, 2 on usage.`

## Gdzie pasuje

Skill ogólny: pasuje do każdego projektu, więc `agent-skills init` instaluje go zawsze.
`agent-skills project disable agent-config-audit` usuwa go z projektu, a `project enable agent-config-audit` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 180 | 1188 | 1400 | 0 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
