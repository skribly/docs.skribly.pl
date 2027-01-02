# Agent 1.4: każdy agent o jedno kliknięcie stąd

> Skribly Agent 1.4: instalacja agenta i logowanie jednym kliknięciem, Grok Build i Antigravity CLI, widok pracy z jednego dnia, archiwum sesji i ostrzeżenia o konfliktach.

Skribly Agent 1.4 ułatwia start z agentem i pomaga utrzymać porządek, gdy pracuje ich wielu. Naprawia też dużo drobnych błędów okna, większość w Windows.

| | |
| --- | --- |
| Wersja | 1.4.1 |
| Data wydania | 2 stycznia 2027 r. (1.4.0: 1 stycznia 2027 r.) |
| Wcześniej | 1.3.1 |
| Systemy | macOS 13 lub nowszy (Apple silicon i Intel), Windows 10 i 11 (x64 i ARM64), Linux x64 |
| Pobieranie | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licencja | MIT |

## Dodane

- **Instalacja i logowanie jednym kliknięciem.** Kliknij brakującego agenta. Aplikacja go zainstaluje, najpierw z Node.js lub Pythonem, jeśli jego instalator ich potrzebuje, a potem otworzy logowanie agenta. Zobacz [Podłącz Claude Code, Cursor i Antigravity](/pl/agent/agents/#podłącz-claude-code-cursor-i-antigravity).
- **Grok Build i Antigravity CLI** to teraz wbudowani agenci, razem jest ich piętnastu. Grok Build to następca Cursor CLI; Cursor Agent zostaje.
- **Praca agentów.** Nowy widok pokazuje, co agenci zrobili jednego dnia, jedną sesję na osi czasu albo dwie sesje obok siebie. Zobacz [Praca agentów](/pl/agent/agent-work/).
- **Porządek w wielu sesjach.** Archiwum z wyszukiwaniem, etykiety, notatki, własna kolejność i przypomnienie o zostawionej sesji. Zobacz [Narzędzia sesji](/pl/agent/session-tools/).
- **Ostrzeżenia.** Aplikacja mówi, gdy dwie sesje zmieniają ten sam plik i gdy agent powtarza polecenie, które się nie udaje. **Zatrzymaj wszystkich agentów** kończy tury wszystkich agentów naraz. Zobacz [Ostrzeżenia o wspólnych plikach](/pl/agent/session-tools/#ostrzeżenia-o-wspólnych-plikach-i-nieudanych-poleceniach).
- **Worktree, które wejdą w konflikt,** są wymienione, zanim je scalisz. Zobacz [Worktree](/pl/agent/worktrees/#worktree-które-wejdą-w-konflikt).
- **Porównanie dowolnych dwóch punktów.** Strona recenzji porównuje dowolne dwa commity albo dwie tury agenta.
- **Więcej w czacie.** Odpowiedz na jedną wcześniejszą odpowiedź, dodaj zakładkę, popraw wiadomość czekającą w kolejce, zapisz rozmowę jako Markdown i wyślij jedną wiadomość do kilku modeli. Zobacz [Narzędzia czatu](/pl/agent/chat-tools/).
- **Podgląd** obrazów i załączników, diagramów Mermaid i wzorów LaTeX.
- **Przeglądarka.** Znajdź tekst na stronie i wskaż element do czatu. Zobacz [Przeglądarka](/pl/agent/browser/#znajdź-na-stronie).

## Zmienione

- Claude Code nie potrzebuje już Node.js: bez npm instaluje go jego własny instalator.
- Serwer MCP Skribly w każdej sesji, eksperymentalny przełącznik domyślnie wyłączony, obejmuje teraz także Qwen Code, Amp, OpenCode, Goose i każdego agenta przez ACP.

## Naprawione w 1.4.1

- **Cursor w Windows.** Wiadomość z kilkoma wierszami dociera teraz do Cursor Agent. W 1.4.0 kończyła się błędem.
- **Cofnięcie i kopia czatu** są w menu **…** przy wiadomości. Zobacz [Narzędzia sesji](/pl/agent/session-tools/#cofnij-do-wiadomości).
- **Tryby uprawnień.** Cursor Agent, Antigravity CLI i Claude Code mają tryb **Auto (recenzja agenta)**, a menu pokazuje tylko tryby, które agent ma. Zobacz [Tryby uprawnień](/pl/agent/sessions/#tryby-uprawnień).
- **Kopiowanie i wklejanie w terminalu**, także prawym przyciskiem myszy. Zobacz [Terminale](/pl/agent/terminals/#kopiowanie-i-wklejanie).
- **Narzędzia deweloperskie** otwierają się obok strony albo pod nią, a nie w osobnym oknie.
- **Nowa sesja** otwiera się z wybranym trybem **Czat** i pamięta tryb, który potem wybierzesz.

## Aktualizacja

Skribly Agent 1.1.0 i nowsze same znajdują najnowszą wersję i instalują ją przy restarcie lub zamknięciu. Z wersji 1.0.x zainstaluj ją raz ręcznie ze [strony pobierania](https://agent.skribly.pl/download/) albo jednym poleceniem.

Każdą zmianę tego wydania wypisuje [Lista zmian](/pl/changelog/).
