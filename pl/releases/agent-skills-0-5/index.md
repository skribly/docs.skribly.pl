# agent-skills 0.5

> agent-skills 0.5.0: 60 skilli, w tym trzy nowe - prove-tests, vet-dependency i agent-config-audit - porównanie zainstalowanych skilli z ich źródłem i ściślejsze hooki strażników.

agent-skills 0.5.0 dodaje trzy skille, które sprawdzają to, w czym agent programujący często się myli: testy, które niczego nie dowodzą, nazwy pakietów, które nie istnieją, i ustawienia agenta, które pozwalają na zbyt wiele. Porównuje też zainstalowane skille z ich źródłem i zamyka luki w hookach strażników.

To pociąg wydań 0.5. `@skribly/core` i `@skribly/ui` dołączają w późniejszym pociągu, więc z tym wydaniem idą core 0.3.0 i ui 0.3.0; zobacz [Zgodność](/pl/reference/compatibility/).

| | |
| --- | --- |
| Wersja | 0.5.0 (22 grudnia 2026) |
| Wcześniej | 0.4.0 |
| Skille | 60 (57 w 0.4.0) |
| Wymagania | `git` i Node.js 20 lub nowszy |
| Licencja | MIT |

## Instalacja i aktualizacja

```bash
# Pierwsza instalacja
npx github:skribly/agent-skills install --target all

# Z klonu: najnowszy tag wydania, a za nim każda instalacja
agent-skills update

# Nowe skille w istniejącej instalacji
agent-skills install --skills prove-tests,vet-dependency,agent-config-audit
```

Aktualizacja odświeża skille, które instalacja już ma, więc nowe dodaje ostatnia linia. [Aktualizacje](/pl/skills/updates/) opisują npx i wtyczki.

## Nowe skille

- **[`prove-tests`](/pl/skills/skill/prove-tests/)** pokazuje, że testy zmiany potrafią nie przejść. Skrypt uruchamia je w tymczasowej kopii ze zmianą, gdzie muszą przejść, i bez niej, gdzie muszą nie przejść. Z `--each` wyjmuje zmienione fragmenty po jednym i wskazuje te, których nie zauważa żaden test. Katalog roboczy zostaje nietknięty. `task` i `review` wywołują go, gdy zmiana dodaje testy.
- **[`vet-dependency`](/pl/skills/skill/vet-dependency/)** sprawdza pakiet, zanim się go zainstaluje. Szuka nazwy w npm, PyPI lub Packagist i w OSV.dev: czy istnieje, jaki ma wiek i liczbę pobrań, złośliwe lub podatne wersje, łudząco podobne nazwy, skrypty instalacyjne, wycofanie i licencję. Odpowiedź to OK, ASK albo STOP. `--diff` sprawdza pakiety dodane przez gałąź.
- **[`agent-config-audit`](/pl/skills/skill/agent-config-audit/)** czyta konfigurację agentów w repozytorium: serwery MCP, uprawnienia, hooki i rozmiar plików instrukcji. Zgłasza sekrety zapisane w pliku, serwery bez stałej wersji, zwykłe HTTP i reguły pozwalające na wszystko, a do każdego problemu podaje poprawkę.

## Dodane

- **`agent-skills audit`** wypisuje każdą instalację ze źródłem i wersją oraz mówi, czy zmieniła się od tamtej pory. Z folderem lub repozytorium `agent-skills audit <path|repo>` porównuje z nim zainstalowane skille i wypisuje zmienione, dodane i brakujące.
- **`agent-skills doctor`** ostrzega, gdy `CLAUDE.md` z własną treścią zasłania `AGENTS.md` przed Claude Code, i podaje poprawkę.
- **`agent-skills eval --live`** uruchamia przypadki testowe skilla z nim i bez niego, teraz także w Gemini CLI, i zapisuje do pliku odsetek zaliczonych oraz różnicę w tokenach. Może go uruchomić tylko człowiek, po zobaczeniu szacunku.
- **Agent programujący z `templates/ci/` na własnym serwerze**: mały kontener, który bierze oznaczone etykietą zgłoszenia z GitHuba i otwiera szkice pull requestów. Nic nie scala się samo.
- **`project` po polsku**: rozpoznawanie profilu projektu mówi po polsku z `--lang pl`.

## Naprawione

- Hook strażnika sprawdza każde `rm` w wierszu polecenia, nie tylko pierwsze, działa z folderu ze spacją w ścieżce i odrzuca puste wywołanie albo polecenie zbyt długie do przeczytania.
- Plik `skills-lock.json` lub plik ustawień projektu, który jest dowiązaniem symbolicznym, jest odrzucany, więc dowiązanie w repozytorium nie zmusi instalatora do zapisu poza projektem.
- W systemie Windows strażnik usuwania porównuje foldery w ich prawdziwej, długiej postaci, więc nie bierze już projektu za folder poza nim samym.
- Daty w nowych ADR, lekcjach i raportach to dzień lokalny, a nie dzień UTC.

Każdą widoczną zmianę wymienia [Lista zmian](/pl/changelog/), a pełna lista jest w [wydaniu na GitHubie](https://github.com/skribly/agent-skills/releases/tag/v0.5.0).
