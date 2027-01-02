# Narzędzia czatu

> Chowaj pracę agenta, czytaj dziennik narzędzi, zaczynaj nowy kontekst agenta, proś o propozycję następnej wiadomości, otwieraj czat poboczny albo czat bez projektu, wspominaj sesje, pull requesty i modele, dołączaj pliki do zgody i zrzut okna, oznaczaj sesję jako załatwioną i otwieraj dawną sesję jako czat w Skribly Agent.

Narzędzia czatu w panelu agenta i w karcie czatu. Żadne z nich niczego nie wysyła do agenta, dopóki nie naciśniesz przycisku albo nie wyślesz wiadomości.

## Ukryj pracę agenta

Nad wątkiem czatu z wywołaniami narzędzi:

- **Ukryj pracę agenta** zwija każdy ciąg linii narzędzi w jeden wiersz z liczbą ukrytych kroków. Twoje wiadomości, odpowiedzi agenta i błędy zostają na ekranie. **Pokaż pracę agenta** przywraca linie. Wybór zostaje zapamiętany na tym komputerze.
- **Dziennik narzędzi** wypisuje raz każde wywołanie narzędzia w czacie, z numerem polecenia, na które odpowiadało. **Zamknij dziennik narzędzi** go chowa.

## Zacznij nowy kontekst agenta

**Nowy kontekst** w **…** (**Więcej działań**) pod polem wiadomości zostawia rozmowę na ekranie nad kreską, a następna wiadomość zaczyna nową sesję agenta. Późniejsza zmiana agenta albo cofnięcie przenosi tylko wiadomości spod kreski. Przycisk jest wyłączony, gdy agent pracuje, w pustym czacie i zaraz po kresce.

## Zmień agenta z podsumowaniem

Gdy zmieniasz agenta w czacie, następny agent dostaje przed zapisem rozmowy krótkie podsumowanie: cel, Twoją ostatnią prośbę, ostatnią odpowiedź, pliki zmienione przez poprzedniego agenta, jego otwarte zadania i ostatnie polecenia powłoki. Podsumowanie powstaje z tego, co czat już ma; nic więcej nie jest czytane.

## Propozycja następnej wiadomości

Po odpowiedzi agenta **Podpowiedz następną wiadomość** w **…** (**Więcej działań**) pod polem wiadomości prosi jednorazowe uruchomienie tego samego agenta, bez prawa do zmian, o jedną następną wiadomość. Dostaje ostatnie sześć tur, każdą skróconą do 1500 znaków, i cel sesji, jeśli jest; wyniki narzędzi nie są częścią prośby.

Propozycja pokazuje się nad pustym polem wiadomości z przyciskiem **Wstaw**, który wkleja ją do pola, i **Odrzuć propozycję**. Nic nie jest wysyłane samo i nic się nie uruchamia, dopóki jej nie wybierzesz. Pozycja jest wyłączona, gdy w polu jest tekst.

## Czat poboczny

**Czat poboczny** w **…** (**Więcej działań**) pod polem wiadomości otwiera krótką rozmowę obok sesji, na pytanie, które nie powinno trafić do głównej historii.

- Zaczyna w trybie uprawnień z nadzorem.
- Trzyma ostatnie sześć tur głównego wątku, każdą skróconą do 1200 znaków, jako kontekst tylko do odczytu i wysyła go z pierwszą wiadomością.
- Nic z czatu pobocznego nie trafia do głównego wątku.

## Czat bez projektu

Gdy żaden projekt nie jest otwarty, panel agenta proponuje **Czat bez projektu**. Czat działa w pustym folderze w folderze danych aplikacji (`scratch/<data-czas-id>`).

<Steps>

1. Naciśnij **Czat bez projektu** i rozmawiaj z agentem jak zwykle.
2. Żeby zachować pracę, naciśnij **Przypnij do projektu** w polu wiadomości i wybierz projekt. Czat przenosi się do folderu projektu, a projekt się otwiera.
3. Następna wiadomość zaczyna nową sesję agenta w projekcie i przenosi wcześniejsze tury.

</Steps>

Czaty bez projektu zostają w menu rozmów panelu, oznaczone _bez projektu_, także gdy projekt jest otwarty. **Usuń nieużywane foldery szkiców** w pustym panelu usuwa, po potwierdzeniu, foldery, na które nie wskazuje już żaden czat, razem z plikami zapisanymi w nich przez agenta.

