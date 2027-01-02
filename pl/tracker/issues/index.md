# Praca ze zgłoszeniami

> Lista zgłoszeń w Skribly Tracker - filtry, zapisane widoki, grupy i kolumny, skróty klawiszowe, zmiana wielu zgłoszeń naraz, eksport CSV, powiązania, kod i historia zmian.

Większość pracy ze zgłoszeniami odbywa się na liście. **Wszystkie zadania** w pasku bocznym pokazują zgłoszenia ze wszystkich projektów, które widzisz, a karta **Lista** w projekcie tylko jego własne. Obie mają te same filtry, te same klawisze i ten sam pasek do zmiany wielu zgłoszeń naraz.

![Lista zgłoszeń przykładowego projektu z trzema zaznaczonymi zgłoszeniami i paskiem pod nią, który zmienia ich status, osobę przypisaną, priorytet, wersję lub typ](../../../../assets/screens/tracker-list.webp)

## Znajdź zgłoszenia

Wiersz nad listą filtruje po tekście, statusie, osobie przypisanej i typie. **Status** to status projektu albo *Otwarte*, *Zamknięte* i *Wszystkie*. Włączone filtry stoją pod spodem: każdy zdejmiesz jednym kliknięciem, a wszystkie naraz przyciskiem **Wyczyść wszystko**. Liczba zgłoszeń oraz suma szacunków i zarejestrowanych godzin stoją nad tabelą i zmieniają się razem z filtrami. W projekcie z podprojektami przełącznik **Z podprojektami** dodaje zgłoszenia aktywnych projektów leżących niżej.

