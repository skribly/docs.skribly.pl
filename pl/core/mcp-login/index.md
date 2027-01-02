# Logowanie przez skribly-mcp login

> skribly-mcp login loguje Cię do bramy MCP Skribly przez Skribly ID, więc Twoi agenci widzą narzędzia bramy obok lokalnych: organizacja, SKRIBLY_ORG, --local-only, doctor, kody błędów i miejsce zapisu logowania. W następnym wydaniu.

`skribly-mcp` to lokalny serwer MCP obszaru roboczego Skribly. Twoi agenci uruchamiają go przez standardowe wejście i wyjście, a on odpowiada narzędziami tylko do odczytu o obszarze roboczym, jego planie i repozytoriach, bez własnej sieci. `skribly-mcp login` loguje Cię raz do [bramy MCP](/pl/core/mcp-gateway/); od tej pory ten sam serwer wypisuje też narzędzia bramy i wywołuje je z Twoimi uprawnieniami.

Ta strona dotyczy logowania. Serwer MCP Skribly Agent, `skribly mcp`, to inny serwer, opisany na stronie [Serwer MCP Skribly](/pl/agent/skribly-mcp/).

<Aside type="note" title="W następnym wydaniu">
`skribly-mcp login`, `logout` i narzędzia bramy są gotowe w linii rozwojowej `skribly-mcp`. Brama działa, ale Skribly ID nie przyjmuje jeszcze tego logowania; wszystko na tej stronie otworzy się w następnym wydaniu. `skribly-mcp` nie jest jeszcze opublikowany jako pakiet: w kopii jego repozytorium polecenie to `node scripts/skribly-mcp.mjs`.
</Aside>

## Zanim zaczniesz

- `skribly-mcp` jest zainstalowany dla Twoich agentów. `skribly-mcp install` zapisuje jeden wpis o nazwie `skribly` w każdym agencie, którego znajdzie: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Copilot w VS Code i Skribly Agent przez wpis Claude Code. `--dry-run` pokazuje, co by się zmieniło.
- Masz konto w Skribly ID i należysz do organizacji. Jej id jest na stronie Twojego konta w Skribly ID.

## Jak się zalogować

<Steps>

1. Uruchom logowanie ze swoją organizacją:

   ```bash
   skribly-mcp login --org <id organizacji>
   ```

2. Polecenie wypisuje adres Skribly ID i czeka pięć minut. Otwórz adres w przeglądarce, zaloguj się i zgódź na zakresy, o które prosi brama. Nic nie otwiera przeglądarki za Ciebie.

3. Przeglądarka wraca na `http://127.0.0.1:47823/callback`, a polecenie podaje, gdzie zapisało logowanie.

4. Uruchom agenta ponownie. `skribly-mcp` wypisuje teraz narzędzia bramy po swoich.

</Steps>

| Opcja | Co robi | Domyślnie |
| --- | --- | --- |
| `--org <id organizacji>` | Organizacja, w której działają Twoje wywołania. Bez niej aplikacje odmawiają większości wywołań, a polecenie to mówi | Brak |
| `--gateway <url>` | Inna brama, adres `https` bez zapytania | `SKRIBLY_MCP_GATEWAY`, a bez niej `https://mcp.skribly.pl` |
| `--port <n>` | Inny port dla powrotu; Skribly ID musi go znać | `47823` |
| `--lang pl` | Komunikaty po polsku; także `SKRIBLY_MCP_LANG` | Angielski |

Logowanie używa przepływu kodu autoryzacji z PKCE, jako klient publiczny bez sekretu. Powrót nasłuchuje tylko na `127.0.0.1` i przyjmuje jedną odpowiedź, która należy do tego logowania.

## Gdzie jest zapisane logowanie

Jeden plik JSON w trybie 0600, w folderze w trybie 0700, który może czytać tylko Twój użytkownik:

| System | Plik |
| --- | --- |
| macOS i Linux | `$XDG_CONFIG_HOME/skribly-mcp/credentials.json`, a bez niej `~/.config/skribly-mcp/credentials.json` |
| Windows | `%APPDATA%\skribly-mcp\credentials.json` |
| Dowolny | Plik wskazany przez `SKRIBLY_MCP_CREDENTIALS` |

Zawiera adresy bramy i Skribly ID, token dostępu i czas jego ważności, token odświeżania, zakresy i organizację. Plik, który jest dowiązaniem, leży w folderze będącym dowiązaniem albo może go czytać inny użytkownik, zostaje odrzucony i nigdy nie jest używany; lokalne narzędzia działają dalej, a jeden komunikat mówi dlaczego. Jak logowania ssh i innych narzędzi wiersza poleceń, plik może przeczytać każdy program, który uruchamiasz jako Ty.

Serwer sam odświeża token dostępu minutę przed jego wygaśnięciem albo po tym, jak brama go odrzuci. Kilka Twoich serwerów dzieli jedno odświeżenie, więc żaden nie zużywa tokenu odświeżania dwa razy. Nieużywane logowanie wygasa po 14 dniach. Żadne polecenie, komunikat ani odpowiedź narzędzia nie pokazuje tokenu.

## Wybór organizacji

Organizacja podana przy logowaniu jest zapisana razem z nim. `SKRIBLY_ORG` ma pierwszeństwo dla serwera uruchomionego z tą zmienną. Wielu agentów przekazuje uruchamianym serwerom tylko `PATH` i `HOME`, więc jeśli na niej polegasz, wpisz `SKRIBLY_ORG` do `env` wpisu `skribly`. Wartość, która nie jest id organizacji, wyłącza narzędzia bramy z jednym komunikatem; lokalne narzędzia działają dalej. Aby zmienić organizację, zaloguj się ponownie albo zmień `SKRIBLY_ORG`.

