# Ocena pracy agentów

> Zapis pracy zgłoszenia w Skribly Tracker - co zrobił agent programujący, czego zapis nie obejmuje, jak przyjąć lub zwrócić pracę i ustawić limity.

Gdy agent programujący pracuje nad zgłoszeniem, otwiera przy nim sesję. **Zapis pracy** zgłoszenia zbiera wszystkie sesje na jednej stronie: plan, reguły, pytania, sprawdzenia, tokeny i koszt. Potem człowiek mówi, czy przyjmuje tę pracę.

:::note[Kto dziś wysyła zapisy]
Tracker przyjmuje zapisy pracy od wersji 0.6.0. Twój agent albo skrypt może je wysyłać przez [REST API](/pl/tracker/api/). agent-skills wysyła je od wersji 0.6.0, ale dopiero gdy włączysz jego [hak zapisu pracy](/pl/skills/tooling/#zapis-pracy). Skribly Agent wysyła je od wersji 1.3.0, na początku też ma to wyłączone.
:::

## Zobacz, co zrobił agent

Otwórz zgłoszenie i wybierz **Zapis pracy** obok **Sesje agentów**. Na górze są sumy całego zgłoszenia, potem decyzja człowieka, a dalej kolejne sesje, od najnowszej.

| Część | Co pokazuje |
| --- | --- |
| **Plan** | Kroki, które agent sobie wyznaczył, ze stanem każdego |
| **Obowiązujące reguły** | Nazwa, wersja i odcisk każdego pliku reguł, na przykład `AGENTS.md` |
| **Pytania i odpowiedzi** | O co agent prosił i kto albo która reguła odpowiedziała |
| **Sprawdzenia** | Polecenia, które uruchomił, każde udane albo nieudane |
| **Tokeny i koszt** | Tokeny według modelu, z kosztem, gdy jest znany |

**Drukuj** daje czystą stronę na papier albo do PDF, a **Pobierz JSON** zapisuje ten sam zapis jako plik. Zapis widzi każdy, kto widzi zgłoszenie.

**Agenci AI → Zapisy pracy** wymienia wszystkie zgłoszenia, nad którymi pracowali agenci, w projektach, które widzisz. Listę zawęzisz według projektu, agenta i decyzji. Praca, której nikt nie ocenił, ma opis **Bez decyzji**; na telefonie wygodniej przejrzeć ją na stronie **Do zatwierdzenia** z paska bocznego.

## Czego zapis nie obejmuje

W zapisie jest to, co zgłosił agent. Tracker nie śledzi agenta i nie uzupełnia luk: gdy coś nie przyszło, strona o tym mówi, na przykład „Agent nie podał sprawdzeń”.

- **Koszt przy abonamencie.** Abonament nie ma kosztu za sesję, więc strona pokazuje tokeny i słowo **Abonament**.
- **Koszt bez znanej stawki.** Widać go jako **Bez ceny** i jest policzony obok sumy, nigdy zgadywany.
- **Spóźnione wpisy.** Sesja przyjmuje wpisy przez 24 godziny po zakończeniu, a później już żadnych.
- **Poprawki.** Pojedynczego wpisu nie da się zmienić ani usunąć. Znika tylko razem z usuniętym zgłoszeniem.

Sesja pokazuje 200 najnowszych wpisów każdego rodzaju. Sumy liczą wszystkie.

## Czytaj sprawdzenia i zgody

Sprawdzenie to polecenie i jego wynik, na przykład `npm test` oraz **Udane** albo **Nieudane**. Liczba na górze mówi, ile ze wszystkich sprawdzeń się udało.

Zgoda to pytanie, które agent zadał, zanim poszedł dalej. Odpowiedź to **Zgoda**, **Odmowa** albo **Bez odpowiedzi**, razem z osobą lub regułą, która jej udzieliła. Gdy program zgłasza, że odpowiedział człowiek, ale nie może powiedzieć kto, strona pokazuje **Człowiek**.

## Przyjmij, zwróć albo odrzuć pracę

1. Otwórz **Zapis pracy** i przeczytaj go.
2. W części **Decyzja** wybierz sesję, jeśli jest ich kilka, i dodaj notatkę, jeśli chcesz.
3. Wybierz **Przyjmij**, **Zwróć do poprawy** albo **Odrzuć**.

Przy decyzji zostają Twoje imię i nazwisko oraz godzina. Późniejsza decyzja nie kasuje wcześniejszej: liczy się ostatnia, a pozostałe są w części **Wcześniejsze decyzje**. Decyzja nie zmienia statusu zgłoszenia ani jego pull requesta.

Decydować może każdy, kto może zmieniać zgłoszenie, ale tylko po zalogowaniu do Trackera. Każdy token API jest odrzucany, także osobisty, bo może go mieć agent.

## Ustaw miesięczny limit

Ustawia go kierownik projektu albo administrator w **Ustawienia → Limity agentów AI**.

1. Wypełnij pole **Koszt na miesiąc** z walutą, pole **Sesje na miesiąc** albo oba. Puste pole oznacza brak limitu.
2. Zapisz. Karta pokazuje, ile zużyto dotąd w miesiącu kalendarzowym.

Przy 80 procentach kierownicy dostają komunikat w skrzynce, a przy wyczerpaniu limitu następny. Od tej chwili nie zacznie się żadna nowa sesja, a trwająca działa do końca. Aby iść dalej, podnieś limit albo naciśnij **Pozwól zacząć jeszcze jedną sesję**.

- Koszt to ten, który zgłaszają agenci. Agenta, który nic nie zgłasza, zatrzyma tylko liczba sesji.
- Liczy się tylko koszt w walucie limitu. Nic nie jest przeliczane.
- Przy abonamencie użyj liczby sesji, bo nie ma kosztu do liczenia.
- Tokeny API nie mogą zmieniać limitu.

## Czytaj dalej

- [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/)
- [Projekty, członkowie i wiki](/pl/tracker/projects/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