Wyszukiwanie z górnego paska otwiera tę samą listę i pokazuje nad nią najwyżej trzy pasujące [strony wiki](/pl/tracker/projects/#prowadź-wiki).

**Więcej filtrów** otwiera resztę: wersję, priorytet, etykietę, a na liście jednego projektu także jego pola niestandardowe, oraz to, jak lista wygląda:

| Ustawienie | Co można wybrać |
| --- | --- |
| **Sortuj** | Ostatnio zmienione, najnowsze, priorytet, termin lub klucz, każde w obu kierunkach, a na liście jednego projektu także każde pole niestandardowe tego projektu. Tak samo działa kliknięcie nagłówka kolumny. |
| **Grupuj według** | Projekt, typ, status, priorytet, osoba przypisana lub wersja. Każda grupa ma własne sumy. |
| **Kolumny** | Projekt, typ, status, priorytet, osoba przypisana, zgłaszający, wersja, postęp, początek, termin, szacunek, przepracowane, utworzone i zmienione |

Wszystko to jest zapisane w adresie strony, więc przefiltrowaną listę można wysłać jako link.

### Zapisane widoki

**Zapisz widok** zachowuje filtry, sortowanie, grupę i kolumny pod wybraną nazwą. Widok czeka potem nad listą pod jednym kliknięciem. Jest tylko twój, dopóki nie wybierzesz **Udostępnij wszystkim**; wspólny widok widzi cała organizacja. **Pokazuj w każdym projekcie** sprawia, że jeden widok działa na liście każdego projektu. Usunięcie widoku nie zmienia żadnego zgłoszenia.

## Używaj klawiatury

Przejdź do listy klawiszem <kbd>Tab</kbd> albo kliknięciem i używaj tych klawiszy. Pokazuje je też przycisk **?** nad listą.

| Klawisz | Co robi |
| --- | --- |
| <kbd>J</kbd> i <kbd>K</kbd> | Przechodzi do następnego i poprzedniego zgłoszenia |
| <kbd>→</kbd> i <kbd>←</kbd> | Pokazuje i ukrywa podzadania zgłoszenia |
| <kbd>Enter</kbd> | Otwiera zgłoszenie |
| <kbd>E</kbd> | Otwiera edycję zgłoszenia |
| <kbd>S</kbd> | Zmienia status |
| <kbd>A</kbd> | Zmienia osobę przypisaną |
| <kbd>X</kbd> | Zaznacza zgłoszenie albo je odznacza |

Kliknięcie wiersza prawym przyciskiem otwiera jego menu: otwórz, otwórz w nowej karcie, edytuj, zmień status lub osobę przypisaną, zaznacz i kopiuj odnośnik.

## Zmień wiele zgłoszeń naraz

1. Zaznacz zgłoszenia polami na początku wierszy albo wszystkie naraz polem **Zaznacz całą stronę**. Z klawiszem <kbd>Shift</kbd> zaznaczysz wszystko między dwoma wierszami.
2. Pod listą pojawi się pasek z liczbą zaznaczonych zgłoszeń. Wybierz nowy status, osobę przypisaną, priorytet, wersję lub typ.
3. Pasek liczy zapisane zgłoszenia. Gdy któregoś nie da się zmienić, na przykład dlatego, że blokuje je inne, pozostałe i tak zostaną zapisane, a komunikat wskaże to jedno.

Status i wersja należą do projektu, więc można je zmienić tylko wtedy, gdy wszystkie zaznaczone zgłoszenia pochodzą z jednego projektu. Obserwatorzy nie widzą pól zaznaczania.

## Eksportuj do CSV

**Eksportuj CSV** nad listą zapisuje zgłoszenia pasujące do bieżących filtrów, w bieżącej kolejności, najwyżej 5000. Gdy jest ich więcej, zawęź filtry i wyeksportuj dwa razy albo użyj [eksportu danych](/pl/tracker/export/).

## Importuj z CSV

**Importuj CSV** obok tworzy zgłoszenia z pliku: wyeksportowanego ze Skribly Tracker, z Redmine albo z własnego arkusza zapisanego jako CSV. Osoby, które mogą tylko przeglądać, nie widzą tego przycisku.

1. Wybierz plik albo upuść go na stronie. Może mieć najwyżej 2000 wierszy, 100 kolumn i 2 MB, w UTF-8 lub Windows-1250, a Tracker sam rozpozna, czy komórki rozdziela przecinek, średnik czy tabulator. W pierwszym wierszu są nagłówki.
2. Sprawdź, co zawiera każda kolumna. Znane nagłówki, polskie i angielskie, są już dopasowane. Wybierz projekt dla całego pliku albo kolumnę, która go podaje.
3. Przeczytaj wynik sprawdzenia. Pokazuje pierwsze wiersze tak, jak zostały odczytane, i wymienia każdy wiersz z problemem, z numerem i powodem.
4. Naciśnij **Importuj zadania**. Nie zamykaj strony do końca importu; **Zatrzymaj** kończy go po bieżącym wierszu.

Przed krokiem 4 nic nie jest zapisywane. Import nigdy nie tworzy brakującej osoby, etykiety, wersji ani statusu, tylko mówi, której nazwy nie zna. Pominięte wiersze można pobrać razem z powodami, poprawić i zaimportować jako osobny plik.

Wiersz może wskazać zgłoszenie nadrzędne kluczem z Trackera albo kluczem innego wiersza w pliku. Powiązania, komentarze, obserwujący i zarejestrowany czas nie są importowane, a istniejące zgłoszenia się nie zmieniają.

## Który status może nastąpić po którym

Domyślnie zgłoszenie może przejść z każdego statusu do każdego innego. W ustawieniach projektu kierownik albo administrator może to ograniczyć osobno dla każdego typu, w części **Przejścia między statusami**.

1. Włącz **Ogranicz przejścia tego typu**.
2. Wybierz punkt wyjścia: **Krok po kroku**, **Pozwól na wszystko** albo **Wyczyść wszystko**.
3. Zaznacz w tabeli przejścia, które mają być dozwolone, i naciśnij **Zapisz przejścia**. Strona wskaże status, do którego nic nie prowadzi, i taki, z którego nie ma wyjścia.

Zasady obowiązują wszystkich, także REST API i agentów. Na tablicy zgłoszenie, które nie może się przesunąć, zostaje na miejscu, a tablica podaje powód. Nowe zgłoszenie nadal może zacząć w dowolnym statusie.

## Podzadania i drzewa

Zgłoszenie może mieć podzadania, a one własne, do 10 poziomów. Na liście zgłoszenie nadrzędne zwija i rozwija swoje podzadania, a **Zwiń wszystko** zamyka każde drzewo na stronie. Na stronie zgłoszenia **Całe drzewo** sumuje to, co leży niżej: ile zgłoszeń jest zamkniętych, postęp, szacunek, zarejestrowane godziny i zaplanowane daty.

Aby dodać kilka podzadań po kolei, wpisz tytuł w sekcji **Podzadania** i naciśnij <kbd>Enter</kbd>; pole od razu czeka na następne.

## Powiązane zgłoszenia

**Powiązane zadania** łączą dwa zgłoszenia organizacji, także z różnych projektów. Drugie zgłoszenie znajdziesz, wpisując jego klucz albo kilka słów z tytułu.

| Relacja | Co robi |
| --- | --- |
| **Powiązane z** | Mówi, że oba zgłoszenia należą do siebie |
| **Duplikuje**, **Zduplikowane przez** | Zamknięcie zgłoszenia zamyka otwarte zgłoszenia, które je duplikują |
| **Blokuje**, **Zablokowane przez** | Zgłoszenia nie da się zamknąć, dopóki otwarte jest to, które je blokuje |
| **Poprzedza**, **Następuje po** | Jedno idzie po drugim, z opóźnieniem w dniach, jeśli je ustawisz. [Wykres Gantta](/pl/tracker/planning/#wykres-gantta) rysuje je jako linię, a gdy zmienią się daty pierwszego, te za nim [przesuwają się razem z nim](/pl/tracker/planning/#zgłoszenia-które-idą-po-sobie). |
| **Skopiowane do**, **Skopiowane z** | Pokazuje, skąd skopiowano zgłoszenie |

Powiązanie widać na obu zgłoszeniach i z każdego można je usunąć. Do dodania i usunięcia trzeba prawa do pisania w obu projektach.

## Powiązany kod

Panel **Kod** na stronie zgłoszenia wymienia jego gałęzie, commity i pull requesty. Wklej adres, aby dodać kolejny. Agent, który pracuje nad zgłoszeniem, może powiązać swoją pracę sam, przez [REST API](/pl/tracker/rest-api/) albo MCP. Zobacz [Graf pracy](/pl/tracker/work-graph/).

## Praca agentów

**Sesje agentów** pokazują, którzy agenci programujący pracowali nad zgłoszeniem, z ich stanem i planem. Możesz tam odpowiedzieć agentowi, który czeka: zobacz [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/). **Zapis pracy** obok otwiera stronę, na której zobaczysz sprawdzenia, pytania i koszt oraz przyjmiesz albo zwrócisz pracę. Zobacz [Ocena pracy agentów](/pl/tracker/agent-work/).

## Historia

Każda zmiana zostaje zapisana z autorem i godziną, a historia otwiera się na najnowszej. Przy zmienionym opisie **Pokaż zmianę** otwiera usunięte i dodane wiersze, a ich liczbę widać już na przycisku. Z bardzo długiej zmiany zachowany jest tylko początek i historia to zaznacza. Gdy zgłoszenie przesunęło się, bo następuje po innym, jego historia podaje to drugie.

## Czytaj dalej

- [Planowanie wersji i czas pracy](/pl/tracker/planning/)
- [Projekty, członkowie i wiki](/pl/tracker/projects/)
- [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/)
- [Ocena pracy agentów](/pl/tracker/agent-work/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Eksport danych](/pl/tracker/export/)
