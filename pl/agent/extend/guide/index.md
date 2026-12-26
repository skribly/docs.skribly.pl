# Przewodnik: rozbuduj agenta

> Jak dostać wtyczkę do Skribly Agent z życzenia - co napisać, do czego wtyczka ma dostęp, jak ją przejrzeć, włączyć i zmienić, jak trzymać wtyczki w profilu oraz trzy przykłady krok po kroku, które zostają na Twoim komputerze.

Ten przewodnik prowadzi od pomysłu do działającej wtyczki w [Rozbuduj agenta](/pl/agent/extend/). Opisujesz, czego Ci brakuje, jeden z Twoich agentów programujących buduje wtyczkę pod strażnikiem aplikacji, a Ty ją przeglądasz i włączasz. Trzy przykłady idą tą samą drogą; każdy działa na Twoim komputerze i nic nie wysyła do żadnej usługi.

## Zanim zaczniesz

- Skribly Agent 1.2.0 lub nowszy, z zainstalowanym i zalogowanym **Claude Code** albo **Codex**. Tylko ci dwaj agenci mogą budować wtyczkę, bo aplikacja umie ich pilnować.
- Budowanie to praca Twojego agenta na Twoim logowaniu: kosztuje tyle, ile sesja tego agenta. Aplikacja ustawia limit czasu oraz, dla Claude Code z pozwoleniem na czytanie historii w **Ustawienia → Prywatność**, budżet.
- Wtyczka to kod. Zanim ją włączysz, czytasz, co dodaje i jaka jest zmiana, i zaznaczasz tylko te uprawnienia, których potrzebuje.

## Droga każdego rozszerzenia

<Steps>

1. **Opisz.** Naciśnij **Opisz nowe rozszerzenie**, napisz życzenie własnymi słowami i sprawdź podpowiedzianą nazwę.

2. **Zbuduj.** Wybierz agenta, sprawdź **Limit czasu (minuty)** i **Budżet (USD)** i naciśnij **Zbuduj**. Agent pracuje we własnym folderze wtyczki; każdy skończony krok trafia do historii wtyczki.

3. **Przejrzyj.** Gdy agent skończy, otwiera się strona przeglądu: co wtyczka dodaje, jej uprawnienia prostymi słowami, zmiana i **Uruchom testy wtyczki**, które najpierw pyta.

4. **Włącz.** Zaznacz uprawnienia, na które pozwalasz, i naciśnij **Włącz z zaznaczonymi**.

5. **Używaj.** W **Użyj wtyczki** każde polecenie i element stanu ma przycisk; odpowiedź elementu stanu pojawia się pod przyciskami.

6. **Zmieniaj.** **Zmień to rozszerzenie** na stronie przeglądu uruchamia nowe życzenie tą samą drogą; wynik to nowy stan do przeglądu.

</Steps>

## Napisz dobre życzenie

- **Jedno zadanie na wtyczkę.** „Pokaż liczbę słów mojego szkicu” buduje się szybciej i przegląda łatwiej niż narzędzie, które robi pięć rzeczy.
- **Powiedz, gdzie są jej dane.** Wtyczka czyta i zapisuje tylko we własnym folderze, więc wskaż plik w `data/`, na przykład `data/draft.md`, i powiedz, kto go tam kładzie.
- **Powiedz, czego może używać.** Podaj program, który uruchamia (`git`, `ollama`), albo host, z którym się łączy. Wtyczka bez uprawnień nie czyta żadnego pliku i nie sięga do sieci.
- **Powiedz, co zobaczysz.** Element stanu odpowiada jedną linią tekstu; polecenie wykonuje pracę i zapisuje wynik do pliku.
- **Poproś o testy z udawanym kontekstem.** Testy działają bez sieci i, w następnym wydaniu, w piaskownicy systemu operacyjnego, więc nie powinny potrzebować prawdziwego programu ani Twojego prawdziwego pliku.
- **Niech wywołania będą krótkie.** Każde wywołanie wtyczki ma 30 sekund, a uruchomiony przez nią program najwyżej 60.

## Do czego wtyczka ma dostęp

