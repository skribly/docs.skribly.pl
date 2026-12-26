# Głębsze zmiany: fork agenta

> Jak zmienić kod samego Skribly Agent, gdy wtyczka nie wystarcza - klon publicznego źródła albo Twój własny klon, worktree git na gałęzi fork/<nazwa>, budowanie po pytaniu, wersja deweloperska z własnym folderem danych obok zainstalowanej aplikacji i szkic pull requesta tylko wtedy, gdy go naciśniesz.

<Aside type="note" title="W następnym wydaniu">
Fork agenta pojawi się w następnym wydaniu Skribly Agent. Wersja 1.2.0, najnowsze wydanie, nie ma jeszcze **Głębszych zmian**; tam nadal możesz sklonować [github.com/skribly/agent](https://github.com/skribly/agent) i zbudować go ręcznie.
</Aside>

[Wtyczka](/pl/agent/extend/) dodaje coś do aplikacji, ale nie zmieni samej aplikacji. Do zmiany własnego kodu Agenta, na przykład własnego widoku, usługi albo poprawki, fork agenta daje Ci kopię źródła do pracy. Zmianę wypróbowujesz jako osobną wersję deweloperską, obok zainstalowanej aplikacji i nigdy zamiast niej, a potem możesz ją zaproponować jako szkic pull requesta.

Otwórz [Rozbuduj agenta](/pl/agent/extend/) i naciśnij **Głębsze zmiany**. Pod listą wtyczek otwiera się karta **Głębsze zmiany: fork agenta**.

## Zanim zaczniesz

- `git` i Node.js 20.19 albo nowszy z `npm` w `PATH`: budowanie uruchamia własne `npm ci` i `npm run build` źródła.
- Około 2 GB wolnego miejsca na dysku na każdą zmianę: każda zmiana ma własne `node_modules` i własnego Electrona.
- Tylko do szkicu pull requesta: [GitHub CLI](https://cli.github.com) zalogowany przez `gh auth login`. Aplikacja używa logowania gh i nigdy nie przekazuje własnego tokenu.
- Przełącznik **Bez połączeń sieciowych aplikacji** w **Ustawienia → Prywatność i sieć** wyłączony. Gdy jest włączony, klonowanie, pobranie `develop`, budowanie i szkic odmawiają działania; zobacz [Dane i sieć](/pl/agent/data-and-network/).

## Zrób zmianę

<Steps>

1. **Wybierz źródło.** **Sklonuj publiczne repozytorium** klonuje `github.com/skribly/agent` do `agent-fork/source` w katalogu danych aplikacji; karta oznacza je jako **Klon aplikacji**. **Wskaż swój klon** bierze klon, który już masz: główny folder repozytorium git, którego `package.json` nazywa pakiet `skribly-agent`; karta oznacza go jako **Twój klon**. W Twoim klonie następny krok dodaje tam worktree i gałąź. **Zmień źródło** wybiera później inny folder.

2. **Utwórz worktree.** Wpisz **Nazwę zmiany** (od 2 do 40 małych liter, cyfr albo łączników) i naciśnij **Utwórz worktree**. Aplikacja tworzy worktree git w `agent-fork/worktrees/<nazwa>` na gałęzi `fork/<nazwa>`, utworzonej od `develop` źródła, bo pull requesty trafiają do `develop`. W klonie aplikacji najpierw pobiera `develop`. Gałąź o tej nazwie, która już istnieje, jest podejmowana ponownie.

3. **Pracuj w nim ze swoimi agentami.** **Otwórz jako projekt** dodaje worktree do Twoich projektów, więc Twoi agenci, diff i commit działają tam jak w każdym innym projekcie. Zrób commit tego, co zmienisz.

4. **Zbuduj.** **Zbuduj** najpierw pyta i mówi, co się uruchomi: `npm ci && npm run build` w worktree. Skrypty instalacji i budowania tego źródła działają z Twoimi uprawnieniami i pobierają pakiety z rejestru npm; trwa to kilka minut. Karta pokazuje **Buduje się**, potem **Zbudowana** albo **Błąd budowania**, a **Dziennik budowania i uruchomienia** trzyma wyjście.

5. **Wypróbuj.** **Uruchom wersję deweloperską** uruchamia własnego Electrona worktree na zbudowanej aplikacji, z własnym folderem danych (`agent-fork/data/<nazwa>`) i własnym wpisem w systemowym magazynie haseł; jej nazwa kończy się na „ (fork)”. **Zatrzymaj wersję deweloperską** kończy ją razem z procesami pomocniczymi. Naraz działa jedna wersja deweloperska, a wszystkie zatrzymują się, gdy zamykasz aplikację. Po nowych commitach karta mówi **Są commity nowsze niż zbudowana wersja. Zbuduj ją jeszcze raz, aby je zobaczyć.**

6. **Zaproponuj ją.** **Szkic pull requesta** pokazuje commity ponad `develop` oraz **Tytuł** i **Opis** utworzone z nich, które edytujesz. Nic nie jest wysyłane, dopóki nie naciśniesz **Utwórz szkic pull requesta**; zobacz [Szkic pull requesta](#szkic-pull-requesta).

</Steps>

Karta wypisuje każdą zmianę z jej gałęzią, folderem i stanem, więc możesz do zmiany wrócić później.

## Co zostaje oddzielone od zainstalowanej aplikacji

Wersja deweloperska to druga kopia aplikacji, która działa obok tej, którą zainstalowałeś. Nigdy jej nie zastępuje i nie rusza tego, co należy do zainstalowanej aplikacji:

| Co | Zainstalowana aplikacja | Wersja deweloperska |
| --- | --- | --- |
| Program | Aplikacja, którą zainstalowałeś, aktualizowana samodzielnie | Własny Electron worktree na zbudowanym źródle |
| Folder danych | Katalog danych aplikacji | `agent-fork/data/<nazwa>` w katalogu danych aplikacji |
| Zapisane sekrety | Jej wpis w systemowym magazynie haseł | Własny wpis, pod nazwą z „ (fork)” |
| Linki `skribly:` | Otwiera je zainstalowana aplikacja | Nie są rejestrowane |
| Plik lokalnego API `~/.skribly/control.json` i polecenie `skribly` | Należą do zainstalowanej aplikacji | Nigdy nie są uruchamiane, zapisywane ani instalowane |

Źródło sprzed forka agenta nie ma pliku `src/main/fork-build.ts`, który rozdziela te rzeczy, więc zmiana utworzona z niego nigdy nie jest uruchamiana. Zacznij taką zmianę od nowa od nowszego `develop`.

Wersja deweloperska to Twoja własna kompilacja wybranego źródła. Działa z Twoimi uprawnieniami, jak `npm run dev` w terminalu, i nie ma piaskownicy.

## Szkic pull requesta

Szkic to jedyny krok, który coś zapisuje na GitHubie, i działa tylko po Twoim naciśnięciu:

1. GitHub CLI sprawdza, kim jesteś i czy możesz wypychać do `skribly/agent`.
2. Jeśli nie możesz, tworzy Twój fork `skribly/agent` na GitHubie, gdy jeszcze go nie masz.
3. git wypycha tam gałąź `fork/<nazwa>`, z poświadczeniem gh tylko dla tego jednego pusha.
4. `gh pr create --draft` otwiera szkic do `develop` w `skribly/agent`.

Szkic jest odrzucany, dopóki zmiana ma niezacommitowane pliki albo nie ma commita ponad `develop`. Nic nie jest scalane: opiekun przegląda szkic jak każdy inny pull request. Gdy szkic istnieje, na karcie pojawia się **Otwórz szkic na GitHubie**. Zanim oznaczysz go jako gotowy, przeczytaj [przewodnik dla współtwórców](https://github.com/skribly/agent/blob/main/CONTRIBUTING.md).

## Usuń zmianę

Kosz obok zmiany najpierw pyta. **Usuń zmianę** zatrzymuje jej wersję deweloperską, usuwa worktree i jego folder danych, a gałąź `fork/<nazwa>` zostawia w źródle, więc możesz utworzyć zmianę od nowa z tej gałęzi. Gdy zmiana ma niezacommitowane pliki, pytanie mówi, że zostaną utracone.

## Sieć i przełącznik

Nic w forku agenta nie startuje samo: klonowanie, tworzenie zmiany, budowanie, uruchamianie i szkic czekają na Twoje kliknięcie.

| Krok | Dokąd idzie |
| --- | --- |
| Klonowanie publicznego repozytorium, tworzenie zmiany w klonie aplikacji | `github.com/skribly/agent` (klon i pobranie `develop`) |
| Budowanie | Rejestr npm, przez `npm ci` |
| Szkic pull requesta | `github.com`, przez GitHub CLI i jeden `git push` |
| Uruchomienie wersji deweloperskiej | Sam fork agenta nigdzie; wersja deweloperska to kopia aplikacji z własnymi ustawieniami |

Przełącznik **Bez połączeń sieciowych aplikacji** zatrzymuje klonowanie, budowanie i szkic. Arkusz prywatności aplikacji wypisuje je jako **Fork agenta (głębsze zmiany)**.

## Gdy coś pójdzie nie tak

- **„Ten folder nie jest źródłem Skribly Agent”**: wskaż główny folder klonu, ten z `package.json` pakietu `skribly-agent`, a nie folder w jego środku.
- **„Najpierw zbuduj tę zmianę”** albo **„W tej zmianie nie ma Electrona. Zbuduj ją jeszcze raz.”**: naciśnij **Zbuduj** i poczekaj na **Zbudowana**. Nieudane budowanie zostawia wyjście w **Dzienniku budowania i uruchomienia**; częstą przyczyną jest Node.js starszy niż 20.19.
- **„Budowanie skończyło się bez pliku out/main/index.js.”**: źródło nie zbudowało niczego, co aplikacja może uruchomić; sprawdź dziennik i zbuduj jeszcze raz.
- **„Zatrzymaj wersję deweloperską, zanim zbudujesz ją od nowa.”**: zmiany nie można budować ponownie, gdy działa.
- **Zmiana nigdy się nie uruchamia, a komunikat podaje `src/main/fork-build.ts`**: zmiana pochodzi ze źródła starszego niż fork agenta. Usuń ją i utwórz od nowa z obecnego `develop`.
- **Szkic mówi, że brakuje GitHub CLI albo nie jest zalogowany**: zainstaluj go z [cli.github.com](https://cli.github.com), uruchom w terminalu `gh auth login` i ponownie naciśnij **Utwórz szkic pull requesta**.
- **Karta pokazuje Brak folderu**: worktree usunięto poza aplikacją. Usuń zmianę; gałąź zostaje w źródle.

## Powiązane strony

<CardGrid>
  <LinkCard title="Rozbuduj agenta" href="/pl/agent/extend/" description="Wtyczki budowane z życzenia, strona przeglądu, uprawnienia i profile rozszerzeń." />
  <LinkCard title="Przewodnik: rozbuduj agenta" href="/pl/agent/extend/guide/" description="Od pomysłu do włączonej wtyczki, z trzema przykładami krok po kroku." />
  <LinkCard title="Worktree" href="/pl/agent/worktrees/" description="Jak aplikacja pracuje z worktree git." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Każde połączenie i przełącznik Bez połączeń sieciowych aplikacji." />
</CardGrid>
