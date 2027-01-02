# Ustawienia

> Każda sekcja Ustawień w Skribly Agent, opcja po opcji z wartością domyślną: od wyglądu i trackerów po sesje, koszt, strażnika poleceń, Dockera i aktualizacje.

**Ustawienia** zbierają wszystko, co można zmienić w Skribly Agent. Mają dwadzieścia jeden sekcji na liście po lewej, a nad nimi pole wyszukiwania, które znajduje każde ustawienie po tytule, sekcji albo kluczu. Wybór z wartością domyślną ma obok przycisk przywracania. Ustawienia zapisują się na tym urządzeniu w katalogu danych; tokeny są szyfrowane pękiem kluczy systemu. Zmiana ustawienia nigdzie niczego nie wysyła.

![Ustawienia, Wygląd i przewodnik, w motywie nocnym: lista sekcji po lewej, a po prawej tryb motywu, rozmiar tekstu 13 px, język interfejsu, motywy dzienny i nocny oraz przewodnik po aplikacji](../../../../assets/screens/agent-settings.webp)

## Otwórz widok

- Wybierz **Ustawienia** w sekcji **Ustawienia** paska bocznego po lewej (koło zębate) albo
- otwórz paletę poleceń (`⌘K`) i wybierz **Ustawienia**.

Sześć długich sekcji jest podzielonych na zakładki, a widok pamięta ostatnio używaną sekcję i zakładkę:

- **Agenci**: Agenci, Modele, Prompty, Limity
- **Sesje i sterowanie**: Sesje, Maszyny, API i MCP
- **Edytor i powiadomienia**: Ogólne, Powiadomienia, Formaty
- **Układ i skróty**: Pasek boczny, Panele i czat, Skróty
- **Prywatność i sieć**: Ochrona, Połączenia, Pliki
- **Projekty**, w formularzu projektu: Ogólne, Git i worktree, Tracker, Agenci

Wyszukiwanie otwiera właściwą zakładkę, a niezapisane zmiany zostają po przejściu do innej. Niektóre przyciski w innych miejscach aplikacji otwierają sekcję od razu. W Windows i Linuksie zamiast `⌘` użyj `Ctrl`.

## Sekcje

