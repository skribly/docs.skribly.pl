# Narzędzia sesji

> Przypinaj i odkładaj sesje, chowaj szkic, cofaj do wiadomości, trzymaj cel, kompaktuj duży kontekst, sprawdzaj reset limitu użycia, śledź pull request i ustawiaj pule równoległości oraz politykę uprawnień w Skribly Agent.

Drobne narzędzia, które trzymają długą sesję w ryzach. Skróty używają `⌘`; na Windows i Linuksie użyj `Ctrl`.

## Przypinanie i odkładanie

- **Przypnij sesję** stawia ją na górze listy.
- **Odłóż sesję** chowa ją ze skrzynki uwagi i listy „czeka na Ciebie” **Na godzinę**, **Do jutra rano** albo **Na stałe**. To samo menu zdejmuje odłożenie.

Przypięcia i odłożenia przetrwają restart.

Gdy odepniesz, załatwisz, odłożysz albo zarchiwizujesz sesję, komunikat w rogu ma przez dziesięć sekund **Cofnij**.

## Zarchiwizuj sesję

<Steps>

1. Otwórz menu z zegarem obok sesji w widoku Agenci i wybierz **Przenieś do archiwum**. Gdy agent jeszcze pracuje, aplikacja najpierw pyta, bo archiwizacja go zatrzymuje.
2. **Archiwum sesji** na dole paska bocznego otwiera archiwum z wyszukiwaniem po tytule, agencie, folderze, projekcie i notatce.
3. **Przywróć** otwiera sesję tam, gdzie była, z przypięciem, grupą, etykietą i notatką. Kosz usuwa ją z archiwum po potwierdzeniu.

</Steps>

Zarchiwizowany czat można przeczytać w archiwum. Sesję terminala da się zarchiwizować, gdy jej agent potrafi wznawiać; przy każdej innej aplikacja o tym mówi i zostawia ją otwartą.

## Etykiety, notatki i kolejność

- **Etykieta i notatka sesji** w wierszu sesji nadaje jej krótką etykietę, po której można filtrować, i notatkę do 500 znaków. Żadna nie trafia do agenta.
- Przeciągnij sesję nad inną albo pod inną na jej liście lub naciśnij `Alt+↑` i `Alt+↓`. **Przywróć domyślną kolejność** w menu **Kolejność i grupa sesji** zapomina tę kolejność.

## Zostawione sesje

Sesja, w której przez trzy dni nic się nie wydarzyło i która nie jest przypięta, odłożona ani załatwiona, stoi pod **Zostawione sesje** w skrzynce. **Ustawienia → Sesje i sterowanie → Przypominaj o zostawionych sesjach** zmienia liczbę dni albo wyłącza przypomnienie.

## Ostrzeżenia o wspólnych plikach i nieudanych poleceniach

- **Dwie sesje zmieniają ten sam plik.** Ostrzeżenie wymienia pliki, a **Pokaż drugą sesję** ją otwiera. Sesje w osobnych worktree nigdy nie dzielą pliku.
- **Agent powtarza polecenie, które się nie udaje.** **Zatrzymaj agenta** kończy turę i zostawia sesję otwartą, a **Niech pracuje dalej** odkłada ostrzeżenie.

Aplikacja nigdy nie zatrzymuje agenta sama. Obserwowane są czaty i sesje ACP, a Claude Code i Codex w terminalu, gdy pozwolisz czytać ich historię. **Zatrzymaj wszystkich agentów** w palecie poleceń wypisuje pracujących agentów, pyta raz i kończy ich tury; pliki zostają bez zmian.

## Schowaj szkic

<Steps>

1. Z tekstem albo załącznikami w polu czatu wybierz **Schowaj szkic** w **…** (**Więcej działań**) pod polem wiadomości albo naciśnij `⌘S`.
2. Żeby przywrócić szkic, naciśnij `⌘S` przy pustym polu (wraca najnowszy) albo otwórz listę schowanych szkiców i wybierz jeden.

</Steps>

Aplikacja trzyma do 100 szkiców na Twoim komputerze. Nic z nich nie trafia do modelu, dopóki szkicu nie przywrócisz i nie wyślesz.

## Cofnij do wiadomości

Pod jedną ze swoich wiadomości naciśnij **…** (**Więcej działań na wiadomości**) i wybierz **Cofnij do tego miejsca**. Ta wiadomość wraca do pola, a późniejsze tury znikają; następne wysłanie zaczyna nową sesję agenta z pozostałą historią.

