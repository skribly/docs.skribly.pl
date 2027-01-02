# agent-skills 0.6

> agent-skills 0.6.0: opcjonalny zapis pracy Claude Code i Codeksa przy zgłoszeniu w Skribly Trackerze, lokalny serwer MCP z katalogiem skilli i przenośny strażnik, który pilnuje więcej.

agent-skills 0.6.0 potrafi na Twoje życzenie pokazać przy zgłoszeniu, co zużyła praca agenta programującego i które sprawdzenia przeszły. Pozwala też agentowi wyszukiwać skille przez MCP i utrudnia ominięcie hooków strażników. Nowych skilli nie ma: zostaje 60 skilli z 0.5.0.

To pociąg wydań 0.6. `@skribly/core` i `@skribly/ui` dołączają w późniejszym pociągu, więc z tym wydaniem idą core 0.3.0 i ui 0.3.0; zobacz [Zgodność](/pl/reference/compatibility/).

| | |
| --- | --- |
| Wersja | 0.6.0 (26 grudnia 2026) |
| Wcześniej | 0.5.0 |
| Skille | 60 (60 w 0.5.0) |
| Wymagania | `git` i Node.js 20 lub nowszy |
| Licencja | MIT |

## Instalacja i aktualizacja

```bash
# Pierwsza instalacja
npx github:skribly/agent-skills install --target all

# Z klonu: najnowszy tag wydania, a za nim każda instalacja
agent-skills update
```

[Aktualizacje](/pl/skills/updates/) opisują npx i wtyczki.

## Dodane

- **Hook zapisu pracy**: `agent-skills hooks install --work-record --paid api|subscription` przekazuje Twojemu Skribly Trackerowi tokeny sesji według modelu, a dla Claude Code także to, czy przeszły testy, lint, sprawdzenie typów i budowanie, przy zgłoszeniu bieżącej gałęzi. Jest wyłączony dla każdego, kto go nie wybrał, milczy wewnątrz Skribly Agent i nie wysyła żadnego polecenia, odpowiedzi ani pliku. Potrzebuje Skribly Trackera 0.6.0 lub nowszego. Zobacz [Narzędzia dla agentów](/pl/skills/tooling/#zapis-pracy).
- **`agent-skills mcp`**: lokalny serwer MCP z katalogiem skilli i trzema narzędziami tylko do odczytu, `list_skills`, `describe_skill` i `validate_skill`. Zobacz [Narzędzia dla agentów](/pl/skills/tooling/#katalog-przez-mcp).
- **Przenośny strażnik** instaluje się przez `agent-skills hooks install --portable-guard` dla Claude Code, Codeksa, Gemini CLI i Cursora. Odmawia pusha prosto na `main`, force pusha, stopki AI, sekretu w śledzonym pliku i `rm -rf` poza repozytorium.

## Naprawione

- Strażnicy i zapis pracy w Codeksie działają też z podfolderu. Strażnik, którego brakuje, który się psuje albo nie ma `node`, blokuje z komunikatem, zamiast przepuścić polecenie.
- Przenośny strażnik chroni też `.agents/hooks/` i `.agents/hooks.json` oraz czyta polecenia powłoki, które zapisują do chronionej ścieżki, a nie tylko edycje plików.
- Sprawdzenie reguł stawia wersję przedpremierową przed jej wydaniem, a `agent-skills update` przyjmuje zainstalowaną wersję taką jak `1.0`.
- Długie teksty z trackera, strony internetowe i raporty z przeglądów czytają się w jednym przejściu. Niektóre zajmowały wcześniej sekundy albo dłużej.

Każdą widoczną zmianę wymienia [Lista zmian](/pl/changelog/), a pełna lista jest w [wydaniu na GitHubie](https://github.com/skribly/agent-skills/releases/tag/v0.6.0).
