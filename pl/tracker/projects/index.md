# Projekty, członkowie i wiki

> Kto widzi projekt w Skribly Tracker i co może w nim robić, jak działają podprojekty i jak prowadzić wiki z wersjami obok zgłoszeń.

Projekt jest otwarty dla całej organizacji, dopóki nie zdecydujesz inaczej. Ta strona opisuje trzy rzeczy, dzięki którym projekt jest czymś więcej niż listą zgłoszeń: osoby, które go widzą, projekty pod nim i jego wiki. Wszystko to pojawiło się w Trackerze 0.6.0.

## Wybierz, kto widzi projekt

1. Otwórz projekt i przejdź na kartę **Ustawienia**. Widzą ją kierownicy projektu i administratorzy organizacji.
2. W części **Członkowie i dostęp** włącz **Tylko członkowie widzą ten projekt** i naciśnij **Zapisz dostęp**.
3. Dodaj ludzi w części **Członkowie**: wybierz osobę i rolę, a potem naciśnij **Dodaj osobę**.

Dla wszystkich innych projekt nie istnieje. Jego adresy odpowiadają błędem 404, a on sam znika z list, liczników, wyszukiwania, raportów czasu, eksportów, skrzynki, REST API i narzędzi MCP. Administratorzy organizacji zawsze widzą każdy projekt. Gdy na liście nie ma nikogo, widzą go tylko oni.

## Nadaj osobie rolę

| Rola | Co może robić w projekcie |
| --- | --- |
| **Czytelnik** | Czyta |
| **Współpracownik** | Także pisze: zgłoszenia, komentarze, czas pracy i strony wiki |
| **Kierownik** | Także zmienia ustawienia, przepływ pracy, wersje i członków oraz to, co napisali inni |

- W otwartym projekcie osoba spoza listy pracuje jako współpracownik. Rola z listy to zastępuje, więc wpisany na nią czytelnik tylko czyta.
- Rola w organizacji to górna granica: obserwator organizacji tylko czyta, niezależnie od roli w projekcie.
- Tworzenie, archiwizowanie, przywracanie i przenoszenie projektu oraz webhooki należą do administratorów.
- Zgłoszenie można przypisać tylko komuś, kto widzi jego projekt.

## Usuń osobę z projektu

Naciśnij **Usuń** przy osobie i potwierdź. Osoba traci rolę, a jeśli projekt widzą tylko członkowie, także cały projekt. Dwie rzeczy zostają na jakiś czas: przypisane do niej zgłoszenia, dopóki ktoś tego nie zmieni, oraz kopia listy zgłoszeń, którą jej przeglądarka trzyma do pracy bez sieci, aż do następnego połączenia z Trackerem, najwyżej 24 godziny.

## Umieść projekt pod innym

Administrator wybiera **Projekt nadrzędny** w formularzu nowego projektu albo w ustawieniach istniejącego. Projekty mogą mieć najwyżej pięć poziomów.

- Strona wszystkich projektów jest drzewem, a podprojekt pokazuje swoje miejsce nad nazwą.
- Karta **Przegląd** wymienia podprojekty z ich otwartymi zgłoszeniami, obok wykresów zgłoszeń utworzonych i zamkniętych w kolejnych tygodniach oraz otwartych według statusu.
- **Z podprojektami** na liście zgłoszeń, tablicy, planie wersji i w raporcie czasu dołącza aktywne projekty leżące niżej. Domyślnie jest wyłączone.
- Na tablicy kolumny o tej samej nazwie i kategorii łączą się w jedną. Kartę można przesunąć tylko do statusu, który ma jej własny projekt.
- Archiwizacja projektu zostawia jego podprojekty aktywne. Zarchiwizowany projekt nie przyjmuje nowych.

### Kto widzi podprojekt

Podprojekt idzie za projektem nad nim: kto widzi tamten, widzi też podprojekt i ma w nim tę samą rolę. Aby dać mu własną listę, wyłącz **Taki sam dostęp jak w** projekcie nadrzędnym; nowa lista zacznie się od kopii. Ponowne włączenie przełącznika usuwa tę listę. Przeniesiony projekt zachowuje swój dostęp, więc przeniesienie nigdy nie odsłania ukrytego projektu.

## Prowadź wiki

Karta **Wiki** w projekcie jest na to, co jest ważne dłużej niż jedno zgłoszenie: ustalenia, instrukcje i zasady pracy zespołu. Czyta ją każdy, kto widzi projekt, a pisze każdy, kto może tworzyć w nim zgłoszenia.

1. Naciśnij **Nowa strona** albo, w pustej wiki, **Napisz pierwszą stronę**.
2. Podaj tytuł i napisz treść w Markdown. **Podgląd** pokazuje, jak będzie wyglądać.
3. Jeśli strona ma leżeć pod inną, wybierz ją w polu **Strona nadrzędna**. Strony mogą mieć najwyżej sześć poziomów.
4. Jeśli chcesz, wypełnij pole **Co się zmieniło**, a potem zapisz.

`[[Tytuł strony]]` prowadzi do innej strony, a `[[Tytuł strony|Twoje słowa]]` robi to pod Twoimi słowami. Gdy takiej strony jeszcze nie ma, odnośnik otwiera nową. Klucz zgłoszenia, na przykład `WEB-12`, sam staje się odnośnikiem.

Wyszukiwanie z górnego paska pokazuje nad zgłoszeniami najwyżej trzy pasujące strony wiki.

### Porównaj i przywróć wersje

Każda zapisana treść to wersja z autorem i godziną. **Historia** je wymienia: wybierz dwie i naciśnij **Porównaj**, aby zobaczyć je wiersz po wierszu. **Przywróć tę wersję** przywraca starą treść jako nową wersję, więc nic, co było pomiędzy, nie ginie.

### Gdy dwie osoby edytują tę samą stronę

Jeśli ktoś zapisze stronę, gdy ją piszesz, Twój zapis zostanie odrzucony, a treść zostanie w formularzu. Możesz obejrzeć tamte zmiany, pracować dalej na swojej treści od najnowszej wersji albo porzucić swoją i wczytać tamtą.

### Usuń stronę

Stronę może usunąć osoba, która ją utworzyła, kierownik projektu albo administrator. Wszystkie jej wersje znikają na zawsze, a strony leżące niżej przechodzą poziom wyżej. Stronę startową można usunąć dopiero wtedy, gdy zastąpi ją inna.

## Czytaj dalej

- [Praca ze zgłoszeniami](/pl/tracker/issues/)
- [Ocena pracy agentów](/pl/tracker/agent-work/)
- [Limity API i webhooków](/pl/tracker/limits/)
