# Zainstaluj Skribly Agent

> Zainstaluj Skribly Agent na macOS, Windows lub Linux, otwórz niepodpisane instalatory, sprawdź pobrany plik i udostępnij aplikacji swoich agentów.

Pobierz Skribly Agent ze strony [agent.skribly.pl/download](https://agent.skribly.pl/download/). Strona zawsze oferuje najnowszą wersję. Każde wydanie ma instalatory dla macOS, Windows i Linux, te same pliki ze stałymi nazwami, pakiety `.zip`, których używa automatyczna aktualizacja, i plik `SHA256SUMS.txt`. Wydania pochodzą z publicznego miejsca wydań, więc nie potrzebujesz konta.

## Jedno polecenie

Najprościej: jedno polecenie pobiera najnowsze wydanie dla Twojego systemu i procesora, sprawdza jego sumę SHA-256 z plikiem `SHA256SUMS.txt` wydania, przerywa przy każdej różnicy i instaluje aplikację. Plik pobrany narzędziem wiersza poleceń nie ma flagi kwarantanny ani znacznika Mark of the Web, więc pierwsze uruchomienie nie pokazuje ostrzeżenia.

<Tabs syncKey="os">
<TabItem label="macOS">

```bash
curl -fsSL https://agent.skribly.pl/install.sh | bash
```

Albo przez Homebrew:

```bash
brew install --cask skribly/tap/skribly-agent
```

Aplikacja trafia do `/Applications`, a gdy ten folder nie jest zapisywalny, do `~/Applications`. Bez sudo.

Nowszy macOS może napisać „Możliwy złośliwy kod, wklejenie zablokowane”, bo polecenie pochodzi ze strony internetowej. Najpierw przeczytaj skrypt, a potem kliknij **Wklej mimo to**.

</TabItem>
<TabItem label="Windows">

W PowerShell:

```powershell
irm https://agent.skribly.pl/install.ps1 | iex
```

Uruchamia instalator dla architektury Twojego komputera po cichu, tylko dla Twojego użytkownika, bez uprawnień administratora. Albo przez Scoop (wersja przenośna, aktualizowana przez `scoop update`):

```powershell
scoop bucket add skribly https://github.com/skribly/scoop-bucket
scoop install skribly/skribly-agent
```

</TabItem>
<TabItem label="Linux">

```bash
curl -fsSL https://agent.skribly.pl/install.sh | bash
```

Instaluje pakiet `.deb` (apt) albo `.rpm` (dnf, zypper) przez sudo. Bez roota i bez sudo, albo z `SKRIBLY_LINUX_FORMAT=appimage`, kładzie AppImage w `~/.local/bin` z wpisem w menu, tylko dla Twojego użytkownika.

</TabItem>
</Tabs>

Skrypty są krótkie; przeczytaj je najpierw: [install.sh](https://agent.skribly.pl/install.sh) i [install.ps1](https://agent.skribly.pl/install.ps1). Ich źródło to `scripts/install/` w [skribly/agent](https://github.com/skribly/agent).

## Wybierz plik

| System | Plik | Jak zainstalować |
| --- | --- | --- |
| macOS, Apple Silicon | `Skribly-mac-arm64.dmg` | Otwórz `.dmg` i przeciągnij aplikację do folderu **Aplikacje** |
| macOS, Intel | `Skribly-mac-x64.dmg` | To samo |
| Windows 10 i 11, x64 i ARM64 | `Skribly-Setup.exe` | Jeden instalator dla obu architektur; wybierasz folder oraz instalację dla siebie lub dla wszystkich użytkowników |
| Windows 10 i 11, tylko x64 | `Skribly-Setup-x64.exe` | Ten sam instalator tylko z x64, mniej więcej o połowę mniejszy |
| Windows 11, tylko ARM64 | `Skribly-Setup-arm64.exe` | Ten sam instalator tylko z ARM64 |
| Windows, przenośny | `Skribly-Portable-x64.exe` | Działa bez instalacji; nie aktualizuje się sam |
| Linux, dowolna dystrybucja | `Skribly-linux-x86_64.AppImage` | Nadaj plikowi prawo wykonywania i uruchom go |
| Debian, Ubuntu | `Skribly-linux-amd64.deb` | Zainstaluj przez `apt` |
| Fedora, RHEL, openSUSE | `Skribly-linux-x86_64.rpm` | Zainstaluj przez `dnf` |

Obok leżą kopie z wersją w nazwie, na przykład `Skribly-<version>-arm64.dmg`.

## Instalacja

<Tabs syncKey="os">
<TabItem label="macOS">

<Steps>

1. Otwórz `.dmg` i przeciągnij **Skribly Agent** do folderu **Aplikacje**.

2. Uruchom aplikację raz. Skribly to niekomercyjny projekt open source i nie ma certyfikatu Apple Developer, więc aplikacja nie jest notaryzowana, a Gatekeeper zatrzymuje pierwsze uruchomienie pliku pobranego w przeglądarce. Kliknij **Gotowe**, nie **Przenieś do Kosza**.

3. Otwórz **Ustawienia systemowe → Prywatność i ochrona**, przewiń do komunikatu o Skribly Agent, kliknij **Otwórz mimo to** i potwierdź przyciskiem **Otwórz**. W starszych wersjach macOS kliknij aplikację prawym przyciskiem i wybierz **Otwórz**.

   Albo usuń flagę kwarantanny w Terminalu:

   ```bash
   xattr -dr com.apple.quarantine "/Applications/Skribly Agent.app"
   ```

</Steps>

Robisz to raz. Aktualizacje instalowane przez aplikację działają dalej. Komunikat, że aplikacja jest uszkodzona i nie można jej otworzyć, ma tę samą przyczynę i to samo rozwiązanie.

</TabItem>
<TabItem label="Windows">

<Steps>

1. Microsoft Edge może napisać, że plik „nie jest często pobierany”. Na liście pobranych otwórz przy pliku menu z trzema kropkami i kliknij **Zachowaj**, a potem rozwiń kolejny komunikat i kliknij **Zachowaj mimo to**.

2. Uruchom `Skribly-Setup.exe` albo instalator x64 lub ARM64. Uniwersalny sam wybiera właściwą architekturę.

3. Instalator nie jest podpisany cyfrowo, więc przy pliku pobranym w przeglądarce SmartScreen może pokazać „System Windows ochronił ten komputer”. Kliknij **Więcej informacji → Uruchom mimo to**.

4. Wybierz folder oraz instalację dla siebie lub dla wszystkich użytkowników.

</Steps>

Inteligentna kontrola aplikacji, włączona w części instalacji Windows 11, blokuje niepodpisane aplikacje i nie daje przycisku, żeby je uruchomić.

Przenośny `Skribly-Portable-x64.exe` nie wymaga instalacji i nie aktualizuje się sam.

</TabItem>
<TabItem label="Linux">

AppImage, dla dowolnej dystrybucji:

```bash
chmod +x Skribly-linux-x86_64.AppImage
./Skribly-linux-x86_64.AppImage
```

Dystrybucja bez FUSE 2 potrzebuje `libfuse2` (Ubuntu 22.04 i nowsze: `sudo apt install libfuse2`; Ubuntu 24.04: `libfuse2t64`). Albo uruchom AppImage z opcją `--appimage-extract-and-run`.

Debian i Ubuntu:

```bash
sudo apt install ./Skribly-linux-amd64.deb
```

Fedora, RHEL i openSUSE:

```bash
sudo dnf install ./Skribly-linux-x86_64.rpm
```

Pakiety `.deb` i `.rpm` dodają Skribly do menu aplikacji.

</TabItem>
</Tabs>

## Sprawdź pobrany plik

Każde wydanie ma plik `SHA256SUMS.txt` z SHA-256 każdego pliku, także tych o stałych nazwach. Pobierz go obok instalatora i uruchom w tym folderze:

| System | Polecenie |
| --- | --- |
| macOS | `shasum -a 256 -c SHA256SUMS.txt --ignore-missing` |
| Linux | `sha256sum -c SHA256SUMS.txt --ignore-missing` |
| Windows PowerShell | `Get-FileHash .\Skribly-Setup.exe -Algorithm SHA256`, potem porównaj wynik z wierszem tego pliku w `SHA256SUMS.txt` |

`OK` albo taki sam skrót oznacza, że plik jest tym, który zbudowało wydanie.

## Zainstaluj agenta

Skribly uruchamia agentów, których już masz. Potrzebujesz `git` i co najmniej jednego agenta, na przykład:

```bash
npm install -g @anthropic-ai/claude-code
```

Agenta możesz też zainstalować z aplikacji: kliknij go na Pulpicie albo naciśnij **Zainstaluj** na jego karcie w **Ustawienia → Agenci**; po instalacji otworzy się jego logowanie. Pełna lista z poleceniami instalacji jest na stronie [Obsługiwani agenci](/pl/agent/agents/). Po zainstalowaniu nowego agenta wybierz **Ustawienia → Agenci → Wykryj ponownie**. Aplikacja nie potrzebuje osobnego Node.js.

Aplikacja uruchomiona z Findera, Docka lub menu aplikacji dostaje krótki `PATH`. Na macOS i Linux Skribly raz przy starcie odczytuje środowisko z Twojej powłoki logowania, z limitem 5 sekund, i dodaje `~/.local/bin`, `/opt/homebrew/bin` oraz `/usr/local/bin`. Agenci zainstalowani przez nvm, Homebrew lub `npm -g` są wtedy widoczni jak w Twoim terminalu. Okno otwiera się od razu; agenci, panele i wszystko, co uruchamia program, czekają na tę powłokę, więc nic nie działa z krótkim `PATH`.

<Aside type="note">
Odinstalowanie usuwa aplikację i zostawia folder z Twoimi danymi, w którym są ustawienia i sesje. Jak ją usunąć w każdym systemie, a także całą resztę, opisuje strona [Odinstalowanie](/pl/agent/uninstall/).
</Aside>

## Powiązane strony

<CardGrid>
  <LinkCard title="Pierwsze uruchomienie" href="/pl/agent/first-run/" description="Przewodnik, lista Pierwsze kroki i ikona na pasku menu." />
  <LinkCard title="Obsługiwani agenci" href="/pl/agent/agents/" description="15 agentów i jak ich zainstalować." />
  <LinkCard title="Aktualizacje" href="/pl/agent/updates/" description="Jak aplikacja aktualizuje się sama i czym są pliki wydań." />
  <LinkCard title="Rozwiązywanie problemów" href="/pl/agent/troubleshooting/" description="Gdy agent nie jest znaleziony albo aplikacja się nie otwiera." />
</CardGrid>