## Wspomnij sesję, pull request albo model

W polu wiadomości wpisz `@` po spacji albo na początku, żeby zobaczyć listę innych sesji czatu i, jeśli agent pozwala wybrać, jego modeli. Wpisz `#`, żeby zobaczyć otwarte pull requesty projektu; lista jest czytana przez `gh` przy pierwszym otwarciu.

- Wybór staje się chipem przy szkicu. Dalsze pisanie chowa listę, więc wzmianki `@plik` dla agenta nadal działają.
- Z klawiatury: strzałki w górę i w dół przesuwają po liście, `Enter` albo `Tab` wybiera, `Escape` zamyka.
- Przy wysyłaniu chip sesji dodaje jej ostatnie cztery tury (każdą skróconą do 800 znaków), a chip pull requesta jego numer, tytuł i link.
- Chip modelu wysyła tę jedną wiadomość wybranym modelem i zostawia własny model czatu bez zmian. Zostaje tylko jeden chip modelu.

## Dołącz pliki do zgody

Gdy agent prosi o decyzję, pasek zgody ma spinacz (**Dołącz plik do odpowiedzi**). Wybierz zrzuty ekranu albo logi, a potem naciśnij wybór. Po przyjęciu odpowiedzi sesja dostaje krótką wiadomość z nazwami plików, więc „tak” albo „nie” może przyjść z dowodem. **Usuń załącznik** odrzuca plik przed odpowiedzią.

## Dołącz zrzut okna

Spinacz pola wiadomości (**Dołącz**) ma **Okno…**, na ekran, który agent powinien zobaczyć, a którego nie da się wkleić.

<Steps>

1. Naciśnij spinacz i wybierz **Okno…**. Okno dialogowe **Dołącz zrzut okna** wypisuje okna otwarte na pulpicie, każde z małym podglądem.
2. Wybierz okno. Jego zrzut zapisuje się w `attachments/` folderu danych aplikacji i trafia do szkicu jako załącznik, jak wklejony obraz.
3. Aplikacja odczytuje potem tekst ze zrzutu i też go dołącza, jako plik `.txt` obok obrazu.

</Steps>

- Nic nie jest przechwytywane, dopóki nie otworzysz listy. Na macOS system za pierwszym razem pyta o zgodę na nagrywanie ekranu, a odmowę okno dialogowe podaje.
- Tekst pochodzi z systemowego rozpoznawania tekstu, na tym komputerze, a aplikacja nie ma własnej biblioteki OCR: Vision na macOS przez `swift` z narzędzi wiersza poleceń Xcode, używany tylko wtedy, gdy te narzędzia są zainstalowane, więc nie otwiera się okno instalacji; `Windows.Media.Ocr` na Windowsie, z zainstalowanym językiem OCR; `tesseract` na Linuksie, gdy jest w `PATH`.
- Bez rozpoznawania tekstu albo gdy tekstu nie ma, dołączany jest tylko zrzut, a okno dialogowe mówi dlaczego.
- Wiersz tekstu, który wygląda na klucz, token albo hasło, jest zamaskowany w pliku tekstowym. Obraz się nie zmienia, więc obejrzyj podgląd, zanim wybierzesz okno.
- Oba pliki zostają na tym komputerze, dopóki nie wyślesz szkicu.

## Oznacz sesję jako załatwioną

Obok sesji w widoku Agenci i na jej karcie w przeglądzie **Oznacz sesję jako załatwioną** oznacza skończoną pracę. Sesja na stałe znika ze skrzynki uwagi i z listy „czeka na Ciebie” i ma plakietkę **Załatwiona**, dopóki nie naciśniesz **Otwórz sesję ponownie**. Oznaczenie nie zatrzymuje agenta i nie zamyka jego panelu.