**Cofnij i przywróć pliki** dodatkowo, po potwierdzeniu, przywraca folder do punktu kontrolnego git zapisanego przy wysłaniu tej wiadomości. Opcja jest dostępna tylko wtedy, gdy taki punkt istnieje i żaden inny czat nie używa tego folderu.

**Otwórz kopię czatu** w tym samym menu otwiera drugi czat z rozmową do tej wiadomości. Pierwszy czat zostaje bez zmian.

<Aside type="caution">Przywracanie plików uruchamia `git reset --hard`. Najpierw zacommituj albo schowaj to, co chcesz zachować.</Aside>

## Recenzja drugiego agenta

<Steps>

1. W czacie, którego folder jest repozytorium git, otwórz **…** (**Więcej działań**) pod polem wiadomości i wybierz **Recenzja drugiego agenta**.
2. Wskaż, kto sprawdza. Aplikacja najpierw podpowiada innego agenta niż autor i pamięta Twój wybór.
3. Naciśnij **Sprawdź zmiany**. Recenzent dostaje Twoje wiadomości, cel i zmiany, bez znalezionych w nich kluczy.
4. Odrzuć uwagi, z którymi się nie zgadzasz, i naciśnij **Popraw**. Reszta trafia do autora jako wiadomość.

</Steps>

Uwag jest najwyżej pięć, a każda mówi, jak coś się psuje. Recenzent ma niczego nie zmieniać. Antigravity CLI nie ma do tego trybu tylko do odczytu, więc aplikacja porównuje folder przed recenzją i po niej i wymienia zmienione pliki. Recenzja zużywa limit agenta, który ją robi.

## Cel sesji

Wybierz **Ustaw cel** w **…** (**Więcej działań**) pod polem wiadomości i opisz go raz. Cel stoi potem nad polem i ma własne menu. Aktywny cel idzie z każdą turą, dopóki nie oznaczysz go jako osiągnięty, nie wstrzymasz go albo nie wyczyścisz.

## Kompaktowanie dużego kontekstu

- Ustawienia → Agenci → **Proponuj kompaktowanie od** (domyślnie 150 000 tokenów albo nigdy) pokazuje przycisk **Kompaktuj**, gdy bezczynna sesja dojdzie do tego rozmiaru. Znane okno kontekstu liczy się też jako duże przy 80% zapełnienia.
- **Kompaktuj sam** (domyślnie wyłączone) wpisuje `/compact` samo, gdy tura Claude Code kończy się powyżej progu: raz na sesję i nigdy, gdy agent pracuje albo pyta, gdy piszesz, na ukrytym panelu ani po zatrzymaniu na limicie użycia.

## Kiedy minie limit użycia

Gdy Claude Code albo Codex zatrzyma się na limicie użycia, pasek jego sesji terminala pokazuje plakietkę z godziną resetu. Znika, gdy agent znów pracuje.

## Śledź pull request

<Steps>

1. W czacie z projektem wybierz **Śledź PR** w **…** (**Więcej działań**) pod polem wiadomości.
2. Podaj numer pull requesta albo odnośnik do niego.

</Steps>

Czat dostaje linijkę przy każdej zmianie pull requesta. Aplikacja pyta GitHub CLI (`gh`) co 30 sekund, tylko gdy jedno z jej okien jest widoczne, a jej połączenia sieciowe nie są wyłączone (Ustawienia → Prywatność i sieć). Kończy przy merge'u, zamknięciu albo po dziesięciu sprawdzeniach z rzędu bez zmian.

## Pule równoległości

Ustawienia → Agenci → **Pule równoległości**: **Dodaj pulę** z nazwą i limitem. Krok potoku z tą nazwą w **Pula kroku (opcjonalnie)** czeka, dopóki pula jest pełna, a czekające kroki ruszają po kolei. Pula, której nie skonfigurowano, ma limit jeden.

## Polityka uprawnień

Zarządzany plik polityki ogranicza tryby uprawnień i kilka innych ustawień agentów dla każdego projektu na maszynie albo w zespole. Aplikacja czyta `policy.json` z folderu danych aplikacji, `~/.skribly/policy.json` i `.skribly/policy.json` w projekcie (albo w folderze nadrzędnym, aż do katalogu głównego repozytorium git). Wygrywa najsurowszy limit i Ustawienia nie mogą go poluzować. Ustawienia → Strażnik poleceń → **Polityka uprawnień** pokazuje obowiązujące limity i edytuje tylko plik maszyny.
