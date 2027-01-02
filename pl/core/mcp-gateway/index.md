# Brama MCP Skribly

> Brama MCP pod mcp.skribly.pl daje agentom programującym narzędzia Skribly Tracker, Skribly ID i newslettera z Twoimi własnymi uprawnieniami w jednej organizacji, przez jedno logowanie skribly-mcp. W następnym wydaniu.

Brama MCP pod `mcp.skribly.pl` to jeden punkt MCP przed aplikacjami Skribly. Agent połączony z nią dostaje narzędzia każdej aplikacji za nią, działa z Twoimi własnymi uprawnieniami w jednej organizacji i nigdy nie trzyma własnego klucza. Twój agent dociera do niej przez `skribly-mcp`, lokalny serwer MCP obszaru roboczego Skribly, po jednym logowaniu: zobacz [Logowanie przez skribly-mcp login](/pl/core/mcp-login/).

Skribly to prywatny, niekomercyjny projekt pięciu współautorów, teraz z otwartym kodem. Brama jest jedną z jego wspólnych części, tak jak [`@skribly/core`](/pl/core/).

<Aside type="note" title="W następnym wydaniu">
Brama działa pod `mcp.skribly.pl` od 24 grudnia 2026 r., a Skribly ID umie wymieniać jej tokeny od 26 grudnia 2026 r. Logowanie osoby przez `skribly-mcp login` nie jest jeszcze otwarte, więc jej narzędzi nie da się wywołać. Otworzą się w następnym wydaniu: najpierw Skribly Tracker, potem Skribly ID i newsletter.
</Aside>

## Jak to działa

1. Twój agent uruchamia `skribly-mcp` na Twoim komputerze, przez standardowe wejście i wyjście, tak jak każdy lokalny serwer MCP.
2. Po `skribly-mcp login` serwer wypisuje narzędzia bramy po swoich i przekazuje każde wywołanie do `https://mcp.skribly.pl/mcp?org=<id organizacji>` przez Streamable HTTP, z tokenem dostępu, który Skribly ID dało Ci dla bramy.
3. Brama sprawdza ten token, a potem prosi Skribly ID o wymianę na token tej jednej aplikacji, do której należy narzędzie, ograniczony do Twoich zakresów w tej aplikacji i do organizacji z adresu.
4. Aplikacja odpowiada tak, jak odpowiada Tobie: z Twoją rolą w tej organizacji, a agent działa w Twoim imieniu. Narzędzie, które coś zmienia, nadal najpierw pyta Ciebie.

Brama nie ma bazy danych i nie zachowuje kopii odpowiedzi aplikacji. Listy narzędzi aplikacji czyta ponownie co dziesięć minut, a aplikacja, która nie odpowiada, traci tylko własne narzędzia.

## Aplikacje za bramą

| Aplikacja | Narzędzia, które widzi Twój agent | Do czego sięgają |
| --- | --- | --- |
| Skribly Tracker | [Narzędzia MCP Trackera](/pl/tracker/rest-api/#narzędzia-mcp) z `tracker.` na początku, na przykład `tracker.issues.list-issues`, `tracker.issues.show-issue` i `tracker.comments.add-comment` | Projekty, zgłoszenia, komentarze i statusy organizacji, z Twoją rolą w niej; każde narzędzie zapisu prosi o potwierdzenie |
| Skribly ID | `id.me.whoami`, `id.me.list-my-organisations`, `id.orgs.get-org`, `id.orgs.list-members` | Kim jesteś w organizacji, organizacje, do których należysz, z Twoją rolą, sama organizacja i jej członkowie z imienia i roli (tylko dla jej administratorów i właściciela) |
| Newsletter | `newsletter.subscribers.count-subscribers`, `newsletter.issues.list-issues`, `newsletter.issues.send-history`, `newsletter.issues.save-draft` | Liczby subskrybentów, wydania, historia wysyłek i zapisany szkic; zapis szkicu najpierw pyta i nigdy niczego nie wysyła |

Żadne narzędzie za bramą nie zwraca adresu e-mail. Narzędzie newslettera, które wypisuje adresy subskrybentów, nigdy nie jest dostępne przez bramę, bez względu na Twoją rolę. W newsletterze właściciel i administratorzy mają liczby, historię wysyłek i szkice, a członkowie i obserwatorzy wydania.

## Nazwy narzędzi

Narzędzie bramy nosi nazwę swojej aplikacji i własnego narzędzia aplikacji: `tracker.issues.list-issues` to `issues.list-issues` Trackera. Lokalne narzędzia `skribly-mcp`, takie jak `plan.status` i `repo.todo`, zachowują swoje nazwy. Gdyby narzędzie bramy miało kiedyś tę samą nazwę co lokalne, wygrywa lokalne.

## Czego brama nigdy nie robi

- Żadne narzędzie za nią nie wdraża, nie wysyła e-maili do subskrybentów, niczego nie usuwa na zawsze i nie zwraca sekretu.
- Narzędzie, które coś zmienia, prosi Cię o potwierdzenie, zanim się wykona. Brama przekazuje pytanie Twojemu agentowi; klient, który nie umie zapytać, dostaje odmowę i nic się nie zmienia.
- Tekst napisany przez ludzi, na przykład opis zgłoszenia albo komentarz, przychodzi oznaczony jako dane, a nie polecenia dla agenta.
- Tytuły i opisy narzędzi są sprawdzane pod kątem czegokolwiek, co wygląda na sekret, zanim trafią na listę, a taki tekst jest usuwany.
- Twój token trafia do bramy i nigdzie indziej; każda aplikacja dostaje od Skribly ID własny krótko ważny token, nigdy Twój.

## Powiązane strony

<CardGrid>
  <LinkCard title="Logowanie przez skribly-mcp login" href="/pl/core/mcp-login/" description="Zaloguj się raz, wybierz organizację, sprawdź logowanie i wyloguj się." />
  <LinkCard title="Narzędzia MCP Trackera" href="/pl/tracker/rest-api/#narzędzia-mcp" description="Własne narzędzia Trackera i wywołania REST, które odwzorowują." />
  <LinkCard title="Jak łączą się aplikacje" href="/pl/core/connecting/" description="Która aplikacja rozmawia z którą, przez co i z jakimi poświadczeniami." />
  <LinkCard title="Bezpieczeństwo" href="/pl/security/" description="Jak zgłosić problem i co chroni Skribly." />
</CardGrid>