Gdy sesja pracuje w podłączonym worktree, a projekt ufa poleceniu `settle` z `.skribly/actions.json`, oznaczenie uruchamia też to polecenie w worktree. Zobacz [Drzewa robocze](/pl/agent/worktrees/#przygotowanie-i-sprzątanie-z-repozytorium).

<Aside>Nie ma osobnego archiwum. Żeby zarchiwizować sesję, oznacz ją jako załatwioną i zamknij jej panel; [historia sesji](/pl/agent/session-history/) otworzy ją później.</Aside>

## Otwórz dawną sesję jako czat

W [historii sesji](/pl/agent/session-history/) **Otwórz w** proponuje **Terminal** albo **Czat**. Sesja Claude Code, Codexa albo Copilot CLI otwarta jako czat jest kontynuowana własnym wznowieniem agenta, bez prawa do zmian, dopóki na nie nie pozwolisz. Wybór zostaje zapamiętany.

Domyślnie aplikacja czyta tylko początek pliku sesji, więc czat zaczyna się krótką notatką zamiast wcześniejszych wiadomości. Żeby je zobaczyć, włącz **Ustawienia → Prywatność i sieć → Wczytuj wcześniejsze wiadomości** (domyślnie wyłączone). Aplikacja czyta wtedy koniec tego jednego pliku sesji i pokazuje ostatnie 40 wiadomości Twoich i agenta, każdą skróconą do 4000 znaków. Wywołania narzędzi są pomijane, a wiadomości nie trafiają do sieci ani do logów. Zgoda na czytanie historii agenta jest sprawdzana za każdym razem.

## Odpowiedz, dodaj zakładkę i zapisz odpowiedź

- **Odpowiedz** pod odpowiedzią stawia nad polem wiadomości pasek **Odpowiadasz na**, a następna wiadomość niesie tę odpowiedź jako cytat.
- **Zakładka** oznacza odpowiedź. Przycisk zakładek w nagłówku czatu wypisuje oznaczone odpowiedzi i przenosi rozmowę do wybranej.
- Ołówek przy wiadomości czekającej w kolejce otwiera ją w polu wiadomości. W czasie edycji nie jest wysyłana.
- **Zapisz rozmowę jako Markdown** w nagłówku czatu zapisuje Twoje wiadomości i odpowiedzi do wybranego pliku. Klucze API o znanej postaci są zamaskowane; kroki narzędzi i polecenia są pominięte.

## Uruchom polecenie powłoki z czatu

Wiadomość, która zaczyna się od `!`, działa jako polecenie powłoki w folderze czatu, a czat pokazuje jego wynik. Polecenie, którego nie wpisałeś sam, jest najpierw pokazane w całości i działa dopiero po potwierdzeniu. Ani polecenie, ani jego wynik nie trafia do agenta.

## Wyślij jedną wiadomość do kilku modeli

W oknie **Nowa sesja** włącz **Wyślij to samo zadanie do kilku agentów** i kliknij karty agentów. **Uruchom sesje** daje każdemu z nich tę samą wiadomość, własną sesję i własny git worktree. Każdy startuje z modelem **Domyślnie**; otwórz jego wiersz, żeby wybrać inne modele albo kilka naraz. Gdy nie wpiszesz gałęzi, dostanie nazwę od wiadomości. Każdy agent zużywa limit własnego konta.

Czat, który skończy, gdy patrzysz na inny panel, jest oznaczony **skończył** i czeka w skrzynce pod **Czaty z nową odpowiedzią**. **Pokaż zmiany obok panelu** w nagłówku czatu wymienia pliki, które zmienił jego agent, a **Porównaj** w widoku [Praca agentów](/pl/agent/agent-work/) stawia dwie z nich obok siebie.

## Podglądy, diagramy i wzory

Znacznik pliku otwiera podgląd obrazu, kodu, Markdowna, tabeli albo listy plików w archiwum ZIP. Blok kodu oznaczony `mermaid` w podglądzie Markdowna albo w dokumencie jest rysowany jako diagram, a LaTeX w odpowiedzi jako wzór.

## Lokalny model do tytułów czatów

**Ustawienia → Agenci → Model do krótkich tekstów** może wskazać zgodny z OpenAI punkt i model na tym komputerze, na przykład lokalną Ollamę pod `http://localhost:11434/v1`. Czat dostaje wtedy krótki tytuł po pierwszej odpowiedzi bez zużywania na to agenta. Przyjmowany jest tylko adres na tym komputerze (`localhost`, `*.localhost`, `127.x.x.x` albo `[::1]`) i nie ma pola na klucz. Puste pola wyłączają tę funkcję.
