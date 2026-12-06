# Rozbuduj agenta

> Wtyczki z własnym kodem w Skribly Agent - budowanie z życzenia, gdzie mieszka wtyczka, strona przeglądu, uprawnienia zaznaczane po kolei, historia z przywracaniem, piaskownica i jej limity.

**Rozbuduj agenta** to strona przeglądu wtyczek: małych programów, które dodają coś, czego aplikacja nie ma, na przykład polecenie albo element stanu. Wtyczka działa we własnym, ukrytym oknie bez dostępu do Node i sieci, tylko z uprawnieniami, które zaznaczysz. Nic nie działa, dopóki jej nie przejrzysz i nie włączysz.

Wtyczka to nie to samo co dodatek z karty [Rozszerzenia](/pl/agent/extensions/) (prompt, reguła, skill, serwer MCP albo polecenie trzymane jako tekst) ani [wtyczka Claude Code](/pl/agent/plugins/). Tamte zmieniają to, co dostają Twoi agenci. Wtyczka z tej strony to kod, który uruchamia sam Agent.

## Otwórz widok

- Wybierz **Rozbuduj agenta**, ostatnią pozycję w sekcji **Ustawienia** paska bocznego po lewej, albo
- otwórz **Ustawienia → Rozszerzenia** i naciśnij **Otwórz „Rozbuduj agenta”**, albo
- otwórz paletę poleceń (`⌘K`) i wybierz **Rozbuduj agenta**.

W Windows i Linuksie zamiast `⌘` używaj `Ctrl`. **Odśwież** w prawym górnym rogu czyta folder ponownie.

## Gdzie mieszka wtyczka

Wtyczka to folder z plikiem `skribly-plugin.json` w `extensions/` katalogu danych aplikacji, który otwiera **Ustawienia → Aktualizacje → Katalog danych → Pokaż**. Nazwa folderu to nazwa wtyczki.

```text
extensions/sprint-panel/
  skribly-plugin.json     manifest: nazwa, wersja, uprawnienia, co dodaje
  lib/index.mjs           kod
  views/sprint.html       strona widoku
  settings/sprint.html    strona sekcji ustawień
  i18n/pl.json            własne teksty wtyczki w jednym języku
  data/                   to, co wtyczka może zapisywać
```

Wtyczka znaleziona w folderze jest wyłączona. Twoje przełączniki i uprawnienia są w `extensions/plugin-grants.json`, nigdy w folderze wtyczki, więc skopiowany folder nie może włączyć się sam.

## Lista wtyczek

Lista po lewej pokazuje każdą wtyczkę z folderu z jej stanem:

