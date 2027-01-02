# Zainstaluj agent-skills

> Zainstaluj agent-skills dla jednego lub wszystkich 15 agentów, w zakresie użytkownika lub projektu, aktualizuj je i usuwaj bez śladu.

## Wymagania

- `git` i **Node.js 20 lub nowszy** (`node --version`). Nie są instalowane żadne pakiety npm: CLI i każdy skrypt skilla korzystają wyłącznie z biblioteki standardowej Node.
- Co najmniej jeden obsługiwany agent: Claude Code, Codex CLI, Cursor, Antigravity CLI, Gemini CLI, OpenCode, GitHub Copilot, Devin (także Devin Desktop, dawniej Windsurf), Kiro, Junie, Augment, Cline, Continue, Trae lub Zed. Zobacz [Obsługiwani agenci](/pl/skills/agents/).

:::tip[Bez klonowania]
`npx github:skribly/agent-skills install --target all` uruchamia instalator prosto z publicznego repozytorium. Wtyczki instalują te same skille: `claude plugin marketplace add skribly/agent-skills && claude plugin install agent-skills@skribly` (Claude Code), `codex plugin marketplace add skribly/agent-skills` (Codex), `gemini extensions install https://github.com/skribly/agent-skills --auto-update` (Gemini CLI). Cursor i Antigravity czytają ten sam folder `skills/` przez pliki repozytorium `.cursor-plugin/plugin.json` i `.antigravity-plugin/plugin.json`: w Antigravity zainstaluj go poleceniem `agy plugin install` z repozytorium albo z jego marketplace, w Cursorze z jego marketplace albo z marketplace zespołu. Każdy inny klient niezależnego od dostawcy formatu Agent Plugins 1.0.0 czyta główny `plugin.json`. Plik wtyczki `hooks/hooks.json` nie wymienia żadnego hooka, więc dodanie wtyczki nie uruchamia niczego, czego nie zainstalowałeś przez `agent-skills hooks install`. Wybierz jeden sposób na agenta: wtyczka obok `agent-skills install` dla tego samego agenta pokazuje każdy skill dwa razy.
:::

## Instalacja w minutę

<Steps>

1. Sklonuj repozytorium i dodaj polecenie do `PATH`:

   ```bash
   git clone https://github.com/skribly/agent-skills.git ~/agent-skills
   cd ~/agent-skills
   npm link
   ```

2. Zainstaluj wszystkie skille dla każdego agenta w zakresie użytkownika:

   ```bash
   agent-skills install --target all
   ```

3. Wyłącz własne oznaczenie autorstwa Claude Code i sprawdź wynik:

   ```bash
   agent-skills config attribution off
   agent-skills doctor
   ```

4. Uruchom ponownie agenta lub otwórz nowy czat, aby jeszcze raz przeczytał folder ze skillami. Potem wypróbuj `/task 123` w Claude Code lub `$task 123` w Codexie.

</Steps>

W systemie Windows użyj tych samych poleceń w PowerShellu, z `$HOME\agent-skills`. Dowiązania do folderów powstają jako junctions, które nie wymagają uprawnień administratora. Bez `npm link` uruchom `node cli/agent-skills.mjs …` lub `bin\agent-skills.cmd …`.

## Zakres użytkownika czy projektu

| | Zakres użytkownika (domyślnie) | Zakres projektu |
| --- | --- | --- |
| Polecenie | `agent-skills install --target all` | `agent-skills install --target all --project ~/code/transit-board` |
| Lokalizacja | `~/.claude/skills`, `~/.agents/skills`, … | `<project>/.claude/skills`, `<project>/.agents/skills`, … |
| Sposób | Dowiązania symboliczne do repozytorium | Kopie |
| Aktualizacje | `git pull`, a następnie `agent-skills sync` | `agent-skills sync` po `git pull` |
| Dobre do | Własnego komputera i wszystkich projektów | Dopasowania skilli do stosu jednego projektu przez `agent-skills init` |

Instalacja w zakresie projektu wykrywa też profil projektu, `.skribly/project.json`; dodaj `--no-detect`, aby pominąć ten krok.

Skille instaluje każda osoba raz, w zakresie użytkownika: repozytorium nie trzyma ich kopii. W zespole każdy uruchamia polecenie instalacji raz, a wspólne konwencje trafiają do `AGENTS.md` projektu. Repozytorium, które starsza wersja wypełniła kopiami skilli, wyczyścisz poleceniem `agent-skills agent-files --prune`. Zakres wybierzesz jawnie opcjami `--scope user|project`, `--link` lub `--copy`.

## Wybór skilli i agentów

```bash
agent-skills install --target claude,codex --skills task,commit,handoff,review,test-loop,token-saver
agent-skills list
```

