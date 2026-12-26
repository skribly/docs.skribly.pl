# Agent 1.2: zbuduj rozszerzenie, opisując je

> Skribly Agent 1.2: opisz wtyczkę własnymi słowami, a jeden z Twoich agentów programujących zbuduje ją pod strażnikiem aplikacji, w limicie czasu i budżetu, po czym zaczeka ona na Twój przegląd.

Skribly Agent 1.2 pozwala zbudować wtyczkę, opisując ją. Piszesz własnymi słowami, czego potrzebujesz, jeden z zainstalowanych agentów programujących buduje wtyczkę w jej folderze pod strażnikiem aplikacji, a wynik czeka na stronie przeglądu. Nic nie zostaje włączone samo. Aplikacja nigdy sama nie wywołuje modelu i za nic nie płaci: pracę wykonuje Twój agent, na własnym logowaniu.

| | |
| --- | --- |
| Wersja | 1.2.0 |
| Data wydania | 5 grudnia 2026 r. |
| Wcześniej | 1.1.0 |
| Systemy | macOS 12 lub nowszy (Apple silicon i Intel), Windows 10 i 11 (x64 i ARM64), Linux x64 |
| Pobieranie | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licencja | MIT |

## Dodane

- **Opisz nowe rozszerzenie** w Rozbuduj agenta: napisz życzenie, zostaw albo zmień podpowiedzianą nazwę wtyczki, wybierz agenta programującego, który ją zbuduje, sprawdź **Limit czasu (minuty)** (domyślnie 30, od 5 do 120) i **Budżet (USD)** (domyślnie 2, od 0,25 do 10), pozwól instalować pakiety tylko wtedy, gdy wtyczka ich potrzebuje, i naciśnij **Zbuduj**. Zobacz [Zbuduj z życzenia](/pl/agent/extend/#zbuduj-z-życzenia).
- **Opis zadania**: aplikacja zapisuje `BRIEF.md` w folderze wtyczki z wersjonowanego szablonu, z Twoim życzeniem, typami `@skribly/agent-plugin` i przewodnikiem po wtyczkach (oba są teraz dołączone do aplikacji), zasadami manifestu i dozwolonymi uprawnieniami oraz tym, co dostarczyć: `PLAN.md`, kod, testy uruchamiane przez `node --test` i README. Agent startuje w panelu w tym folderze z opisem zadania jako pierwszym promptem.
- **Strażnik budowania**: Claude Code buduje z własnym plikiem ustawień i z wyłączonymi ustawieniami projektu. Jego hook pozwala na edycję tylko w folderze wtyczki, polecenia czytające z ich własnymi bezpiecznymi opcjami oraz `mkdir -p`, `touch` i `cd` w folderze; uruchomienie własnego kodu wtyczki, na przykład jej testów, i instalacja pakietów (gdy na nią pozwolisz) czekają, aż się zgodzisz we własnym pytaniu agenta. Odmawia zapisu gdzie indziej, usuwania, gita, przekierowań i podstawiania poleceń, opcji node, które ładują inny kod, programów pobierających i narzędzi uruchamiających pobrany kod oraz konfiguracji agentów i menedżerów pakietów we wtyczce, oceniając każdą ścieżkę po tym, gdzie naprawdę jest. Codex buduje w swojej piaskownicy `workspace-write` z zatwierdzaniem na żądanie, bez sieci, chyba że na nią pozwolisz, i bez czytania `AGENTS.md` z folderu. Nigdy w trybie pełnego dostępu. Inni agenci są na liście, ale nie mogą budować, dopóki nie mają strażnika. Strażnik sprawdza, o co prosi agent; nie jest piaskownicą systemu operacyjnego, więc przeczytaj, co napisał agent, zanim pozwolisz uruchomić testy, które działają na Twoim komputerze z Twoimi uprawnieniami. Piaskownica systemu operacyjnego wokół uruchomień testów jest w planach.
- **Panel budowania** obok terminala: pozostały czas, koszt sesji wobec budżetu i zapisane kroki. Aplikacja zatrzymuje agenta po limicie czasu albo budżetu. Koszt pochodzi z własnej sesji Claude Code, gdy pozwolisz aplikacji czytać jej historię; w przeciwnym razie działa tylko limit czasu i panel to mówi.
- **Każdy skończony krok jest zapisywany** w historii wtyczki, a gdy agent zakończy pracę albo naciśniesz **Zatrzymaj i przejrzyj**, otwiera się strona przeglądu: uprawnienia prostymi słowami, różnice, testy na kliknięcie. Wtyczka, która niesie konfigurację agentów albo menedżerów pakietów, jest odrzucana.
- **Zmień to rozszerzenie** na stronie przeglądu: kolejne życzenie przechodzi tę samą drogę i trafia jako nowy, przeglądany commit.
- **Wtyczki przetrwają aktualizacje aplikacji**: manifest może pominąć `apiVersion`, aby dotyczył bieżącego API wtyczek; wtyczka zbudowana dla innej wersji API jest wyłączana i oznaczana jako **Wymaga aktualizacji** z powodem, a **Zaktualizuj dla tej wersji** otwiera dla niej Zmień to rozszerzenie. Wbudowany element o tym samym identyfikatorze wygrywa z elementem wtyczki, aplikacja przenosi własne pliki naprzód z kopią zapasową obok każdego i nigdy nie dotyka folderu wtyczki, a zepsuta wtyczka nigdy nie blokuje startu aplikacji. Zobacz [Po aktualizacji aplikacji](/pl/agent/extend/#po-aktualizacji-aplikacji).
- **Instalacja jednym poleceniem**, przez Homebrew albo przez Scoop, bez ostrzeżenia przy pierwszym uruchomieniu. Zobacz [Instalacja](/pl/agent/install/#jedno-polecenie).

## Aktualizacja

Skribly Agent 1.1.0 sam znajdzie 1.2.0 i zainstaluje je, gdy uruchomisz aplikację ponownie albo ją zamkniesz. Z 1.0.x zainstaluj 1.2.0 raz ręcznie ze [strony pobierania](https://agent.skribly.pl/download/) albo jednym poleceniem; każda kolejna wersja przyjdzie już sama.

Każdą zmianę wydania wymienia [Lista zmian](/pl/changelog/).
