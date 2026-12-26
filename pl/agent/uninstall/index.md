# Odinstaluj Skribly Agent

> Jak usunąć Skribly Agent w macOS, Windows i Linuksie, dla każdego sposobu instalacji, co zrobić najpierw, co celowo zostaje i polecenia, które usuwają wszystko, także Twoje dane.

Usunięcie aplikacji celowo zostawia folder danych: Twoje ustawienia, sesje i zapisane sekrety zostają, więc późniejsza instalacja zaczyna tam, gdzie skończyłeś. Ta strona najpierw usuwa aplikację, a potem, jeśli chcesz, wszystko inne.

## Zanim odinstalujesz

- **Poszukaj niedokończonej pracy.** Worktree utworzone przez aplikację są w `~/.skribly/worktrees` (albo w folderze ustawionym w **Ustawienia → Sesje i sterowanie**). Zrób commit albo skopiuj to, co chcesz zachować, zanim usuniesz ten folder.
- **Wyłącz strażnika poleceń**, jeśli go włączyłeś: **Ustawienia → Strażnik poleceń**, wyłącz go. To usuwa dokładnie wpisy, które Skribly dodał do konfiguracji Claude Code, Codex i OpenCode; gdy aplikacji już nie ma, nie zrobi tego.
- **Usuń rejestrator limitów Claude Code**, jeśli go zainstalowałeś (w następnym wydaniu): **Ustawienia → Koszt → Usuń rejestrator** przywraca Twoją poprzednią linię stanu.
- **Zachowaj kopię swojej konfiguracji**, jeśli możesz wrócić: **Ustawienia → Import i eksport** zapisuje jedno archiwum bez sekretów. Zobacz [Import i eksport](/pl/agent/import-export/).

## Usuń aplikację

<Tabs syncKey="os">
<TabItem label="macOS">

Zamknij Skribly Agent i przeciągnij **Skribly Agent** z **Aplikacji** (albo z `~/Applications`) do Kosza. To obejmuje też instalację jednym poleceniem, która umieściła tam tę samą aplikację.

Zainstalowany przez Homebrew:

```bash
brew uninstall --cask skribly/tap/skribly-agent
```

</TabItem>
<TabItem label="Windows">

Otwórz **Ustawienia → Aplikacje → Zainstalowane aplikacje**, znajdź **Skribly Agent** i wybierz **Odinstaluj**. To obejmuje też instalację jednym poleceniem, która uruchomiła ten sam instalator dla Twojego użytkownika. Deinstalator usuwa pliki programu, skróty, pamięć podręczną aktualizacji, polecenie `skribly` i obsługę linków `skribly://`.

Zainstalowany przez Scoop:

```powershell
scoop uninstall skribly-agent
```

Przenośny `Skribly-Portable-x64.exe` niczego nie instaluje: usuń plik.

</TabItem>
<TabItem label="Linux">

Debian i Ubuntu:

```bash
sudo apt remove skribly-agent
```

Fedora, RHEL i openSUSE:

```bash
sudo dnf remove skribly-agent     # albo: sudo zypper remove skribly-agent
```

Pakiet usuwa `/opt/Skribly Agent`, polecenie `skribly-agent`, wpis w menu i ikony oraz profil AppArmor w Ubuntu 24.04 i nowszych.

AppImage: usuń plik. Po instalacji jednym poleceniem to `~/.local/bin/Skribly-Agent.AppImage`, a do usunięcia są też wpis w menu i ikona:

```bash
rm -f ~/.local/bin/Skribly-Agent.AppImage ~/.local/share/applications/skribly-agent.desktop \
  ~/.local/share/icons/hicolor/512x512/apps/skribly-agent.png
```

</TabItem>
</Tabs>

## Co zostaje

| Zostaje | Dlaczego |
| --- | --- |
| Folder danych: ustawienia, zaszyfrowane sekrety, sesje, repozytorium skilli, motywy, kopie zapasowe, wtyczki i `agent-fork/` forka agenta | Twoje dane, zachowane na późniejszą instalację |
| Wpis zapisanych sekretów w systemowym magazynie haseł (`Skribly Agent Safe Storage` w macOS) | Otwiera zaszyfrowane sekrety z folderu danych |
| `~/.skribly`: plik lokalnego API i worktree | Worktree mogą zawierać Twoją niezacommitowaną pracę |
| Polecenie `skribly` w `~/.local/bin` w macOS i Linuksie | Nie działa, dopóki go nie usuniesz; w Windows usuwa je deinstalator |
| `.skribly/`, skille, reguły i wpisy MCP w Twoich projektach i w konfiguracji Twoich agentów | Należą do Twoich projektów i agentów |

Pełna lista dla każdego systemu, z każdym folderem, jest na stronie [Dane i sieć](/pl/agent/data-and-network/#co-zostaje-po-odinstalowaniu).

## Usuń wszystko

<Aside type="caution">
Te polecenia na zawsze usuwają Twoje ustawienia, sesje i zapisane sekrety. Najpierw sprawdź `~/.skribly/worktrees`.
</Aside>

<Tabs syncKey="os">
<TabItem label="macOS">

```bash
rm -rf ~/Library/Application\ Support/Skribly\ Agent
rm -rf ~/Library/Caches/pl.dawidolko.skribly.agent ~/Library/HTTPStorages/pl.dawidolko.skribly.agent \
  ~/Library/Saved\ Application\ State/pl.dawidolko.skribly.agent.savedState
rm -f ~/Library/Preferences/pl.dawidolko.skribly.agent.plist ~/.local/bin/skribly
security delete-generic-password -s "Skribly Agent Safe Storage"
rm -rf ~/.skribly
```

</TabItem>
<TabItem label="Windows">

W PowerShell:

```powershell
Remove-Item -Recurse -Force "$env:APPDATA\Skribly Agent", "$env:USERPROFILE\.skribly" -ErrorAction SilentlyContinue
```

Zapisane sekrety są chronione przez Windows dla Twojego konta i znikają razem z folderem danych.

</TabItem>
<TabItem label="Linux">

```bash
rm -rf ~/.config/Skribly\ Agent ~/.cache/skribly-agent-updater
rm -f ~/.local/bin/skribly
rm -rf ~/.skribly
```

Potem usuń wpis kończący się na `Safe Storage` w aplikacji pęku kluczy (GNOME: **Hasła i klucze**; KDE: **KWalletManager**).

</TabItem>
</Tabs>

## Powiązane strony

<CardGrid>
  <LinkCard title="Instalacja" href="/pl/agent/install/" description="Każdy sposób instalacji Skribly Agent." />
  <LinkCard title="Aktualizacje" href="/pl/agent/updates/" description="Jak aplikacja sama się aktualizuje." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Co aplikacja zapisuje, gdzie i co zostaje po odinstalowaniu." />
  <LinkCard title="Odinstaluj agent-skills" href="/pl/skills/uninstall/" description="Usuń skille ze swoich agentów." />
</CardGrid>
