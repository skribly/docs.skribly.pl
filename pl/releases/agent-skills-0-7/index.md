# agent-skills 0.7

> agent-skills 0.7.0: pięć nowych skilli do projektowania API, modelu danych, obserwacji systemu, awarii i testów promptów, piętnaście głębszych i jeden folder zadania wspólny ze Skribly Agent.

agent-skills 0.7.0 obejmuje pięć etapów pracy, których nie obejmował żaden skill, od kontraktu API po godzinę po awarii, i pogłębia piętnaście skilli, których możesz używać na co dzień. Folder zadania jest teraz tym samym, którego używa Skribly Agent, a opcja z literówką nie uruchamia już polecenia naprawdę.

To pociąg wydań 0.7. `@skribly/core` i `@skribly/ui` dołączają w późniejszym pociągu, więc z tym wydaniem idą core 0.3.0 i ui 0.3.0; zobacz [Zgodność](/pl/reference/compatibility/).

| | |
| --- | --- |
| Wersja | 0.7.0 (30 grudnia 2026) |
| Wcześniej | 0.6.0 |
| Skille | 65 (60 w 0.6.0) |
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

## Zanim zaktualizujesz

- **Skill `task` zapisuje pliki w `.skribly/tasks/<klucz>/`.** Zadanie, które ma już folder w `.tasks/`, zostaje tam, dopóki go nie zamkniesz, i nic nie jest przenoszone. Stary folder jest czytany przez jeden pociąg wydań. Zobacz [Pliki, które zostawiają skille](/pl/skills/catalog/#pliki-które-zostawiają-skille).
- **Opcja, której nie zna żadne polecenie, jest odrzucana** z kodem wyjścia 1, zanim coś zostanie zapisane. Twój skrypt, który taką podaje, dotąd działał mimo niej, a teraz się zatrzyma.

## Dodane

- **Pięć nowych skilli**: [`api-design`](/pl/skills/skill/api-design/), [`data-modeling`](/pl/skills/skill/data-modeling/), [`observability`](/pl/skills/skill/observability/), [`incident`](/pl/skills/skill/incident/) i [`prompt-evals`](/pl/skills/skill/prompt-evals/). `init` instaluje `prompt-evals` tylko w projekcie, który używa SDK dostawcy modeli albo frameworka agentów.
- **Piętnaście głębszych skilli**: `debug`, `review`, `refactor`, `blast-radius`, `plan`, `spec`, `api-tests`, `backend-tests`, `e2e-tests`, `perf-backend`, `db-migrations`, `docker`, `ci-setup`, `security-audit` i `framework-guide` mają tabele decyzji, pełne przykłady i przypadki, w których coś idzie źle. Żaden budżet tokenów nie wzrósł; zobacz [Koszt w tokenach](/pl/skills/token-cost/).
- **`wcag-audit` ma własne reguły** obok axe-core: wielkość celów, kolejność fokusu, widoczny fokus i fokus schowany pod inną treścią. Żeby je sprawdzić, przechodzi po stronie fokusem klawiatury.
- **`agent-skills eval results`** pokazuje, co zmierzyły Twoje ewaluacje na żywo dla każdego skilla i agenta: ile przypadków przeszło oraz ile tokenów i kosztu wyszło w porównaniu z pracą bez skilla. Nie uruchamia żadnego agenta.
- **`agent-skills tasks new <id> <tytuł>`** zaczyna zadanie, które nie ma zgłoszenia, a `tasks list --local` wymienia też zadania zaczęte w Skribly Agent.

## Zmienione

- `agent-skills <polecenie> --help` wypisuje pomoc tego polecenia i niczego nie uruchamia. Wcześniej `uninstall --target all --help` usuwało skille.
- Przy literówce w opcji pojawia się najbliższa znana: `nieznana opcja --dryrun (może chodziło o --dry-run?); nic nie zrobiono`.
- Błędy każdego polecenia są po polsku z `--lang pl` albo `AGENT_SKILLS_LANG=pl`. Z `--json` zostają po angielsku.
- To, co ludzie wpisali w trackerze, stoi w `TASK.md` jako cytat, więc wiersz zgłoszenia nie może wyglądać jak sekcja pliku.

## Naprawione

- Hook strażnika odrzuca dane, które są poprawnym JSON-em, ale nie obiektem. Wcześniej przechodziły bez oceny.
- `agent-skills guard` czyta w całości polecenie zapisane bez cudzysłowów: `guard rm -r --force /` gubiło `--force`.
- Audyt strony działa na stronie ze ścisłą Content Security Policy, która wcześniej odrzucała dodany skrypt.
- Skrypty, które czytają diff, nazywają pliki tak samo w Windows, gdy folder ma krótką nazwę.
- Długie albo uszkodzone dane wiele skryptów czyta w jednym przejściu. Niektóre zajmowały wcześniej sekundy albo dłużej.

Każdą widoczną zmianę wymienia [Lista zmian](/pl/changelog/), a pełna lista jest w [wydaniu na GitHubie](https://github.com/skribly/agent-skills/releases/tag/v0.7.0).
