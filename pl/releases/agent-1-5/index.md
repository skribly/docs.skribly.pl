# Agent 1.5: kilku agentów dzieli się pracą

> Skribly Agent 1.5: recenzja drugiego agenta, czaty Claude Code w panelu agenta, pauza przy niskim limicie Claude, jeden wiersz pod polem wiadomości i ustawienia w zakładkach.

Skribly Agent 1.5 uspokaja czaty i dzieli pracę między kilku agentów, więc limit jednego starcza na dłużej.

| | |
| --- | --- |
| Wersja | 1.5.0 |
| Data wydania | 2 stycznia 2027 r. |
| Wcześniej | 1.4.1 |
| Systemy | macOS 13 lub nowszy (Apple silicon i Intel), Windows 10 i 11 (x64 i ARM64), Linux x64 |
| Pobieranie | [agent.skribly.pl/download](https://agent.skribly.pl/download/) |
| Licencja | MIT |

## Dodane

- **Recenzja drugiego agenta.** Inny agent czyta zmiany z czatu i podaje najwyżej pięć uwag. **Popraw** odsyła autorowi te, które zostawisz. Zobacz [Recenzja drugiego agenta](/pl/agent/session-tools/#recenzja-drugiego-agenta).
- **Czaty Claude Code w panelu agenta.** Otwórz czat, który Claude Code, Codex albo Copilot CLI trzyma na tym komputerze, i pisz dalej w tej samej sesji. Czat Claude Code w przeglądarce dodasz z linku; jego odpowiedzi czytasz na claude.ai. Zobacz [Czaty Claude Code i innych agentów](/pl/agent/sessions/#czaty-claude-code-i-innych-agentów).
- **Pauza, gdy limit Claude się kończy.** Automatyczna praca dla Claude czeka i mówi, dlaczego i do kiedy. Zobacz [Wstrzymywanie automatycznej pracy przy niskim limicie](/pl/agent/settings/#wstrzymywanie-automatycznej-pracy-przy-niskim-limicie).

## Zmienione

- **Jeden porządny wiersz pod polem wiadomości.** Załącznik, model, tryb uprawnień i wysyłanie są na wierzchu. Reszta jest w jednym menu z nazwami.
- **Modele mają czytelne nazwy**, a wysiłek to skala z pięciu kresek.
- **Ustawienia w zakładkach.** Sześć długich sekcji jest podzielonych na zakładki. Zobacz [Ustawienia](/pl/agent/settings/#otwórz-widok).

## Naprawione

- **Antigravity CLI** pamięta rozmowę w czacie i pokazuje narzędzia, których używa. Aplikacja wie, czy jesteś zalogowany, a opis commita nie powstaje już w folderze projektu. Zobacz [Obsługiwani agenci](/pl/agent/agents/#podłącz-claude-code-cursor-i-antigravity).
- **Jedno zadanie dla kilku agentów** startuje po kliknięciu ich kart, a czat, który skończył poza ekranem, jest w skrzynce. Zobacz [Narzędzia czatu](/pl/agent/chat-tools/#wyślij-jedną-wiadomość-do-kilku-modeli).
- **Gałąź z niezapisaną pracą** nie jest już nazywana scaloną w widoku **Drzewa robocze**.

## Aktualizacja

Skribly Agent 1.1.0 i nowsze same znajdują 1.5.0 i instalują je przy restarcie lub zamknięciu. Z wersji 1.0.x zainstaluj ją raz ręcznie ze [strony pobierania](https://agent.skribly.pl/download/) albo jednym poleceniem.

Każdą zmianę tego wydania wypisuje [Lista zmian](/pl/changelog/).