Opcja `--target` przyjmuje wartości `claude`, `codex`, `cursor`, `antigravity`, `gemini`, `opencode`, `copilot`, `devin`, `kiro`, `junie`, `augment`, `cline`, `continue`, `trae`, `zed` lub `all`, kilka rozdzielonych przecinkami; `windsurf` jest aliasem `devin`, a `amazonq` aliasem `kiro`. Opcja `--format rules` zapisuje klasyczne formaty dla starszych wersji agentów; zobacz [Obsługiwani agenci](/pl/skills/agents/).

## Zalecana konfiguracja

```bash
agent-skills config attribution off             # Claude Code: bez stopki Co-Authored-By i bez dopisku w PR
cd ~/code/transit-board && agent-skills hooks install    # w każdym repozytorium: usuwa stopki AI dodane przez dowolne narzędzie
```

Potem skonfiguruj tracker, jak opisano w [Trackery](/pl/skills/trackers/).

## Połącz tracker

```bash
agent-skills tasks check
agent-skills tasks list
agent-skills tasks fetch 482
```

Dane logowania pochodzą ze zmiennych środowiskowych albo z `~/.config/agent-skills/credentials.env`, nigdy z repozytorium. Pierwsze pobranie zapisuje `.skribly/tasks/<klucz>/TASK.md`, kolejne wypisują tylko to, co się zmieniło, a `.skribly/tasks/` jest wykluczony lokalnie, więc pobrane zgłoszenia nie trafiają do commitów.

## Aktualizowanie i usuwanie

```bash
agent-skills update                                     # najnowszy tag wydania, a potem odświeżenie każdej instalacji
cd ~/agent-skills && git pull && agent-skills sync      # albo ręcznie: odśwież wszystko, co zostało zainstalowane
agent-skills uninstall --target all                     # zakres użytkownika
agent-skills uninstall --target all --project ~/code/transit-board
```

Informacje o instalacjach są zapisywane w `~/.config/agent-skills/installs.json` wraz z hashem każdego pliku. `uninstall` usuwa tylko elementy zainstalowane przez agent-skills, zachowuje zmodyfikowane przez Ciebie pliki, chyba że przekażesz `--force`, i usuwa foldery, które pozostawi puste. Plik, którego agent-skills nie utworzył, nigdy nie jest nadpisywany; z `--force` najpierw zostaje przeniesiony do `<path>.bak-agent-skills`.

## Dokumentacja CLI

| Polecenie | Zastosowanie |
| --- | --- |
| `agent-skills list [--json]` | Katalog |
| `agent-skills install --target <agents\|all> [--scope user\|project] [--project <dir>] [--skills a,b] [--link\|--copy] [--format skills\|rules] [--legacy-windsurf] [--no-detect] [--dry-run] [--force]` | Instalacja |
| `agent-skills uninstall --target … [--scope] [--project] [--skills] [--dry-run] [--force]` | Usuwanie tylko zainstalowanych elementów |
| `agent-skills sync [--dry-run]` | Ponowne zastosowanie każdej zapisanej instalacji po `git pull` |
| `agent-skills project [--project <dir>] [--dry-run] [--json]` | Wykrywa projekt do `.skribly/project.json`, zachowując wartości ustawione ręcznie |
| `agent-skills agent-files [--project <dir>] [--check] [--prune] [--force] [--skills a,b\|all] [--agents gemini] [--dry-run] [--json]` | Generuje pliki dla poszczególnych agentów z `AGENTS.md` repozytorium; zobacz [Pliki instrukcji projektu](/pl/skills/agents/#pliki-instrukcji-projektu) |
| `agent-skills doctor [--project <dir>] [--json]` | Agenci, instalacje, trackery, hook, oznaczenie autorstwa i to, czy każdy agent jest skonfigurowany dla repozytorium |
| `agent-skills hooks install\|uninstall\|status [--project <dir>] [--force]` | Hook `commit-msg` |
| `agent-skills config attribution off\|on\|status [--project <dir>]` | Oznaczenie autorstwa Claude Code |
| `agent-skills tasks fetch\|attachments\|list\|comment-draft\|event\|detect\|check` | Klient trackera; `event` wypisuje zdarzenie `skills.task.completed` zadania |
| `agent-skills manifest [--check\|--write]` | Sprawdza skille, synchronizuje wspólne pliki i generuje `skills.json` od nowa |

## Ze Skribly Agent

[Skribly Agent](/pl/agent/skills/) klonuje agent-skills, pokazuje katalog z `skills.json` (stabilny kontrakt v1 ze schematem JSON), instaluje wybrane skille osobno dla projektów i agentów przez to CLI i dodaje polecenia i konwencje projektu do każdego pliku zadania. Uruchamia CLI we własnym środowisku uruchomieniowym, więc nie potrzeba tam osobnego Node.js.

## Czytaj dalej

- [Obsługiwani agenci](/pl/skills/agents/)
- [Aktualizacje](/pl/skills/updates/)
- [Odinstalowanie](/pl/skills/uninstall/)
- [Rozwiązywanie problemów z agent-skills](/pl/skills/troubleshooting/)
