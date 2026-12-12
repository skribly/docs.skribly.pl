# Języki

> Wybierz język interfejsu Skribly Agent: dwanaście języków jest wbudowanych, Jak system wybiera jeden z nich, każdy inny jest tłumaczony maszynowo online, a Agenta możesz przetłumaczyć sam.

Skribly Agent ma dwanaście wbudowanych języków interfejsu, które działają offline i nic nigdzie nie wysyłają: polski, angielski, niemiecki, hiszpański, francuski, włoski, portugalski (Brazylia), ukraiński, czeski, japoński, chiński uproszczony i arabski. Około pięćdziesięciu kolejnych jest tłumaczonych maszynowo online przy pierwszym wyborze i zapisywanych na Twoim komputerze. Świeża instalacja startuje po polsku. Zmiana działa od razu w oknie, menu zasobnika, menu aplikacji, powiadomieniach i tytułach okien dialogowych, bez restartu.

![Ustawienia, Edytor i powiadomienia: edytor kodu, włączone powiadomienia, wyłączony dźwięk, wyciszeni agenci i projekty oraz lista języka interfejsu](../../../../assets/screens/agent-settings-general.webp)

## Otwórz widok

Wybierz język w jednym z tych miejsc:

- lista języka na pasku tytułu, na każdym ekranie: globus i bieżący język w jego własnej nazwie;
- **Ustawienia → Język i tłumaczenie** oraz **Ustawienia → Edytor i powiadomienia**, z tą samą listą;
- **Ustawienia → Wygląd i przewodnik**, wiersz **Język interfejsu**;
- menu **Język interfejsu** w menu aplikacji, z wbudowanymi językami.

W Windows i Linuksie zamiast `⌘` użyj `Ctrl`.

## Jak zmienić język

<Steps>

1. Kliknij listę języka na pasku tytułu albo przejdź do niej klawiszem `Tab` i naciśnij `Enter`.

2. Wpisz kilka liter nazwy albo kodu, żeby zawęzić listę, albo poruszaj się po niej strzałkami.

3. Wybierz język. Lista ma trzy części: **System** na górze, **Zainstalowane** i **Więcej języków**, oznaczone jako **tłumaczenie maszynowe**.

4. Interfejs się zmienia. Dla języka tłumaczonego maszynowo, który nie jest jeszcze zapisany, pasek postępu pokazuje pobieranie tekstów.

</Steps>

## Jak działają języki

| Wybór | Co się dzieje |
| --- | --- |
| Wbudowany język | Czytany z plików w aplikacji. Nic nie jest pobierane. Tekst, którego brakuje w języku, pokazuje się po angielsku |
| **Jak system** | Wybiera pierwszy język systemu, który jest wbudowany, a w przeciwnym razie angielski. Idzie za zmianą języka systemu w trakcie działania aplikacji |
| Język tłumaczony maszynowo | Tłumaczony online z polskiego źródła, partiami, i zapisywany w katalogu danych |
| Twój własny język | Robiony w **Przetłumacz Agenta**, niżej, i trzymany w `user-languages.json` w katalogu danych, więc aktualizacje go zachowują |

Arabski, a także hebrajski, perski czy urdu, odwracają układ na prawy do lewego: pasek boczny przechodzi na prawą krawędź, a panele się odbijają, podczas gdy kod, terminale i diffy zostają od lewej do prawej. Daty, liczby, czasy względne i liczebniki idą za zasadami wybranego języka.

## Przetłumacz Agenta

**Ustawienia → Język i tłumaczenie → Przetłumacz Agenta** poprawia dowolny tekst albo dodaje język bez budowania aplikacji.

- Każdy język pokazuje, jak jest kompletny. Wybierz jeden albo wpisz kod, na przykład `nl`, i naciśnij **Dodaj język**.
- Tabela pokazuje angielskie źródło obok Twojego tekstu, z wyszukiwaniem i filtrami **Brakujące** i **Moje poprawki**. **Zapisz** wprowadza zmianę od razu.
- **Zrób z tego tłumaczenie do edycji** zamienia język tłumaczony maszynowo w Twój własny, zaczynając od pełnego szkicu.
- **Szablon JSON** i **Szablon PO** zapisują teksty dla innego narzędzia. **Importuj plik…** wczytuje wypełniony plik przez to samo sprawdzenie, które przechodzą wbudowane języki, i wypisuje każdy problem.
- **Usuń moje poprawki** usuwa Twoje własne teksty tego języka. **Odśwież tłumaczenia** pobiera tłumaczenie maszynowe od nowa.

## Co jest wysyłane do tłumaczenia

Do tłumaczy (`translate.googleapis.com`, a gdy ten zawiedzie, `api.mymemory.translated.net`) trafiają tylko zdania z interfejsu samej aplikacji i tylko dla języka tłumaczonego maszynowo. Twoje projekty, zadania, kod i zawartość plików nigdy.

- Tekst bez liter albo wyglądający jak kod, ścieżka czy adres nie jest wysyłany.
- Znaczniki miejsc, kod w odwrotnych apostrofach, adresy, ścieżki, skróty i flagi poleceń wewnątrz zdania są przed wysłaniem zastępowane znacznikami i potem przywracane.
- Teksty, które pochodzą od Ciebie albo z Twoich danych, są oznaczone jako nie do tłumaczenia: nazwy, opisy i teksty dodatków z **Rozszerzeń** oraz wiersze skrzynki uwagi.
- W angielskim interfejsie tekst, który już jest po angielsku, zostaje na komputerze.

## Offline i przełącznik sieci

- Wbudowane języki i zapisane tłumaczenia działają zupełnie bez sieci.
- Gdy wybierzesz język tłumaczony maszynowo, który nie jest jeszcze zapisany, a komputer jest offline, komunikat mówi, że tłumaczenie pobierze się, gdy wrócisz do sieci. Kończy się samo, gdy połączenie wróci.
- Tekst, którego tłumacz nie zwrócił, jest próbowany ponownie po minucie.
- Gdy w [Prywatność i sieć](/pl/agent/data-and-network/) włączone jest **Bez połączeń sieciowych aplikacji**, nic nie jest wysyłane do tłumaczenia i widać tylko zapisane tłumaczenia.

<Aside type="note">
Tłumacze to usługi stron trzecich, więc tłumaczenie maszynowe może być błędne albo dziwne. Do języka, którego używasz na co dzień, wybierz wbudowany albo zamień tłumaczenie maszynowe we własne i je popraw.
</Aside>

## Wskazówki

- Skończone tłumaczenie możesz wysłać do projektu: zapisz jego **Szablon JSON** i dołącz go do zgłoszenia albo pull requesta w repozytorium Agenta.
- Język wiadomości commitów to osobne ustawienie każdego projektu, w [Ustawieniach](/pl/agent/settings/).

## Powiązane strony

<CardGrid>
  <LinkCard title="Ustawienia" href="/pl/agent/settings/" description="Każda sekcja Ustawień i jej wartości domyślne." />
  <LinkCard title="Wygląd i motywy" href="/pl/agent/themes/" description="Motywy, tryb motywu i rozmiar tekstu." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Co jest wysyłane przez sieć i przełącznik, który to zatrzymuje." />
  <LinkCard title="Skróty" href="/pl/agent/shortcuts/" description="Paleta poleceń i skróty klawiszowe." />
</CardGrid>
