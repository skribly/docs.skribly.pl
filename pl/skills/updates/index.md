# Aktualizacje

> Jak utrzymać agent-skills na bieżąco - agent-skills update przenosi klon na najnowszy tag wydania, npx i wtyczki Claude Code, Codexa i Gemini CLI aktualizują się po swojemu, a sync odświeża każdą instalację.

agent-skills to repozytorium git. Aktualizacja oznacza pobranie nowszych plików i przekazanie ich przez CLI do każdego miejsca, w którym zainstalowało skille.

## Aktualizacja klonu

```bash
agent-skills update                                    # najnowszy tag wydania, potem sync każdej instalacji
agent-skills update --dry-run                          # plan, bez zmieniania czegokolwiek
cd ~/agent-skills && git pull && agent-skills sync     # ręcznie: każda zapisana instalacja, w zakresie użytkownika i projektu
agent-skills sync --dry-run                            # co sync by zmienił, bez zmieniania
agent-skills doctor                                    # co jest zainstalowane i gdzie, każdy problem z poprawką
```

- Instalacje w **zakresie użytkownika** to dowiązania symboliczne do repozytorium, więc samo `git pull` aktualizuje skille, które masz; `sync` ponawia każdą zapisaną instalację.
- Instalacje w **zakresie projektu** to kopie, więc zmieniają się dopiero po `sync`. Plik zmieniony ręcznie zostaje, chyba że podasz `--force`; z `--force` najpierw jest przenoszony do `<path>.bak-agent-skills`.
- `sync` ponawia skille, które każda instalacja już ma. Nowy skill dodaje `agent-skills install --skills <name>`, a w projekcie ponowne `agent-skills init`, które dodaje skille pasujące do stosu i zachowuje Twoje wybory z `project disable` i `project enable`.

Każda instalacja jest zapisana w `~/.config/agent-skills/installs.json`, więc `sync` zna każde miejsce do odświeżenia. Zapis trzyma też repozytorium źródłowe, tag albo commit i hash drzewa każdego skilla, które porównuje `agent-skills audit <path|repo>`. Potem uruchom agenta ponownie (albo otwórz nowy czat), aby jeszcze raz przeczytał swój folder skilli.

`agent-skills update` znajduje najnowszy tag wydania repozytorium, z którego pochodzi klon (`git ls-remote`, bez tokena), przenosi na niego kopię roboczą i uruchamia `sync`. `--channel beta` bierze też tagi beta, a `--remote <url>` pyta forka. Kopia robocza z lokalnymi zmianami nigdy nie jest ruszana: najpierw zrób commit albo stash.

## Aktualizacja instalacji z npx i wtyczek

- **npx**: instalacja z `npx github:skribly/agent-skills` nie ma klonu do przeniesienia, więc `agent-skills update` wypisuje polecenie do uruchomienia, na przykład `npx -y github:skribly/agent-skills#v0.5.0 sync`.
- **Claude Code**: `claude plugin update agent-skills@skribly`.
- **Codex**: `codex plugin marketplace upgrade skribly`.
- **Gemini CLI**: zainstalowany z `--auto-update` aktualizuje się sam; w przeciwnym razie `gemini extensions update agent-skills`.
- **Cursor** i **Antigravity**: ich manifesty wtyczek też mają wersję wydania; zaktualizuj wtyczkę tam, skąd została zainstalowana: w marketplace albo poleceniem `agy plugin`.

Wersja wtyczki to wersja wydania, więc wtyczka zmienia się dopiero, gdy powstanie tag wydania. Wydania to tagi git `vX.Y.Z` na `main` repozytorium [skribly/agent-skills](https://github.com/skribly/agent-skills), każdy opublikowany jako wydanie na GitHubie z listą zmian.

## Czytaj dalej

- [Instalacja](/pl/skills/install/): zakres użytkownika czy projektu, Windows, usuwanie wszystkiego.
- [Odinstalowanie](/pl/skills/uninstall/): skille, hooki, wtyczki i CLI.
- [Dopasuj skille do projektu](/pl/skills/train/): `init` i przełączniki projektu.
- [Lista zmian](/pl/changelog/): co się zmieniło w każdym wydaniu.
