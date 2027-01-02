# Obsługiwani agenci

> 15 agentów programujących, które Skribly Agent wykrywa i uruchamia, sposób instalacji każdego z nich oraz to, co obsługują w panelach, czacie, wznawianiu, MCP i wspólnej przeglądarce.

Skribly uruchamia agentów programujących, których już masz, korzystając z ich własnych logowań i kluczy API. Wyszukuje ich w `PATH` oraz w typowych lokalizacjach instalacji, a brakującego instaluje jednym kliknięciem, na Pulpicie albo w **Ustawienia → Agenci**.

## Polecenia instalacji

| Agent | Polecenie | Instalacja |
| --- | --- | --- |
| Claude Code | `claude` | `npm install -g @anthropic-ai/claude-code` |
| Codex CLI | `codex` | `npm install -g @openai/codex` |
| Cursor Agent | `cursor-agent` | `curl https://cursor.com/install -fsS \| bash` |
| Gemini CLI | `gemini` | `npm install -g @google/gemini-cli` |
| OpenCode | `opencode` | `npm install -g opencode-ai` |
| Copilot CLI | `copilot` | `npm install -g @github/copilot` |
| Aider | `aider` | `python -m pip install aider-install && aider-install` |
| Amp | `amp` | `npm install -g @ampcode/cli` |
| Factory Droid | `droid` | `curl -fsSL https://app.factory.ai/cli \| sh` |
| Qwen Code | `qwen` | `npm install -g @qwen-code/qwen-code` |
| Goose | `goose` | `curl -fsSL https://github.com/block/goose/releases/download/stable/download_cli.sh \| bash` |
| Crush | `crush` | `brew install charmbracelet/tap/crush` |
| Kimi CLI | `kimi` | `npm install -g @moonshot-ai/kimi-code` |
| Grok Build | `grok` | `curl -fsSL https://x.ai/cli/unified/install.sh \| bash` |
| Antigravity CLI | `agy` | `curl -fsSL https://antigravity.google/cli/install.sh \| bash` |

Po zainstalowaniu wybierz **Ustawienia → Agenci → Wykryj ponownie**; lista jest buforowana przez pięć minut.

## Otwórz widok

Wybierz **Ustawienia** w sekcji **Ustawienia** paska bocznego, potem **Agenci**. Każdy agent ma kartę z dostawcą i poleceniem, wersją i ścieżką, gdy jest zainstalowany, oraz tym, co potrafi: **terminal · czat · potoki**, albo tylko **terminal** dla agenta bez trybu bez interfejsu.

## Jak zainstalować agenta i się zalogować

<Steps>

1. Otwórz **Ustawienia → Agenci**. Na karcie brakującego agenta naciśnij **Zainstaluj** i nazwę agenta. Aplikacja najpierw instaluje Node.js lub Pythona, jeśli instalator ich potrzebuje, uruchamia właściwe polecenie we własnym terminalu, w którym widzisz postęp i możesz wpisać hasło, jeśli zostanie zażądane, a potem otwiera logowanie agenta, chyba że jesteś już zalogowany. Samo polecenie jest w szczegółach i można je skopiować.

2. Zaloguj się tak, jak prosi agent, zwykle w przeglądarce, która się otworzy, a potem kliknij **Gotowe**. Karta zainstalowanego agenta ma przycisk, który otwiera logowanie jeszcze raz: dla Claude Code, Codexa, Cursor Agent, Gemini CLI, Grok Build i Antigravity CLI.

3. Wybierz **Agent domyślny**. Jest podpowiadany przy zadaniach, audytach, skillach i poprawianiu commitów.

</Steps>

Znacznik brakującego agenta na Pulpicie uruchamia tę samą instalację. **Wykryj ponownie** czyta Twój `PATH` i typowe miejsca instalacji jeszcze raz.

Gdy w publicznym rejestrze npm jest nowsza wersja CLI zainstalowanego przez npm, jego karta w **Ustawienia → Agenci** i okno nowej sesji pokazują powiadomienie z **Aktualizuj**. Po potwierdzeniu uruchamia ono własne polecenie aktualizacji agenta, na przykład `claude update`, w terminalu instalacji. Sprawdzenie działa najwyżej co kilka godzin i zatrzymuje je przełącznik sieci. **Domyślny model** w tej samej sekcji ustawia model, z którym startuje nowa sesja każdego agenta.

Skribly znajdzie Claude Code także wtedy, gdy jest zainstalowany tylko jako rozszerzenie VS Code, Cursora, Windsurfa lub VSCodium, w `~/.claude/local`, w `~/.local/bin` albo, na macOS, w pakiecie aplikacji Claude.

## Podłącz Claude Code, Cursor i Antigravity

Każdy agent loguje się własnym kontem; aplikacja nie przechowuje żadnego hasła. Możesz używać ich obok siebie w jednym projekcie.

