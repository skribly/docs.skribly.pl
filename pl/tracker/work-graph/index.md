# Graf pracy

> Jak Skribly Tracker łączy zgłoszenie z gałęziami, commitami, pull requestami, sesjami agentów i osobami oraz jak człowiek, skrypt albo agent dodaje i przeszukuje te powiązania.

Graf pracy to wszystko, z czym powiązane jest zgłoszenie: powstałe dla niego gałęzie, commity i pull requesty, sesje agentów, osoby i inne zgłoszenia. Odpowiada na dwa pytania: co zrobiono dla tego zgłoszenia i do których zgłoszeń należy ten commit.

Jest eksperymentalny, więc jego wywołania mogą się jeszcze zmienić.

## Powiąż kod na stronie zgłoszenia

Wklej adres pull requesta, commita albo gałęzi w części **Kod** i wybierz **Powiąż**. Tracker odczytuje z adresu, co to jest, dla GitHuba, GitLaba, Gitei, Forgejo i Bitbucketa. Nigdy nie pyta tamtego serwera, więc działa to też z prywatnym repozytorium, a stanu pull requesta nie widać.

Powiązania dodaje i usuwa ten, kto może zmieniać zgłoszenie, a jedno i drugie widać w jego historii. Ten sam adres podany dwa razy to jedno powiązanie.

## Powiąż go ze skryptu albo z agenta

```bash
curl -X POST -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
  "$TRACKER/issues/WEB-3/links" -d '{"kind": "pull_request", "pull_request_url": "https://github.com/acme/web/pull/12"}'
```

| Rodzaj | Pola | Co wiąże |
| --- | --- | --- |
| `branch` | `repository_url`, `branch_name` | Gałąź |
| `commit` | `repository_url`, `commit_sha` | Commit, od 7 do 40 małych znaków szesnastkowych |
| `pull_request` | `pull_request_url` | Pull request albo merge request |
| `agent_session` | `target_id` | Sesję agenta przy dowolnym zgłoszeniu |
| `person` | `target_id` | Osobę z organizacji |
| `issue` | `target_id`, `relation` | Inne zgłoszenie, z `blocks` albo `relates` |

- Ponowne wysłanie tego samego zwraca istniejące powiązanie, więc agent może wysyłać swoje commity tak często, jak chce.
- Adres jest zapisywany bez nazwy użytkownika, hasła i parametrów zapytania.
- Zgłoszenie mieści najwyżej 500 powiązań.
- `GET /issues/{key}/links` wymienia je, a `DELETE /issues/{key}/links/{link}` usuwa jedno.

## Przeszukaj graf

```bash
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/graph/search?q=acme&kinds=commit,pull_request"
curl -H "Authorization: Bearer $TOKEN" "$TRACKER/graph/nodes/issue/WEB-3"
```

`GET /graph/search` szuka zgłoszeń po kluczu i tytule, kodu po nazwie i adresie, sesji po agencie, a osób po nazwisku. Zwraca krótkie odnośniki. `GET /graph/nodes/{kind}/{id}` podaje potem jeden z nich z jego powiązaniami: dla commita wszystkie zgłoszenia, z którymi go powiązano.

Wyszukiwanie znajduje tylko to, co jest w projektach, które widzisz. Aplikacja z tokenem instalacji znajduje tylko swoje projekty i żadnych osób.

## Użyj go z klienta MCP

[Adres MCP](/pl/tracker/rest-api/#narzędzia-mcp) Trackera ma trzy narzędzia grafu:

| Narzędzie | Co robi |
| --- | --- |
| `graph.search` | Znajduje zgłoszenia, kod, sesje i osoby |
| `graph.get-node` | Podaje jeden z tych elementów z powiązaniami |
| `graph.add-link` | Wiąże pracę ze zgłoszeniem, po twoim potwierdzeniu |

## Czytaj dalej

- [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/)
- [Praca ze zgłoszeniami](/pl/tracker/issues/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
