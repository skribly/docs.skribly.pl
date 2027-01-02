# Skribly CLI

> Narzędzie wiersza poleceń do wyszukiwania, podglądu, łączenia i aktualizacji grafu pracy Skribly przez bramkę MCP.

Skribly CLI (`skribly`, pakiet `@skribly/cli`) daje dostęp z terminala do wspólnego grafu pracy Skribly przez bramkę Skribly MCP (`https://mcp.skribly.pl/mcp`), korzystając z tego samego logowania OAuth 2.1 (device flow), zakresów uprawnień i dziennika audytu co klienci MCP.

:::note[Jeszcze niewydane]
CLI powstaje i nie jest opublikowane jako pakiet. Logowanie, którego potrzebuje, też nie jest jeszcze otwarte, zobacz [Brama MCP](/pl/core/mcp-gateway/). Ta strona opisuje, jak będzie działać.
:::

## Wymagania i logowanie

- **Środowisko:** Node 26 lub nowszy.
- **Logowanie:** uruchom `skribly login`, aby skorzystać z logowania device flow w Skribly ID. Tokeny dostępu nigdy nie są wypisywane na stdout ani stderr i nie są zapisywane w plikach projektu.
- **Konfiguracja:** własny adres bramki można wskazać zmienną `SKRIBLY_MCP_URL` (domyślnie `https://mcp.skribly.pl/mcp`).

## Polecenia

| Polecenie | Zastosowanie |
| :--- | :--- |
| `skribly search <zapytanie>` | Wyszukiwanie zadań, sesji i powiązanych elementów grafu pracy (`tracker.graph.search`). |
| `skribly get <typ> <id>` | Pobranie szczegółów elementu grafu pracy (`tracker.graph.get`). |
| `skribly issues [zapytanie]` | Wyszukiwanie zadań w grafie pracy. |
| `skribly sessions [zapytanie]` | Wyszukiwanie sesji agentów kodujących w grafie pracy. |
| `skribly link <od> <do>` | Powiązanie dwóch elementów grafu pracy (polecenie zapisujące). |
| `skribly update <id> <pola>` | Aktualizacja elementu grafu pracy (polecenie zapisujące). |

## Tryby wyjścia i bezpieczeństwo zapisu

- **Tekst i JSON:** każde polecenie domyślnie wypisuje czytelny tekst, a z flagą `--json` zwraca strukturę JSON do skryptów.
- **Potwierdzenie zapisu:** każde polecenie modyfikujące dane (`link`, `update`) wymaga interaktywnego potwierdzenia w terminalu i odmawia uruchomienia bez terminala, jeśli nie podano jawnie flagi `--yes`.
