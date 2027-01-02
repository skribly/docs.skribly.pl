# Lista zmian

> Co się zmieniło w Skribly Agent, Skribly Tracker, agent-skills, Skribly ID, Skribly Hub i w tej dokumentacji, prostymi słowami, od najnowszych.

Co się zmieniło w każdym narzędziu, przepisane prostymi słowami z notatek do wydań. Wydania bez widocznej zmiany pomijamy. Wydanie jest publikowane po wypchnięciu tagu wersji, z notatkami pogrupowanymi na podstawie commitów.

## Styczeń 2027

### Skribly Agent 1.5.0, 2 stycznia

- Recenzja drugiego agenta: inny agent czyta zmiany z czatu i podaje najwyżej pięć uwag, a Popraw odsyła autorowi te, które zostawisz. Zobacz [Narzędzia sesji](/pl/agent/session-tools/#recenzja-drugiego-agenta).
- Czaty, które Claude Code, Codex i Copilot CLI trzymają na tym komputerze, są w panelu agenta. Wybierz czat i pisz dalej w tej samej sesji. Czat Claude Code w przeglądarce dodasz z linku; jego odpowiedzi czytasz na claude.ai. Zobacz [Agenci i sesje](/pl/agent/sessions/#czaty-claude-code-i-innych-agentów).
- Automatyczna praca dla Claude czeka, gdy jego limit się kończy, i mówi, dlaczego i do kiedy. To, co uruchamiasz ręcznie, nie czeka, poza dalszymi krokami Claude w potoku. Zobacz [Ustawienia](/pl/agent/settings/#wstrzymywanie-automatycznej-pracy-przy-niskim-limicie).
- Jeden porządny wiersz pod polem wiadomości: załącznik, model, tryb uprawnień i wysyłanie. Reszta jest w jednym menu z nazwami, a modele mają czytelne nazwy.
- Długie sekcje Ustawień są podzielone na zakładki. Zobacz [Ustawienia](/pl/agent/settings/#otwórz-widok).
- Antigravity pamięta rozmowę w czacie i pokazuje narzędzia, których używa, a aplikacja wie, czy jesteś zalogowany. Zobacz [Obsługiwani agenci](/pl/agent/agents/#podłącz-claude-code-cursor-i-antigravity).
- Jedno zadanie dla kilku agentów startuje po kliknięciu ich kart, każdy ma własny worktree, a czat, który skończył poza ekranem, jest w skrzynce. Zobacz [Narzędzia czatu](/pl/agent/chat-tools/#wyślij-jedną-wiadomość-do-kilku-modeli).
- Gałąź z niezapisaną pracą nie jest już nazywana scaloną.

### Dokumentacja, 1 stycznia: Skribly Agent 1.4

- Nowe strony [Agent 1.4](/pl/releases/agent-1-4/) i [Praca agentów](/pl/agent/agent-work/).
- [Obsługiwani agenci](/pl/agent/agents/#podłącz-claude-code-cursor-i-antigravity) pokazują krok po kroku, jak podłączyć Claude Code, Cursor i Antigravity, i wymieniają wszystkich piętnastu agentów.
- [Instalacja](/pl/agent/install/) i [Rozwiązywanie problemów](/pl/agent/troubleshooting/#ostrzeżenie-przy-pierwszym-otwarciu-aplikacji) opisują każde ostrzeżenie Edge, Windows i macOS z dokładnymi nazwami przycisków.
- [Narzędzia sesji](/pl/agent/session-tools/), [Narzędzia czatu](/pl/agent/chat-tools/), [Worktree](/pl/agent/worktrees/) i [Przeglądarka](/pl/agent/browser/) opisują nowości z 1.4, a zrzuty pochodzą z 1.4.0, na polskich stronach po polsku.

### Skribly Agent 1.4.1, 1 stycznia

- Cursor odpowiada w czacie w Windows: wiadomość z kilkoma wierszami do niego dociera, a pytanie o zaufanie do folderu już go nie zatrzymuje. Gdy agent milczy przez minutę, czat mówi, co sprawdzić.
- Cofnięcie i kopia czatu przeszły z dużych przycisków do menu … przy wiadomości, więc drugi czat nie otwiera się już przez pomyłkę. Zobacz [Narzędzia sesji](/pl/agent/session-tools/#cofnij-do-wiadomości).
- Tryby uprawnień robią to, co mówią. Cursor, Antigravity i Claude Code mają tryb Auto, a menu pokazuje tylko to, co agent ma. Otwarty czat Cursora w trybie Akceptuj edycje nie uruchamia już poleceń; przełącz go na Auto, jeśli ma to robić. Zobacz [Tryby uprawnień](/pl/agent/sessions/#tryby-uprawnień).
- Kopiowanie i wklejanie w terminalu: w Windows i Linuksie Ctrl+C kopiuje zaznaczony tekst, a bez zaznaczenia nadal zatrzymuje program. Prawy przycisk myszy daje kopiowanie i wklejanie w każdym systemie. Zobacz [Terminale](/pl/agent/terminals/#kopiowanie-i-wklejanie).
- Narzędzia deweloperskie otwierają się obok strony albo pod nią, z linią do przeciągania, zamiast w osobnym oknie. Zobacz [Przeglądarka](/pl/agent/browser/#co-jest-na-pasku).
- Nowa sesja zaczyna się jako czat i pamięta tryb, który potem wybierzesz.
- Podgląd sesji nie zasłania już ikon paska bocznego, przyciski zostają w wąskim panelu, a zaznaczony tekst, wiersz pod kursorem i aktywna karta są dobrze widoczne.

### Skribly Agent 1.4.0, 1 stycznia

- Instalacja i logowanie jednym kliknięciem: kliknij brakującego agenta, a aplikacja go zainstaluje, razem z Node.js lub Pythonem, jeśli ich potrzebuje, i otworzy jego logowanie. Zobacz [Obsługiwani agenci](/pl/agent/agents/#podłącz-claude-code-cursor-i-antigravity).
- Dwóch nowych agentów: Grok Build, następca Cursor CLI, i Antigravity CLI. Cursor Agent zostaje. W Windows Cursor Agent nie przyjmuje w tej wersji wiadomości z kilkoma wierszami.
- Nowy widok Praca agentów: co agenci zrobili jednego dnia, co czeka na Ciebie, co się nie udało i co się skończyło, ze zmienionymi plikami, commitami, tokenami i podsumowaniem do skopiowania. Zobacz [Praca agentów](/pl/agent/agent-work/).
- Porządek w sesjach: archiwum z wyszukiwaniem, etykiety, notatki, własna kolejność, zakładki przy odpowiedziach i przenoszenie czatu do innego projektu razem z wiadomościami. Zobacz [Narzędzia sesji](/pl/agent/session-tools/).
- Jedna wiadomość do kilku modeli naraz; każdy dostaje osobną sesję i osobny worktree.
- Porównanie dowolnych dwóch commitów albo dwóch tur, lista worktree, które wejdą w konflikt, i ostrzeżenie, gdy dwie sesje zmieniają ten sam plik. Jeden przycisk zatrzymuje wszystkich agentów. Zobacz [Worktree](/pl/agent/worktrees/#worktree-które-wejdą-w-konflikt).
- Podgląd obrazów i załączników, diagramy Mermaid i wzory LaTeX. W przeglądarce znajdziesz tekst na stronie i wskażesz element do czatu. Zobacz [Przeglądarka](/pl/agent/browser/#znajdź-na-stronie).
- Dużo poprawek w pasku bocznym, oknie nowej sesji, paskach przewijania i podpowiedziach, większość w Windows. Zobacz [Agent 1.4](/pl/releases/agent-1-4/).

### Skribly Agent 1.3.1, 1 stycznia

- Da się połączyć Skribly Tracker: pusty adres w ustawieniach trackerów zadań oznacza tracker.skribly.pl, a przycisk tokenów otwiera tokeny Twojego profilu. Konto zapisane wcześniej trzyma stary adres, więc zmień go w ustawieniach.
- Widać kółko ładowania na przycisku, na przykład podczas instalowania umiejętności.

## Grudzień 2026

### Dokumentacja, 31 grudnia: kalendarz, Agenci AI i 65 skilli

- Nowa strona [Kalendarz](/pl/tracker/calendar/): podłączanie kalendarza Google, Outlooka lub iCloud, zgłoszenia z wydarzeń, reguła dla wpisów i Twoje zgłoszenia w Kalendarzu Google.
- Pod każdym tytułem jest przycisk, który kopiuje stronę dla Twojego agenta do kodu, i odnośnik do tej kopii w Markdownie. Na końcu strony możesz dać nam znać, że coś się na niej nie zgadza.
- [Prowadź agentów z jednej strony](/pl/tracker/mission-control/#prowadź-agentów-z-jednej-strony) opisuje nową stronę Agenci AI w Trackerze, a [Osobiste tokeny dostępu](/pl/tracker/tokens/#uśpiony-token) mówią, kiedy token usypia.
- Pięć nowych stron skilli, a [Katalog skilli](/pl/skills/catalog/) i [Koszt w tokenach](/pl/skills/token-cost/) liczą 65 skilli. Strony podają nowy folder zadania, `.skribly/tasks/`.
- [Dokumentacja API](/pl/tracker/api/) obejmuje 129 operacji Skribly Tracker 0.10.0; są takie same jak w 0.9.0.
- Ta lista zmian zawiera też wydania Skribly ID i Skribly Hub.
- Nowa strona [agent-skills 0.7](/pl/releases/agent-skills-0-7/): co wydanie dodaje i zmienia oraz co wiedzieć przed aktualizacją. [Zgodność](/pl/reference/compatibility/) ma pociąg wydań 0.7.

### Skribly Tracker 0.10.0, 31 grudnia

- Na liście zgłoszeń najwięcej miejsca ma tytuł, a etykiety stoją na jego końcu. Typ i priorytet to ikony, których nazwy widać po najechaniu, a włączone filtry można zdejmować pojedynczo. Zobacz [Znajdź zgłoszenia](/pl/tracker/issues/#znajdź-zgłoszenia).
- Przycisk nowego zadania jest jeden, w górnym pasku, i zaczyna od projektu, w którym jesteś. Kolumny tablicy dzielą między siebie szerokość ekranu.
- Strona zgłoszenia pokazuje najpierw to, co jest uzupełnione, a formularze otwierają się z przycisków.
- Raport czasu zaczyna się od stopera i przycisku **Zarejestruj czas**, więc godziny wpiszesz bez otwierania zgłoszenia. Zobacz [Zarejestruj czas](/pl/tracker/planning/#zarejestruj-czas).

### Skribly Tracker 0.9.0, 31 grudnia

- „Agenci AI” to teraz strona, z której prowadzisz swoich agentów: najpierw to, co czeka na Twoją odpowiedź, potem trwające sesje, praca do zatwierdzenia i to, co skończyło się dziś. Zobacz [Prowadź agentów z jednej strony](/pl/tracker/mission-control/#prowadź-agentów-z-jednej-strony).
- Pasek u góry pokazuje sesje i zgłoszony koszt miesiąca oraz to, jak blisko limitu jest każdy projekt.
- Przed pierwszą sesją strona prowadzi przez trzy kroki, z poleceniami do skopiowania dla Claude Code, Codexa i Skribly Agent.
- Sekrety webhooków są zapisane w postaci zaszyfrowanej, a tokeny API usypiają, gdy ich właściciel nie loguje się przez 30 dni. Zobacz [Osobiste tokeny dostępu](/pl/tracker/tokens/#uśpiony-token).

### Skribly Tracker 0.8.0, 31 grudnia

- Kalendarz: zgłoszenia z terminem obok wydarzeń z Twojego kalendarza Google, Outlook lub iCloud, w widoku miesiąca, tygodnia albo listy. Podłączasz go prywatnym adresem iCal, a wydarzenia widzisz tylko Ty. Zobacz [Kalendarz](/pl/tracker/calendar/).
- Jedno kliknięcie robi z wydarzenia zgłoszenie. Reguła, na początku wyłączona, robi to za Ciebie dla wpisów, które zaczynają się od wybranego słowa.
- Dwie strony na telefon: „Dziś i jutro” z odhaczaniem tego, co ma termin, oraz „Do zatwierdzenia” z gotową pracą agentów AI.
- Pasek boczny ma papierowe tło stron Skribly i literę w innym kolorze dla każdego projektu.

### Skribly ID 0.3.2, 31 grudnia

- Zdjęciem konta może być dowolne zdjęcie, także prosto z telefonu. Przeglądarka przycina je i zmniejsza przed wysłaniem.
- Zapisane zdjęcie widać na stronie konta i w innych aplikacjach Skribly.
- Gdy coś na stronie konta się nie uda, strona mówi o tym w Twoim języku i wczytuje się ponownie.

### Skribly Hub 0.5.0, 31 grudnia

- Strona startowa pokazuje organizację jednym spojrzeniem: ludzi, aktywność w kolejnych dniach, ostatnie zmiany, Twoje konto i aplikacje.
- Gdy strona „Dziś” czeka na drugi krok logowania, mówi o tym raz i prowadzi do miejsca, w którym go włączysz.
- Strona audytu szuka po osobie, aplikacji, akcji i dniu, a pasujące wpisy pobiera jako CSV.

### Dokumentacja, 30 grudnia: zdarzenia, kontrakty i łączenie

- [Zdarzenia](/pl/core/events/), [Kontrakty](/pl/core/contracts/) i [Jak łączą się aplikacje](/pl/core/connecting/) są porównane z kodem `@skribly/core`. Przykład sprawdzania webhooka trzyma jednego strażnika powtórzeń na cały proces; poprzedni tworzył nowego dla każdego żądania, więc nie odrzucał żadnego powtórzenia.
- Strony mówią teraz, które zapisy klienta Trackera nie przyjmują klucza idempotencji, dlaczego dostarczenie jest odrzucane, jakiego sekretu webhooka użyć i jak aplikacja daje agentom własne narzędzia.

### agent-skills 0.7.0, 30 grudnia

- Pięć nowych skilli: `api-design`, `data-modeling`, `observability`, `incident` i `prompt-evals`. Katalog ma ich 65. Zobacz [Katalog skilli](/pl/skills/catalog/).
- Piętnaście skilli jest głębszych: mają tabele decyzji, pełne przykłady i skrypty, które znajdują niestabilne testy, słabe testy i kod zmieniany zbyt często.
- `wcag-audit` sam sprawdza wielkość celów i widoczny fokus, obok axe-core.
- Opcja z literówką jest odrzucana, zanim coś zostanie zapisane, więc pomyłka w `--dry-run` niczego już nie zainstaluje.
- Skill `task` trzyma pliki w `.skribly/tasks/`, folderze, którego używa Skribly Agent, więc zadanie zaczęte w jednym można dokończyć w drugim.

### Dokumentacja, 28 grudnia: przejście na Core 1.0

- Nowa strona [Przejście na Core 1.0](/pl/core/upgrade/): co zmienia aplikacja, która przechodzi z `@skribly/core` 0.3.0 albo z późniejszej kompilacji rozwojowej. Wersja 1.0 jest planowana i nie została wydana.

### Dokumentacja, 27 grudnia: Skribly Agent 1.3

- Nowe strony [Agenci przez ACP](/pl/agent/acp-agents/) i [Ukryj dane prywatne na czas udostępniania ekranu](/pl/agent/screen-sharing/).
- Nowa strona [Agent 1.3](/pl/releases/agent-1-3/). Strony Agenta nie oznaczają już jego funkcji jako przyszłych: [Narzędzia czatu](/pl/agent/chat-tools/), [Podgląd zdalny](/pl/agent/remote-view/), [Głębsze zmiany](/pl/agent/extend/fork/) i limity abonamentu są w wydanej aplikacji.
- [Skille](/pl/agent/skills/#profil-projektu) opisują profil projektu, który zastępuje przycisk dopasowujący zainstalowane skille.
- [Dane i sieć](/pl/agent/data-and-network/) wymienia nowe połączenia, pliki i porty.

### Skribly Agent 1.3.0, 27 grudnia

- Wiesz, kto na Ciebie czeka: stan Claude Code, Codex, Gemini CLI i Cursora może pochodzić z hooków samego agenta, skończone sesje można oznaczyć jako załatwione, sesje z różnych projektów połączyć w grupy, a Ctrl+Tab przełącza między ostatnio używanymi. Zobacz [Agent 1.3](/pl/releases/agent-1-3/).
- Sesja otwiera się we własnym oknie z terminalem, zmienionymi plikami i ich różnicami, a agent z rejestru Agent Client Protocol działa w panelu z jego planem, przebiegiem rozmowy i zgodami.
- Wygodniejszy czat: ukryj pracę agenta, szukaj w rozmowie, otwórz czat poboczny, kolejkuj wiadomości, wspomnij sesję, pull request lub model i wróć do dawnej sesji jako czatu. Zobacz [Narzędzia czatu](/pl/agent/chat-tools/).
- Klucz API o znanej postaci, wklejony albo zacytowany do czatu, zmienia się w znacznik, a agent dostaje go jako zmienną, nie w treści. Tego, co wpisujesz w terminalu, aplikacja nie sprawdza. Prywatne dane można ukryć na czas udostępniania ekranu.
- Commit, push i pull request w jednym potwierdzonym kroku, także jako szkic, a agent może przygotować trasę przeglądu zmian.
- Podgląd czatów i terminali w telefonie w sieci lokalnej. Widok jest domyślnie wyłączony i wyłącza się po każdym ponownym starcie aplikacji, a link dla gościa pokazuje tylko jeden czat. Zobacz [Podgląd zdalny](/pl/agent/remote-view/).
- Limity użycia Claude Code i Codex są na pasku tytułu, a sesja może ruszyć dalej po odnowieniu limitu.
- Wtyczki przeniesiesz jako profil, a samego Agenta zmienisz w osobnej wersji deweloperskiej. Kod wtyczek działa w piaskownicy na macOS, a na Linuksie z programem bubblewrap; Windows jeszcze jej nie ma i najpierw pyta o zgodę. Wtyczki nie instalują już pakietów npm. Zobacz [Rozbuduj agenta](/pl/agent/extend/).
- Poprawki bezpieczeństwa: sklonowane repozytorium nie wyprowadzi już aplikacji poza projekt przez dowiązania symboliczne, a w Windows treść polecenia dla agenta nie wykona się jako polecenie cmd.exe.

### Dokumentacja, 26 grudnia: agenci przy zgłoszeniu i graf pracy

- Nowa strona [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/): znak, że agent czeka, odpowiadanie i kierowanie nim, przebieg obok kodu, otwieranie zgłoszenia w Skribly Agent i plik zadania.
- Nowa strona [Graf pracy](/pl/tracker/work-graph/): wiązanie gałęzi, commitów i pull requestów ze zgłoszeniem, ręcznie, ze skryptu albo przez MCP, i przeszukiwanie powiązań.
- [Odpowiedzi ze strony zgłoszenia](/pl/agent/tasks/#odpowiedzi-ze-strony-zgłoszenia): przełącznik, domyślnie wyłączony, dlaczego każda odpowiedź wpisana w Trackerze czeka na kliknięcie i czego nigdy nie może zrobić. Przebieg sesji podaje, kto napisał każdy wpis.
- [Eksport i import](/pl/tracker/export/) mówi, co zawiera archiwum i jak je chronić.
- [Architektura ekosystemu](/pl/overview/architecture/) i [Jak łączą się aplikacje](/pl/core/connecting/) mówią, co działa dziś: Skribly Tracker, Skribly ID i Skribly Hub są uruchomione, z numerami wydań.

### Skribly Tracker 0.7.0, 26 grudnia

- Odpowiadasz agentowi programującemu na stronie zgłoszenia: znak pokazuje, że czeka, jego pytanie stoi nad polem, a Twoja wiadomość trafia do jego sesji. Zobacz [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/).
- Przebieg sesji podaje, kto napisał każdy wpis, osoba czy agent.
- Każde zgłoszenie ma plik zadania, `TASK.md` z opisem i komentarzami, na stronie i przez API.
- Strona zgłoszenia to dwa arkusze, a agenci i ich kod są zaraz pod opisem.
- Zapis pracy pokazuje koszt obok każdego modelu i dobrze się czyta na telefonie.
- Po imporcie listy i sesje agentów nie są już puste do następnej zmiany.

### agent-skills 0.6.0, 26 grudnia

- Opcjonalny zapis pracy: za Twoją zgodą hook pokazuje w zgłoszeniu Skribly Trackera, ile tokenów zużył Claude Code lub Codex, a dla Claude Code także które sprawdzenia przeszły. Domyślnie jest wyłączony i nie wysyła poleceń, odpowiedzi ani plików. Zobacz [agent-skills 0.6](/pl/releases/agent-skills-0-6/).
- `agent-skills mcp` uruchamia lokalny serwer tylko do odczytu, dzięki któremu agent przeszuka katalog skilli.
- Strażnik dla każdego agenta odrzuca push prosto na `main`, force push i sekret w śledzonym pliku.
- Strażnicy Codexa działają też z podfolderu, a długie teksty z trackera i strony czytają się od razu, a nie sekundami.

### Skribly Hub 0.4.0, 26 grudnia

- Nowa strona „Dziś”: siatka widżetów z Twoich aplikacji, które dodajesz, przesuwasz, powiększasz i ustawiasz myszą, klawiaturą albo z menu.
- Pierwsze widżety daje Tracker: Twoje otwarte zgłoszenia, terminy w tym tygodniu i dzisiejsze sesje agentów.
- Każda osoba ma własny układ, a właściciel lub administrator ustawia ten, od którego zaczynają nowe osoby.
- Wykres aktywności jest czytelny na telefonie.

### Dokumentacja, 25 grudnia: projekty, wiki i praca agentów

- Nowa strona [Projekty, członkowie i wiki](/pl/tracker/projects/): kto widzi projekt, trzy role w nim, podprojekty i wiki z wersjami.
- Nowa strona [Ocena pracy agentów](/pl/tracker/agent-work/): zapis pracy zgłoszenia, czego w nim nie ma, przyjęcie lub zwrot pracy i miesięczne limity.
- [Planowanie wersji i czas pracy](/pl/tracker/planning/) opisuje przesuwanie pasków na wykresie Gantta i zgłoszenia, które przesuwają się razem z nimi, a [Limity API i webhooków](/pl/tracker/limits/) wymieniają drzewo projektów, wiki, pola własne i import CSV.
- [Konto i organizacja](/pl/account/#change-password) opisuje zmianę hasła i **Wyloguj ze wszystkich innych urządzeń** oraz to, co robi potem otwarta aplikacja.

### Skribly Tracker 0.6.0, 25 grudnia

- Członkowie i role w projekcie: decydujesz, kto widzi projekt, kto w nim pracuje i kto nim zarządza. Zobacz [Projekty, członkowie i wiki](/pl/tracker/projects/).
- Wiki w każdym projekcie, z drzewem stron i wcześniejszymi wersjami każdej z nich.
- Wykres Gantta się przesuwa: przeciągasz pasek, żeby zmienić daty, i łączysz zgłoszenia, które ruszają po zakończeniu innych.
- Podprojekty oraz wykresy utworzonych i zamkniętych zgłoszeń w przeglądzie projektu.
- Miejsce na zapis pracy agenta kodującego przy zgłoszeniu: sesje, tokeny, sprawdzenia i zgody, z miesięcznym limitem na projekt. agent-skills wysyła go od 0.6.0, Skribly Agent od 1.3.0. Zobacz [Ocena pracy agentów](/pl/tracker/agent-work/).

### Skribly Tracker 0.5.0, 25 grudnia

- Nowy wygląd: podpisany pasek boczny, który się zwija, jeden górny pasek z wyszukiwarką i przyciskiem „Nowe zadanie”, a na telefonie wysuwane menu.
- Nowa strona startowa: Twoje zgłoszenia ze zmianą statusu w wierszu, terminy na siedem dni, zgłoszenia utworzone i zamknięte w ośmiu tygodniach oraz postęp każdego projektu.
- Dane konta, hasło, logowanie dwuetapowe i urządzenia są o jedno kliknięcie dalej, w Skribly ID, a „Wyloguj się” to wyraźny przycisk.

### Skribly ID 0.3.1, 25 grudnia

- Zmiana hasła, reset i wylogowanie na wszystkich innych urządzeniach kończą teraz także logowania, które właśnie trwały.
- Drugi krok logowania należy do tego jednego sprawdzenia hasła, od którego się zaczął.

### Skribly ID 0.3.0, 25 grudnia

- Zmiana hasła na stronie konta: podajesz obecne hasło, a gdy konto ma logowanie dwuetapowe, także drugi krok.
- „Wyloguj na wszystkich innych urządzeniach” kończy jednym krokiem wszystkie inne sesje i dostęp nadany aplikacjom.
- Bezpieczniejsze logowanie: logowanie rozpoczęte przed zmianą hasła już nie przejdzie, a stare linki do resetu przestają działać.

### Skribly ID 0.2.0, 25 grudnia

- Strona konta ma czytelne sekcje: listę zabezpieczeń, profil, hasło, logowanie dwuetapowe, klucze dostępu, urządzenia, organizacje i aplikacje z dostępem.
- „Wyloguj się” to widoczny przycisk na każdej stronie i przy każdej szerokości.
- Inne aplikacje otwierają właściwą sekcję konta i pozwalają wrócić.

### Skribly Hub 0.3.0, 25 grudnia

- Strona startowa dla każdego: Twoje aplikacje i ich stan, ludzie i role w organizacji, a dla administratorów także aktywność według dni.
- Ta sama rama co w Trackerze: pasek boczny, jeden górny pasek z wyszukiwarką i przełącznik aplikacji.
- Przejścia do danych konta, hasła, logowania dwuetapowego i urządzeń w Skribly ID oraz wyraźny przycisk „Wyloguj się”.
- Token dostępu po terminie jest oznaczony jako wygasły.

### Dokumentacja, 24 grudnia: przewodnik po pracy w Trackerze

- [Praca ze zgłoszeniami](/pl/tracker/issues/) opisuje listę zgłoszeń: filtry, zapisane widoki, grupy i kolumny, klawiaturę, zmianę wielu zgłoszeń naraz, eksport CSV, powiązania, powiązany kod i zmiany opisu w historii.
- [Planowanie wersji i czas pracy](/pl/tracker/planning/) opisuje wersje i plan wersji, wykres Gantta, kalendarz, rejestrowanie czasu i raport czasu.
- [Przegląd](/pl/tracker/) wymienia nowe widoki i aktualne konta demo.

### Skribly Tracker 0.4.0, 24 grudnia

- Import zgłoszeń z pliku CSV: dopasuj kolumny, zobacz, co powstanie, i wczytaj do 2000 wierszy.
- Własne pola w projekcie i typie zgłoszenia: tekst, liczby, daty, tak lub nie i listy.
- Administrator ustala, jaki status może nastąpić po jakim, osobno dla każdego typu zgłoszenia.
- Zmiana wielu zgłoszeń naraz, menu wiersza i zapis listy do CSV.
- Historia zgłoszenia pokazuje, co zmieniło się w opisie, kto oddał zgłoszenie agentowi i kto je odebrał.

### Skribly ID 0.1.1, 23 grudnia

- Czytelniejsze strony błędów i wiadomości oraz poprawki w odczycie organizacji.

### Skribly Hub 0.2.0, 23 grudnia

- Narzędzia Huba są dostępne dla agentów przez bramkę Skribly MCP, z uprawnieniami zalogowanej osoby.

### Skribly Tracker 0.3.0, 22 grudnia

- Wykres Gantta, kalendarz, wersje i plan wydań w każdym projekcie.
- Podzadania z datą rozpoczęcia i postępem oraz relacje między zgłoszeniami.
- Zapisane widoki listy zgłoszeń, grupowane według projektu, typu, statusu, priorytetu lub osoby.
- Nowy raport czasu; zapisany czas można poprawić i usunąć.
- Skrzynka powiadomień i sesje agentów śledzone na żywo na stronie zgłoszenia.

### agent-skills 0.5.0, 22 grudnia

- 60 skilli, w tym trzy nowe. [`prove-tests`](/pl/skills/skill/prove-tests/) uruchamia testy zmiany ze zmianą i bez niej i wskazuje każdy zmieniony fragment, którego nie zauważa żaden test. [`vet-dependency`](/pl/skills/skill/vet-dependency/) sprawdza pakiet przed instalacją, bo agenty zmyślają nazwy. [`agent-config-audit`](/pl/skills/skill/agent-config-audit/) sprawdza serwery MCP, uprawnienia i hooki twoich agentów. Zobacz [agent-skills 0.5](/pl/releases/agent-skills-0-5/).
- `agent-skills audit` mówi, które zainstalowane skille zmieniły się od instalacji, i porównuje je ze wskazanym folderem lub repozytorium.
- `agent-skills doctor` ostrzega, gdy `CLAUDE.md` zasłania `AGENTS.md` przed Claude Code.
- Hook strażnika sprawdza każde `rm` w wierszu polecenia i działa z folderu ze spacją w ścieżce. Pliki ustawień projektu, które są dowiązaniami symbolicznymi, są odrzucane, więc nic nie zapisuje się poza projektem. Zobacz [Narzędzia dla agentów](/pl/skills/tooling/).
- Rozpoznawanie profilu projektu mówi po polsku z `--lang pl`, a strażnik usuwania radzi sobie z krótkimi nazwami folderów w systemie Windows.

### Dokumentacja, 20 grudnia: więcej limitów Trackera i skrzynka w opisie API

- [Limity API i webhooków](/pl/tracker/limits/) wymieniają stronę synchronizacji zmian, listę skrzynki, tekst aktywności i plan agenta oraz aktywność, którą przechowuje sesja.
- Opis API zawiera eksperymentalną skrzynkę: `GET /inbox`, `POST /inbox/{item}/read` i `POST /inbox/read`.

### Dokumentacja, 20 grudnia: Standard Webhooks w Trackerze

- [Webhooki i podpisywanie](/pl/tracker/webhooks/) opisują dostarczenia tak, jak są wysyłane teraz: treść CloudEvent z samymi identyfikatorami, podpis Standard Webhooks v1, sekret `whsec_` oraz to, jak odbiornik sprawdza dostarczenie (weryfikator z core, okno 5 minut, odrzucanie widzianych `webhook-id`) i zmienia sekret. Nagłówki 0.2.0 są wycofywane i znikną w train 0.6.
- [Jak łączą się aplikacje](/pl/core/connecting/) weryfikuje dostarczenie funkcją `verifyStandardWebhook` i odczytuje je funkcją `parseCatalogueEventJson`.

### Dokumentacja, 12 grudnia: zaproszenia administratorów i limit organizacji

- [Zapraszanie osób i role](/pl/account/#invite-people) mówi teraz, że otwarty link dodaje osobę tylko jako członka albo obserwatora, a zaproszenie administratora wymaga adresu e-mail tej osoby.
- [Opis błędów](/pl/account/errors/) ma dwie nowe sekcje, [Za dużo nowych organizacji](/pl/account/errors/#too-many-organisations) (najwyżej 5 dziennie na konto) i [Zaproszenie administratora wymaga adresu e-mail](/pl/account/errors/#admin-needs-email).

### Dokumentacja, 12 grudnia: zapraszanie osób i role

- [Konto i organizacja](/pl/account/#invite-people) opisuje teraz stronę organizacji w Skribly ID: zapraszanie osoby jednorazowym linkiem (otwartym albo na jeden adres, wysyłanym mailem, gdy poczta jest skonfigurowana), oczekujące zaproszenia, zmianę ról i usuwanie członków, z diagramem, nagraniem i tym, co może każda rola w Skribly ID, Hubie i Trackerze.
- [Opis błędów](/pl/account/errors/) ma dwie nowe sekcje, [Zaproszenie nie zostało utworzone](/pl/account/errors/#invitation-not-created) i [Członek nie został zmieniony](/pl/account/errors/#member-not-changed).

### Dokumentacja, 12 grudnia: konto, organizacja i każdy błąd logowania

- Nowy dział [Konto i organizacja](/pl/account/): jak łączą się konto Skribly ID, organizacja i aplikacje, z diagramami i krótkimi nagraniami tworzenia organizacji i strony błędu, której link **i** otwiera jej wyjaśnienie.
- Nowy [opis błędów](/pl/account/errors/): osobna sekcja dla każdego błędu logowania, rejestracji i organizacji w Skribly ID, Trackerze i Hubie, z tym, co oznacza, skąd się bierze i jak go naprawić. Link **i** na każdej stronie błędu w aplikacjach otwiera jego sekcję.

### Dokumentacja, 12 grudnia: co znaczy plakietka Następne wydanie i 58 skilli

- W menu bocznym plakietka **Następne wydanie** obok [Narzędzi czatu](/pl/agent/chat-tools/) i [Podglądu zdalnego](/pl/agent/remote-view/) jest czytelna w każdym motywie i po najechaniu wyjaśnia, co znaczy: strona opisuje następne wydanie Skribly Agent, a 1.2.0 jeszcze tego nie ma.
- Strony [agent-skills](/pl/skills/) liczą 58 skilli: 57 w wydanym 0.4.0 i [`agent-config-audit`](/pl/skills/skill/agent-config-audit/), w przygotowaniu do następnego wydania. Cały katalog jest też na [skills.skribly.pl](https://skills.skribly.pl/pl/).

### Skribly Tracker 0.2.0, 12 grudnia

- Skribly Tracker działa pod adresem tracker.skribly.pl, a logowanie idzie przez Skribly ID.
- Nowy wygląd wspólny z innymi aplikacjami Skribly: dzienny, nocny i w wysokim kontraście.
- Zgłoszenie można oddać agentowi, a jego sesje zostają przy zgłoszeniu.
- Podpowiedzi podobnych zgłoszeń podczas pisania nowego.

### Skribly ID 0.1.0, 12 grudnia

- Skribly ID działa pod adresem id.skribly.pl: jedno konto do wszystkich aplikacji Skribly.
- Klucze dostępu i logowanie dwuskładnikowe, lista sesji i ekran zgody, który nazywa każde uprawnienie aplikacji.
- Organizacje z zaproszeniami, po polsku i po angielsku.

### Skribly Hub 0.1.0, 12 grudnia

- Skribly Hub działa pod adresem hub.skribly.pl: produkty, repozytoria i domeny organizacji w jednym miejscu.
- Strona organizacji z zaproszeniami i ustawienia, których język przechodzi do innych aplikacji.

### Dokumentacja, 11 grudnia: zdalne obrazy i przełącznik Bez połączeń sieciowych

- [Dane i sieć](/pl/agent/data-and-network/) wymienia obrazy okna aplikacji, oznaczone **W następnym wydaniu**: gdy **Bez połączeń sieciowych aplikacji** jest wyłączone, zdalne obrazy w Markdownie, odznaki README i awatary ładują się ze swoich serwerów, które widzą Twój adres IP; przy włączonym przełączniku aplikacja anuluje te żądania.

### Dokumentacja, 11 grudnia: manifest aplikacji i dokumentacja referencyjna Core

- Nowa strona, [Manifest aplikacji](/pl/core/manifest/), opisuje manifest, który każda aplikacja Skribly udostępnia pod `/.well-known/skribly-app.json`, z przykładem i każdym polem.
- Nowa sekcja, [Dokumentacja referencyjna Core](/pl/core/reference/), wymienia kontrakty `@skribly/core` 0.3.0 pole po polu: katalog zdarzeń publicznych aplikacji, konwencje API, audyt, tożsamość, powiadomienia, szczegóły problemu i rejestr. Strony powstają z kontraktów każdego wydania Core.

### Dokumentacja, 10 grudnia: podpowiedzi duplikatów i zadania w tle Trackera

- [Przewodnik po REST API](/pl/tracker/rest-api/#podpowiedzi-duplikatów) opisuje `POST /issues/similar`, oznaczone **W następnym wydaniu**: najwyżej trzy otwarte zgłoszenia, które mogą być tym samym co szkic, znalezione przez własny model embeddingów organizacji i nigdy nie zapisywane. [Dokumentacja API](/pl/tracker/api/) wymienia nową operację.
- [Przewodnik po REST API](/pl/tracker/rest-api/#zadania-w-tle-administrator) opisuje ścieżki administratora pod `/api/admin/jobs`, oznaczone **W następnym wydaniu**: listę, liczniki i jedno zadanie spośród zadań w tle Trackera, z ponowieniem, anulowaniem i wznowieniem.

### Dokumentacja, 10 grudnia: narzędzia skribly-mcp

- [Narzędzia skribly-mcp](/pl/core/mcp-tools/) to nowa strona: każde narzędzie lokalnego serwera `skribly-mcp` z zakresem, wejściem, wynikiem i przykładowym wywołaniem, wygenerowane z definicji samego serwera.

### Dokumentacja, 10 grudnia: podgląd zdalny, udostępnianie gościowi i zrzuty okien

- [Podgląd zdalny i udostępnianie gościowi](/pl/agent/remote-view/) to nowa strona, oznaczona **W następnym wydaniu**: śledź wątki czatu i panele terminala z telefonu w tej samej sieci lokalnej, wyślij wiadomość i odpowiedz na pytanie o zgodę dzięki **Sterowaniu z telefonu**, udostępnij jeden wątek czatu gościowi, który proponuje wiadomości, oraz jak chronione są linki.
- [Narzędzia czatu](/pl/agent/chat-tools/#dołącz-zrzut-okna) opisują **Okno…** pod spinaczem: zrzut okna z pulpitu z tekstem z systemowego rozpoznawania tekstu.
- [Zadania i trackery](/pl/agent/tasks/#zrzuty-ekranu-raportu-e2e) opisują zrzuty ekranu raportu e2e, które w następnym wydaniu przyjmuje też Linear, oraz kopię `AGENTS.md` projektu w `TASK.md` dla agentów, które go nie czytają. Ustawienia, Wszystkie funkcje i [Dane i sieć](/pl/agent/data-and-network/) wymieniają nowe przełączniki, port, adres przesyłania plików Lineara i zrzuty okien.

### Dokumentacja, 9 grudnia: pliki instrukcji projektu

- [Obsługiwani agenci](/pl/skills/agents/#pliki-instrukcji-projektu) wymieniają cztery pliki z odwołaniem, które `agent-skills agent-files` zapisuje tylko na prośbę, przez `--agents`: `.amazonq/rules/agents.md` dla wtyczki Amazon Q do IDE, `.continue/rules/agents.md` dla Continue, `.aider.conf.yml` dla Aidera i `.trae/rules/agents.md` dla Trae, oraz każdego agenta, który sam czyta `AGENTS.md`.

### Dokumentacja, 8 grudnia: głębsze zmiany i strony odinstalowania

- [Głębsze zmiany: fork agenta](/pl/agent/extend/fork/) to nowa strona, oznaczona **W następnym wydaniu**: zmień własny kod Agenta w worktree git na `fork/<nazwa>` publicznego źródła albo Twojego klonu, zbuduj go po pytaniu, wypróbuj jako osobną wersję deweloperską z własnym folderem danych obok zainstalowanej aplikacji i otwórz szkic pull requesta przez GitHub CLI tylko wtedy, gdy go naciśniesz. Opisują go też [Rozbuduj agenta](/pl/agent/extend/#głębsze-zmiany) i [Dane i sieć](/pl/agent/data-and-network/).
- [Odinstaluj Skribly Agent](/pl/agent/uninstall/) i [Odinstaluj agent-skills](/pl/skills/uninstall/) to nowe strony: co zrobić najpierw, kroki dla każdego sposobu instalacji, co celowo zostaje i jak usunąć wszystko. Dane i sieć podają teraz wpis w menu i ikonę, które dodaje instalacja AppImage jednym poleceniem.
- Liczby tokenów na stronach skilli są wygenerowane ponownie z agent-skills 0.4.0.

### Dokumentacja, 8 grudnia: brama MCP i skribly-mcp login

- Nowe strony [Brama MCP Skribly](/pl/core/mcp-gateway/) i [Logowanie przez skribly-mcp login](/pl/core/mcp-login/), oznaczone **W następnym wydaniu**: czym jest brama pod `mcp.skribly.pl`, narzędzia Skribly Tracker, Skribly ID i newslettera za nią (nigdy adres e-mail), jak `skribly-mcp login` Cię loguje i gdzie zapisuje logowanie, `SKRIBLY_ORG`, `--local-only`, linia bramy w doctorze, `logout` i kody błędów.
- [Jak łączą się aplikacje](/pl/core/connecting/) wymienia bramę.

### Dokumentacja, 8 grudnia: proponowane podsumowanie zgłoszenia

- [Przewodnik po REST API](/pl/tracker/rest-api/#proponowane-podsumowanie) opisuje `GET /issues/{key}/summary` i narzędzie MCP `issues.summarise-issue`, oznaczone **W następnym wydaniu**: krótkie podsumowanie i otwarte pytania zgłoszenia, napisane przez własny model organizacji i nigdy nie zapisywane. [Dokumentacja API](/tracker/api/) wymienia nową operację.

### Dokumentacja, 8 grudnia: przewodnik po rozbudowie agenta

- [Przewodnik: rozbuduj agenta](/pl/agent/extend/guide/) jest nowy: droga od życzenia do włączonej wtyczki, jak napisać dobre życzenie, do czego wtyczka ma dostęp i co zrobić, gdy coś pójdzie nie tak, z trzema przykładami krok po kroku, które zostają na Twoim komputerze: [statystyki szkicu](/pl/agent/extend/word-count/), [lokalne podsumowanie notatek](/pl/agent/extend/local-summary/) przez Ollamę i [puls projektu](/pl/agent/extend/project-pulse/) przez git.
- [Rozbuduj agenta](/pl/agent/extend/#profile-rozszerzeń) opisuje profile rozszerzeń, oznaczone **W następnym wydaniu**.
- `/llms.txt` ma zestaw o rozbudowie agenta i link do pakietu wiedzy o sobie Skribly Agent.

### Dokumentacja, 8 grudnia: co wejdzie do następnego wydania Agenta

- Strony Skribly Agent oznaczają to, czego nie ma jeszcze w 1.2.0, napisem **W następnym wydaniu**: całą stronę [Narzędzia czatu](/pl/agent/chat-tools/), limity abonamentu w górnym pasku w [Ustawieniach](/pl/agent/settings/#limity-abonamentu-w-górnym-pasku), FAQ, Wszystkie funkcje, Dane i sieć oraz Rozwiązywanie problemów, szkice pull requestów, recenzję jednym krokiem i trasę recenzji w [Zmianach](/pl/agent/changes/), `.skribly/actions.json` z repozytorium w [Worktree](/pl/agent/worktrees/) oraz piaskownicę systemu i zakaz instalowania pakietów w [Rozszerz agenta](/pl/agent/extend/), która mówi też, co robi zamiast tego 1.2.0.
- [Architektura ekosystemu](/pl/overview/architecture/) opisuje narzędzia MCP Trackera tak, jak działają w jego edycji Node: odczyty i trzy zapisy, które najpierw proszą o potwierdzenie.
- Stopka i przełącznik produktów przedstawiają Skribly jako otwarty ekosystem AI, prywatny i niekomercyjny, ze statusem każdej części.

### Dokumentacja, 8 grudnia: lokalne modele

- [Lokalny model w aplikacji Skribly](/pl/core/local-models/) to nowy przewodnik: instalacja Ollamy, LM Studio albo serwera llama.cpp, samodzielne pobranie modelu, zmienne `AI_*` i flaga `ai.enabled`, wywołania `chat`, `stream` i `structured` ze slice'a, testy z fałszywym dostawcą oraz co znaczy „domyślnie lokalnie” dla adresów, zdalnych hostów i logów. [Pakiety Core](/pl/core/) wymieniają punkt wejścia `server/ai`.

### Dokumentacja, 7 grudnia: edycja Node Trackera

- [Skribly Tracker](/pl/tracker/) opisuje edycję Node jako kod na `main` i `develop`, jej pasek boczny ze Startem, Treścią i Ustawieniami, paletę poleceń pod <kbd>Ctrl</kbd>+<kbd>K</kbd>, preferencje i konta demo jej dwóch organizacji.
- [Przewodnik po REST API](/pl/tracker/rest-api/) wymienia każdy endpoint edycji Node, w tym projekty, statusy, etykiety, osoby, twoje tokeny, przesunięcia na tablicy, obserwowanie i historię zgłoszenia, wyjaśnia błędy `application/problem+json`, limity rozmiaru treści i `Idempotency-Key` oraz podaje narzędzia MCP pod `/mcp`.
- [Webhooki](/pl/tracker/webhooks/) opisują zmianę webhooka, testowe dostarczenie `ping`, dziennik dostarczeń i odrzucanie adresów wewnętrznych oraz mówią, że ponawiana jest tylko próba bez odpowiedzi.
- [Pakiety Core](/pl/core/) wymieniają punkty wejścia `server/jobs` i `openapi/tracker.v1.json` oraz spakowaną kopię, którą instaluje Tracker, a [UI](/pl/ui/) dodaje do komponentów `SidebarRail`, `RichText`, `Lightbox` i skrzynkę odbiorczą.

### Dokumentacja, 7 grudnia: katalog skilli, wtyczki i zgodność

- [Katalog skilli](/pl/skills/catalog/) ma wiersz dla każdego z 57 skilli: sekcja 0.4.0 wymienia wszystkie osiemnaście skilli z tego wydania (było jedenaście), a `standard`, `slice`, `seed` i `newsletter` mają swoje wiersze.
- [Instalacja](/pl/skills/install/), [Aktualizacje](/pl/skills/updates/) i [agent-skills 0.4](/pl/releases/agent-skills-0-4/) wymieniają wtyczki Cursora i Antigravity.
- [Zgodność](/pl/reference/compatibility/) podaje Skribly Agent 1.1.0 jako najstarszy Agent, który działa z pociągami wydań 0.3 i 0.4.

### Dokumentacja, 6 grudnia: ustawienia, CLI, rozwiązywanie problemów i FAQ Agenta

- [Ustawienia](/pl/agent/settings/) mają sekcję dla każdej grupy, teraz także Prywatność i sieć, Język i tłumaczenie, Import i eksport, opcje budowy w Rozszerzeniach i dostawcę OpenCode w strażniku poleceń.
- [Polecenie skribly](/pl/agent/cli/) wyjaśnia tryb bez interfejsu, składnię flag, `SKRIBLY_TERMINAL` i `skribly` w każdym panelu.
- [Rozwiązywanie problemów](/pl/agent/troubleshooting/) wyjaśnia ostrzeżenia przy pierwszym starcie (kwarantanna i Mark of the Web), komunikaty instalatorów jednym poleceniem, zatrzymaną budowę wtyczki, wtyczkę wyłączoną po aktualizacji, gdzie są folder danych i logi oraz jak zresetować aplikację.
- [FAQ](/pl/agent/faq/) odpowiada o telemetrii, pracy bez internetu, miejscu kluczy, agent-skills, licencji i o tym, kto tworzy Skribly.
- Opis serwisu, [FAQ](/pl/faq/), [Pierwsze kroki](/pl/getting-started/), [Architektura](/pl/overview/architecture/) i strony agent-skills mówią o piętnastu agentach, tylu, ilu obsługuje agent-skills 0.4.0, a [Instalacja](/pl/skills/install/) wymienia każdy `--target`.

### Dokumentacja, 5 grudnia: agent-skills 0.4.0

- Nowa strona [agent-skills 0.4](/pl/releases/agent-skills-0-4/), pierwsze publiczne wydanie, w sekcji Projekt.
- Strony agent-skills opisują wydane 0.4.0: zniknęły uwagi „w przygotowaniu”, każda strona skilla podaje 0.4.0, [Obsługiwani agenci](/pl/skills/agents/) wymieniają wszystkich 15 agentów, [Instalacja](/pl/skills/install/) pokazuje instalację bez klonowania i wtyczki, a [Aktualizacje](/pl/skills/updates/) opisują `agent-skills update`.
- [Wszystkie reguły](/pl/skills/all-rules/) wymieniają 122 reguły w 35 technologiach, z Astro, Hono, Drizzle ORM, pg-boss, Electronem i PostgreSQL.
- [Zgodność](/pl/reference/compatibility/) pokazuje pociąg wydań 0.4.

### Skribly Agent 1.2.0, 5 grudnia

- Zbuduj rozszerzenie, opisując je: w Rozbuduj agenta **Opisz nowe rozszerzenie**, wybierz Claude Code albo Codex, sprawdź limit czasu i budżet, a Twój agent zbuduje wtyczkę w jej folderze pod strażnikiem aplikacji. Zobacz [Agent 1.2](/pl/releases/agent-1-2/).
- Strażnik trzyma edycje agenta w folderze wtyczki, a agent pyta Cię, zanim uruchomi własny kod wtyczki albo instalację, panel obok terminala pokazuje pozostały czas, koszt sesji i zapisane kroki, a aplikacja zatrzymuje agenta po limicie czasu albo budżetu. Zobacz [Zbuduj z życzenia](/pl/agent/extend/#zbuduj-z-życzenia).
- Każdy skończony krok jest zapisywany w historii wtyczki, a na końcu otwiera się strona przeglądu; nic nie zostaje włączone samo. **Zmień to rozszerzenie** przechodzi tę samą drogę z kolejnym życzeniem.
- Wtyczki przetrwają aktualizacje aplikacji: wtyczka zbudowana dla innej wersji API wtyczek jest wyłączana z podanym powodem, a Twój agent może ją zaktualizować, wbudowany element wygrywa z elementem wtyczki o tym samym identyfikatorze, a uprawnienia, historia i włączone wtyczki zostają. Zobacz [Po aktualizacji aplikacji](/pl/agent/extend/#po-aktualizacji-aplikacji).
- Instalacja jednym poleceniem, przez Homebrew albo przez Scoop, bez ostrzeżenia przy pierwszym uruchomieniu. Zobacz [Instalacja](/pl/agent/install/#jedno-polecenie).

### Skribly Agent 1.1.0, 5 grudnia

- Skribly Agent jest publiczny: kod jest na [github.com/skribly/agent](https://github.com/skribly/agent) na licencji MIT, instalatory są w jego GitHub Releases, a aplikacja aktualizuje się stamtąd bez tokenu. Zobacz [Skribly Agent 1.1](/pl/releases/agent-1-1/).
- Wtyczki z własnym kodem, każda przeglądana przed uruchomieniem, z uprawnieniami zaznaczanymi pojedynczo, historią z przywracaniem i piaskownicą. Zobacz [Rozbuduj agenta](/pl/agent/extend/).
- Podpowiedzi promptów podczas pisania, skille otwartego projektu z przełącznikiem na projekt i jedna lista „Czeka na Ciebie” dla agentów i zadań. Zobacz [Skrzynka uwagi](/pl/agent/inbox/).
- Ustawienia wszystkiego, co było zapisane w kodzie, oraz **Wydania testowe (beta)** w Ustawienia → Aktualizacje, domyślnie wyłączone. Zobacz [Aktualizacje](/pl/agent/updates/).
- Jeśli masz 1.0.x, zainstaluj 1.1.0 raz ręcznie; kolejne wersje przyjdą same.

### agent-skills 0.4.0, 5 grudnia

- agent-skills jest publiczne: zainstaluj je przez `npx github:skribly/agent-skills install --target all`, bez klonowania, konta i pakietu npm, albo jako wtyczkę Claude Code, Codexa lub Gemini CLI. Zobacz [agent-skills 0.4](/pl/releases/agent-skills-0-4/).
- `agent-skills update` przenosi klon na najnowszy tag wydania i odświeża każdą instalację. Zobacz [Aktualizacje](/pl/skills/updates/).
- Osiemnaście nowych skilli, razem 57, wśród nich `plan`, `spec`, `verify`, `merge`, `framework-guide` i `upgrade`. Zobacz [Wszystkie skille](/pl/skills/skill/).
- 15 agentów zamiast 7: dochodzą Antigravity CLI, Kiro, Junie, Augment, Cline, Continue, Trae i Zed. Zobacz [Obsługiwani agenci](/pl/skills/agents/).
- `agent-skills init` przygotowuje projekt ze skillami pasującymi do jego stosu, a słownik reguł wypisuje typowe błędy każdej technologii ze źródłami. Zobacz [Dopasuj skille do projektu](/pl/skills/train/) i [Słownik reguł](/pl/skills/rules/).
- Strażnik usuwania i strażnik testów pytają Cię, zanim agent usunie pliki albo osłabi test, a każdy skill z innego źródła jest skanowany przed instalacją. Zobacz [Narzędzia dla agentów](/pl/skills/tooling/).
- `doctor` wyjaśnia każdy problem prostymi słowami razem z poprawką, a wiersz poleceń mówi po polsku z `--lang pl`.

### Dokumentacja, 4 grudnia: wtyczki i reszta przewodnika po Agencie

- Nowa strona [Rozbuduj agenta](/pl/agent/extend/): wtyczki z własnym kodem, strona przeglądu, uprawnienia zaznaczane po kolei, historia z przywracaniem, testy wtyczki i limity piaskownicy. Prowadzą do niej [Rozszerzenia](/pl/agent/extensions/), [Dane i sieć](/pl/agent/data-and-network/) oraz [Wszystkie funkcje w skrócie](/pl/agent/features/).
- [Ustawienia](/pl/agent/settings/) wypisują dwadzieścia jeden sekcji, z nową **Rozszerzenia**. [Polecenie skribly](/pl/agent/cli/) zyskuje `--version` i `--base` dla `pane create`.
- [Rozwiązywanie problemów](/pl/agent/troubleshooting/) i [Najczęstsze pytania](/pl/agent/faq/) opisują wtyczki, zmianę przez MCP, która czeka na Ciebie, i pytania, które otwierają się dopiero, gdy wrócisz do aplikacji, bo ta nigdy nie zabiera fokusu, żeby zapytać. [Serwer MCP Skribly](/pl/agent/skribly-mcp/) mówi to samo.
- Strony przewodników po Core, Skribly Tracker, UI i agent-skills, które kończyły się bez nich, mają teraz na końcu linki **Czytaj dalej**, jak pozostałe.

### Dokumentacja, 3 grudnia: strony Agenta idą za aplikacją

- Każda strona Skribly Agent została sprawdzona z aplikacją. Widoki otwiera się teraz z czterech sekcji paska bocznego (Start, Treść, Wgląd, Ustawienia) zamiast z dawnego paska aktywności.
- [Ustawienia](/pl/agent/settings/) wypisują wszystkie dwadzieścia sekcji, z nowymi **Układ i skróty**, **Język i tłumaczenie**, **Eksperymentalne** i **O aplikacji i autorzy**, oraz nowe opcje Wyglądu, Agentów, Projektów, Sesji, powiadomień, strażnika poleceń i Aktualizacji.
- [Języki](/pl/agent/languages/) opisują dwanaście wbudowanych języków i **Przetłumacz Agenta**. [Agenci i sesje](/pl/agent/sessions/) zyskują tryby uprawnień, kolejkę czatu, cele, rozwidlenia, cofanie i nowy pasek sesji.
- Nowe sekcje: karta regresji wizualnej w [Audytach](/pl/agent/audits/#regresja-wizualna), strona przeglądu w [Uwagach przeglądu](/pl/agent/review/), panel pull requestów w [Zmianach i commitach](/pl/agent/changes/), etapy i szkice zadań w [Zadaniach](/pl/agent/tasks/), wznawianie, pytania i harmonogram w [Potokach](/pl/agent/pipelines/) oraz skille w tym projekcie w [Skillach](/pl/agent/skills/). [Polecenie skribly](/pl/agent/cli/) i [serwer MCP](/pl/agent/skribly-mcp/) zyskują `visual check`, `skribly_machine_load`, zdarzenia i zasoby.

## Listopad 2026

### Dokumentacja, 20 listopada: czytelniejsze strony skilli i siedmiu agentów

- Strony skilli podają osobnym zdaniem, do czego skill nie służy, więc przypadki takie jak „a Playwright spec” nie trafiają już na listę próśb, które go wywołują. Nowe skille `framework-guide` i `upgrade` mają swoje strony, oznaczone jako część następnego wydania.
- [Wszystkie reguły](/pl/skills/all-rules/) pokazuje identyfikator każdej reguły jako tekst; źródło każdej reguły zachowuje link.
- Strona główna, FAQ i strona instalacji mówią o siedmiu agentach, tylu, ilu obsługuje wydany agent-skills 0.3.0.

### Dokumentacja, 20 listopada: każda reguła na jednej stronie

- [Wszystkie reguły](/pl/skills/all-rules/) wymienia 98 reguł słownika reguł agent-skills według technologii, z wagą, wersjami, informacją, czy jest sprawdzenie wierszy, i publicznym źródłem każdej. Strona powstaje z plików reguł, więc mówi to samo co one.

### Dokumentacja, 20 listopada: nowe skille przepływu pracy w katalogu

- [Katalog skilli](/pl/skills/catalog/) wymienia jedenaście skilli przepływu pracy, które wejdą do następnego wydania, od `plan` i `verify` po `writing` i `tracker-write`, każdy z linkiem do własnej strony.
- Strony skilli i tabela [kosztu w tokenach](/pl/skills/token-cost/) odpowiadają najnowszemu brzmieniu skilli.

### Dokumentacja, 20 listopada: słownik reguł i kolejne polecenia agent-skills

- Nowa strona [Słownik reguł](/pl/skills/rules/) opisuje `agent-skills rules` i `rules --check`: reguły każdej technologii z wagą i publicznym źródłem oraz sprawdzenia wierszy, które zgłaszają `plik:wiersz`, regułę i jej źródło.
- [Narzędzia dla agentów](/pl/skills/tooling/) opisują `init --mcp` (oficjalny serwer MCP każdego frameworka), nocny raport, preset Dependabota i skill `/upgrade` dla nowych wersji głównych. Wszystkie wejdą do następnego wydania.
- Strona główna i katalog skilli zostają przy wydanych 39 skillach i siedmiu agentach, faktach agent-skills 0.3.0.

### Dokumentacja, 19 listopada: strona zgodności

- Nowa strona [Zgodność](/pl/reference/compatibility/): każdy pociąg wydań, od najnowszego, z wersjami `@skribly/core`, `@skribly/ui` i agent-skills, najstarszymi Skribly Agent i Skribly Tracker, które z nim działają, wersjami Node.js, Astro, React i Next.js, na których go przetestowano, oraz linkiem do opisu pociągu.

### Dokumentacja, 19 listopada: każdy skill na osobnej stronie

- Każdy z 55 skilli agent-skills ma własną stronę w [Wszystkie skille](/pl/skills/skill/): co robi, kiedy go używać, jak go wywołać w każdym agencie, jego skrypty, stosy, do których pasuje, i koszt w tokenach. Strony powstają z pliku `SKILL.md` każdego skilla, więc mówią to samo co on; 16 skilli, które nie są jeszcze wydane, jest oznaczonych jako „następne”.
- Nowe strony opisują wersję w przygotowaniu: [Jak to działa](/pl/skills/how-it-works/) (potok, bramki, profil projektu i lekcje z zakresem), [Dopasuj skille do projektu](/pl/skills/train/), [Aktualizacje](/pl/skills/updates/), [Narzędzia dla agentów](/pl/skills/tooling/) i [Koszt w tokenach](/pl/skills/token-cost/). Wydaną wersją wciąż jest agent-skills 0.3.0 z 39 skillami.

### Dokumentacja, 17 listopada: Core 0.3.0 i aktualizacja kitu

- Strony Core (przegląd, zdarzenia i architektura) podają aktualną wersję, 0.3.0.
- Każdy link „Skribly Agent” we wspólnych menu i stopkach prowadzi teraz na [agent.skribly.pl](https://agent.skribly.pl/), własną stronę Agenta.
- Małe etykiety (rozmiar `text-label` kitu) mają 12 px zamiast 11 px, więc lepiej się je czyta.

### Dokumentacja, 15 listopada: przewodnik użytkownika Skribly Agent

- Sekcja Skribly Agent jest teraz pełnym przewodnikiem użytkownika w ośmiu grupach: pierwsze kroki, agenci i przestrzenie robocze, kod i zmiany, plan i zadania, jakość i zużycie, skille i integracje, ustawienia i wygląd oraz opisy pomocnicze. Każda strona ma angielski odpowiednik i, gdzie istnieje ekran, zrzut z tekstem alternatywnym.
- Nowe strony obejmują instalację i pierwsze uruchomienie, przestrzenie robocze, sesje i terminale, edytor, zmiany, notatki z przeglądu, historię i worktree, zadania, plan, potoki, audyty, zużycie tokenów, zasoby, skille, rozszerzenia, wtyczki, serwery MCP, przeglądarkę, Docker, dokumenty, import i eksport, motywy, dostępność, języki, skróty klawiszowe, dane i sieć, aktualizacje, każdą sekcję Ustawień z wartościami domyślnymi, [polecenie skribly](/pl/agent/cli/), [serwer MCP agenta](/pl/agent/skribly-mcp/), [rozwiązywanie problemów](/pl/agent/troubleshooting/) i [FAQ](/pl/agent/faq/).

### Dokumentacja, 14 listopada: strony przeniesione ze skribly.pl

- Przenosiny są zakończone: przewodniki po Skribly Agent, Skribly Tracker i agent-skills są teraz tylko w tej dokumentacji. Strona [Instalacja](/pl/skills/install/) agent-skills dostała kroki połączenia trackera, a [przegląd](/pl/skills/) odsyła do zmierzonych oszczędności tokenów.

- Cztery nowe strony w sekcji Skribly Agent: [Polecenie skribly](/pl/agent/cli/), [Reguły audytów](/pl/agent/audit-rules/), [Oszczędzanie tokenów](/pl/agent/token-saving/) oraz [Dane i sieć](/pl/agent/data-and-network/).
- [Skróty klawiszowe](/pl/agent/shortcuts/) wymieniają teraz podgląd agentów, przejście do następnego czekającego agenta, przejście do linii, zamknięcie karty i dolny terminal. [Skribly Tracker](/pl/tracker/) i [przewodnik po REST API](/pl/tracker/rest-api/) dostały kroki łączenia pozostałych narzędzi i krótką sekcję o uwierzytelnianiu.

### agent-skills 0.3.0, 14 listopada

- Każdy skill trzyma się wspólnego formatu [Agent Skills](https://agentskills.io/specification), z licencją i wymaganiami, a oficjalny walidator sprawdza każdy z nich.
- Każdy agent widzi każdy skill raz; Windsurf instaluje się jako Devin Desktop.
- Skille nie uruchamiają programów z folderu projektu, więc są bezpieczniejsze na Windowsie.
- Wydania powstają tylko z tagów wersji, w tym samym pociągu wydań co Core.

### Dokumentacja, 11 listopada: wyszukiwarka na stronie głównej

- Na stronie głównej jest teraz pole wyszukiwania, które podpowiada strony w trakcie pisania, narzędzia jako zakładki, polecenie szybkiego startu z przyciskiem Kopiuj i najnowsze wpisy tej listy.
- Bez JavaScriptu formularz wyszukiwania otwiera stronę Wszystkie strony (`/pl/all-pages/`), czyli każdą stronę dokumentacji ułożoną jak w menu bocznym. Zapytanie zostaje na tej stronie.
- Strona Autorzy ma nagłówek nad kartami autorów.

### Dokumentacja, 11 listopada: jeden układ strony

- Każda strona zaczyna się teraz tak samo jak na skribly.pl i ui.skribly.pl: ścieżka nawigacji, potem tytuł strony z jednozdaniowym podsumowaniem pod nim, potem treść.

### Dokumentacja, 11 listopada: licencje i przełącznik języka

- Stopka każdej strony prowadzi teraz do strony Licencje, z listą pakietów i czcionek używanych przez serwis wraz z ich licencjami: `/licenses/` po angielsku i `/pl/licencje/` po polsku.
- Przełącznik języka jest teraz w nagłówku każdej strony, która istnieje w obu językach, a na wąskich ekranach także na liście stron. Zaznacza bieżący język i prowadzi do tej samej strony w drugim.
- Krótkie nagrania na polskich stronach pokazują teraz polski interfejs i mają polskie napisy.

### Dokumentacja, 11 listopada: aktualne liczby

- Strony przeglądowe, strony o skillach, strona instalacji i FAQ zgadzają się teraz z wydanymi wersjami: 35 skilli, ośmiu agentów, agent-skills 0.2.14. Katalog opisuje sześć nowych skilli, a strona Obsługiwani agenci opisuje Devina i pliki generowane przez `agent-skills agent-files`.
- Data wydania Skribly Agent 1.0.37 na jego stronie przeglądowej to teraz 6 listopada.
- Ta lista zyskała wydania Skribly Agent od 1.0.33 do 1.0.37 oraz agent-skills 0.2.11, których w niej brakowało.

### Dokumentacja, 11 listopada: wersja polska

- Każda strona dokumentacji jest teraz dostępna także po polsku pod adresem `/pl/`. Język wybierasz w nagłówku; nagłówek, stopka, wyszukiwanie i panel dostępności podążają za nim, a każda strona wskazuje swój odpowiednik wyszukiwarkom.

### agent-skills 0.2.13 i 0.2.14, 11 listopada

- Sześć nowych skilli, razem 35: `adr`, `plan-step`, `run-step`, `release`, `docs-sync` i `design-review`. Zobacz [Katalog skilli](/pl/skills/catalog/).
- Nowe polecenie `agent-skills agent-files`: generuje z `AGENTS.md` repozytorium pliki `CLAUDE.md`, `GEMINI.md`, regułę Cursora, instrukcje Copilota, foldery skilli projektu i `.mcp.json` tylko do odczytu, nigdy nie zastępuje pliku, którego nie zapisało, chyba że wymusisz, a `--check` kończy się błędem, gdy czegoś brakuje lub jest nieaktualne. `agent-skills doctor` pokazuje teraz, czy każdy agent jest skonfigurowany dla repozytorium. Zobacz [Pliki instrukcji projektu](/pl/skills/agents/#pliki-instrukcji-projektu).
- Nowy cel `devin`: Devin jest ósmym obsługiwanym agentem. Czyta wspólny folder `.agents/skills` i `AGENTS.md`. Zobacz [Obsługiwani agenci](/pl/skills/agents/).
- Ukończone zadania znikają z TODO: `run-step` ma sprawdzenie `tidy`, a `docs-sync` sprawdza tę samą regułę.
- `agent-files` zapisuje, tworzy kopie zapasowe i usuwa tylko wewnątrz repozytorium i obsługuje tylko dowiązania symboliczne, które prowadzą do wnętrza repozytorium.

### Dokumentacja, 8 listopada: jeden wygląd z pozostałymi witrynami

- Witryna korzysta teraz z site kitu `@skribly/ui`: ten sam nagłówek z przełącznikiem produktów Skribly, przełącznik motywu, panel dostępności, wyszukiwanie, stopka, ścieżka nawigacji (breadcrumbs) i strona 404 co na pozostałych witrynach Skribly.
- Motyw i ustawienia dostępności obowiązują na każdej witrynie Skribly. **Auto** nazywa się teraz **Jak w systemie**.
- Wyszukiwanie otwiera się skrótem <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd> lub <kbd>/</kbd> w tym samym oknie co na pozostałych witrynach.
- Strony zmieniają się przez view transition, a strona główna wymienia narzędzia z ich logo. Wszystkie animacje zatrzymują się przy ograniczeniu ruchu.
- Strona [UI](/pl/ui/) prowadzi do galerii komponentów na żywo, [ui.skribly.pl](https://ui.skribly.pl).

### Dokumentacja, 8 listopada

- docs.skribly.pl rusza z przewodnikami dla każdego narzędzia, dokumentacją REST API wygenerowaną z opisu OpenAPI, wyszukiwaniem, `llms.txt` oraz motywami jasnym, ciemnym i wysokiego kontrastu.

### agent-skills 0.2.11, 8 listopada

- Skill `project` zachowuje odwołanie `$schema`, które ustawisz ręcznie w `.skribly/project.json`.

### agent-skills 0.2.10, 8 listopada

- Nowy skill `project` i `agent-skills project`: stos, polecenia i konwencje commitów są wykrywane do `.skribly/project.json`, a wartości ustawione ręcznie nigdy nie są nadpisywane. Instalacje w zakresie projektu też je wykrywają.
- Nowy skill `learn`: potwierdzone lekcje o projekcie trafiają do `.skribly/lessons.md` po Twoim „ok”, razem 29 skilli.
- Każdy skill najpierw czyta profil projektu i lekcje.
- `agent-skills tasks event` wypisuje zdarzenie `skills.task.completed` zadania. Zobacz [Katalog skilli](/pl/skills/catalog/).

### Skribly Agent 1.0.37, 6 listopada

Wersje od 1.0.33 do 1.0.37 wyszły tego samego wieczoru.

- Podgląd na żywo wszystkich agentów, zerknięcie do sesji i przejście do agentów, którzy czekają na Ciebie.
- Czaty wracają po ponownym uruchomieniu.
- Panel po prawej z narzędziami sesji oraz klonowanie projektu z linku. Zobacz [Panel agenta](/pl/agent/terminals/#panel-agenta).
- Ikony zasobnika są teraz dołączane do instalatorów.

### Skribly Agent 1.0.32, 6 listopada

- Nowa sekcja **Dostępność** w Ustawieniach: rozmiar tekstu interfejsu, wysoki kontrast, ograniczenie ruchu, podkreślanie linków, wyraźny wskaźnik fokusu i reset. Zobacz [Dostępność w Skribly Agent](/pl/agent/accessibility/).

### Skribly Tracker 0.1.20, 6 listopada

- Każda strona dostaje panel dostępności (rozmiar tekstu, kontrast, czcionki i ruch).

### Skribly Agent 1.0.30, 5 listopada

- Aplikacja dostaje nazwę Skribly Agent. Istniejące instalacje zachowują ustawienia, tokeny, sesje i logowania.
- Cały tekst interfejsu jest zaktualizowany po polsku i angielsku.

### Skribly Tracker 0.1.16, 5 listopada

- Interfejs i logo przyjmują nazwę Skribly.
- Webhooki wysyłają nagłówki `X-Skribly` obok starszych, więc dotychczasowe odbiorniki nadal działają.

### agent-skills 0.2.5, 4 listopada

- Identyfikator trackera to teraz `skribly`, ze zmiennymi `SKRIBLY_TRACKER_URL` i `SKRIBLY_TRACKER_TOKEN`. Starsze nazwy i poświadczenia nadal działają.

## Październik 2026

### Skribly Agent 1.0.27, 29 października

- Skribly Tracker staje się domyślnym trackerem.

### Skribly Agent 1.0.26, 29 października

- Nowe ikony w zasobniku i w oknie, z własnym kolorem akcentu aplikacji.

### Skribly Agent 1.0.23, 29 października

- Interfejs można przetłumaczyć na dowolny język online i dalej działa offline.
- Zaloguj się do GitHub, GitLab, Bitbucket, Gitea lub Azure DevOps, aby zobaczyć prawdziwą aktywność commitów.
- Można zmieniać rozmiar węzłów potoków i je rozwijać.
- Instalacje pokazują pasek postępu, upływający czas i ostatnią linię wyjścia.

### Skribly Agent 1.0.19, 29 października

- Monitorowanie Dockera, instalacje jednym kliknięciem, integracje z Cursorem i z pull requestami GitHub oraz wprowadzenie dla nowych użytkowników (onboarding).
- Można zmieniać rozmiar bocznego panelu Kod.

### Skribly Agent 1.0.15, 29 października

- Niepodpisane instalatory macOS aktualizują się na miejscu.

### Skribly Agent 1.0.7, 29 października

- Spakowana aplikacja uruchamia się poprawnie.
- Menu Claude Code przy pierwszym uruchomieniu są wykrywane jako czekanie na decyzję.

### Skribly Agent 1.0.4, 29 października

- Pierwsze wydanie: pulpit, agenci, zadania, kod i git, potoki, skille i audyty.
- Obszary robocze, karty i podzielone panele, ze stanami agentów odczytywanymi z ekranu.
- Przywracanie sesji, API sterowania i wiersz poleceń z MCP.
- Zadania z trackera obsługiwane z aplikacji: komentarze, status, przypisanie, tworzenie, rejestrowanie czasu i wyszukiwanie.
- Przeglądarka z osobnym profilem dla każdego agenta, wtyczki Claude i serwery MCP.
- Własni agenci, maszyny SSH, worktree, ustawienia wyglądu i pomoc.

### Skribly Tracker 0.1.9, 29 października

- REST API v1 ma dokumentację z przykładami curl i opis OpenAPI 3.1.

### Skribly Tracker 0.1.8, 29 października

- Tracker dostaje logo rodziny i błękitny akcent.

### Skribly Tracker 0.1.7, 29 października

- Testy obejmują API, uprawnienia i ścieżki w przeglądarce.

### Skribly Tracker 0.1.5, 29 października

- Tracker działa w Dockerze.

### Skribly Tracker 0.1.3, 29 października

- Interfejs w przeglądarce: pulpit, tablica Kanban, lista i strony zgłoszeń.
- Demonstracyjna przestrzeń, z poleceniami do tokenów i danych przykładowych.

### Skribly Tracker 0.1.2, 29 października

- Pierwsza wersja.

### agent-skills 0.2.2, 29 października

- Skill `task` potrafi czytać Skribly Tracker.

### agent-skills 0.2.0, 29 października

- 13 nowych skilli, razem 27: wydajność, backend, API, testy end-to-end i obciążeniowe, migracje, Docker, CI, aktualizacje, refaktoryzacja, tłumaczenia i notatki do wydań.
- Nowe skrypty skracają wyniki narzędzi dla modelu: Lighthouse, pokrycie zmienionych wierszy, mapy OpenAPI, raporty Playwright, podsumowania testów obciążeniowych, lintery migracji i Dockerfile i inne.
- Nowe przewodniki: pierwsze kroki, skille, trackery, oszczędzanie tokenów i hook commitów.

### agent-skills 0.1.0, 29 października

- Pierwsze wydanie: 14 skilli i instalator w wierszu poleceń dla siedmiu agentów.
- Obsługa trackerów Redmine, Jira, GitHub, GitLab i Linear, domyślnie tylko do odczytu.
- Hook `commit-msg`, który usuwa stopki AI ze współautorami (co-author).

## Wspólne pakiety

### `@skribly/ui` 0.3.0

- Otagowany 10 grudnia 2026, dołącza do pociągu wydań 0.3; wydania 0.2 nie ma. Nowe pola panelu (`MoneyInput`, `UnitInput`, `KeyValueEditor`, `RepeaterField`, `RelationPicker`, `SortableList`, `SortableTree`, `RichText`), `DataTable` v2 z zapisanymi widokami, `SidebarRail` jako jeden pasek boczny aplikacji, zestaw ikon Skribly, `Inbox`, `SessionTimeline` i `Lightbox`. Zobacz [UI](/pl/ui/) i [Pociąg wydań 0.3](/pl/releases/train-0-3/).

### `@skribly/core` 0.3.0

- Otagowany 14 listopada 2026 jako pierwszy pociąg wydań: zestaw serwerowy, więcej kontraktów, generowane pliki JSON Schema i OpenAPI oraz wspólne presety Prettier i oxlint. Zobacz [Pociąg wydań 0.3](/pl/releases/train-0-3/).

### `@skribly/core` 0.2.0

- Tożsamość i zakresy, envelope zdarzeń CloudEvents i katalog, manifesty aplikacji i rejestr, powiadomienia, dziennik audytu, profil projektu z jego JSON Schema, podpisane zdarzenia i helpery Hono. Zobacz [Core](/pl/core/) i [Zdarzenia](/pl/core/events/).

### `@skribly/core` 0.1.0

- Pierwsza wersja: kontrakty i klient API Trackera, podpisywanie webhooków, błędy problem+json, konfiguracja środowiska, logi, tłumaczenia, tokeny projektowe i presety. Zobacz [Core](/pl/core/).

### `@skribly/ui`, pierwsza wersja

- Tokeny projektowe w trzech motywach, zwykłe klasy CSS oraz komponenty `Logo`, `Button`, `IconButton`, `TextField`, `Card`, `Badge` i `Alert`. Zobacz [UI](/pl/ui/).
- Od tego czasu, na głównej gałęzi: grupy komponentów dla motywu, akcji, formularzy, informacji zwrotnej, nakładek, nawigacji, powierzchni, danych, szkieletu aplikacji, wyszukiwania, treści, rozmowy, onboardingu, wykresów, mediów, trackera, kodu i stron uwierzytelniania.
