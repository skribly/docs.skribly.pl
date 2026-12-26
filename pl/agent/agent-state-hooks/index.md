# Stan agentów z hooków

> Niech Claude Code, Gemini CLI, Codex i Cursor same mówią Skribly Agent, kiedy pracują, czekają na Ciebie albo kończą turę, zamiast odczytywania tego z ekranu.

Domyślnie Skribly Agent odczytuje stan sesji z ekranu agenta i jego wyjścia. **Stan agentów z hooków** pozwala agentowi samemu zgłaszać swój stan: gdy włączysz to dla agenta, aplikacja dopisuje kilka wpisów hooków do pliku ustawień tego agenta. Każdy hook uruchamia mały skrypt, który mówi aplikacji, w którym panelu działa i co się właśnie stało.

Funkcja jest wyłączona, dopóki jej nie włączysz, i działa dla Claude Code, Gemini CLI, Codex i Cursor.

## Włączanie i wyłączanie

1. Otwórz **Ustawienia → Sesje i sterowanie** i znajdź **Stan agentów z hooków**.
2. Przy wybranym agencie naciśnij **Włącz hooki**. Aplikacja najpierw pokazuje plik, który zmieni, i prosi o potwierdzenie.
3. Aby to cofnąć, naciśnij **Usuń hooki** i potwierdź. Aplikacja usuwa z pliku tylko swoje wpisy. Gdy żaden agent nie ma już hooków, kasuje skrypt i zatrzymuje lokalny punkt odbioru.

Twoje własne hooki w tym samym pliku zostają bez zmian. Dwukrotne włączenie hooków niczego nie zmienia.

<Aside type="note" title="Codex">
Codex uruchomi nowe hooki dopiero, gdy zaufasz im w widoku `/hooks`. Do tego czasu panel nadal odczytuje stan z ekranu.
</Aside>

## Co oznacza każde zdarzenie

| Agent | Pracuje | Czeka na Ciebie | Tura zakończona |
| --- | --- | --- | --- |
| Claude Code | `UserPromptSubmit`, `PostToolUse` | `Notification` | `Stop` |
| Gemini CLI | `BeforeAgent`, `AfterTool` | `Notification` | `AfterAgent` |
| Codex | `UserPromptSubmit`, `PostToolUse` | `PermissionRequest` | `Stop`, `Interrupt` |
| Cursor | `UserPromptSubmit`, `PostToolUse` | `PermissionRequest` | `Stop` |

Przy włączonych hookach panel pokazuje **Czeka na Ciebie**, gdy agent prosi o uprawnienie albo wysyła powiadomienie, i kończy turę, gdy agent się zatrzyma, tak jak zgłasza to sam agent. Ekran nadal decyduje, gdy żaden hook nic nie zgłosił, po Twoim pisaniu, po 30 minutach i zawsze, gdy na ekranie jest pytanie o zgodę.

## Pliki i lokalny punkt odbioru

| Agent | Plik |
| --- | --- |
| Claude Code | `~/.claude/settings.json` albo folder z `CLAUDE_CONFIG_DIR` |
| Gemini CLI | `~/.gemini/settings.json` albo folder z `GEMINI_CLI_HOME` |
| Codex | `~/.codex/hooks.json` albo folder z `CODEX_HOME` |
| Cursor | `~/.cursor/hooks.json` albo folder z `CURSOR_HOME` |

- Przed pierwszą zmianą aplikacja zachowuje kopię pliku w `backups/agent-hooks` w swoim folderze danych, czytelną tylko dla właściciela.
- Plik jest zmieniany w miejscu, więc komentarze i Twoje wpisy zostają.
- Skrypt hooka i `agent-hooks/endpoint.json` leżą w folderze danych aplikacji. Punkt odbioru nasłuchuje na `127.0.0.1` na losowym porcie i przyjmuje tylko identyfikator panelu i nazwę zdarzenia. Żądanie bez sekretu tej instalacji jest odrzucane.
- Hooki potrzebują polecenia `node` w `PATH`. Gdy go brakuje, ustawienia pokazują **Brak polecenia node w PATH, a hooki go potrzebują.**
- Jeśli część wpisów aplikacji zmieniono albo usunięto ręcznie, ustawienia o tym mówią. Usuń hooki i włącz je ponownie.

To ustawienie nie jest zapisane w `settings.json`: jest włączone dla agenta, dopóki wpisy aplikacji są w pliku tego agenta.
