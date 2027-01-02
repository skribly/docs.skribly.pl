# Obsługiwani agenci

> Gdzie agent-skills instaluje skille dla każdego z 15 agentów, od Claude Code, Codex CLI i Cursora po Kiro, Cline i Zeda, oraz jak je wywołujesz. Opisuje też pliki, które `agent-skills agent-files` generuje z `AGENTS.md`.

Każdy obsługiwany agent czyta foldery w natywnym formacie **Agent Skills**: `<name>/SKILL.md` z metadanymi front matter `name` i `description` oraz opcjonalnymi folderami `reference/`, `scripts/` i `templates/`. W projekcie większość z nich czyta ten sam wspólny folder `.agents/skills`, więc jedna kopia wystarcza dla Codexa, Cursora, Antigravity CLI, Gemini CLI, OpenCode, GitHub Copilot, Devina (Devin CLI i Devin Desktop, dawniej Windsurf), Junie, Augmenta i Zeda. Claude Code czyta tylko `.claude/skills`; Kiro, Cline, Continue i Trae czytają własne foldery. Lokalizacje sprawdzono w dokumentacji każdego dostawcy 29 października 2026 r., lokalizacje dla Devina, Devin Desktop i plików instrukcji projektu 11 listopada 2026 r., a agentów dodanych w 0.4.0 19 listopada 2026 r. Ta strona opisuje agent-skills 0.7.0.

## Format domyślny: `--format skills`

