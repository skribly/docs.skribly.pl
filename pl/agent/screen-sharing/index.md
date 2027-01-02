# Ukryj dane prywatne na czas udostępniania ekranu

> Zasłoń klucze, tokeny, adresy e-mail, nazwy kont i kody logowania w oknie Skribly Agent, zanim udostępnisz albo nagrasz ekran, i sprawdź, co zostaje widoczne.

Zanim udostępnisz albo nagrasz ekran, Skribly Agent może zasłonić prywatny tekst w swoim oknie. Działa to w czatach, różnicach, edytorze, ustawieniach i terminalach. Przełącznik jest domyślnie wyłączony i jest w aplikacji od wersji 1.3.0.

## Jak to włączyć

<Steps>

1. Otwórz **Ustawienia → Prywatność i sieć** i włącz **Ukryj dane prywatne na czas udostępniania ekranu** albo uruchom polecenie o tej samej nazwie z palety poleceń.

2. Spójrz na pasek tytułu: przycisk z przekreślonym okiem mówi, że dane prywatne są ukryte.

3. Zacznij udostępniać albo nagrywać ekran.

</Steps>

Żeby znów pokazać dane, kliknij ten przycisk, uruchom **Pokaż dane prywatne** z palety poleceń albo wyłącz przełącznik. Ustawienie zostaje po zamknięciu aplikacji, więc działa, dopóki go nie wyłączysz.

<Aside type="caution">
Aplikacja nie wie, że ekran jest udostępniany albo nagrywany. Włącz to, zanim zaczniesz, i przejrzyj widoki, które chcesz pokazać.
</Aside>

## Co zasłania

| Co | Uwagi |
| --- | --- |
| Klucze i tokeny | Te o postaci znanych usług oraz wartość po nazwie takiej jak token, secret, password albo key |
| Klucze prywatne w PEM | Także wtedy, gdy na ekranie jest tylko część klucza |
| Adresy e-mail | Adres gita, taki jak `git@github.com`, zostaje widoczny, bo nie jest skrzynką |
| Nazwy Twoich kont | Połączone konta Git i trackerów, od trzech znaków wzwyż |
| Jednorazowe kody logowania | Kod taki jak `ABCD-1234` w wierszu, który mówi o kodzie |
| Linki podglądu zdalnego i gościa | Pokazane jako kropki |

Pole tekstowe, w którym jest coś prywatnego, pokazuje kropki zamiast tekstu, a podpowiedź z prywatnym tekstem się nie pojawia.

## Czego nie zasłania

- Stron w widoku **Przeglądarka**.
- Obrazów, także wklejonych zrzutów ekranu.
- Tytułów okien i powiadomień systemowych.
- Innych programów i innych okien na pulpicie.
- Sekretu bez znanej postaci ani takiego, który jest podzielony na kilka wierszy. Aplikacja szuka wzorców i nie wie, który tekst jest prywatny dla Ciebie.

Sam tekst się nie zmienia. Kopiowanie nadal daje prawdziwą wartość, a agenci nadal czytają i piszą prawdziwy tekst.

## Czytaj dalej

<CardGrid>
  <LinkCard title="Dane i sieć" href="/pl/agent/data-and-network/" description="Co aplikacja przechowuje i z czym się łączy." />
  <LinkCard title="Podgląd zdalny i udostępnianie gościowi" href="/pl/agent/remote-view/" description="Pokaż komuś jeden czat bez udostępniania ekranu." />
</CardGrid>