| Sekcja | Co ustawia | Szczegóły |
| --- | --- | --- |
| **Wygląd i przewodnik** | Tryb motywu, rozmiar tekstu, kolor akcentu, gęstość, krój pisma, język interfejsu, motywy, przewodnik po aplikacji | [Niżej](#wygląd-i-przewodnik) |
| **Układ i skróty** | Widok na start, pasek boczny, panele w karcie, panel agenta, główne skróty | [Niżej](#układ-i-skróty) |
| **Dostępność** | Rozmiar tekstu, przełączniki wyglądu i czytania | [Dostępność](/pl/agent/accessibility/) |
| **Trackery zadań** | Konta Skribly Tracker, Jiry, Redmine, GitHuba, GitLaba i Lineara oraz śledzenie zmian | [Niżej](#trackery-zadań) |
| **Konta Git** | Logowania do aktywności commitów i prywatnych repozytoriów, foldery z repozytoriami, tożsamości w commitach | [Niżej](#konta-git) |
| **Agenci** | Wykrywanie zainstalowanych agentów, agent i model domyślny, podpowiedzi promptów, modele dla etapów zadania, kompaktowanie, własni agenci | [Niżej](#agenci) |
| **Rejestr agentów ACP** | Agenci z publicznego rejestru ACP i ich instalacja po potwierdzeniu | [Agenci przez ACP](/pl/agent/acp-agents/) |
| **Koszt** | Waluta, abonamenty, limity abonamentu w górnym pasku, budżety, ceny modeli | [Niżej](#koszt) |
| **Projekty** | Dla każdego projektu: gałąź bazowa, wzory, sprawdzenia, adres dev, tracker, tryb uprawnień, repozytoria, worktree, automatyzacja | [Niżej](#projekty) |
| **Sesje i sterowanie** | Odtwarzanie sesji, agenci działający dalej w tmux, folder worktree, maszyny SSH, API sterowania, polecenie `skribly` | [Niżej](#sesje-i-sterowanie) |
| **Edytor i powiadomienia** | Edytor kodu, powiadomienia, wyciszeni agenci i projekty, ikona w zasobniku, formaty daty, godziny i liczb, język interfejsu | [Niżej](#edytor-i-powiadomienia) |
| **Język i tłumaczenie** | Język interfejsu i **Przetłumacz Agenta**, gdzie poprawisz tekst albo dodasz język | [Niżej](#język-i-tłumaczenie) |
| **Repozytorium skilli** | Skąd pobierane są skille | [Niżej](#repozytorium-skilli) |
| **Przeglądarka dla agentów** | Udostępnianie przeglądarki Skribly przez Chrome DevTools Protocol | [Niżej](#przeglądarka-dla-agentów) |
| **Docker** | Monitorowanie kontenerów, alerty, kontekst Dockera | [Docker](/pl/agent/docker/#ustawienia--docker) |
| **Strażnik poleceń** | Pytanie przed groźnymi poleceniami agentów i polityka uprawnień maszyny | [Niżej](#strażnik-poleceń) |
| **Prywatność i sieć** | Każde połączenie, folder i port aplikacji oraz przełącznik, który wyłącza sieć | [Niżej](#prywatność-i-sieć) |
| **Aktualizacje** | Wersja, sprawdzanie aktualizacji, wersje testowe, katalog danych | [Niżej](#aktualizacje) |
| **Eksperymentalne** | Przełączniki funkcji, które przechodzą testy, ale nie były sprawdzone z prawdziwym narzędziem | [Niżej](#eksperymentalne) |
| **Import i eksport** | Archiwum danych, import z Herdr, pliki agentów | [Niżej](#import-i-eksport) |
| **Rozszerzenia** | Wtyczki z własnym kodem: przejście do ich strony przeglądu, gdzie także zbudujesz wtyczkę, opisując ją | [Niżej](#rozszerzenia) |
| **O aplikacji i autorzy** | Wersja, kanał aktualizacji, autorzy, licencja, licencje bibliotek i linki | [Niżej](#o-aplikacji-i-autorzy) |

## Jak zmienić ustawienie

<Steps>

1. Otwórz **Ustawienia** i wybierz sekcję z listy po lewej.

2. Zmień opcję. Przełączniki, listy i przyciski działają od razu; potwierdza to komunikat.

3. W polach tekstowych (folder worktree, adres repozytorium, pola projektu) wyjdź z pola albo naciśnij **Zapisz**. Formularz projektu ma własny przycisk **Zapisz**.

</Steps>

## Wygląd i przewodnik

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Tryb motywu** | **Dzień**, **Noc**, **Wysoki kontrast** albo **Jak system**. Ikona słońca i księżyca na górnym pasku też go zmienia | Jak system |
| **Rozmiar tekstu** | Tekst interfejsu, edytora i terminali, od 12 do 16 px | 13 px |
| **Kolor akcentu** | Przyciski, zaznaczenia i fokus: **Jak motyw** albo niebieski, zielony, fioletowy, morski lub purpurowy. Motyw wysokiego kontrastu zostaje przy swoim | Jak motyw |
| **Gęstość interfejsu** | **Zwarta** albo **Wygodna**: wysokość przycisków, pól i tekstu | Zwarta |
| **Krój pisma** | **Inter** z pakietu Skribly albo czcionka **Systemowa** | Inter |
| **Język interfejsu** | Jeden z dwunastu wbudowanych języków, **Jak system** albo język tłumaczony maszynowo; zobacz [Języki](/pl/agent/languages/) | Polski |
| **Motywy dzienny i nocny** | Otwiera widok Wygląd, w którym wybierasz motywy z VS Code, Cursora, Windsurfa albo Open VSX; zobacz [Motywy](/pl/agent/themes/) | Skribly dzienny i Skribly nocny |
| **Przewodnik po aplikacji** | **Uruchom teraz** włącza animowany przewodnik | Pokazany raz przy pierwszym uruchomieniu |
| **Pokaż przewodnik przy następnym starcie** | **Resetuj przewodnik** pokaże go znowu przy następnym starcie | |
| **Pierwsze kroki na Pulpicie** | **Pokaż ponownie** przywraca listę startową na Pulpicie | |
| **Skróty i dokumentacja** | Otwiera listę skrótów i widok Pomoc | |

## Układ i skróty

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Widok na start** | Widok pokazany po starcie aplikacji albo **Ostatnio otwarty widok** | Pulpit |
| **Panel boczny przypięty na start** | Panel sekcji paska bocznego stoi obok treści, zamiast otwierać się nad nią | Wyłączone |
| **Podpisy pod ikonami paska** | Nazwy sekcji pod ikonami paska bocznego | Włączone |
| **Szerokość panelu bocznego** | Wąski, zwykły albo szeroki | Zwykły |
| **Panele w jednej karcie** | Ile paneli agentów i terminali mieści karta, zanim następny otworzy się w nowej karcie, od 1 do 6 | 3 |
| **Nowy panel staje** | Obok pozostałych paneli albo pod nimi | Obok |
| **Panel agenta na start** | Tak jak przy zamknięciu, zawsze otwarty albo zawsze zamknięty | Jak przy zamknięciu |
| **Szerokość panelu agenta** | Od 320 do 760 px; przeciągnięcie krawędzi panelu też ją zapisuje | 400 px |
| **Szerokość czatu** | Ile szerokiego panelu zajmują wiadomości: standardowa, szeroka albo pełna | Standardowa |
| **Paleta poleceń**, **Panel agenta**, **Skrzynka uwagi** | Skrót każdego z nich | `⌘K`, `⌘⇧A`, `⌘⇧U` |
| **Zwiń lub rozwiń pasek boczny** | Jeden klawisz bez modyfikatora | `[` |
| **Widoki pod cyframi** | `⌘1` do `⌘9` otwierają widoki w kolejności paska bocznego | Włączone |

Skrót wymaga `⌘` albo `Ctrl` albo jest klawiszem F. Aplikacja odrzuca skrót, który zostawia sobie system, jak `⌘C` czy `⌘Q`, albo który ma już inna akcja. `⌘⇧P` zawsze też otwiera paletę.

## Trackery zadań

Same konta opisuje strona [Zadania i trackery](/pl/agent/tasks/#jak-połączyć-tracker). Sekcja ma jeszcze jeden przełącznik:

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Śledź zmiany w trackerze** | Przy otwartym oknie pyta tracker tylko o zadania zmienione od ostatniego sprawdzenia, rzadziej, gdy okno nie ma fokusu, i wcale, gdy jest ukryte. Zmienione zadanie dostaje znacznik i powiadomienie, a agent przy starcie dostaje tylko nowe komentarze | Włączone |

## Konta Git

Konta GitHub, GitLab, Bitbucket, Gitea i Azure DevOps służą do karty aktywności commitów na Pulpicie i do klonowania prywatnych repozytoriów. Sekcja trzyma też **Foldery z repozytoriami**, które są skanowane pod kątem aktywności, oraz **Twoje tożsamości w commitach**, czyli adresy e-mail, pod którymi liczone są Twoje commity. Zobacz [Pulpit](/pl/agent/dashboard/) i [Pierwszy obszar roboczy](/pl/agent/first-workspace/).

## Agenci

Skribly szuka agentów w `PATH` Twojej powłoki logowania i w typowych katalogach instalacji.

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Wykryj ponownie** | Uruchamia wykrywanie jeszcze raz; wynik jest trzymany w pamięci przez pięć minut | |
| **Agent domyślny** | Agent podpowiadany przy zadaniach, audytach, skillach i poprawianiu commitów | Claude Code |
| **Domyślny model** | Dla każdego agenta model, z którym startuje nowa sesja. Wznowiona sesja zostaje przy swoim | Puste: domyślny model samego agenta |
| **Podpowiedzi promptów** | Gdy piszesz do agenta, `/` pokazuje skille projektu obok poleceń agenta, inny tekst dopasowuje się do **Zapisane prompty**, a puste pole proponuje start, na przykład wznowienie zadania albo przegląd zmian | Włączone |
| **Modele według rozmiaru zadania** | Dla każdego agenta model i wysiłek, które podpowiadają etapy zadania: **Według rozmiaru**, **Zawsze ten sam** albo **Bez podpowiedzi** | Bez podpowiedzi |
| **Naraz startuje w tle** | Ile sesji z kolejki startów, na przykład oszacowania kilku zadań, startuje razem, od 1 do 6 | 2 |
| **Proponuj kompaktowanie od** | Od tego rozmiaru kontekstu albo przy 80% znanego okna kontekstu pasek bezczynnej sesji Claude Code pokazuje **Kompaktuj**, który wpisuje `/compact`. **Nigdy** to wyłącza | 150 000 tokenów |
| **Kompaktuj sam** | Gdy tura Claude Code skończy się powyżej tego progu, aplikacja sama wpisuje `/compact`, raz, aż kontekst znowu spadnie poniżej | Wyłączone |
| **Pule równoległości** | Nazwane limity, ile kroków albo uruchomień potoku o tej nazwie pracuje naraz; reszta czeka w kolejce | Brak |
| Karty agentów | Wersja i ścieżka zainstalowanego agenta, przycisk instalacji dla pozostałych i link do dokumentacji. Znaczek mówi, czy agent ma tryb bez interfejsu, którego używają czat i potoki, czy tylko terminal. Gdy wyjdzie nowsza wersja CLI zainstalowanego przez npm, karta proponuje **Aktualizuj** | |
| **Własni agenci** | Dowolne narzędzie wiersza poleceń jako agent: nazwa, polecenie, opcjonalne argumenty, opcjonalne polecenie wznowienia, w którym `{id}` oznacza identyfikator sesji, i kolor. Pierwsza wiadomość trafia jako ostatni argument | Brak |

Własni agenci pojawiają się w **Nowa sesja** i można nimi sterować [poleceniem `skribly`](/pl/agent/cli/) jako `custom:<id>`. Zobacz też [Obsługiwani agenci](/pl/agent/agents/).

## Koszt

Koszt pokazuje, ile kosztowałyby tokeny Twoich agentów, obok liczby tokenów. To szacunek liczony na tym komputerze z plików sesji, które zostawiają agenci, i z datowanej tabeli cen. Skribly niczego nie blokuje z powodu budżetu. Zobacz [Zużycie tokenów](/pl/agent/usage/).

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Pokazuj koszt** | Jeden przełącznik dla całej aplikacji | Włączone |
| Miejsca | Po jednym przełączniku dla tablicy zużycia, wykresu tokenów, Pulpitu, paska sesji i menu w zasobniku | Włączone |
| **Waluta** | USD, EUR, PLN i inne popularne kody albo dowolny kod ISO 4217 | USD |
| **Kurs wpisany ręcznie** | Ile Twojej waluty kosztuje jeden USD | 1 |
| **Dzienny kurs EBC** | Pobiera kursy referencyjne Europejskiego Banku Centralnego, najwyżej co 12 godzin; to jedyne połączenie sieciowe Kosztu | Wyłączone |
| **Miejsca po przecinku** | Od 0 do 4 cyfr po przecinku | 2 |
| **Bardzo małe kwoty jako „< 0,01”** | Pokazuje, że koszt istnieje, zamiast zera | Włączone |
| Abonament dla agenta | Oznacza koszt jako odpowiednik kosztu API i pokazuje obok plan oraz jego miesięczną cenę. Agenci: Claude Code, Codex, Copilot CLI | Wyłączone |
| **Copilot CLI: cena żądania premium** | Puste oznacza koszt w planie; cena sprawia, że koszt to liczba żądań premium razy ta cena | Puste |
| Budżety | Limity dzienne i miesięczne w sumie i dla każdego agenta, pokazane jako cichy pasek na tablicy zużycia | Brak |
| **Powiadom przy 80%**, **Powiadom przy 100%** | Jedno powiadomienie systemowe na budżet i okres | Włączone |
| **Ceny modeli** | Tabela, która obowiązuje. Możesz zmienić cenę, dodać model z nazwami, jakie ma w plikach sesji, i przywrócić jeden model albo wszystkie | Tabela z aplikacji |
| **Limity abonamentu w górnym pasku** | Jeden przycisk na agenta z najbardziej wykorzystanym oknem limitu abonamentu Claude Code albo Codex; zobacz niżej | Włączone |
| **Wstrzymuj automatyczną pracę przy niskim limicie Claude** | Automatyczne starty Claude czekają od 80% limitu 5-godzinnego albo 90% tygodniowego; zobacz niżej | Włączone |
| **Rejestrator limitów Claude Code** | **Zainstaluj rejestrator** i **Usuń rejestrator**; zobacz niżej | Nie zainstalowany |

### Wstrzymywanie automatycznej pracy przy niskim limicie

Gdy limit Claude się kończy, starty w tle z kolejki, harmonogramy i zaplanowane potoki czekają, aż się odnowi. Każda czekająca pozycja mówi, dlaczego i do kiedy, a **Uruchom mimo to** startuje ją od razu. Praca uruchomiona ręcznie nie czeka, poza dalszymi krokami Claude w potoku. Inni agenci startują normalnie. Wstrzymywanie potrzebuje **Rejestratora limitów Claude Code**, a zapis starszy niż sześć godzin niczego nie zatrzymuje.

### Limity abonamentu w górnym pasku

Przy abonamencie Claude albo Codex górny pasek pokazuje, ile wykorzystano z każdego okna limitu: jeden przycisk na agenta z jego najbardziej wykorzystanym oknem, na przykład `Claude 81%`. Podpowiedź wymienia każde okno z godziną, o której się odnowi. Od 80% liczba ma kolor ostrzeżenia, przy 100% kolor błędu. Przycisk otwiera **Ustawienia → Koszt**. Poniżej 1100 px szerokości okna przyciski się chowają, żeby wąski górny pasek zachował wyszukiwanie i akcje.

- **Claude Code** podaje limity 5-godzinny i tygodniowy tylko poleceniu linii statusu. **Zainstaluj rejestrator** najpierw pyta i podaje nazwę pliku, a potem ustawia `statusLine` w `settings.json` Claude Code na mały skrypt w katalogu danych aplikacji. Plik jest najpierw kopiowany do `backups/plan-limits` i zmieniany na miejscu, więc Twoje pozostałe klucze zostają. Jeśli miałeś już linię statusu, skrypt uruchamia ją z tym samym wejściem, więc dalej się pokazuje. Skrypt zapisuje tylko procenty i godziny odnowienia obu okien, nigdy prompt, folder ani id sesji. Liczby pojawiają się po następnej odpowiedzi Claude Code. Skrypt potrzebuje `node` w `PATH`.
- **Usuń rejestrator** przywraca poprzednią linię statusu i usuwa skrypt oraz zapisane liczby. Jeśli od instalacji ktoś zmienił linię statusu ręcznie, Skribly jej nie nadpisuje i to mówi.
- **Codex** zapisuje swoje limity w każdym pliku sesji. Gdy pozwolisz czytać jego historię (**Ustawienia → Prywatność i sieć**), aplikacja czyta koniec najnowszego pliku sesji. Dla Codexa nic nie jest instalowane ani zapisywane.

Liczby są czytane przy otwarciu okna, gdy okno wraca na wierzch, i co 3 minuty, gdy jest widoczne; gdy okno jest ukryte, nic nie działa. Okno limitu, którego godzina odnowienia minęła, nie jest pokazywane, a liczby starsze niż sześć godzin są oznaczone w podpowiedzi. Wyłącz **Limity abonamentu w górnym pasku**, aby zatrzymać całą funkcję.

## Projekty

Otwórz projekt na liście i naciśnij **Konfiguruj**. **Wykryj** czyta konwencje repozytorium jeszcze raz.

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Nazwa i kolor** | Jak projekt wygląda w aplikacji | Nazwa folderu |
| **Gałąź bazowa** | Gałąź, od której zaczynają się worktree i gałęzie zadań | Wykryta |
| **Wzór gałęzi** | `{key}` to klucz zadania, `{slug}` to tytuł małymi literami z myślnikami | `feature/{key}-{slug}` |
| **Wzór commita** | `{type}`, `{scope}`, `{subject}`, `{key}`, na przykład `{type}({scope}): {subject}` | Puste: wzór z historii |
| **Język commitów** | **Automatycznie**, **Polski** albo **Angielski** | Automatycznie |
| **Adres aplikacji w trybie dev** | Otwierany przez podgląd w przeglądarce i audyty WCAG i SEO | Wykryty |
| **Tracker projektu** | Konto, z którego pochodzą zadania, oraz projekt, repozytorium lub zespół w nim | Brak: wszystkie trackery |
| **Sprawdzenia** | Polecenia oddzielone przecinkami, które agenci uruchamiają przed oddaniem pracy | Wykryte |
| **Domyślny tryb uprawnień** | Tryb, w którym startuje nowy czat projektu: **Nadzorowany**, **Akceptuj edycje** albo **Pełny dostęp**; zobacz [Tryby uprawnień](/pl/agent/sessions/#tryby-uprawnień) | Akceptuj edycje |
| **Repozytoria projektu** | Kolejne foldery repozytoriów w jednym projekcie. Widok Kod grupuje ich zmiany i ma listę wyboru repozytorium | Tylko folder projektu |
| **Worktree** | Gdy folder główny jest zajęty innym zadaniem: pytaj, czy pracować równolegle, albo zawsze tak rób. Do tego polecenie przygotowania i pliki lokalne, jak `.env`, dla nowego worktree, oraz **Usuń wolne worktree** | Pytaj |
| **Automatyzacja agentów** | **Commit**, **Push** i **Merge**, każde **Pytaj najpierw**, **Rób bez pytania** albo **Nigdy**. Każdy agent projektu dostaje te poziomy, a przy włączonym strażniku poleceń hak Claude Code ich pilnuje | Pytaj najpierw |
| **WSL (Windows)** | Uruchamia panele projektu w dystrybucji WSL. Widoczne po włączeniu **Ustawienia → Eksperymentalne → Panele w WSL (Windows)** | Wyłączone |

Wykrywanie działa tak:

| Ustawienie | Jak jest wykrywane |
| --- | --- |
| Gałąź bazowa | Pierwsza istniejąca z `develop`, `main`, `master`, a gdy żadnej nie ma, pierwsza gałąź lokalna |
| Sprawdzenia | `npm run lint`, `typecheck` i `test`, gdy są w `package.json`, `composer test`, `python manage.py test` oraz `pytest`, gdy jest tylko `pyproject.toml` |
| Adres dev | Port z `--port` w skrypcie `dev` lub `start`, w przeciwnym razie `5173` dla Vite i `3000` dla reszty |

Skribly nigdy nie dodaje stopki `Co-Authored-By` do commita. **Usuń z listy** wyjmuje projekt ze Skribly i zostawia jego pliki w spokoju.

## Sesje i sterowanie

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Odtwarzaj sesje po restarcie** | Karty, podziały i panele wracają. Agent z natywnym identyfikatorem sesji wznawia rozmowę; pozostałe panele startują jako świeża powłoka w tym samym folderze | Włączone |
| **Agenci działają dalej po restarcie** | macOS i Linux, wymaga `tmux`: lokalne panele działają w sesjach tmux na osobnym serwerze, więc zamknięcie albo aktualizacja aplikacji tylko je odłącza, a następny start podłącza ponownie | Wyłączone |
| **Katalog worktree** | Gdzie powstają worktree dla agentów. Usunięcie worktree nigdy nie kasuje jego gałęzi | Puste: `~/.skribly/worktrees/<repo>/<gałąź>` |
| **Maszyny SSH** | Nazwa i `user@host` albo alias z `~/.ssh/config`. Skribly otwiera `ssh -t` i uruchamia tam agenta; nie przechowuje haseł | Brak |
| **Lokalne API sterowania** | Pozwala agentom i skryptom sterować panelami. Nasłuchuje tylko na `127.0.0.1`; znaczek pokazuje port | Włączone |
| **Podgląd zdalny** | Pokazuje wątki czatu i panele terminala na telefonie albo w przeglądarce w tej samej sieci lokalnej, z **Kopiuj link** dla każdego adresu; zobacz [Podgląd zdalny i udostępnianie gościowi](/pl/agent/remote-view/) | Wyłączony po każdym starcie |
| **Sterowanie z telefonu** | Pokazuje się, gdy podgląd zdalny działa, i pozwala jego stronom wysłać wiadomość do czatu i odpowiedzieć na pytanie o zgodę | Wyłączone po każdym włączeniu podglądu |
| **Polecenie skribly** | **Zainstaluj** dodaje polecenie do `PATH` | Niezainstalowane |
| **Skill „skribly” dla agentów** | **Zainstaluj** w wybranym projekcie uczy Claude Code i Codexa delegowania pracy | Niezainstalowany |

Pod opcjami sekcja pokazuje konfiguracje serwera MCP Skribly do skopiowania, w wersji **Tylko odczyt (domyślnie)** albo **Z zapisem (--allow-writes)**. Zobacz [Polecenie skribly](/pl/agent/cli/) i [Serwer MCP Skribly](/pl/agent/skribly-mcp/).

## Edytor i powiadomienia

![Ustawienia, Edytor i powiadomienia: lista edytora kodu, przełączniki powiadomień i ich dźwięku, listy wyciszonych agentów i projektów oraz lista języka interfejsu](../../../../assets/screens/agent-settings-general.webp)

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Edytor kodu** | Otwiera pliki z widoków Kod, Audyty i Skille: VS Code, Cursor, Windsurf albo **Domyślna aplikacja systemu** | VS Code |
| **Powiadomienia** | Powiadomienie systemowe, gdy agent skończy albo czeka na Ciebie | Włączone |
| **Dźwięk powiadomień** | Odtwarza dźwięk z powiadomieniem | Wyłączone |
| **Gdy agent czeka na decyzję**, **Gdy agent skończy turę** | Powiadomienie systemowe dla każdego z tych zdarzeń, dla sesji poza ekranem | Włączone |
| **Komunikaty w oknie** | Krótki komunikat w rogu okna dla tych samych zdarzeń | Włączone |
| **Wyciszeni agenci** | Brak powiadomień systemowych od zaznaczonych agentów; nadal trafiają do skrzynki uwagi | Brak |
| **Wyciszone projekty** | To samo dla projektów. Kilka powiadomień w ciągu paru sekund łączy się w jedno | Brak |
| **Ikona w zasobniku** | Ikona w pasku menu albo w zasobniku systemu, z licznikiem oczekujących i menu | Włączone |
| **Zamknięte okno zostawia aplikację w zasobniku** | Windows i Linux: agenci pracują dalej po zamknięciu okna. Na macOS aplikacja zostaje zawsze | Wyłączone |
| **Wyszukiwarka w przeglądarce aplikacji** | Dokąd pole adresu [Przeglądarki](/pl/agent/browser/) wysyła tekst, który nie jest adresem: DuckDuckGo, Google, Bing, Brave Search, Ecosia albo Startpage | DuckDuckGo |
| **Format daty**, **Format godziny**, **Format liczb** | **Jak język interfejsu** albo stała postać, na przykład `2026-12-31`, zegar 24- albo 12-godzinny czy `1 234,5` | Jak język interfejsu |
| **Język interfejsu** | Wbudowany język, **Jak system** albo język tłumaczony maszynowo | Polski |

Powiadomienie pojawia się tylko wtedy, gdy nie patrzysz na sesję: okno jest w tle albo jej panelu nie widać. Zobacz [Skrzynka uwagi](/pl/agent/inbox/).

## Repozytorium skilli

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Adres repozytorium git** | Skąd pobierane są skille. Każdy adres, który obsługuje `git clone`, HTTPS albo SSH; adres SSH wymaga klucza w `ssh-agent` | `https://github.com/skribly/agent-skills.git` |
| **Przywróć domyślne** | Wraca do domyślnego adresu | |

Po zmianie zsynchronizuj repozytorium w widoku Skille. Zobacz [Skille](/pl/agent/skills/).

## Język i tłumaczenie

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Język interfejsu** | Jeden z dwunastu zainstalowanych języków, **Jak system** albo jeden z około pięćdziesięciu tłumaczonych maszynowo. Zmiana działa od razu, bez restartu | Polski |
| **Przetłumacz Agenta** | Pokazuje, jak kompletny jest każdy język, angielskie źródło obok Twojego tekstu, **Zapisz**, **Dodaj język**, **Szablon JSON** i **Szablon PO**, **Importuj plik…** oraz **Usuń moje poprawki** | |

Zainstalowane języki i zapisane tłumaczenia działają bez sieci. Zobacz [Języki](/pl/agent/languages/).

## Przeglądarka dla agentów

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Udostępnij przeglądarkę agentom** | Otwiera Chrome DevTools Protocol na `127.0.0.1`, żeby agenci mogli używać przeglądarki Skribly | Wyłączone |
| **Port** | Od 1024 do 65535. Zmień, jeśli port jest zajęty | 9333 |
| **Stan** | Mówi, czy potrzebny jest restart: port otwiera się przy starcie | |
| **Konfiguracja MCP** | Konfiguracje do skopiowania dla Claude Code, Codexa, Cursora, Gemini CLI i Playwright MCP | |

<Aside type="caution">
Gdy udostępnianie jest włączone, każdy program na tym komputerze może połączyć się z portem, a karty z zalogowanymi kontami są widoczne. Włączaj, gdy pracujesz z agentami. Zobacz [Przeglądarka](/pl/agent/browser/) i [Rozwiązywanie problemów](/pl/agent/troubleshooting/#port-przeglądarki-jest-zajęty).
</Aside>

## Strażnik poleceń

Strażnik sprawia, że agenci pytają przed groźnym poleceniem, i pozwala wybrać grupy poleceń, które każdy agent może uruchamiać bez pytania. Jest **domyślnie wyłączony**, a dopóki go nie włączysz i nie potwierdzisz listy plików, Skribly nic nie zapisuje w konfiguracji żadnego agenta. To siatka bezpieczeństwa, nie piaskownica.

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Włącz strażnika** | Pokazuje pliki, które się zmienią, i zapisuje dopiero po Twoim potwierdzeniu. Wyłączenie usuwa dokładnie wpisy, które dodał Skribly | Wyłączone |
| Agenci | Claude Code, Codex i OpenCode | Brak |
| Grupy dla agenta | **Odczyt i szukanie**, **Edycja plików**, **Git**, **Wysyłanie (git push)**, **Budowanie i testy**, **Wszystko** | Brak |
| **Zawsze pytają** | Lista tylko do odczytu tego, co pyta zawsze, cokolwiek zaznaczysz: usuwanie plików, porzucanie zmian w git, przepisywanie historii, czyszczenie baz danych, usuwanie kontenerów, zabijanie procesów, publikowanie pakietów, `sudo` i przekazywanie pobranego skryptu do powłoki | |

Aby zmienić grupy, zmień zaznaczenia i naciśnij **Podgląd i zastosuj zmiany**. Okno wypisuje każdy plik, informację, czy jest tworzony czy rozszerzany, i każdy wpis; **Zapisz w plikach** najpierw robi kopię każdego istniejącego pliku.

**Inne modele przez OpenCode**, na końcu sekcji, dodaje do konfiguracji OpenCode dostawcę zgodnego z API OpenAI: **Identyfikator**, **Nazwa w OpenCode**, **Adres API**, **Zmienna środowiskowa z kluczem** i modele. Samego klucza nigdy tu nie wpisujesz: OpenCode czyta go z tej zmiennej przy starcie. Podgląd pokazuje plik i dokładny wpis, zanim cokolwiek zostanie zapisane.

Pod strażnikiem **Polityka uprawnień** pokazuje **Obowiązujące limity** polityki zarządzanej i formularz **Polityka tej maszyny**: najwyższy dozwolony tryb uprawnień, czy strażnik poleceń musi być włączony, czy połączenia sieciowe aplikacji muszą być wyłączone, czy automatyczne aktualizacje są zabronione i którzy agenci są dozwoleni. Polityka jest czytana z `policy.json` w katalogu danych, z `~/.skribly/policy.json` i z `.skribly/policy.json` w projekcie. Wygrywa najostrzejszy limit, a przełączniki, które ogranicza, są wyłączone.

## Prywatność i sieć

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Ukryj dane prywatne na czas udostępniania ekranu** | Zasłania w oknie klucze, tokeny, adresy e-mail, nazwy kont i kody logowania; zobacz [Ukryj dane prywatne](/pl/agent/screen-sharing/) | Wyłączone |
| **Bez połączeń sieciowych aplikacji** | Zatrzymuje każde połączenie samej aplikacji, zanim cokolwiek zostanie wysłane: sprawdzanie aktualizacji, tłumaczenie, motywy, trackery, konta Git, repozytorium skilli, żądania wtyczek i kurs EBC. Adresy na `localhost` zostają otwarte. Menu w zasobniku ma ten sam przełącznik | Wyłączone |
| **Zaufaj magazynowi certyfikatów systemu** | Dodaje certyfikaty główne systemu do certyfikatów aplikacji, tylko w pamięci, żeby trackery za firmowym VPN albo proxy sprawdzającym TLS działały | Włączone |
| **Pliki historii agentów** | Twoja odpowiedź, dla każdego agenta, na pytanie zadawane, zanim aplikacja pierwszy raz odczyta pliki historii Claude Code, Codexa albo Copilot CLI. Tutaj możesz ją zmienić | Pytanie raz |

Pod przełącznikami sekcja wypisuje **Czego przełącznik nie obejmuje**, **Połączenia sieciowe aplikacji** (dokąd, co, kiedy, po co i czy wysyła token), **Foldery poza folderem danych aplikacji** i **Porty lokalne**. Zobacz [Dane i sieć](/pl/agent/data-and-network/).

## Aktualizacje

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| **Sprawdź aktualizacje** | Sprawdza teraz i pokazuje stan | |
| **Aktualizuj automatycznie** | Sprawdza przy starcie i co 4 godziny, pobiera w tle i instaluje przy zamknięciu aplikacji | Włączone |
| **Wersje testowe (beta)** | Instaluje także wydania przedpremierowe. **O aplikacji i autorzy** podaje kanał | Wyłączone |
| **Katalog danych** | **Pokaż** otwiera folder; przycisk kopiowania kopiuje jego ścieżkę | |

Zobacz [Aktualizacje](/pl/agent/updates/).

## Eksperymentalne

Funkcje, które przechodzą testy, ale nie były sprawdzone z prawdziwym narzędziem, od którego zależą. Każdy przełącznik jest domyślnie wyłączony, a dopóki jest wyłączony, jego funkcja jest ukryta i nic nie robi.

| Opcja | Co robi po włączeniu | Domyślnie |
| --- | --- | --- |
| **Strażnik poleceń dla Codexa** | **Ustawienia → Strażnik poleceń** obejmuje także Codexa | Wyłączone |
| **Panele w WSL (Windows)** | **Ustawienia → Projekty** pokazują **WSL (Windows)** | Wyłączone |
| **Serwer MCP Skribly w każdym panelu agenta** | Każda sesja Claude Code, Codexa i GitHub Copilot CLI uruchomiona przez aplikację, zarówno panel, jak i przebieg bez panelu (czat, potoki), dostaje [serwer MCP Skribly](/pl/agent/skribly-mcp/) tylko do odczytu przez własne flagi agenta, bez zmiany żadnego pliku konfiguracji | Wyłączone |

## Import i eksport

| Część | Co robi |
| --- | --- |
| **Eksport Twoich danych** | Zaznaczenia tego, co trafia do archiwum (projekty, potoki, rozszerzenia, ustawienia aplikacji, lista zadań, liczby użycia), i **Eksportuj…**, które zapisuje plik `.zip`. Tokenów, haseł i kluczy API nigdy w nim nie ma |
| **Import z archiwum** | **Wybierz archiwum…** pokazuje podgląd, wiersz po wierszu; nic się nie zmienia, dopóki czegoś nie zaznaczysz i nie naciśniesz **Importuj zaznaczone** |
| **Import z innych narzędzi** | Czyta Herdr oraz reguły, polecenia, skille i wpisy MCP Twoich agentów i proponuje je z podglądem |

Zobacz [Import i eksport](/pl/agent/import-export/).

## Rozszerzenia

Sekcja mówi, że wtyczki pochodzą z folderu `extensions` katalogu danych i że każda działa we własnym, ukrytym oknie bez Node i bez sieci, tylko z uprawnieniami, które przyznasz, i dopiero po włączeniu. **Otwórz „Rozbuduj agenta”** otwiera ich stronę przeglądu. Zobacz [Rozbuduj agenta](/pl/agent/extend/).

Na tej stronie **Opisz nowe rozszerzenie** pozwala, żeby jeden z Twoich agentów programujących zbudował wtyczkę za Ciebie. Formularz ma te opcje:

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| Agent | Agent, który ją buduje. Budować mogą tylko **Claude Code** i **Codex**, bo aplikacja potrafi ich pilnować | |
| **Limit czasu (minuty)** | Aplikacja zatrzymuje agenta, gdy czas się skończy, od 5 do 120 | 30 |
| **Budżet (USD)** | Aplikacja zatrzymuje agenta, gdy koszt sesji go osiągnie, od 0,25 do 10. Działa tylko dla Claude Code, gdy aplikacja może czytać jego historię | 2 |

Budowa nie ma sieci i nie instaluje pakietów: wtyczka jest samodzielna, a cudzy kod jest kopiowany do jej folderu, gdzie pokazuje go strona przeglądu.

Nic nie włącza się samo: ukończona budowa otwiera stronę przeglądu. Zobacz [Zbuduj z życzenia](/pl/agent/extend/#zbuduj-z-życzenia).

## O aplikacji i autorzy

Wersja, kanał aktualizacji z **Sprawdź aktualizacje**, współautorzy z linkami do GitHuba i LinkedIna, licencja MIT, **Licencje bibliotek** z każdym pakietem, który aplikacja zawiera, i jego licencją oraz linki do repozytorium, zgłoszeń, listy zmian i dokumentacji. Otwiera ją też widok **Pomoc** i menu pomocy na pasku tytułu.

## Katalog danych

**Ustawienia → Aktualizacje → Katalog danych → Pokaż** otwiera folder, który trzyma ustawienia, projekty, konta trackerów z zaszyfrowanymi kluczami, układ, sesje, repozytorium skilli, pobrane motywy, historię potoków oraz wtyczki z [Rozbuduj agenta](/pl/agent/extend/) z ich historią.

## Wskazówki

- Ustawienia, których nie możesz znaleźć, są często w widoku, do którego należą: potoki, audyty i przeglądarka trzymają swoje opcje na własnej stronie.
- **Prywatność i sieć** wypisuje, co aplikacja robi w sieci. **Bez połączeń sieciowych aplikacji** wyłącza tam także sprawdzanie aktualizacji i kurs EBC.

## Powiązane strony

<CardGrid>
  <LinkCard title="Motywy" href="/pl/agent/themes/" description="Dzień, noc i wysoki kontrast oraz motywy z VS Code i Open VSX." />
  <LinkCard title="Dostępność" href="/pl/agent/accessibility/" description="Rozmiar tekstu, kontrast, ruch i fokus." />
  <LinkCard title="Polecenie skribly" href="/pl/agent/cli/" description="Steruj aplikacją z terminala." />
  <LinkCard title="Rozwiązywanie problemów" href="/pl/agent/troubleshooting/" description="Rozwiązania typowych problemów." />
</CardGrid>
