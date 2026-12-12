# Narzędzia sesji

> Przypinaj i odkładaj sesje, chowaj szkic, cofaj do wiadomości, trzymaj cel, kompaktuj duży kontekst, sprawdzaj reset limitu użycia, śledź pull request i ustawiaj pule równoległości oraz politykę uprawnień w Skribly Agent.

Drobne narzędzia, które trzymają długą sesję w ryzach. Skróty używają `⌘`; na Windows i Linuksie użyj `Ctrl`.

## Przypinanie i odkładanie

- **Przypnij sesję** stawia ją na górze listy.
- **Odłóż sesję** chowa ją ze skrzynki uwagi i listy „czeka na Ciebie” **Na godzinę**, **Do jutra rano** albo **Na stałe**. To samo menu zdejmuje odłożenie.

Przypięcia i odłożenia przetrwają restart.

## Schowaj szkic

<Steps>

1. Z tekstem albo załącznikami w polu czatu naciśnij **Schowaj szkic** na pasku pola albo `⌘S`.
2. Żeby przywrócić szkic, naciśnij `⌘S` przy pustym polu (wraca najnowszy) albo otwórz listę schowanych szkiców i wybierz jeden.

</Steps>

Aplikacja trzyma do 100 szkiców na Twoim komputerze. Nic z nich nie trafia do modelu, dopóki szkicu nie przywrócisz i nie wyślesz.

## Cofnij do wiadomości

Przy jednej ze swoich wiadomości wybierz **Cofnij do tego miejsca**. Ta wiadomość wraca do pola, a późniejsze tury znikają; następne wysłanie zaczyna nową sesję agenta z pozostałą historią.

**Cofnij i przywróć pliki** dodatkowo, po potwierdzeniu, przywraca folder do punktu kontrolnego git zapisanego przy wysłaniu tej wiadomości. Opcja jest dostępna tylko wtedy, gdy taki punkt istnieje i żaden inny czat nie używa tego folderu.

<Aside type="caution">Przywracanie plików uruchamia `git reset --hard`. Najpierw zacommituj albo schowaj to, co chcesz zachować.</Aside>

## Cel sesji

**Ustaw cel** nad polem czatu i opisz go raz. Aktywny cel idzie z każdą turą, dopóki nie oznaczysz go jako osiągnięty, nie wstrzymasz go albo nie wyczyścisz.

## Kompaktowanie dużego kontekstu

- Ustawienia → Agenci → **Proponuj kompaktowanie od** (domyślnie 150 000 tokenów albo nigdy) pokazuje przycisk **Kompaktuj**, gdy bezczynna sesja dojdzie do tego rozmiaru. Znane okno kontekstu liczy się też jako duże przy 80% zapełnienia.
- **Kompaktuj sam** (domyślnie wyłączone) wpisuje `/compact` samo, gdy tura Claude Code kończy się powyżej progu: raz na sesję i nigdy, gdy agent pracuje albo pyta, gdy piszesz, na ukrytym panelu ani po zatrzymaniu na limicie użycia.

## Kiedy minie limit użycia

Gdy Claude Code albo Codex zatrzyma się na limicie użycia, pasek jego sesji terminala pokazuje plakietkę z godziną resetu. Znika, gdy agent znów pracuje.

## Śledź pull request

<Steps>

1. W czacie z projektem naciśnij **Śledź PR** na pasku pola.
2. Podaj numer pull requesta albo odnośnik do niego.

</Steps>

Czat dostaje linijkę przy każdej zmianie pull requesta. Aplikacja pyta GitHub CLI (`gh`) co 30 sekund, tylko gdy jedno z jej okien jest widoczne, a jej połączenia sieciowe nie są wyłączone (Ustawienia → Prywatność i sieć). Kończy przy merge'u, zamknięciu albo po dziesięciu sprawdzeniach z rzędu bez zmian.

## Pule równoległości

Ustawienia → Agenci → **Pule równoległości**: **Dodaj pulę** z nazwą i limitem. Krok potoku z tą nazwą w **Pula kroku (opcjonalnie)** czeka, dopóki pula jest pełna, a czekające kroki ruszają po kolei. Pula, której nie skonfigurowano, ma limit jeden.

## Polityka uprawnień

Zarządzany plik polityki ogranicza tryby uprawnień i kilka innych ustawień agentów dla każdego projektu na maszynie albo w zespole. Aplikacja czyta `policy.json` z folderu danych aplikacji, `~/.skribly/policy.json` i `.skribly/policy.json` w projekcie (albo w folderze nadrzędnym, aż do katalogu głównego repozytorium git). Wygrywa najsurowszy limit i Ustawienia nie mogą go poluzować. Ustawienia → Strażnik poleceń → **Polityka uprawnień** pokazuje obowiązujące limity i edytuje tylko plik maszyny.