## Jak pojawiają się narzędzia bramy

- Zanim odpowie agentowi, serwer pobiera listę narzędzi bramy i czeka na nią najwyżej pięć sekund łącznie. Jeśli brama odpowie później, narzędzia zostają dodane wtedy, a agent dostaje wiadomość, że lista się zmieniła.
- Narzędzia bramy są po lokalnych, pod nazwami bramy, takimi jak `tracker.issues.list-issues` i `id.me.list-my-organisations`, z własnymi schematami i adnotacjami. Lokalne narzędzie zachowuje nazwę, jeśli narzędzie bramy ma taką samą.
- Lista jest czytana ponownie co dziesięć minut, a agent dostaje wiadomość, gdy się zmieniła.
- Każde wywołanie otwiera jedno połączenie z `https://mcp.skribly.pl/mcp?org=<id organizacji>` z Twoim tokenem i niczym innym z Twoich danych, nie idzie za przekierowaniem i kończy się, gdy agent anuluje wywołanie.
- Narzędzie, które coś zmienia, prosi Cię o potwierdzenie przez agenta, zanim się wykona.
- Bez zapisanego logowania serwer jest dokładnie serwerem lokalnym, tylko z lokalnymi narzędziami.

## Tylko lokalne narzędzia

`skribly-mcp serve --local-only` pomija bramę na jedno uruchomienie, nawet gdy jesteś zalogowany. Dodaj `--local-only` do argumentów wpisu `skribly` agenta, który ma widzieć tylko lokalne narzędzia.

## Sprawdź logowanie

`skribly-mcp doctor` uruchamia serwer, sprawdza wpis każdego agenta i kończy jedną linią `gateway`:

```text
ok         gateway        zalogowano do https://mcp.skribly.pl, organizacja <id organizacji>
none       gateway        brak logowania; uruchom skribly-mcp login, aby mieć narzędzia bramy
broken     gateway        <dlaczego zapisanego logowania nie da się użyć>
```

Pokazana organizacja to `SKRIBLY_ORG`, gdy jest ustawiona, a bez niej zapisana.

## Wylogowanie

`skribly-mcp logout` unieważnia logowanie w Skribly ID i usuwa plik. Jeśli Skribly ID jest nieosiągalne, plik i tak zostaje usunięty, a polecenie o tym mówi; logowanie wygasa wtedy samo w ciągu 14 dni.

## Gdy narzędzie bramy zawodzi

Lokalne narzędzia działają dalej, cokolwiek robi brama. Brama, która nie odpowiada przy starcie, zostawia tylko lokalne narzędzia i jeden komunikat. Nieudane wywołanie zwraca błąd narzędzia z problemem i jednym z tych kodów:

| Kod | Status | Co się stało | Co zrobić |
| --- | --- | --- | --- |
| `signed-out` | 401 | Nie ma logowania albo Skribly ID je zakończyło | Uruchom ponownie `skribly-mcp login` |
| `unauthorized` | 401 | Brama odrzuciła token nawet po odświeżeniu | Uruchom ponownie `skribly-mcp login` |
| `forbidden` | 403 | Twoje zakresy albo rola w organizacji nie pozwalają na to narzędzie | Poproś administratora organizacji |
| `refused` | 4xx | Brama odmówiła wywołania; jej własny powód, najwyżej 300 znaków, jest w `detail` | Przeczytaj `detail` |
| `rate-limited` | 429 | Za dużo wywołań; `retryAfter` mówi, ile czekać | Odczekaj i spróbuj ponownie |
| `unreachable` | 503 | Brama jest nieosiągalna | Spróbuj później |
| `refresh-failed` | 503 | Skribly ID nie mogło odnowić logowania; zapisane logowanie zostaje zachowane | Spróbuj później |
| `timeout` | 504 | Brak odpowiedzi na czas | Spróbuj później |
| `protocol` | 502 | Odpowiedź nie była poprawnym MCP | Zgłoś to |

## Zmienne

| Zmienna | Co robi |
| --- | --- |
| `SKRIBLY_ORG` | Organizacja wywołań, ważniejsza od zapisanej |
| `SKRIBLY_MCP_GATEWAY` | Brama, której używa logowanie, na przykład host testowy |
| `SKRIBLY_MCP_CLIENT_ID` | Inny identyfikator klienta w Skribly ID niż `skribly-mcp` |
| `SKRIBLY_MCP_CREDENTIALS` | Inny plik na logowanie |
| `SKRIBLY_MCP_LANG` | `pl` dla komunikatów po polsku |

## Powiązane strony

<CardGrid>
  <LinkCard title="Brama MCP Skribly" href="/pl/core/mcp-gateway/" description="Czym jest brama i jakie aplikacje są za nią." />
  <LinkCard title="Narzędzia MCP Trackera" href="/pl/tracker/rest-api/#narzędzia-mcp" description="Własne narzędzia Trackera i wywołania REST, które odwzorowują." />
  <LinkCard title="Serwer MCP Skribly" href="/pl/agent/skribly-mcp/" description="Serwer MCP Skribly Agent, inny serwer." />
  <LinkCard title="Jak łączą się aplikacje" href="/pl/core/connecting/" description="Która aplikacja rozmawia z którą, przez co i z jakimi poświadczeniami." />
</CardGrid>
