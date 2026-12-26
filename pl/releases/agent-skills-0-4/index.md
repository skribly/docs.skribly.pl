# agent-skills 0.4

> agent-skills 0.4.0: pierwsze publiczne wydanie, 57 skilli, instalacja bez klonowania i bez pakietu npm, aktualizacje z publicznego repozytorium oraz wtyczki dla Claude Code, Codex i Gemini CLI.

agent-skills 0.4.0 to pierwsze wydanie z publicznego repozytorium [skribly/agent-skills](https://github.com/skribly/agent-skills). Każdy może je zainstalować, `agent-skills update` przenosi je na najnowszy tag wydania tego repozytorium i nie potrzebuje tokenu, konta ani pakietu npm.

To pociąg wydań 0.4. `@skribly/core` i `@skribly/ui` dołączają w późniejszym pociągu, więc z tym wydaniem idą core 0.3.0 i ui 0.3.0; zobacz [Zgodność](/pl/reference/compatibility/).

| | |
| --- | --- |
| Wersja | 0.4.0 (5 grudnia 2026) |
| Wcześniej | 0.3.0 |
| Skille | 57 (39 w 0.3.0) |
| Wymagania | `git` i Node.js 20 lub nowszy |
| Licencja | MIT |

## Instalacja i aktualizacja

```bash
npx github:skribly/agent-skills install --target all   # albo: npx github:skribly/agent-skills init, w projekcie
agent-skills update                                     # później: najnowszy tag wydania, a za nim każda instalacja
```

Te same skille są dostępne jako wtyczki: `claude plugin marketplace add skribly/agent-skills && claude plugin install agent-skills@skribly` dla Claude Code, `codex plugin marketplace add skribly/agent-skills` dla Codex oraz `gemini extensions install https://github.com/skribly/agent-skills --auto-update` dla Gemini CLI. Cursor i Antigravity czytają ten sam folder przez `.cursor-plugin/plugin.json` i `.antigravity-plugin/plugin.json`, nowe w tym wydaniu. [Instalacja](/pl/skills/install/) opisuje każdy sposób.

## Dodane

- **Osiemnaście nowych skilli**, wśród nich `plan`, `spec`, `verify`, `e2e-check`, `improve`, `merge`, bramki `gate-convention`, `blast-radius` i `deslop`, `train-skills`, `framework-guide` oraz `upgrade`. Zobacz [Wszystkie skille](/pl/skills/skill/).
- **`agent-skills init`**: jedno polecenie przygotowuje projekt, ze skillami pasującymi do jego stosu.
- **Słownik reguł**: jeden plik na regułę, ze źródłem oraz dobrym i złym przykładem, zapisywany jako własne pliki reguł każdego agenta przez `agent-skills rules --write`.
- **Więcej agentów**: Kiro, Junie, Augment, Cline, Continue, Trae, Zed i Antigravity CLI obok agentów z 0.3.0.
- **Ewaluacje wyzwalania** dla każdego skilla i `agent-skills eval`, domyślnie darmowe i deterministyczne.
- **Strażnik usuwania** dla agentów programujących i skan bezpieczeństwa skilli.

## Zmienione

- `init` bez wykrytego agenta instaluje dla 8 popularnych agentów zamiast dla każdego celu.
- `doctor` wyjaśnia każdy problem prostymi słowami razem z poprawką.
- Drzewo nie zawiera niczego prywatnego: `design-review` czyta zakazane słowa z projektu, a schemat profilu projektu ma publiczny adres.

## Aktualizacja z 0.3.0

Klon zrobiony przed 0.4.0 aktualizuje się raz przez `git pull`, potem przez `agent-skills update`; kolejne wydania potrzebują już tylko `agent-skills update`. Uruchom raz `agent-skills agent-files --prune` w każdym repozytorium, które starsza wersja wypełniła kopiami skilli.

Każdą zmianę wydania wymienia [Lista zmian](/pl/changelog/).