| Stan | Znaczenie |
| --- | --- |
| **Wyłączona** | Znaleziona, niewłączona. Nic z niej nie działa |
| **Włączona** | Włączona, jeszcze nieuruchomiona. Uruchamia się przy pierwszym użyciu |
| **Włączona, działa** | Jej ukryte okno działa |
| **Zmieniona od włączenia** | Jej pliki zmieniły się po włączeniu, więc jest wyłączona, dopóki znów jej nie przejrzysz |
| **Ma błędy** | Manifest albo pliki mają problem; nie da się jej włączyć |
| **Wymaga aktualizacji** | Powstała dla innej wersji API wtyczek, więc jest wyłączona; zobacz [Po aktualizacji aplikacji](#po-aktualizacji-aplikacji) |

Gdy w folderze nie ma żadnej wtyczki, strona mówi, jak ją dodać.

## Strona przeglądu

Wybierz wtyczkę, żeby zobaczyć jej stronę przeglądu. Od góry:

| Część | Co pokazuje |
| --- | --- |
| Tytuł | Nazwę wyświetlaną, stan, nazwę z wersją i opis |
| **Co trzeba poprawić** | Wszystkie problemy manifestu albo plików naraz, na przykład brakującą stronę, nazwę folderu inną niż w manifeście albo wersję API, której ta aplikacja nie obsługuje |
| **Co dodaje** | Każdą zadeklarowaną pozycję z rodzajem: **Widok**, **Polecenie**, **Sekcja ustawień**, **Reakcja na zadanie**, **Reakcja na tracker**, **Krok potoku**, **Reguła audytu**, **Element stanu** albo **Język** |
| **Uprawnienia** | Każde zadeklarowane uprawnienie prostymi słowami, z polem do zaznaczenia |
| **Użyj wtyczki** | Dla włączonej wtyczki przycisk każdego polecenia, elementu stanu, widoku i sekcji ustawień |
| **Zmiany od ostatniego włączenia** | Zmianę plików jako diff; przed pierwszym włączeniem wszystkie jej pliki. Bardzo duża zmiana pokazuje swój początek |
| **Historia** | Każdy zapisany stan wtyczki, z **Przywróć** przy każdym |
| **Dziennik** | Ostatnie linie zapisane przez wtyczkę i każde żądanie, które aplikacja odrzuciła, z powodem |

### Uprawnienia

Wtyczka prosi tylko o to, co deklaruje jej manifest. Są trzy rodzaje:

| Uprawnienie | Pokazane jako | Co wtedy może wtyczka |
| --- | --- | --- |
| Pliki | **Czytać pliki w** albo **Czytać i zapisywać pliki w**, ze ścieżkami | Czytać albo czytać i zapisywać pliki w tych folderach własnego folderu |
| Sieć | **Łączyć się przez https z**, z nazwami hostów | Wysyłać zapytania https tylko do tych hostów |
| Programy | **Uruchamiać programy bez powłoki**, z nazwami programów | Uruchamiać te programy z listą argumentów, nigdy przez powłokę |

Wtyczka, która niczego nie deklaruje, nie czyta plików i nie łączy się z siecią, a strona to mówi. Wtyczka dostaje tylko zaznaczone uprawnienia; każdą inną próbę aplikacja odrzuca i zapisuje w dzienniku.

## Jak włączyć wtyczkę

<Steps>

1. Skopiuj folder wtyczki do `extensions/` katalogu danych i naciśnij **Odśwież**.

2. Wybierz wtyczkę. Przeczytaj **Co dodaje** i zmianę w **Zmiany od ostatniego włączenia**.

3. Zaznacz uprawnienia, na które pozwalasz. Zostaw pole puste, żeby odmówić tego uprawnienia.

4. Naciśnij **Włącz z zaznaczonymi**. Dla włączonej wtyczki przycisk to **Zapisz uprawnienia**.

</Steps>

Włączenie zapisuje pliki wtyczki jako nowy stan w jej historii i zapamiętuje zaznaczone uprawnienia. Wtyczki z błędami nie da się włączyć.

## Użyj włączonej wtyczki

**Użyj wtyczki** na stronie przeglądu ma przycisk każdego polecenia i elementu stanu, których odpowiedź pojawia się pod przyciskami, oraz każdego widoku i sekcji ustawień, których strona otwiera się pod nimi w ramce z piaskownicą. W tej wersji strona jest statyczna: własne skrypty i style, bez zapytań.

Wtyczka może też deklarować reakcje na zadania i tracker, kroki potoku i reguły audytu. Strona przeglądu je wypisuje, ale aplikacja jeszcze ich nie wywołuje; to jest w planach.

## Zmiany, historia i przywracanie

- **Zmiana wyłącza wtyczkę.** Każda zmiana jej plików po włączeniu, na przykład edycja, skopiowanie nowszej wersji albo pobranie, poza danymi, które może zapisywać, oznacza ją jako **Zmieniona od włączenia** i ją wyłącza. Strona przeglądu pokazuje zmianę. Przeczytaj ją i włącz wtyczkę ponownie.
- **Każde włączenie to zapisany stan.** Historię każdej wtyczki prowadzi aplikacja w `plugin-repos/<name>.git` katalogu danych, nigdy w folderze wtyczki.
- **Przywracanie.** **Przywróć** przy stanie z historii najpierw zapisuje to, co jest teraz, a potem przywraca wybrany stan jako nowy. Wtyczka zostaje wyłączona, dopóki jej nie przejrzysz i nie włączysz.
- **Wyłącz** od razu zatrzymuje wtyczkę i zachowuje Twoje uprawnienia na następny przegląd.
- **Usuń** najpierw pyta, potem wyłącza wtyczkę i przenosi jej folder i historię do kosza systemu, skąd można je przywrócić.

## Testy wtyczki

**Uruchom testy wtyczki** najpierw pyta, bo testy to kod wtyczki uruchomiony poza piaskownicą, z Twoimi uprawnieniami. Uruchamiaj je tylko wtedy, gdy przejrzałeś zmiany i im ufasz. Aplikacja uruchamia `npm test`, gdy wtyczka ma skrypt testów w `package.json`, a w przeciwnym razie `node --test`, w folderze wtyczki, najdłużej przez dwie minuty. Wynik pokazuje **Testy przeszły** albo **Testy nie przeszły** z wyjściem.

## Piaskownica i jej limity

- Kod wtyczki działa w ukrytym oknie z piaskownicą przeglądarki systemu: bez Node, bez własnego okna, bez nawigacji, a każde zapytanie poza własnymi plikami wtyczki jest anulowane. Jedyne wyjście to aplikacja, która sprawdza każde wywołanie z zaznaczonymi uprawnieniami.
- Wtyczka uruchamia się przy pierwszym użyciu i zatrzymuje, gdy ją wyłączysz, usuniesz albo zmienisz, oraz gdy aplikacja się zamyka. Naraz działa najwyżej osiem wtyczek. Start ma 15 sekund, a każde wywołanie 30 sekund; wtyczka, która zawiedzie albo przekroczy czas, jest zatrzymywana, a jej błąd widać na stronie przeglądu.
- Zapytanie sieciowe trafia tylko do zadeklarowanego i przyznanego hosta, przez https. Aplikacja nie idzie za przekierowaniem i ucina odpowiedź na 1 MB. **Ustawienia → Prywatność i sieć → Bez połączeń sieciowych aplikacji** zatrzymuje też zapytania wtyczek, a lista połączeń nazywa je tam **Wtyczki z rozszerzeń**.
- Program działa najwyżej 60 sekund.
- Dane, które wtyczka może zapisywać, nigdy nie liczą się jako zmiana i nigdy nie są ładowane jako kod. Manifest, kod, strony i pliki językowe nie mogą w nich leżeć.
- Folderu wtyczki z dowiązaniem symbolicznym, z więcej niż 2000 plików albo większego niż 50 MB nie da się włączyć.
- Folder wtyczki z własnym repozytorium git (wpisem `.git`) jest odrzucany, bo git działa poza piaskownicą i czytałby jego ustawienia. Trzymaj źródło wtyczki we własnym repozytorium i kopiuj zbudowany folder.

<Aside type="caution">
Wtyczka to kod. Przeczytaj, co dodaje, i zmianę, zanim ją włączysz, zaznacz tylko te uprawnienia, których potrzebuje, i uruchamiaj jej testy tylko wtedy, gdy im ufasz.
</Aside>

## Po aktualizacji aplikacji

Aktualizacja aplikacji zachowuje Twoje wtyczki, ich uprawnienia i historię.

- **Wersje API wtyczek.** Manifest może pominąć `apiVersion`; wtedy dotyczy bieżącego API wtyczek. Aplikacja obsługuje bieżącą główną wersję API, a od następnej głównej wersji także poprzednią, przez warstwę zgodności. Nigdy nie ładuje wtyczki spoza tego zakresu: wtyczka jest wyłączana i oznaczana jako **Wymaga aktualizacji**, z powodem prostymi słowami: że powstała dla starszego Agenta i wymaga aktualizacji albo że powstała dla nowszego Agenta i trzeba zaktualizować Skribly Agent. Zepsuta wtyczka nigdy nie blokuje startu aplikacji.
- **Nazwy się nie zderzają.** Polecenia, elementy stanu, widoki i sekcje ustawień wtyczki mają nazwy `<plugin>.<id>`. Gdy aplikacja ma wbudowany element o tym samym identyfikatorze, wygrywa wbudowany: element wtyczki jest ukryty, strona przeglądu go wymienia, a log wtyczki mówi dlaczego. Nic nie jest nadpisywane.
- **Własne pliki aplikacji idą naprzód.** Przy pierwszym starcie po aktualizacji aplikacja aktualizuje `plugin-grants.json`, `index.json` karty Rozszerzenia i układ `plugin-repos/`, zostawiając kopię zapasową obok każdego z nich. Nigdy nie dotyka folderu wtyczki, więc Twoje uprawnienia, historia i włączone wtyczki zostają.
- **Zaktualizuj dla tej wersji.** Wtyczka wyłączona z powodu wersji API pokazuje **Zaktualizuj dla tej wersji**, co otwiera [Zmień to rozszerzenie](#zbuduj-z-życzenia) z powodem i zmianami API jako życzeniem. Agent startuje dopiero, gdy naciśniesz **Zbuduj**, pod tym samym strażnikiem, a wynik trafia do przeglądu jak każda inna zmiana.

## Zbuduj z życzenia

Nie musisz pisać wtyczki sam. Opisz ją, a jeden z Twoich agentów programujących zbuduje ją w jej folderze pod strażnikiem aplikacji. Aplikacja nigdy sama nie wywołuje modelu i za nic nie płaci: pracę wykonuje Twój agent, na własnym logowaniu.

<Steps>

1. Naciśnij **Opisz nowe rozszerzenie** u góry strony.

2. Opisz własnymi słowami, czego potrzebujesz, na przykład „widok z licznikiem, który zlicza kliknięcia przycisku”. Nazwa wtyczki jest podpowiadana z życzenia; możesz ją zmienić.

3. Wybierz agenta, który ją zbuduje. Budować mogą tylko agenci, których aplikacja umie pilnować: **Claude Code** i **Codex**. Inni zainstalowani agenci są na liście, ale nie da się ich jeszcze wybrać.

4. Sprawdź **Limit czasu (minuty)** (domyślnie 30, od 5 do 120) i **Budżet (USD)** (domyślnie 2, od 0,25 do 10). Zaznacz **Pozwól agentowi instalować pakiety z sieci** tylko wtedy, gdy wtyczka potrzebuje zależności; nawet wtedy agent pyta Cię przed każdą instalacją.

5. Naciśnij **Zbuduj**.

</Steps>

Aplikacja zapisuje `BRIEF.md` w folderze wtyczki z wersjonowanego szablonu: Twoje życzenie, typy `@skribly/agent-plugin` i przewodnik po wtyczkach dołączone do aplikacji, zasady manifestu i dozwolone uprawnienia oraz to, co dostarczyć (`PLAN.md`, kod, testy uruchamiane przez `node --test` i `README.md`), bez sieci, chyba że pozwolisz na instalacje, i bez dotykania aplikacji czy innej wtyczki. Agent startuje w panelu w tym folderze z tym opisem jako pierwszym promptem.

| Agent | Strażnik |
| --- | --- |
| Claude Code | Plik ustawień budowania, poza wtyczką, z wyłączonymi ustawieniami projektu. Jego hook pozwala na edycję tylko w folderze wtyczki, polecenia czytające z ich własnymi bezpiecznymi opcjami, `mkdir -p` i `touch` na zwykłych ścieżkach w folderze oraz `cd` do niego. Uruchomienie własnego kodu wtyczki (jej testów, `node <plik>`) i instalacja pakietów, gdy na nią pozwolisz, nigdy nie dzieją się same: agent najpierw pyta Cię we własnym pytaniu w panelu. Odmawia zapisu gdzie indziej, usuwania, gita, wzorców, nawiasów klamrowych i `~` poza cudzysłowem, przekierowań i podstawiania poleceń, opcji node, które ładują inny kod, programów pobierających i narzędzi uruchamiających pobrany kod (nawet przy dozwolonych instalacjach) oraz konfiguracji agentów i menedżerów pakietów we wtyczce (`.claude/`, `.mcp.json`, `CLAUDE.md`, `AGENTS.md`, `.cursor/`, `.codex/`, `.gemini/`, `.npmrc`, `.yarnrc`). Ocenia każdą ścieżkę po tym, gdzie naprawdę jest, także przez dowiązania. Potrzebuje `node` w PATH |
| Codex | Własna piaskownica `workspace-write` w folderze wtyczki, z zatwierdzaniem na żądanie, bez sieci, chyba że pozwolisz na instalacje, i bez czytania `AGENTS.md` z folderu |

Żaden agent nigdy nie działa w trybie pełnego dostępu, a strona przeglądu odrzuca wtyczkę, która niesie konfigurację agentów albo menedżerów pakietów. Obok terminala panel pokazuje pozostały czas, koszt sesji wobec budżetu i zapisane kroki, a aplikacja zatrzymuje agenta, gdy skończy się czas albo budżet. Koszt jest czytany z własnej sesji Claude Code, gdy pozwolisz aplikacji czytać jej historię (**Ustawienia → Prywatność**); w przeciwnym razie, a także dla Codexa, działa tylko limit czasu i panel to mówi.

<Aside type="caution">
Strażnik sprawdza, o co prosi agent; nie jest piaskownicą systemu operacyjnego. Uruchomienie testów, na które pozwolisz, działa na Twoim komputerze z Twoimi uprawnieniami, więc najpierw przeczytaj, co napisał agent. Piaskownica systemu operacyjnego wokół uruchomień testów jest w planach.
</Aside>

Każdy skończony krok jest zapisywany w historii wtyczki. Gdy agent zakończy pracę albo naciśniesz **Zatrzymaj i przejrzyj**, otwiera się strona przeglądu z uprawnieniami prostymi słowami, różnicami i testami na kliknięcie. Nic nie zostaje włączone samo: włącz ją jak każdą inną wtyczkę. Aby później zmienić wtyczkę, naciśnij **Zmień to rozszerzenie** na jej stronie przeglądu. Nowe życzenie przechodzi tę samą drogę i trafia jako nowy zapisany stan do przeglądu.

Naraz trwa jedno budowanie.

## Napisz wtyczkę

Manifest podaje nazwę wtyczki (od 2 do 50 małych liter, cyfr albo łączników, zaczynając od litery, tak samo jak folder), jej wersję, obsługiwane wersje API (`^1.0` dla tej wersji aplikacji; pomiń `apiVersion`, aby dotyczyły bieżącego API), plik z kodem (`main`, moduł ES) i uprawnienia, a w `contributes` wypisuje, co dodaje. Widok to strona `views/<id>.html`, a sekcja ustawień `settings/<id>.html`. Kod nie może importować pakietów: dołącza to, czego potrzebuje.

Typy i sprawdzenia manifestu są w pakiecie `@skribly/agent-plugin`, który jest dołączony do aplikacji i nie jest jeszcze opublikowany jako pakiet. Agent podłączony do [serwera MCP Skribly](/pl/agent/skribly-mcp/) może przeczytać, jak rozbudowuje się Agenta, pod `skribly://knowledge/`.

Profile, które nazywają zestaw wtyczek dla obszaru roboczego, są w planach i nie ma ich jeszcze w aplikacji.

## Powiązane strony

<CardGrid>
  <LinkCard title="Rozszerzenia" href="/pl/agent/extensions/" description="Prompty, reguły, skille, serwery MCP i polecenia dla agenta albo technologii." />
  <LinkCard title="Wtyczki i Claude Design" href="/pl/agent/plugins/" description="Wtyczki Claude Code, Claude Design do kodu i karta Cursor." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Każde połączenie, także zapytania wtyczek, i przełącznik sieci." />
  <LinkCard title="Ustawienia" href="/pl/agent/settings/#rozszerzenia" description="Sekcja Rozszerzenia w Ustawieniach." />
</CardGrid>
