# Planowanie wersji i czas pracy

> Planowanie w Skribly Tracker - wersje i plan wersji, wykres Gantta, kalendarz, rejestrowanie czasu ze stoperem oraz raport czasu z eksportem CSV.

Oprócz tablicy i listy projekt ma trzy widoki planowania: **Plan wersji**, **Gantt** i **Kalendarz**. Wszystkie czytają te same pola zgłoszenia: wersję, początek, termin, szacunek i postęp. Godziny organizacji są w **Czasie pracy**.

## Wersje i plan wersji

Wersja to coś, co projekt chce osiągnąć do pewnej daty, na przykład wydanie albo etap. Karta **Plan wersji** pokazuje każdą z jej datami, zgłoszeniami, częścią pracy, która jest gotowa, szacunkiem i zarejestrowanymi godzinami.

![Plan wersji przykładowego projektu z dwiema wersjami, każda z datami, paskiem postępu i tabelą zgłoszeń](../../../../assets/screens/tracker-roadmap.webp)

1. Kierownik projektu albo administrator otwiera **Plan wersji** i wypełnia **Nową wersję**: nazwę, opis, początek i termin.
2. Wybierz wersję w zgłoszeniach, które ma przynieść, pojedynczo albo [wielu naraz](/pl/tracker/issues/#zmień-wiele-zgłoszeń-naraz). **Nowe zadanie** przy wersji tworzy zgłoszenie od razu do niej przypisane.
3. Gdy praca jest skończona, zmień stan wersji na *Zamknięta*. Przejdzie do **Zamkniętych wersji** na końcu strony.

| Stan | Co oznacza |
| --- | --- |
| *Otwarta* | Można planować do niej zgłoszenia |
| *Zablokowana* | Zachowuje swoje zgłoszenia i nie przyjmuje nowych |
| *Zamknięta* | Jest skończona i znika z głównej części planu |

Usunąć można tylko wersję bez zgłoszeń. Plan liczy też otwarte zgłoszenia, które nie należą do żadnej wersji, więc nic nie umknie. W projekcie z [podprojektami](/pl/tracker/projects/#umieść-projekt-pod-innym) przełącznik **Z podprojektami** dodaje wersje aktywnych projektów leżących niżej.

## Wykres Gantta

Karta **Gantt** rysuje każde zgłoszenie z początkiem lub terminem jako pasek, w grupach według wersji. Wypełniona część paska to postęp, romb to termin wersji, a linia w poprzek wykresu to dzisiejszy dzień. Weekendy są zacieniowane.

![Wykres Gantta przykładowego projektu z jednego kwartału, z paskami pod dwiema wersjami i czerwoną linią dzisiejszego dnia](../../../../assets/screens/tracker-gantt.webp)

- Wybierz **Sześć tygodni**, **Kwartał** lub **Rok** i przesuwaj okres strzałkami albo przyciskiem **Dziś**.
- Linia łączy dwa zgłoszenia, gdy jedno musi czekać na drugie. Zmienia się, gdy to drugie zaczyna się za wcześnie.
- Zgłoszenie nadrzędne ma pasek całego drzewa, od pierwszego początku do ostatniego terminu poniżej.
- **Pokaż zamknięte** dodaje skończone zgłoszenia.

Otwarte zgłoszenia bez daty są policzone pod wykresem.

### Przesuń zgłoszenie na wykresie

Kto może pisać w projekcie, zmieni daty od razu na wykresie:

- **Przeciągnij** pasek, żeby przesunąć całe zgłoszenie, albo jeden z jego końców, żeby zmienić tylko początek lub termin.
- **Kliknij** pasek, żeby wpisać obie daty w małym formularzu.
- **Z klawiatury** <kbd>←</kbd> i <kbd>→</kbd> przesuwają pasek, z klawiszem <kbd>Shift</kbd> termin, a z <kbd>Alt</kbd> początek. <kbd>Enter</kbd> zapisuje, a <kbd>Esc</kbd> cofa.

Gdy muszą się przesunąć także inne zgłoszenia, wykres wymieni je przed zapisem, a Ty wybierzesz **Zapisz** albo **Anuluj**. Po zapisie **Cofnij** przywraca daty. Paska zgłoszenia nadrzędnego nie da się przesunąć, bo jego dni wynikają ze zgłoszeń leżących niżej.

### Zgłoszenia, które idą po sobie

Zgłoszenie, które [następuje po](/pl/tracker/issues/#powiązane-zgłoszenia) innym, zaczyna się po jego końcu. Gdy pierwsze przesuwa się na później, te za nim, które zaczynałyby się teraz za wcześnie, przechodzą na pierwszy dzień po jego końcu, z doliczonym opóźnieniem i tą samą długością, aż do końca łańcucha. Dzieje się tak wszędzie, gdzie zmienia się data: na wykresie, w zgłoszeniu i przez REST API.

- Następne zgłoszenie nigdy samo nie przesuwa się na wcześniej.
- Zamknięte zgłoszenie zostaje na miejscu, tak samo jak to w projekcie, którego nie możesz zmieniać.
- Historia każdego przesuniętego zgłoszenia podaje to, po którym następuje.
- Zmiana, która przesunęłaby ponad 200 zgłoszeń, jest odrzucana. Przesuń je w mniejszych krokach.

## Kalendarz

Karta **Kalendarz** pokazuje jeden miesiąc. Zgłoszenie stoi w dniu, w którym się zaczyna, i w dniu terminu, a wersja w dniu swojego terminu. Ikona mówi, o którą datę chodzi, a zgłoszenie po terminie ma czerwoną ramkę.

![Miesiąc w kalendarzu przykładowego projektu ze zgłoszeniami w dniach początku i terminu](../../../../assets/screens/tracker-calendar.webp)

## Zarejestruj czas

Otwórz zgłoszenie albo wejdź w **Czas pracy** w pasku bocznym i tam je wybierz, a potem użyj **Zarejestruj czas**: godziny, data, czynność i komentarz. Możesz też nacisnąć **Uruchom stoper** na początku pracy i **Zatrzymaj i wpisz** na końcu; stoper wpisze godziny, a Ty sprawdzisz je przed zapisaniem.

Własne wpisy możesz poprawiać i usuwać, a kierownicy projektu i administratorzy mogą poprawiać wpisy wszystkich. Historia zgłoszenia zachowuje treść zmienionego lub usuniętego wpisu.

## Raport czasu

**Czas pracy** w pasku bocznym sumuje godziny organizacji w projektach, które widzisz.

![Raport czasu przykładowej organizacji z 90 dni, z sumami i tabelą godzin według projektów i tygodni](../../../../assets/screens/tracker-time.webp)

| Ustawienie | Co można wybrać |
| --- | --- |
| Okres | 7, 30 lub 90 dni, ten miesiąc, poprzedni miesiąc, ten rok, wszystko albo własne daty |
| Filtry | Projekt, osoba i czynność, **Tylko mój czas** oraz **Z podprojektami** w projekcie, który je ma |
| **Grupuj według** i **Potem według** | Projekt, zgłoszenie, osoba, czynność lub wersja, jeden albo dwa poziomy |
| **Kolumny** | Dni, tygodnie, miesiące, tylko suma albo to, co pasuje do okresu |

**Eksportuj CSV** zapisuje wpisy raportu, najwyżej 20 000 najnowszych. Gdy jest ich więcej, wybierz krótszy okres.

## Czytaj dalej

- [Praca ze zgłoszeniami](/pl/tracker/issues/)
- [Projekty, członkowie i wiki](/pl/tracker/projects/)
- [Przewodnik po REST API](/pl/tracker/rest-api/)
- [Eksport danych](/pl/tracker/export/)
