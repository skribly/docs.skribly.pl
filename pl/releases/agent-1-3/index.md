# Agent 1.3: kilku agentów naraz

> Skribly Agent 1.3: zobacz, który agent na Ciebie czeka, otwórz sesję we własnym oknie, uruchamiaj agentów przez ACP, śledź ich na telefonie i trzymaj wklejone klucze poza treścią czatu.

Skribly Agent 1.3 pomaga pracować z kilkoma agentami naraz i nie zgubić żadnego z nich. Zamyka też luki w bezpieczeństwie, więc warto zaktualizować.

| | |
| --- | --- |
| Wersja | 1.3.0 |
| Data wydania | 27 grudnia 2026 r. |
| Wcześniej | 1.2.0 |
| Systemy | macOS 12 lub nowszy (Apple silicon i Intel), Windows 10 i 11 (x64 i ARM64), Linux x64 |
| Pobieranie | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licencja | MIT |

## Dodane

- **Wiesz, kto na Ciebie czeka.** Stan Claude Code, Codex, Gemini CLI i Cursora może pochodzić z hooków samego agenta zamiast z ekranu; zobacz [Stan agentów z hooków](/pl/agent/agent-state-hooks/). Skończoną sesję można oznaczyć jako załatwioną, sesje z różnych projektów połączyć w nazwaną grupę, a `Ctrl+Tab` w widoku Agenci przełącza między ostatnio używanymi sesjami.
- **Sesja we własnym oknie**, z terminalem, zmienionymi plikami i różnicami w każdym z nich.
- **Agenci przez ACP.** Okno **Nowa sesja** wypisuje agentów z rejestru Agent Client Protocol i uruchamia wybranego w panelu, z przebiegiem rozmowy, planem i zgodami. Zobacz [Agenci przez ACP](/pl/agent/acp-agents/).
- **Wygodniejszy czat.** Możesz ukryć pracę agenta, szukać w rozmowie, otworzyć czat poboczny, zacząć czat bez projektu, wspomnieć sesję, pull request lub model, dołączyć zrzut okna i wrócić do dawnej sesji jako czatu. Model na tym komputerze, na przykład lokalna Ollama, może nadawać czatom krótkie tytuły. Zobacz [Narzędzia czatu](/pl/agent/chat-tools/).
- **Wklejony klucz zmienia się w znacznik.** Klucz API o znanej postaci, wklejony albo zacytowany do czatu, zmienia się w znacznik, a agent dostaje go jako zmienną środowiskową, nie w treści. Aplikacja pyta też, zanim tekst z takim kluczem trafi do agenta z widoku Kod, z Twoich uwag z recenzji albo z planu. Tego, co wpisujesz w terminalu, nie sprawdza.
- **Prywatne dane ukryte na czas udostępniania ekranu.** Przełącznik zasłania w oknie klucze, tokeny, adresy e-mail, nazwy kont i kody logowania, także w terminalach. Zobacz [Ukryj dane prywatne](/pl/agent/screen-sharing/).
- **Od sesji do pull requesta.** Przycisk z rakietą proponuje opis commita, a potem w jednym potwierdzonym kroku robi commit i push oraz otwiera pull request albo merge request. Pull request może zacząć jako szkic, a agent tylko do odczytu może napisać trasę recenzji. Zobacz [Wyślij sesję do recenzji jednym krokiem](/pl/agent/changes/#wyślij-sesję-do-recenzji-jednym-krokiem).
- **Podgląd w telefonie.** Widok w sieci lokalnej pokazuje czaty i terminale. Jest domyślnie wyłączony i wyłącza się po każdym ponownym starcie. Link dla gościa pokazuje tylko jeden wątek czatu, a nic, co napisze gość, nie trafia do agenta, dopóki tego nie wyślesz. Zobacz [Podgląd zdalny i udostępnianie gościowi](/pl/agent/remote-view/).
- **Limity.** Limity abonamentu Claude Code i Codex są w górnym pasku, a sesja może ruszyć dalej po odnowieniu limitu. Zobacz [Limity abonamentu](/pl/agent/settings/#limity-abonamentu-w-górnym-pasku).
- **Skribly Tracker.** Aplikacja może raportować sesje agentów, wysyłać zapis pracy i przyjmować [odpowiedzi ze strony zgłoszenia](/pl/agent/tasks/#odpowiedzi-ze-strony-zgłoszenia). Każda z tych rzeczy ma przełącznik w projekcie i na początku jest wyłączona. [Linki z Trackera](/pl/agent/open-links/) otwierają zgłoszenie w aplikacji.
- **Każdy plik zadania zna projekt.** `TASK.md` zawiera polecenia i konwencje z [profilu projektu](/pl/agent/skills/#profil-projektu) oraz kopię `AGENTS.md` dla agenta, który sam nie czyta tego pliku.
- **Rozszerzenia.** Zapisz swoje wtyczki jako profil i przenieś je na inny komputer albo zmień samego Agenta w osobnej wersji deweloperskiej dzięki [Głębszym zmianom](/pl/agent/extend/fork/).

## Zmienione

- **Wtyczki nie instalują już pakietów npm.** Wtyczka, która deklaruje zależności albo ma folder `node_modules`, jest odrzucana na stronie przeglądu. Kod, którego wtyczka potrzebuje, skopiuj do jej folderu. Zobacz [Rozbuduj agenta](/pl/agent/extend/).
- **Dopasuj zainstalowane do projektu** zniknęło z widoku Skille. Zastępuje je profil projektu, a pliki skilli zostają takie, jakie zostały zainstalowane.
- Długie czaty są szybsze: pisana na bieżąco odpowiedź odświeża tylko własny wiersz.

## Bezpieczeństwo

- **Kod wtyczek działa w piaskownicy systemu operacyjnego, bez sieci**, na macOS, a na Linuksie z programem bubblewrap. Windows nie ma jeszcze takiej piaskownicy, podobnie Linux bez bubblewrap: tam aplikacja najpierw pyta i to mówi, a dozwolone uruchomienie ma Twoje uprawnienia. Zobacz [Piaskownica wokół uruchomień testów](/pl/agent/extend/#piaskownica-wokół-uruchomień-testów).
- **Sklonowane repozytorium nie wyprowadzi już aplikacji poza projekt** przez dowiązania symboliczne.
- **W Windows treść polecenia dla agenta nie wykona się już jako polecenie cmd.exe.** Argumenty agenta, polecenia edytora albo serwera MCP, który jest plikiem wsadowym, były łączone bez cudzysłowów.
- **Tekst wpisany w trackerze nie uda sekcji `TASK.md`**: opis i komentarze są cytowane wiersz po wierszu.
- **Bez połączeń sieciowych aplikacji** zatrzymuje teraz także zdalne obrazy w oknie samej aplikacji.

## Aktualizacja

Skribly Agent 1.1.0 i nowsze same znajdą 1.3.0 i zainstalują je, gdy uruchomisz aplikację ponownie albo ją zamkniesz. Z 1.0.x zainstaluj 1.3.0 raz ręcznie ze [strony pobierania](https://agent.skribly.pl/download/) albo jednym poleceniem; każda kolejna wersja przyjdzie już sama.

Jeśli któraś z Twoich wtyczek deklaruje pakiety npm, po aktualizacji skopiuj ich kod do folderu wtyczki.

Każdą zmianę wydania wymienia [Lista zmian](/pl/changelog/).