| Agent | Cel | Zakres projektu (kopia) | Zakres użytkownika (symlink) | Wywołanie |
| --- | --- | --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/<name>/` | `~/.claude/skills/<name>` (uwzględnia `$CLAUDE_CONFIG_DIR`) | `/task 123` |
| Codex CLI | `codex` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | `$task 123` lub wybór z `/skills` |
| Cursor | `cursor` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | `/task 123` w czacie agenta albo automatycznie |
| Antigravity CLI | `antigravity` | `.agents/skills/<name>/` | `~/.gemini/antigravity-cli/skills/<name>` (nie czyta `~/.agents/skills`) | `/task 123` |
| Gemini CLI | `gemini` | `.agents/skills/<name>/` + `.gemini/commands/<name>.toml` | `~/.agents/skills/<name>` + `~/.gemini/commands/<name>.toml` | `/task 123` |
| OpenCode | `opencode` | `.agents/skills/<name>/` + `.opencode/commands/<name>.md` | `~/.agents/skills/<name>` + `~/.config/opencode/commands/<name>.md` | `/task 123` |
| GitHub Copilot | `copilot` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | `/task 123` w czacie VS Code lub Copilot CLI |
| Devin | `devin` | `.agents/skills/<name>/` | `~/.agents/skills/<name>`; Devin CLI czyta też `~/.config/devin/skills` (w Windows `%APPDATA%\devin\skills`) | `/task 123` |

Gemini CLI i OpenCode ładują skille przez narzędzie, a nie przez polecenie ukośnikowe, dlatego instalator zapisuje też cienkie polecenie z kilku linijek: „użyj skilla `<name>` z tymi argumentami”. Nigdy nie powiela treści skilla, więc do aktualizacji wystarczą `git pull` i `agent-skills sync`.

## Więcej agentów

| Agent | Cel | Zakres projektu (kopia) | Zakres użytkownika (symlink) | Uwagi |
| --- | --- | --- | --- | --- |
| Kiro | `kiro` | `.kiro/skills/<name>/` | `~/.kiro/skills/<name>` | Kiro czyta tylko własne foldery i zawsze `AGENTS.md`. `--target amazonq` to alias, bo Amazon Q Developer CLI jest teraz Kiro CLI |
| Junie | `junie` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | Junie czyta folder projektu w zaufanym projekcie |
| Augment | `augment` | `.agents/skills/<name>/` albo `.claude/skills` projektu, gdy istnieje | `~/.agents/skills/<name>` | |
| Cline | `cline` | `.cline/skills/<name>/` albo `.claude/skills` projektu, gdy jest w nim Claude Code | `~/.cline/skills/<name>` | Cline nie czyta `.agents/skills` |
| Continue | `continue` | `.continue/skills/<name>/` albo `.claude/skills` projektu | `~/.continue/skills/<name>` | `agent-files --agents continue` zapisuje regułę, która wskazuje `AGENTS.md` |
| Trae | `trae` | `.trae/skills/<name>/` | `~/.trae/skills/<name>` | `agent-files --agents trae` zapisuje regułę, która wskazuje `AGENTS.md` |
| Zed | `zed` | `.agents/skills/<name>/` | `~/.agents/skills/<name>` | Zed czyta tylko te dwa foldery i `AGENTS.md` |

`--target all` instaluje dla wszystkich 15 agentów. `agent-skills init` bez wykrytego agenta zostaje przy ośmiu najczęstszych: Claude Code, Codex CLI, Cursor, Antigravity CLI, Gemini CLI, OpenCode, GitHub Copilot i Devin. Roo Code zarchiwizowano 15 maja 2026 r., więc `--target roo` działa tylko z nazwy i nie należy do `all`. Aider nie ma folderu skilli: `agent-files --agents aider` zapisuje `.aider.conf.yml` z `read: AGENTS.md`.

## Windsurf to Devin Desktop

Windsurf to teraz **Devin Desktop**, który czyta `.agents/skills` i `AGENTS.md`; jego workflowy działają tylko w Cascade, a dostawca zaleca przeniesienie ich do skilli. Dlatego `--target windsurf` jest aliasem `devin`: zapisuje dokładnie to samo co `--target devin` i wypisuje jedno powiadomienie; nic nie trafia już do `.windsurf/workflows` ani `~/.codeium/windsurf/global_workflows`.

- `--legacy-windsurf` zachowuje stary cel przez jedno wydanie minor: cienkie workflowy w `--format skills` i `.windsurf/rules` w `--format rules`. `agent-skills sync` zachowuje go dla instalacji, która go zapisała.
- `agent-skills uninstall --target windsurf` (albo `all`) usuwa też to, co starsze wersje zapisały w `.windsurf`; do tego czasu `agent-skills doctor` wymienia te pliki w sekcji Notes.

## Format klasyczny: `--format rules`

Dla starszych wersji agentów:

| Cel | Zapisywane pliki | Uwagi |
| --- | --- | --- |
| `cursor` | `.cursor/rules/<name>.mdc` („Agent Requested”) | Tylko zakres projektu |
| `windsurf` (stary cel) | `.windsurf/rules/<name>.md` (`trigger: model_decision`), tylko z `--legacy-windsurf` | Tylko zakres projektu; sprawdzany jest limit 12 000 znaków na plik |
| `copilot` | `.github/instructions/<name>.instructions.md`; zakres użytkownika `~/.copilot/instructions/` | Bez `applyTo`, więc reguła nie jest dołączana do każdego żądania |
| `gemini` | `.gemini/commands/<name>.toml` z całym skillem w środku | Sekwencje `@{` i `!{` są neutralizowane, aby Gemini nigdy nie wstawiał plików ani nie uruchamiał poleceń z tekstu skilla |
| `opencode` | `.opencode/commands/<name>.md` z całym skillem w środku | |
| `claude`, `codex`, `devin` | Tak samo jak `skills` (tak samo `windsurf` bez `--legacy-windsurf`) | Nie mają innego formatu |

W tym formacie kopia pomocnicza każdego folderu skilla (na przykład `.cursor/agent-skills/<name>/`) przechowuje `reference/`, `scripts/` i `templates/`, a wygenerowany tekst do niej linkuje.

## Jedna kopia na agenta

Skille instaluje się raz na osobę, w zakresie użytkownika; repozytorium nie trzyma ich kopii. Gdy agent czyta już folder skilli zapisany dla innego wybranego agenta, instalator używa tego folderu zamiast pisać drugą kopię: `--target claude,cursor` zapisuje tylko `~/.claude/skills`, bo Cursor też go czyta.

- **Cursor** i **Copilot w VS Code** czytają zarówno `~/.claude/skills`, jak i `~/.agents/skills`. Obok Claude Code i Codexa widzą dwie identyczne kopie każdego skilla, a `agent-skills doctor` o tym mówi.
- Największy zestaw z jedną kopią dla każdego agenta to `--target claude,codex,gemini,opencode,devin`. Bez Claude Code sześciu czytelników `.agents` dzieli jedną kopię.
- Codex nie wymienia już `~/.codex/skills`. agent-skills nigdy tam nie zapisuje, a `agent-skills doctor` ostrzega, gdy stare kopie w tym folderze powielają `~/.agents/skills`.

## Nie w pełni zweryfikowane

- **Devin Desktop** woli `.devin/{rules,workflows,skills}` i czyta `.windsurf/*` jako folder zapasowy. agent-skills zapisuje dla niego tylko wspólny `.agents/skills`; `--legacy-windsurf` nadal zapisuje `.windsurf/*`.
- **Gemini CLI** ogranicza narzędzia plikowe do folderów obszaru roboczego. Skille podlinkowane w zakresie użytkownika są aktywowane przez `activate_skill`, które daje dostęp do folderu skilla.

## Pliki instrukcji projektu

Repozytorium trzyma instrukcje dla agentów programujących w jednym pliku, `AGENTS.md`. Codex, Cursor, Antigravity CLI, OpenCode i Devin czytają go samodzielnie, podobnie Kiro, Junie, Augment, Cline i Zed. Pozostali potrzebują małego pliku z odwołaniem, a `agent-skills agent-files` generuje go z `AGENTS.md`, więc nigdy nie piszesz go ręcznie:

```bash
cd ~/code/transit-board                      # repozytorium z plikiem AGENTS.md
agent-skills agent-files            # zapisz to, czego brakuje lub co jest nieaktualne
agent-skills agent-files --check    # nic nie zapisuje, kończy się kodem 1, gdy wygenerowanego pliku brakuje, różni się lub jest zbędny
agent-skills agent-files --prune    # usuń to, co wygenerowała starsza wersja i czego nic już nie potrzebuje
agent-skills doctor                 # każdy agent: skonfigurowany lub nie dla tego repozytorium
```

Pliki z odwołaniem nie zawierają instrukcji, więc edycja samego `AGENTS.md` nigdy nie wymaga ponownego uruchomienia. Domyślnie polecenie zapisuje najwyżej dwa pliki; `--agents` dodaje plik z odwołaniem dla agenta, który go potrzebuje (kilku po przecinku):

| Plik | Dla | Zawartość | Kiedy |
| --- | --- | --- | --- |
| `CLAUDE.md` | Claude Code | Dokładnie jeden wiersz `@AGENTS.md`, bez znacznika | Zawsze |
| `.github/copilot-instructions.md` | GitHub Copilot | Komentarz ze znacznikiem i link do `../AGENTS.md` | Zawsze |
| `GEMINI.md` | Gemini CLI | Komentarz ze znacznikiem, a potem `@./AGENTS.md` | Tylko z `--agents gemini` |
| `.amazonq/rules/agents.md` | Wtyczka Amazon Q do IDE | Komentarz ze znacznikiem i link do `../../AGENTS.md` | Tylko z `--agents amazonq` |
| `.continue/rules/agents.md` | Continue | Reguła z `alwaysApply: true`, komentarz ze znacznikiem i link do `../../AGENTS.md` | Tylko z `--agents continue` |
| `.aider.conf.yml` | Aider | Komentarz ze znacznikiem, a potem `read: AGENTS.md`, który Aider wczytuje tylko do odczytu przy każdym starcie | Tylko z `--agents aider` |
| `.trae/rules/agents.md` | Trae | Komentarz ze znacznikiem i link do `../../AGENTS.md` | Tylko z `--agents trae` |
| `.claude/skills/<name>/` | Claude Code | Skille, skopiowane | Tylko z `--skills` |
| `.agents/skills/<name>/` | Pozostałych sześciu | Te same skille, raz dla wszystkich | Tylko z `--skills` |
| `.skribly/agent-files.json` | Samo polecenie | Co wybrano i wygenerowano | Tylko gdy coś trzeba zapisać |

Reguła Cursora `.cursor/rules/agents.mdc` i pusty `.mcp.json` nie są już zapisywane: Cursor sam czyta `AGENTS.md`, a pusta lista serwerów niczego nie konfiguruje. Copilot zachowuje swój plik z odwołaniem, bo jego dokumentacja mówi, że instrukcje dla agentów nie są jeszcze obsługiwane przez wszystkie funkcje Copilota.

Polecenie można bezpiecznie uruchamiać wielokrotnie:

- **Ponowne uruchomienie daje ten sam wynik.** Drugie uruchomienie nic nie zmienia i wypisuje `0 change(s)`; zakończenia wierszy nie mają znaczenia.
- **Pliki napisane ręcznie zostają.** Plik z odwołaniem bez znacznika, `CLAUDE.md` z inną treścią albo folder skilla, którego nie zapisano w pliku blokady, jest zgłaszany i pozostawiany bez zmian, a polecenie kończy się kodem 1. Przenieś jego treść do `AGENTS.md` i usuń go albo użyj `--force`: stary plik jest wcześniej zapisywany jako `<path>.bak-agent-skills`. `CLAUDE.md`, który zawiera już dokładnie `@AGENTS.md`, jest przejmowany bez `--force`.
- **Starsze pliki usuwasz na żądanie.** Pliki wygenerowane przez starszą wersję (foldery skilli, `GEMINI.md`, reguła Cursora, pusty `.mcp.json`) są zgłaszane jako zbędne; `--check` się na nich zatrzymuje, a `--prune` usuwa dokładnie je, nigdy pliku napisanego ręcznie.
- **Twoje własne skille nie są ruszane.** Zarządzane są tylko foldery nazwane tak jak skill agent-skills.
- **Wszystko zostaje w repozytorium.** Link wskazujący poza nie jest odrzucany, zgłaszany i pomijany; polecenie kończy się kodem 1.
- **`--check` i `--dry-run` niczego nie zapisują.** `--check` to bramka do użycia w CI. `--json` wypisuje raport do odczytu maszynowego.

`agent-skills doctor` pokazuje każdego agenta jako `configured` albo `not configured` dla bieżącego repozytorium, z powodem, na przykład `CLAUDE.md missing`. Tylko raportuje, niczego nie zmienia.

Wygenerowane pliki nie obejmują jeszcze hooka ochronnego każdego agenta ani ról podagentów z `.claude/agents/`.

## Agenci w Skribly Agent

Skribly Agent uruchamia 15 agentów. Siedmiu z nich ma też cel instalacji skilli: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Copilot i Antigravity CLI. Aider, Amp, Factory Droid, Qwen Code, Goose, Crush, Kimi CLI i Grok Build działają w Skribly, ale nie mają celu instalacji skilli. Zobacz [Obsługiwani agenci w Skribly Agent](/pl/agent/agents/).

## Czytaj dalej

- [Zainstaluj agent-skills](/pl/skills/install/)
- [Jak to działa](/pl/skills/how-it-works/)
- [Rozwiązywanie problemów z agent-skills](/pl/skills/troubleshooting/)