| Co | Jak to jest zadeklarowane | Na stronie przeglądu jako |
| --- | --- | --- |
| Pliki we własnym folderze | `{ "kind": "files", "paths": ["data"], "write": true }` | **Czytać i zapisywać pliki w** `data` |
| Hosty https | `{ "kind": "network", "hosts": ["example.org"] }` | **Łączyć się przez https z** `example.org` |
| Programy na Twoim komputerze | `{ "kind": "commands", "programs": ["git"] }` | **Uruchamiać programy bez powłoki** `git` |

Nic więcej: kod wtyczki działa w ukrytym oknie bez Node, bez własnego okna i bez zapytań poza aplikacją. Dostaje `context.files`, `context.net`, `context.programs`, `context.t` i `context.log`, a każde wywołanie jest sprawdzane wobec zaznaczonych uprawnień. Program dostaje listę argumentów, nigdy powłokę, i startuje w folderze wtyczki.

## Trzy przykłady krok po kroku

<CardGrid>
  <LinkCard title="Statystyki szkicu" href="/pl/agent/extend/word-count/" description="Narzędzie do plików: liczba słów i czas czytania szkicu w Markdownie, bez uprawnień poza własnym folderem danych." />
  <LinkCard title="Lokalne podsumowanie notatek" href="/pl/agent/extend/local-summary/" description="Podsumowanie notatek z modelu działającego na Twoim komputerze, przez Ollamę, bez uprawnienia do sieci." />
  <LinkCard title="Puls projektu" href="/pl/agent/extend/project-pulse/" description="Pomocnik projektu: gałąź i zmienione pliki jednego repozytorium oraz notatka z dzisiejszych commitów, przez git." />
</CardGrid>

## Trzymaj wtyczki w profilu

<Aside type="note" title="W następnym wydaniu">
Profile rozszerzeń wejdą w następnym wydaniu. W Skribly Agent 1.2.0 życzenie każdej wtyczki jest w jej historii, ale profili jeszcze nie ma.
</Aside>

**Profile** w **Rozbuduj agenta** zapisują Twoje wtyczki jako nazwany profil, każdą z opisem do ponownego zbudowania: pierwszym życzeniem i zmianami, o które prosiłeś później, odczytanymi z historii wtyczki. Profil trzymasz na tym komputerze albo, dla zespołu, w otwartym repozytorium; projekt wybiera swój profil. **Eksportuj profile** zapisuje jeden plik, a **Importuj profile** pokazuje, co jest w pliku, zanim cokolwiek zapisze. Na innym komputerze albo po aktualizacji, która wyłączyła wtyczkę, **Zbuduj ponownie** otwiera formularz życzenia z zachowanym opisem. Profil nigdy nie włącza wtyczki ani nie daje uprawnień: każda odbudowana wtyczka przechodzi przez stronę przeglądu. Zobacz [Rozbuduj agenta](/pl/agent/extend/#profile-rozszerzeń).

## Gdy coś pójdzie nie tak

| Co widzisz | Co zrobić |
| --- | --- |
| **Ma błędy** | Przeczytaj **Co trzeba poprawić** i naciśnij **Zmień to rozszerzenie** z tym tekstem jako życzeniem |
| Wywołanie kończy się błędem z „not declared” albo „not granted” w dzienniku | Wtyczka poprosiła o coś, czego jej manifest nie deklaruje albo czego nie zaznaczyłeś. Zaznacz to, jeśli tego potrzebuje, albo poproś o zmianę |
| **Zmieniona od włączenia** | Jej pliki zmieniły się po włączeniu. Przeczytaj zmianę i włącz ją ponownie |
| Element stanu albo polecenie przekracza czas | Wywołanie ma 30 sekund. Poproś o mniejsze zadanie albo mniejsze dane wejściowe |
| **Wymaga aktualizacji** | Zbudowana dla innej wersji API wtyczek. Naciśnij **Zaktualizuj dla tej wersji** |

## Powiązane strony

<CardGrid>
  <LinkCard title="Rozbuduj agenta" href="/pl/agent/extend/" description="Strona przeglądu, uprawnienia, historia, piaskownica i budowanie z życzenia." />
  <LinkCard title="Rozszerzenia" href="/pl/agent/extensions/" description="Prompty, reguły, skille, serwery MCP i polecenia dla agenta albo technologii." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Każde połączenie, także zapytania wtyczek, i przełącznik sieci." />
</CardGrid>
