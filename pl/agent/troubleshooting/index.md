# Rozwiązywanie problemów

> Rozwiązania częstych problemów Skribly Agent — ostrzeżenia przy instalacji, wykrywanie agentów, trackery, budowa wtyczek, logi, folder danych i reset.

Znajdź objaw i wykonaj kroki pod nim. Jeśli nic tu nie pomaga, ostatnia sekcja mówi, co zebrać, zanim zgłosisz problem.

## Agent nie jest wykrywany

**Objaw:** w **Ustawienia → Agenci** agent ma stan „nie zainstalowano”, choć działa w Twoim terminalu.

1. Kliknij **Wykryj ponownie**; lista jest buforowana przez pięć minut.
2. Sprawdź, gdzie jest agent: `which claude` (w Windows: `where claude`). Skribly przeszukuje `PATH` Twojej powłoki logowania oraz `~/.local/bin`, `/opt/homebrew/bin` i `/usr/local/bin`.
3. Jeśli folder agenta dodajesz do `PATH` tylko w bloku dla powłok interaktywnych albo w pliku, którego powłoka logowania nie czyta, przenieś ten wpis do `~/.zprofile` lub `~/.bash_profile`.
4. Powłoka, która startuje dłużej niż pięć sekund, nie zdąży zwrócić swojego środowiska. Przyspiesz ją albo podlinkuj agenta w `~/.local/bin`.
5. W Windows Skribly nie czyta powłoki; agent musi być w systemowym `PATH`. Po instalacji przez npm uruchom Skribly ponownie.
6. Po każdej zmianie `PATH` uruchom Skribly ponownie; środowisko jest odczytywane raz, przy starcie.

## Claude Code tylko w rozszerzeniu VS Code

Skribly znajduje plik wykonywalny Claude Code w rozszerzeniach VS Code, Cursora, Windsurfa i VSCodium, w `~/.claude/local`, w `~/.local/bin` oraz, na macOS, w aplikacji Claude. Jeśli go nie znajdzie, po aktualizacji rozszerzenia otwórz edytor raz, żeby rozpakował ten plik, albo zainstaluj CLI poleceniem `npm install -g @anthropic-ai/claude-code`. Wtyczki Claude wymagają działającego `claude`.

## Terminal się nie otwiera

**Objaw:** **Nowa sesja** kończy się błędem dotyczącym `pty.node`, `node-pty` lub `posix_spawnp failed`.

- Sprawdź, czy `$SHELL` wskazuje istniejący plik. Skribly uruchamia `$SHELL` (domyślnie `/bin/zsh` na macOS i `/bin/bash` w Linuksie), a w Windows `pwsh` lub `powershell.exe`.
- **Pierwsze znaki znikają:** polecenie agenta jest wpisywane, gdy powłoka wypisze coś i potem milczy przez 300 ms, a najpóźniej 3 sekundy po starcie (15 sekund na zdalnej maszynie albo w WSL). Prompt, który pojawi się później, może je zgubić. Uruchom agenta ręcznie w panelu albo przyspiesz powłokę.

## `Ctrl+B` nie dociera do programu w terminalu

To zamierzone: `Ctrl+B` jest prefiksem paneli. Zmień prefiks w tmux albo skrót w swoim programie. Zobacz [Skróty klawiszowe](/pl/agent/shortcuts/).

## Agent pokazuje zły stan

Kliknij plakietkę stanu w panelu. Okno **Dlaczego taki stan?** pokazuje źródło, regułę i ekran. Program, który ciągle coś przerysowuje, na przykład zegar lub pasek postępu, jest pokazywany jako *pracuje*.

## Ostrzeżenie przy pierwszym otwarciu aplikacji

**Objaw:** macOS mówi, że aplikacji nie można otworzyć albo że jest uszkodzona, albo Microsoft Edge pisze, że plik „nie jest często pobierany”, albo Windows pokazuje „System Windows ochronił ten komputer”.