| Agent | Co kliknąć | Jak się loguje |
| --- | --- | --- |
| Claude Code | **Claude Code** na Pulpicie | Otwiera się przeglądarka z logowaniem Claude. Potwierdź tam, potem kliknij **Gotowe** |
| Cursor Agent | **Cursor Agent** na Pulpicie | Otwiera się przeglądarka z logowaniem Cursora. Potwierdź tam, potem kliknij **Gotowe** |
| Antigravity CLI | **Antigravity CLI** na Pulpicie | Otwiera się przeglądarka z logowaniem Google (`agy login`), a okno zamyka się samo po zalogowaniu. Wersja starsza niż 1.5.28 pyta na własnym ekranie w terminalu; dokończ tam, potem kliknij **Gotowe** |

Żeby sprawdzić agenta, naciśnij **Nowa sesja**, wybierz go i wyślij krótką wiadomość. Ręcznie, w terminalu, służą do tego polecenia `claude auth login`, `cursor-agent login` i `agy login`.

- **Cursor czy Grok Build.** Grok Build to następca Cursor CLI i loguje się własnym kontem (`grok login`). Żeby pracować na planie Cursora, używaj Cursor Agent.
- **Antigravity w czacie.** Od Skribly Agent 1.5.0 czat pamięta rozmowę i pokazuje narzędzia, których używa. W trybie **Auto (recenzja agenta)** uruchamia polecenia, które uzna za bezpieczne; do reszty użyj trybu **Terminal**.
- **Cursor w Windows.** Wiadomość z kilkoma wierszami kończyła się błędem w wersji 1.4.0; nowsze ją dostarczają. Zaktualizuj aplikację w **Ustawienia → Aktualizacje**.
- **Agent niewykryty po instalacji.** Wybierz **Wykryj ponownie**. W Windows program widzi folder świeżo dodany do `PATH` dopiero po ponownym uruchomieniu, więc zamknij Skribly Agent i otwórz go jeszcze raz.

## Możliwości poszczególnych agentów

| Agent | Panele | Czat | Natywne wznawianie | Przełącznik MCP | Wspólna przeglądarka |
| --- | --- | --- | --- | --- | --- |
| Claude Code | Tak | Tak | Tak | Tak | Tak |
| Codex CLI | Tak | Tak | Tak | Tak | Tak |
| Cursor Agent | Tak | Tak | Tak | Tak | Tak |
| Gemini CLI | Tak | Tak | Nie | Tak | Tak |
| OpenCode | Tak | Tak | Tak | Nie | Nie |
| Copilot CLI | Tak | Tak | Tak | Nie | Nie |
| Aider | Tak | Tak | Nie | Nie | Nie |
| Amp | Tak | Tak | Nie | Nie | Nie |
| Factory Droid | Tak | Tak | Tak | Nie | Nie |
| Qwen Code | Tak | Tak | Tak | Nie | Nie |
| Goose | Tak | Tak | Tak | Nie | Nie |
| Crush | Tak | Tak | Tak | Nie | Nie |
| Kimi CLI | Tak | Nie | Tak | Nie | Nie |
| Grok Build | Tak | Tak | Tak | Nie | Nie |
| Antigravity CLI | Tak | Tak | Tak | Nie | Nie |

- **Panele**: działa interaktywnie w panelu terminala z wykrywaniem stanu.
- **Czat**: działa bez interfejsu w trybie czatu oraz w [potokach](/pl/agent/pipelines/).
- **Natywne wznawianie**: rozmowa jest kontynuowana po ponownym uruchomieniu. Zobacz [Wznawianie po ponownym uruchomieniu](/pl/agent/sessions/#wznawianie-po-ponownym-uruchomieniu).
- **Przełącznik MCP**: Skribly może włączać i wyłączać serwery MCP agenta.
- **Wspólna przeglądarka**: agent może korzystać z przeglądarki Skribly przez Chrome DevTools Protocol.

## Agenci niestandardowi

Dowolne narzędzie wiersza poleceń może być agentem, z panelem, stanem, powiadomieniami i sterowaniem przez polecenie `skribly`. W **Ustawienia → Agenci**, pod **Własni agenci**, wpisz **Nazwa**, **Polecenie**, na przykład `llm`, **Argumenty (opcjonalnie)**, argument wznowienia, na przykład `--resume {id}`, gdzie `{id}` oznacza identyfikator sesji, oraz kolor, potem naciśnij **Dodaj**. Pierwsza wiadomość trafia jako ostatni argument. W CLI agent niestandardowy ma postać `--kind custom:<id>`.

## Skille dla poszczególnych agentów

[agent-skills](/pl/skills/agents/) instaluje skille dla Claude Code, Codex CLI, Cursora, Gemini CLI, OpenCode, GitHub Copilot i Devina (Windsurf instaluje się jako Devin Desktop), każdemu w jego własnym formacie.

## Powiązane strony

<CardGrid>
  <LinkCard title="Agenci i sesje" href="/pl/agent/sessions/" description="Uruchom sesję, czytaj jej stan i wznawiaj ją." />
  <LinkCard title="Instalacja" href="/pl/agent/install/" description="Pobierz aplikację i udostępnij jej swoich agentów." />
  <LinkCard title="Ustawienia" href="/pl/agent/settings/" description="Każda sekcja Ustawień." />
</CardGrid>
