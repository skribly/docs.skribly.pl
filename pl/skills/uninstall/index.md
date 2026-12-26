# Odinstaluj agent-skills

> Jak usunąć agent-skills - skille z jednego agenta, jednego projektu albo zewsząd, hooki i strażników, wtyczki Claude Code i Gemini CLI oraz CLI z jego klonem i rejestrem.

agent-skills usuwa tylko to, co samo zainstalowało. Każda instalacja jest zapisana w `~/.config/agent-skills/installs.json` ze skrótem każdego pliku, więc `uninstall` wie, co jest jego, a co zmieniłeś.

## Usuń skille

```bash
agent-skills uninstall --target all --dry-run                               # co zniknie, bez usuwania
agent-skills uninstall --target all                                         # zakres użytkownika, każdy agent
agent-skills uninstall --target claude,codex                                # zakres użytkownika, tylko ci agenci
agent-skills uninstall --target all --project ~/code/transit-board          # jeden projekt
agent-skills uninstall --target all --skills wcag-audit,seo-audit           # tylko te skille
agent-skills uninstall --gone                                               # zapomnij projekty, których folderu już nie ma
```

- Plik, który edytowałeś, zostaje i jest wypisany; `--force` usuwa i jego.
- Foldery, które zostaną puste, są usuwane.
- W projekcie usunięte skille znikają też z jego `skills-lock.json`.
- `--gone` tylko zapomina rejestr folderów projektów, których już nie ma; niczego na dysku nie rusza.
- `windsurf` i `all` usuwają też to, co starsze wersje zapisały w `.windsurf/`.

Żeby wyłączyć jeden skill w projekcie i zostawić resztę, łagodniejsze jest `agent-skills project disable <skill> --project <folder>`: od tej chwili `init` go pomija.

## Usuń hooki i strażników

Jeśli je zainstalowałeś, usuń je przed CLI, póki polecenie jeszcze istnieje:

```bash
agent-skills hooks uninstall                          # hook commit-msg; wraca Twój wcześniejszy hook
agent-skills hooks uninstall --agent-guard            # strażnik usuwania Twoich agentów
agent-skills hooks uninstall --test-guard             # strażnik testów Twoich agentów
agent-skills hooks uninstall --portable-guard         # przenośny strażnik Twoich agentów
agent-skills config attribution on                    # własne oznaczanie autorstwa Claude Code, jak wcześniej
```

Dodaj `--project <folder>` dla hooków projektu.

## Usuń wtyczkę

Wtyczkę usuwa agent, który ją zainstalował:

- **Claude Code**: `claude plugin uninstall agent-skills@skribly`, potem `claude plugin marketplace remove skribly`, jeśli dodałeś ten katalog tylko dla niej.
- **Gemini CLI**: `gemini extensions uninstall agent-skills`.
- **Codex**, **Cursor** i **Antigravity**: usuń wtyczkę tam, gdzie ją zainstalowałeś, z listy wtyczek albo z katalogu.

Instalację zrobioną przez `npx github:skribly/agent-skills install` usuwa `npx github:skribly/agent-skills uninstall --target all`, które czyta ten sam rejestr.

## Usuń CLI i klon

```bash
cd ~/agent-skills && npm unlink -g agent-skills      # polecenie agent-skills, jeśli uruchomiłeś npm link
rm -rf ~/agent-skills                                # klon
rm -rf ~/.config/agent-skills                        # rejestr instalacji i ustawienia
```

Najpierw usuń skille: bez rejestru `uninstall` nie wie już, co zainstalowało. W Windows usuń tak samo `$HOME\agent-skills` i `$HOME\.config\agent-skills`.

## Co zostaje w Twoich projektach

`agent-skills init` i `project` zapisują pliki, które należą do projektu, więc `uninstall` je zostawia: `.skribly/project.json`, pliki README w `.tasks/plans` i `.tasks/specs` oraz blok indeksu dokumentacji w `AGENTS.md`. Usuń je w git, jeśli już ich nie chcesz.

## Ze Skribly Agent

[Skribly Agent](/pl/agent/skills/) instaluje skille przez to samo CLI, więc te instalacje są w tym samym rejestrze i `agent-skills uninstall` je usuwa. Skill, który musiał skopiować bez CLI, nie jest zapisany: usuń jego folder ręcznie. Żeby usunąć sam Skribly Agent, zobacz [Odinstaluj Skribly Agent](/pl/agent/uninstall/).

## Czytaj dalej

- [Instalacja](/pl/skills/install/): zakres użytkownika albo projektu.
- [Aktualizacje](/pl/skills/updates/): utrzymuj agent-skills na bieżąco.
- [Rozwiązywanie problemów z agent-skills](/pl/skills/troubleshooting/).