Skribly Agent to projekt niekomercyjny, a jego instalatory nie są podpisane ani notaryzowane. Przeglądarka oznacza każdy pobrany plik: na macOS flagą kwarantanny, rozszerzonym atrybutem o nazwie `com.apple.quarantine`, a na Windows znakiem Mark of the Web, ukrytym strumieniem `Zone.Identifier`. Gatekeeper i SmartScreen sprawdzają ten znak przy pierwszym otwarciu pliku, a niepodpisany plik dostaje ostrzeżenie. Aplikacja jest ta sama ze znakiem i bez niego.

Plik pobrany narzędziem wiersza poleceń, takim jak `curl` albo `Invoke-WebRequest`, nie ma znaku, więc instalatory jednym poleceniem, Homebrew i Scoop instalują bez ostrzeżenia. Każdy skrypt instalacyjny wybiera plik dla Twojego systemu i procesora, sprawdza jego SHA-256 z plikiem `SHA256SUMS.txt` wydania i przerywa przy każdej różnicy, zanim cokolwiek zainstaluje. Jako drugie zabezpieczenie skrypt dla macOS zdejmuje flagę kwarantanny ze skopiowanej aplikacji i sprawdza jej podpis, a skrypt dla Windows uruchamia `Unblock-File` na instalatorze. Zobacz [Instalacja](/pl/agent/install/#jedno-polecenie).

### macOS

1. Najprościej: zainstaluj przez `curl -fsSL https://agent.skribly.pl/install.sh | bash` albo `brew install --cask skribly/tap/skribly-agent`.
2. Dla pliku `.dmg` pobranego w przeglądarce otwórz aplikację raz, kliknij **Gotowe**, a potem wybierz **Ustawienia systemowe → Prywatność i ochrona → Otwórz mimo to**. W starszych wersjach macOS kliknij aplikację prawym przyciskiem i wybierz **Otwórz**.
3. Tylko w ostateczności zdejmij flagę sam:

   ```bash
   xattr -dr com.apple.quarantine "/Applications/Skribly Agent.app"
   ```

   To polecenie usuwa atrybut kwarantanny z tej jednej aplikacji i z każdego pliku w niej (`-r`), więc Gatekeeper przestaje o nią pytać. Nie podpisuje aplikacji, nie zmienia jej plików i nie wyłącza Gatekeepera dla niczego innego. Uruchamiaj je tylko dla aplikacji, której pobrany plik sprawdziłeś z `SHA256SUMS.txt`; zobacz [Sprawdź pobrany plik](/pl/agent/install/#sprawdź-pobrany-plik).

Robisz to raz. Aktualizacje, które aplikacja instaluje sama, nadal działają.

### Windows

1. Najprościej: w PowerShell `irm https://agent.skribly.pl/install.ps1 | iex` albo Scoop. Skrypt instaluje po cichu dla Twojego użytkownika, bez uprawnień administratora.
2. Dla instalatora pobranego w Edge otwórz przy pliku na liście pobranych menu z trzema kropkami i kliknij **Zachowaj**, a potem **Zachowaj mimo to**. Następnie kliknij **Więcej informacji → Uruchom mimo to** w oknie SmartScreen. Inteligentna kontrola aplikacji, włączona w części instalacji Windows 11, blokuje niepodpisane aplikacje i nie daje takiego przycisku.
3. Program antywirusowy może też spowolnić pierwsze uruchomienie terminala.

### Instalator jednym poleceniem się zatrzymuje

| Komunikat | Co zrobić |
| --- | --- |
| „SHA-256 of … is …, but SHA256SUMS.txt says …; nothing was installed” | Pobieranie zostało przerwane albo plik zmienił się po drodze. Uruchom polecenie jeszcze raz; jeśli to się powtarza, zgłoś to |
| „Skribly Agent is running from …; quit it and run the installer again” (macOS) | Zamknij aplikację i uruchom polecenie jeszcze raz. Twoje ustawienia i dane zostają |
| „the installer stopped with exit code …; is Skribly Agent running?” (Windows) | Zamknij aplikację i uruchom polecenie jeszcze raz |
| „Skribly Agent for Linux is built for x86_64 only” | Dla tego procesora nie ma jeszcze kompilacji |
| „No root and no sudo: installing the AppImage for this user” (Linux) | Tak ma być: bez sudo dostajesz AppImage w `~/.local/bin`. Z sudo możesz wybrać go sam przez `SKRIBLY_LINUX_FORMAT=appimage` |
| „AppImages need FUSE 2 (libfuse.so.2)” (Linux) | Zainstaluj `libfuse2` (`libfuse2t64` w Ubuntu 24.04, `fuse-libs` w Fedorze) albo uruchom AppImage z `--appimage-extract-and-run` |

`SKRIBLY_VERSION=1.1.0` przed poleceniem instaluje wskazane wydanie zamiast najnowszego, na przykład żeby wrócić o jedną wersję.

## Linux: AppImage i sandbox

- **Nie startuje:** `chmod +x Skribly-*.AppImage`.
- **`libfuse.so.2: cannot open`:** zainstaluj FUSE 2 (`sudo apt install libfuse2`, a w Ubuntu 24.04 `libfuse2t64`) albo uruchom `./Skribly-*.AppImage --appimage-extract-and-run`.
- **„The SUID sandbox helper binary was found, but is not configured correctly”** albo błąd dotyczący user namespaces w Ubuntu 23.10+ z AppArmor: zainstaluj pakiet `.deb` albo, jako obejście, uruchom z `--no-sandbox`, co osłabia izolację.
- **Tokeny nie przetrwają restartu:** nie ma keyringa (gnome-keyring ani KWallet), więc Skribly trzyma tokeny tylko w pamięci. Zainstaluj keyring i odblokuj go.

## Port przeglądarki jest zajęty

**Objaw:** po włączeniu **Udostępnij przeglądarkę agentom** i restarcie pasek stanu tego nie pokazuje albo agent łączy się z inną przeglądarką Chrome.

1. Sprawdź, kto używa portu: `lsof -i :9333` (macOS, Linux) lub `netstat -ano | findstr 9333` (Windows).
2. Zmień port w **Ustawienia → Przeglądarka dla agentów → Port**.
3. Uruchom Skribly ponownie i zaktualizuj adres w konfiguracji MCP agenta.

## Tracker zwraca 401 lub 403

| Tracker | Sprawdź |
| --- | --- |
| Skribly Tracker | Token ma uprawnienie `write`, jeśli zmieniasz zgłoszenia, i nie wygasł |
| Jira Cloud | Wypełniony jest adres e-mail konta, a token to token API z id.atlassian.com, a nie hasło |
| Jira Server / Data Center | Adres e-mail jest pusty, a token to Personal Access Token |
| Redmine | Administrator włączył REST API; klucz pochodzi z **My account → API access key** |
| GitHub | Token fine-grained ma dostęp Issues do właściwych repozytoriów, a organizacja go zatwierdziła |
| GitLab | Token ma zakres `read_api` i nie wygasł |
| Linear | To osobisty klucz API, a nie OAuth |

Po poprawce naciśnij ołówek przy koncie, wklej nowy token i naciśnij **Zapisz i sprawdź**. Adres GitHub Enterprise kończy się na `/api/v3`.

„Not found (HTTP 404)” zwykle oznacza zły adres, na przykład Redmine z `/issues` na końcu albo klucz GitHub lub GitLab bez repozytorium (`owner/repo#123`).

## Tracker nie działa za firmowym VPN albo proxy

**Objaw:** „unable to verify the first certificate” albo podobny błąd TLS.

Firmowy VPN albo proxy, które sprawdza TLS, podpisuje ruch własnym certyfikatem głównym, który jest w magazynie systemu, ale nie w aplikacji. **Ustawienia → Prywatność i sieć → Zaufaj magazynowi certyfikatów systemu** jest domyślnie włączone i dodaje certyfikaty główne systemu, tylko w pamięci; panele agentów dostają `NODE_USE_SYSTEM_CA=1`. Jeśli jest włączone, a tracker nadal nie działa, sprawdź, czy firmowy certyfikat główny jest zainstalowany w magazynie systemu.

## Git odmawia usunięcia worktree

„contains modified or untracked files”: worktree ma niezatwierdzone zmiany, a Skribly pyta, czy wymusić usunięcie. Żeby je zachować, najpierw zrób commit albo `git stash`. Gałąź zostaje w obu przypadkach. „is locked”: uruchom `git worktree unlock <path>`. „is not a working tree”: folder usunięto ręcznie; `git worktree prune` to posprząta.

## Gałąź zadania nie została utworzona

**Zacznij z agentem** tworzy gałąź tylko w czystym repozytorium; nieśledzone pliki nie mają znaczenia. Zrób commit albo stash, a potem zacznij jeszcze raz. `TASK.md` i `STATE.md` powstają i tak.

## Hook bez stopek AI nic nie robi

- Repozytorium używa `core.hooksPath` (husky, lefthook), więc git nie czyta `.git/hooks`. Dodaj czyszczenie do własnego hooka `commit-msg`.
- Commit z `--no-verify` pomija hooki.

## Przycisk Agent przy commitach jest nieaktywny

Potrzebuje plików dodanych do indeksu i agenta z trybem bez interfejsu: Claude Code, Codex, Cursor, Gemini, OpenCode, Copilot lub Aider.

## Audyt WCAG lub SEO zgłasza, że strona nie załadowała się w ciągu 30 sekund

Uruchom serwer deweloperski projektu i sprawdź adres, który domyślnie pochodzi z **Ustawienia → Projekty → Adres aplikacji w trybie dev**. Strona za logowaniem pokaże ekran logowania, bo audyt działa w osobnej, pustej sesji.

## Skille się nie pobierają

Sprawdź, czy `git` jest w `PATH`, czy działa sieć i czy adres w **Ustawienia → Repozytorium skilli** jest poprawny. Adres SSH wymaga klucza w `ssh-agent`.

## Polecenie skribly albo serwer MCP nie może się połączyć

**Objaw:** `skribly` kończy się kodem `2` albo agent mówi, że serwer MCP Skribly nie ma połączenia.

1. Uruchom Skribly Agent. Polecenie i serwer działają tylko wtedy, gdy aplikacja jest uruchomiona.
2. Otwórz **Ustawienia → Sesje i sterowanie** i sprawdź, czy **Lokalne API sterowania** jest włączone i pokazuje port.
3. Jeśli przeniosłeś plik sterowania, sprawdź, czy zmienna `SKRIBLY_CONTROL` na niego wskazuje. Domyślnie to `~/.skribly/control.json`.
4. „Nieaktualny token” znaczy, że token w pliku pochodzi z wcześniejszego uruchomienia aplikacji. Uruchom ponownie Skribly Agent.
5. Narzędzie, które coś zmienia, kończy się błędem, gdy naciśniesz **Odmów** albo zamkniesz pytanie. Tak ma być. Zobacz [Serwer MCP Skribly](/pl/agent/skribly-mcp/).

## Zmiana przez MCP czeka i nic się nie dzieje

**Objaw:** agent podłączony przez `skribly mcp --allow-writes` wywołuje narzędzie, które coś zmienia, a żadne pytanie się nie pojawia.

Aplikacja nigdy nie zabiera fokusu, żeby zapytać. Gdy pracujesz w innym programie, powiadomienie „Agent czeka na Twoją zgodę” mówi, że zmiana czeka, a w macOS podskakuje ikona w Docku. Pytanie otwiera się, gdy wrócisz do Skribly Agent albo klikniesz powiadomienie.

1. Przejdź do okna Skribly Agent. Tam otwiera się pytanie z narzędziem i jego argumentami.
2. Jeśli powiadomienie się nie pojawiło, sprawdź, czy system pozwala na powiadomienia od Skribly Agent.
3. Jeśli agent przestanie czekać, zanim odpowiesz, wywołanie kończy się błędem i nic się nie zmienia. Poproś agenta, żeby wywołał narzędzie jeszcze raz.

## Tablica zużycia albo lista sesji czeka

**Objaw:** tablica zużycia, szacunek kosztu albo lista sesji ciągle się wczytuje.

Zanim aplikacja po raz pierwszy przeczyta pliki historii Claude Code, Codexa albo Copilot CLI, pyta raz o każdego agenta: „Czytać pliki historii …?”. Pytanie otwiera się tylko w oknie aplikacji, którego używasz, więc gdy aplikacja jest w tle, czeka, aż do niej wrócisz. Kliknij w okno i odpowiedz. Odpowiedzi zmienisz później w **Ustawienia → Prywatność i sieć**; agent bez zgody nie jest czytany.

## Strażnik poleceń niczego nie zapisuje albo agent nadal pyta

- Strażnik jest wyłączony, dopóki nie włączysz go w **Ustawienia → Strażnik poleceń** i nie potwierdzisz listy plików.
- Obsługuje tylko Claude Code, Codexa i OpenCode.
- Bez `node` w `PATH` Skribly zapisuje reguły deklaratywne Claude Code i pomija hook; sekcja o tym mówi.
- Niektóre polecenia pytają zawsze, cokolwiek zaznaczysz: usuwanie plików, porzucanie zmian w git, przepisywanie historii i pozostałe pozycje listy **Zawsze pytają**.
- Skryptu uruchamianego z pliku, takiego jak `python cleanup.py`, strażnik nie widzi.

## Wtyczki nie da się włączyć albo nie działa

Wtyczki przegląda się i włącza w [Rozbuduj agenta](/pl/agent/extend/).

- **Ma błędy:** przeczytaj **Co trzeba poprawić** na jej stronie przeglądu. Są tam wszystkie problemy manifestu albo plików, na przykład brakująca strona, nazwa folderu inna niż nazwa w manifeście albo wersja API, której aplikacja nie obsługuje.
- „W folderze wtyczki jest repozytorium git (wpis .git)”: Skribly sam prowadzi historię wtyczki. Usuń z wtyczki folder albo plik `.git` i naciśnij **Odśwież**.
- „Folderu tej wtyczki nie da się sprawdzić”: folder ma dowiązanie symboliczne, więcej niż 2000 plików albo więcej niż 50 MB.
- Włączanie i historia używają gita, więc `git` musi być w `PATH`.
- **Zmieniona od włączenia:** pliki wtyczki zmieniły się po włączeniu. Przeczytaj zmianę na stronie przeglądu i włącz ją ponownie.
- „Ta wtyczka nie jest włączona. Przejrzyj ją i włącz, zanim jej użyjesz.”: najpierw ją włącz.
- „Działa już osiem wtyczek. Wyłącz jedną, zanim uruchomisz następną.”: naraz działa najwyżej osiem.
- Wywołanie, które zawiedzie albo trwa dłużej niż 30 sekund, zatrzymuje wtyczkę. Błąd widać na stronie przeglądu i w **Dzienniku**.
- Żądanie plików, sieci albo programu, którego wtyczka nie dostała: **Dziennik** podaje odmowę i powód. Zaznacz uprawnienie i naciśnij **Zapisz uprawnienia**, jeśli chcesz na nie pozwolić. **Bez połączeń sieciowych aplikacji** zatrzymuje też zapytania wtyczek.
- Testy wtyczki zatrzymują się po dwóch minutach.

## Budowa wtyczki się zatrzymuje albo agent dostaje odmowę

Wtyczka budowana z życzenia działa pod strażnikiem budowy; zobacz [Zbuduj z życzenia](/pl/agent/extend/#zbuduj-z-życzenia).

- **Agent mówi, że polecenie zostało odrzucone.** To strażnik. Zapisy poza folderem wtyczki, usuwanie, git, przekierowania, pobieranie oraz konfiguracja agentów albo menedżerów pakietów wewnątrz wtyczki są zawsze odrzucane, a każda odmowa wraca do agenta z powodem, więc może spróbować inaczej. Instalacje pakietów też są zawsze odrzucane: wtyczka jest samodzielna, więc poproś agenta, żeby skopiował potrzebny kod do folderu wtyczki.
- **Każde działanie Claude Code jest odrzucane.** Jego strażnik to hook, który potrzebuje `node` w `PATH` i bez niego wszystko blokuje. Zainstaluj Node.js albo dodaj go do `PATH` powłoki logowania, uruchom Skribly ponownie i zbuduj jeszcze raz.
- **Budowa wygląda, jakby czekała.** Uruchomienie własnego kodu wtyczki, na przykład jej testów, nigdy nie dzieje się samo: agent pyta Cię we własnym prompcie w panelu budowy. Odpowiedz tam.
- **Pytanie mówi „Brak piaskownicy w tym systemie”**. Windows nie ma jeszcze piaskownicy systemu dla tych uruchomień, podobnie Linux bez działającego bubblewrap. W Linuksie zainstaluj go (`apt install bubblewrap`, `dnf install bubblewrap` albo pakiet Twojej dystrybucji) i zbuduj ponownie. Bez niego dozwolone uruchomienie ma Twoje uprawnienia, więc najpierw przeczytaj kod. Zobacz [Piaskownica wokół uruchomień testów](/pl/agent/extend/#piaskownica-wokół-uruchomień-testów).
- **Uruchomienie jest odrzucane, choć na nie pozwoliłeś.** Aplikacja powiedziała, że uruchomienie ma piaskownicę, a w chwili startu jej zabrakło, albo uruchomienie mogłoby sięgnąć do katalogu głównego lub Twojego folderu domowego. Aplikacja woli odmówić, niż działać bez obiecanej ochrony.
- **Aplikacja zatrzymała agenta na limicie czasu albo budżetu.** Każdy ukończony krok jest już zapisany w historii wtyczki. Przeczytaj, co powstało, na stronie przeglądu, potem naciśnij **Zmień to rozszerzenie**, opisz, co zostało, i podnieś w formularzu **Limit czasu (minuty)** albo **Budżet (USD)**, najwyżej do 120 i 10.
- **Panel mówi, że działa tylko limit czasu.** Budżet jest czytany z własnego pliku sesji Claude Code, który aplikacja czyta dopiero, gdy pozwolisz jej czytać historię Claude Code (**Ustawienia → Prywatność i sieć**). Dla Codexa działa tylko limit czasu.
- **Nie da się wybrać agenta.** Budować mogą tylko Claude Code i Codex, bo aplikacja potrafi ich pilnować. Naraz trwa jedna budowa.
- **Wtyczki nie ma na liście.** Budowa zatrzymana, zanim agent zapisał manifest, zostawia folder, którego lista nie pokazuje. Nowe życzenie z tą samą nazwą kontynuuje w nim.
- **Strona przeglądu odrzuca wtyczkę.** Wtyczka zawiera konfigurację agentów albo menedżerów pakietów, na przykład `.claude/`, `CLAUDE.md`, `AGENTS.md` albo `.npmrc`, albo strona mówi „plugins can't install packages; copy the code into the plugin”, bo `package.json` wtyczki deklaruje zależności albo wtyczka ma folder `node_modules`. Poproś o zmianę bez nich.

## Wtyczka została wyłączona po aktualizacji

Aktualizacja aplikacji zachowuje wtyczki, ich uprawnienia i historię. Wtyczka jest wyłączana tylko wtedy, gdy nowa aplikacja nie potrafi uruchomić jej wersji API wtyczek, a lista pokazuje ją jako **Wymaga aktualizacji** z powodem.

1. „built for an older Agent, needs an update”: otwórz wtyczkę i naciśnij **Zaktualizuj dla tej wersji**. Otwiera to **Zmień to rozszerzenie** z powodem i zmianami API jako życzeniem. Twój agent startuje dopiero, gdy naciśniesz **Zbuduj**.
2. Przejrzyj wynik jak każdą inną zmianę i włącz wtyczkę ponownie.
3. „built for a newer Agent, update Skribly Agent”: wtyczka potrzebuje nowszej aplikacji. Zaktualizuj aplikację w **Ustawienia → Aktualizacje**.

Gdy nowsza aplikacja ma wbudowany element o tym samym identyfikatorze co element wtyczki, wygrywa wbudowany: element wtyczki jest ukryty, strona przeglądu go wymienia, a **Dziennik** wtyczki mówi dlaczego. Własne pliki wtyczek aplikacja przenosi do nowego formatu przy pierwszym starcie po aktualizacji, z kopią `<plik>.v<stara>.bak` obok każdego; folderu wtyczki nigdy nie dotyka. Zobacz [Po aktualizacji aplikacji](/pl/agent/extend/#po-aktualizacji-aplikacji).

## Koszt pokazuje brak ceny albo gwiazdkę

- Model, którego nie ma w tabeli cen, nie ma ceny, a interfejs mówi o tym zamiast zgadywać. Dodaj model z nazwami, jakie ma w plikach sesji, w **Ustawienia → Koszt → Ceny modeli**.
- Kwota z gwiazdką ma część tokenów bez ceny.
- Agent, który nie zostawia liczb tokenów w plikach sesji, nie ma kosztu.
- Przy włączonym abonamencie kwota jest odpowiednikiem kosztu API, a nie tym, ile płacisz.

## Limity abonamentu nie pokazują się w górnym pasku

- Przyciski chowają się poniżej 1100 px szerokości okna. Poszerz okno.
- **Ustawienia → Koszt → Limity abonamentu w górnym pasku** muszą być włączone.
- **Claude Code** podaje limity tylko poleceniu linii statusu, więc naciśnij **Zainstaluj rejestrator** w **Ustawienia → Koszt**. Liczby pojawią się po następnej odpowiedzi Claude Code. „Nie zainstalowany: brak polecenia node w PATH” oznacza, że skrypt nie może działać: zainstaluj Node.js albo dodaj go do `PATH` powłoki logowania, a potem zainstaluj rejestrator ponownie.
- „Linię statusu zmieniono od instalacji” oznacza, że ktoś ręcznie zmienił `statusLine` Claude Code, więc Skribly jej nie rusza. Naciśnij **Usuń rejestrator** i zainstaluj go ponownie.
- Limity **Codex** są czytane z jego najnowszego pliku sesji, dopiero gdy pozwolisz czytać jego historię w **Ustawienia → Prywatność i sieć**.
- Okno limitu, którego godzina odnowienia minęła, nie jest pokazywane, a agent bez żadnego okna nie ma przycisku. Liczby starsze niż sześć godzin zostają, oznaczone w podpowiedzi.

## Powiadomienia się nie pojawiają

1. W **Ustawienia → Edytor i powiadomienia** sprawdź, czy **Powiadomienia** są włączone.
2. Powiadomienie pojawia się tylko wtedy, gdy nie patrzysz na sesję: okno jest w tle albo jej panelu nie widać.
3. Sprawdź **Wyciszeni agenci** i **Wyciszone projekty**. Wyciszone sesje nadal trafiają do skrzynki uwagi.
4. Sprawdź, czy system pozwala na powiadomienia od Skribly Agent.

## Aktualizacje nie są sprawdzane

Gdy **Ustawienia → Prywatność i sieć → Bez połączeń sieciowych aplikacji** jest włączone, nic nie jest sprawdzane, a strona aktualizacji o tym mówi. Wyłącz je, potem użyj **Sprawdź aktualizacje** w **Ustawienia → Aktualizacje**.

## Gdzie są folder danych i logi

| System | Folder danych | Uruchom z terminala, żeby zobaczyć błędy |
| --- | --- | --- |
| macOS | `~/Library/Application Support/Skribly Agent` | `"/Applications/Skribly Agent.app/Contents/MacOS/Skribly Agent"` |
| Windows | `%APPDATA%\Skribly Agent` | |
| Linux | `~/.config/Skribly Agent` | `skribly-agent` (`.deb`, `.rpm`) albo ścieżka AppImage, na przykład `~/.local/bin/Skribly-Agent.AppImage` |

**Ustawienia → Aktualizacje → Katalog danych → Pokaż** otwiera folder, którego aplikacja naprawdę używa, a przycisk kopiowania kopiuje jego ścieżkę. Instalacja sprzed zmiany nazwy aplikacji zostaje przy swoim starszym folderze. Poza folderem danych aplikacja trzyma `~/.skribly` z plikiem sterowania i domyślnym folderem worktree. Co jest w każdym pliku, opisuje strona [Dane i sieć](/pl/agent/data-and-network/#co-aplikacja-zapisuje).

Aplikacja nie zapisuje własnego pliku logów i nie wysyła raportów o awariach. Żeby zobaczyć, co poszło źle:

- Błędy procesu głównego: uruchom aplikację z terminala poleceniem z tabeli i czytaj terminal.
- Wtyczka: **Dziennik** na jej stronie przeglądu w [Rozbuduj agenta](/pl/agent/extend/).
- Agent: jego własne pliki sesji, na przykład `~/.claude/projects` albo `~/.codex/sessions`, i jego ekran; plakietka stanu panelu wyjaśnia jego stan.
- Kontener: jego logi w widoku [Docker](/pl/agent/docker/).

## Jak zresetować

Zacznij od najmniejszego resetu, który pomoże.

- **Jedno ustawienie:** wybór z wartością domyślną ma obok przycisk resetu w **Ustawieniach**. **Resetuj przewodnik** pokazuje przewodnik ponownie, **Ustawienia → Koszt → Ceny modeli** resetuje jeden model albo wszystkie, a **Przetłumacz Agenta** ma **Usuń moje poprawki**.
- **Strażnik poleceń:** wyłączenie go usuwa dokładnie te wpisy, które Skribly dodał do plików agentów.
- **Wtyczka:** **Przywróć** przy dowolnym stanie z jej historii przywraca go jako nowy i zostawia wtyczkę wyłączoną.
- **Wszystko:**

<Steps>

1. Jeśli chcesz zachować projekty, potoki albo ustawienia, najpierw wyeksportuj je w **Ustawienia → Import i eksport**.

2. Zamknij Skribly Agent, także z zasobnika albo paska menu.

3. Zmień nazwę folderu danych z tabeli powyżej, na przykład na `Skribly Agent.old`. Zmiana nazwy zostawia drogę powrotu.

4. Uruchom aplikację. Utworzy nowy, pusty folder danych i wystartuje jak przy pierwszym uruchomieniu. Dodaj ponownie trackery i konta Git; tokenów nigdy nie ma w eksporcie.

</Steps>

Jak usunąć wszystko, opisuje [Co zostaje po odinstalowaniu](/pl/agent/data-and-network/#co-zostaje-po-odinstalowaniu). Zanim usuniesz `~/.skribly`, sprawdź, czy w `~/.skribly/worktrees` nie ma niezapisanej pracy.

## Nadal nie działa

- Zgłoś problem w [zgłoszeniach repozytorium Agenta](https://github.com/skribly/agent/issues), podając wersję z **Ustawienia → O aplikacji i autorzy**, swój system i to, co wypisał terminal. W sprawach wrażliwych postępuj zamiast tego zgodnie ze stroną [Bezpieczeństwo](/pl/security/).

## Powiązane strony

<CardGrid>
  <LinkCard title="Najczęstsze pytania" href="/pl/agent/faq/" description="Krótkie odpowiedzi o Agencie." />
  <LinkCard title="Ustawienia" href="/pl/agent/settings/" description="Każda opcja i jej wartość domyślna." />
  <LinkCard title="Zainstaluj Skribly Agent" href="/pl/agent/install/" description="Niepodpisane instalatory i pierwszy start w każdym systemie." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Co aplikacja przechowuje i jakie połączenia nawiązuje." />
</CardGrid>
