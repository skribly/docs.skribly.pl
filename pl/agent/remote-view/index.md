# Podgląd zdalny i udostępnianie gościowi

> Śledź wątki czatu i panele terminala Skribly Agent z telefonu w tej samej sieci lokalnej, wyślij wiadomość albo odpowiedz na pytanie o zgodę dzięki Sterowaniu z telefonu i udostępnij jeden wątek czatu gościowi, który może tylko proponować wiadomości.

Podgląd zdalny pokazuje wątki czatu i panele terminala tego komputera na telefonie albo w przeglądarce w tej samej sieci lokalnej. Z włączonym **Sterowaniem z telefonu** telefon może też wysłać wiadomość do czatu i odpowiedzieć na pytanie agenta o zgodę. Udostępnienie gościowi daje jeden wątek czatu innej osobie, która może go śledzić i zaproponować wiadomość, a Ty ją wysyłasz albo odrzucasz.

Oba działają tylko wtedy, gdy aplikacja jest otwarta, w sieci lokalnej, bez konta i bez pośrednika w chmurze. To nie jest przycisk **Remote** w polu wiadomości, który uruchamia własne Remote Control Claude Code; zobacz [Agenci i sesje](/pl/agent/sessions/#panel-agenta).

<Aside type="note" title="W następnym wydaniu">
Wszystko na tej stronie pojawi się w następnym wydaniu Skribly Agent. Wersja 1.2.0, najnowsze wydanie, nie ma jeszcze podglądu zdalnego ani udostępniania gościowi.
</Aside>

## Włącz podgląd zdalny

<Steps>

1. Otwórz **Ustawienia → Sesje i sterowanie** i znajdź kartę **Podgląd zdalny w sieci lokalnej**.

2. Włącz **Podgląd zdalny**. Znaczek pokazuje port.

3. Karta wypisuje po jednym linku na każdy prywatny adres tego komputera. Naciśnij **Kopiuj link** przy jednym z nich i otwórz go na telefonie albo w przeglądarce w tej samej sieci.

</Steps>

Podgląd uruchamia mały serwer HTTP na prywatnych adresach IPv4 tego komputera (`10.x`, `172.16–31.x`, `192.168.x`), na losowym porcie. Nigdy nie nasłuchuje na wszystkich interfejsach ani na adresie publicznym i odpowiada tylko urządzeniom z adresem prywatnym albo adresem pętli zwrotnej. Gdy komputer przejdzie do innej sieci, wyłącz i włącz podgląd, żeby dostać nowe linki.

Przełącznik nie jest zapisywany: podgląd jest wyłączony po każdym starcie aplikacji i zatrzymuje się, gdy aplikacja się zamyka.

## Co pokazują strony

Strona **Skribly — podgląd zdalny** wypisuje **Wątki czatu** i **Panele terminala**. Czat pokazuje ostatnie wiadomości, panel swój ekran, a **Wszystkie sesje** prowadzi z powrotem do listy.

- Lista odświeża się co 4 sekundy.
- Strona czatu albo panelu ma zamiast tego link **Odśwież**, więc odświeżenie nigdy nie kasuje wiadomości, którą piszesz.
- Strony mówią po polsku, gdy przeglądarka prosi najpierw o polski, w przeciwnym razie po angielsku.

## Sterowanie z telefonu

Wysyłanie i odpowiadanie wymagają drugiego przełącznika na tej samej karcie, **Sterowanie z telefonu**. Pokazuje się, gdy podgląd działa, i jest wyłączone po każdym włączeniu podglądu. Dopóki jest wyłączone, strony tylko czytają, a wiadomość albo odpowiedź wysłana z nich jest odrzucana.

<Aside type="caution">
Z włączonym **Sterowaniem z telefonu** każdy, kto ma link, może zlecić pracę Twoim agentom. Włączaj je tylko wtedy, gdy go używasz, i tylko w sieci, której ufasz.
</Aside>

### Wyślij wiadomość

Z włączonym **Sterowaniem z telefonu** strona czatu, którego agent nie pracuje, ma pole **Wiadomość do agenta** i **Wyślij**.

- Wiadomość trafia do okna aplikacji, które wysyła ją tak samo jak pole wiadomości, z celem czatu i jego trybem uprawnień.
- Telefon pokazuje potem czat ponownie z komunikatem „Wiadomość wysłana do agenta.”
- Gdy agent pracuje, formularz jest ukryty, a strona prosi o wysłanie wiadomości, gdy skończy.
- Gdy okno aplikacji jest zamknięte, wiadomość jest odrzucana, a strona prosi o otwarcie okna Skribly na komputerze.

### Odpowiedz na pytanie o zgodę

Gdy panel terminala czeka na zgodę, a pytanie zostało odczytane w całości, strona panelu mówi „Agent czeka na Twoją zgodę” i pokazuje pytanie, polecenie i własne wybory agenta jako przyciski.

- Wybór „always” (nie pytaj ponownie) nigdy nie jest proponowany na telefonie; zostaje na komputerze.
- Odpowiedź przechodzi przez to samo sprawdzenie co przyciski samego panelu. Jeśli ekran zmienił się w międzyczasie, nic nie jest wpisywane, a strona mówi „To pytanie już nie czeka na odpowiedź. Odśwież stronę.” Spóźniona odpowiedź nigdy nie odpowiada na inne pytanie.
- Pytanie, którego polecenia nie udało się odczytać w całości, nie ma przycisków.
- Z wyłączonym **Sterowaniem z telefonu** strona mówi tylko, że agent czeka.

## Udostępnij jeden wątek gościowi

Udostępnienie gościowi daje jeden wątek czatu innej osobie w tej samej sieci. Gość go śledzi i może zaproponować wiadomość, ale nic nie trafia do agenta, dopóki jej nie wyślesz.

<Steps>

1. W czacie naciśnij **Udostępnij gościowi** na pasku narzędzi pola wiadomości.

2. Linki pokazują się pod paskiem, po jednym na każdy adres sieci lokalnej. Naciśnij **Kopiuj link** i przekaż link gościowi.

3. Gość otwiera stronę **Udostępniony wątek**, śledzi wątek i może napisać wiadomość i nacisnąć **Zaproponuj**.

4. Każda propozycja pokazuje się pod rozmową jako **Propozycja gościa** z przyciskami **Wyślij**, który wysyła ją zwykłą wysyłką czatu, i **Odrzuć**.

5. Żeby zakończyć udostępnianie, naciśnij ponownie **Udostępnij gościowi**, a potem **Zakończ udostępnianie**.

</Steps>

Co gość może, a czego nie:

- Link gościa ma własny token, inny niż linki podglądu zdalnego. Pokazuje tylko ten wątek, nigdy listy czatów i paneli.
- Gość nie może wysłać niczego do agenta ani odpowiedzieć na pytanie o zgodę. Propozycja nie wymaga **Sterowania z telefonu**, bo trafia tylko do Ciebie.
- Gość widzi cały wątek, razem z wyjściem narzędzi, więc udostępniaj tylko wątek, który chcesz pokazać.
- Na jedno udostępnienie czeka najwyżej 20 propozycji. Po osiągnięciu limitu strona gościa prosi o spróbowanie później.

Jeśli podgląd zdalny jest wyłączony, udostępnienie uruchamia ten sam serwer sieci lokalnej samodzielnie, z tymi samymi prywatnymi adresami, sprawdzeniami i limitami, ale nie włącza podglądu zdalnego: taki serwer odpowiada wtedy tylko na linki gościa. Udostępnienia i propozycje istnieją tylko w pamięci. Zakończenie ostatniego udostępnienia zatrzymuje serwer, którego podgląd zdalny nie używa, a wyłączenie podglądu zdalnego albo zamknięcie aplikacji kończy każde udostępnienie.

## Jak chronione są linki

- Każdy link ma w ścieżce losowy 32-bajtowy token. Udostępniaj link tylko osobom, którym ufasz.
- Strony idą zwykłym HTTP, nie HTTPS, więc każdy, kto może czytać ruch w sieci, może przeczytać link. Używaj podglądu tylko w sieci, której ufasz, na przykład w domowym Wi-Fi.
- Na więcej niż 30 błędnych linków z jednego adresu w ciągu minuty serwer odpowiada `429` do końca tej minuty, a jeden adres może wysłać najwyżej 30 formularzy na minutę.
- Żądanie, którego nagłówek `Host` nie jest adresem ani nazwą hosta tego komputera, jest odrzucane. `GET` albo `HEAD` z nagłówkiem `Origin` też jest odrzucany.
- Formularz jest przyjmowany tylko ze strony tego serwera: `Sec-Fetch-Site` musi być `same-origin`, gdy przeglądarka go wysyła, a nagłówek `Origin` musi być równy `Host`.
- Strony używają polityki referrer `same-origin`, więc link z tokenem nie trafia do innej witryny.

**Ustawienia → Prywatność i sieć** wypisują podgląd zdalny z jego adresem i z tym, kiedy działa; zobacz [Dane i sieć](/pl/agent/data-and-network/#porty).

## Powiązane strony

<CardGrid>
  <LinkCard title="Agenci i sesje" href="/pl/agent/sessions/" description="Czaty, panele terminala i pytania agentów o zgodę." />
  <LinkCard title="Narzędzia czatu" href="/pl/agent/chat-tools/" description="Pozostałe narzędzia pola wiadomości czatu." />
  <LinkCard title="Ustawienia" href="/pl/agent/settings/#sesje-i-sterowanie" description="Sekcja Sesje i sterowanie." />
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Każde połączenie, folder i port aplikacji." />
</CardGrid>
