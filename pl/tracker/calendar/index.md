# Kalendarz

> Kalendarz w Skribly Tracker - zgłoszenia z terminem obok wydarzeń z Kalendarza Google, Outlooka lub iCloud, zgłoszenie z wydarzenia i Twoje zgłoszenia w Kalendarzu Google.

**Kalendarz** pokazuje Twoje zgłoszenia z terminem obok wydarzeń z kalendarzy, które podłączysz. Działa to też w drugą stronę: prywatny adres pokazuje Twoje zgłoszenia w Kalendarzu Google. Żadne konto Google nie jest łączone, a wydarzenia widzisz tylko Ty.

:::note[Od 0.8.0]
Kalendarz wszystkich Twoich projektów, podłączone kalendarze i strona **Dziś i jutro** są w Trackerze od wersji 0.8.0. Karta **Kalendarz** jednego projektu jest starsza i opisuje ją strona [Planowanie wersji i czas pracy](/pl/tracker/planning/#kalendarz).
:::

## Czytaj kalendarz

**Kalendarz** w pasku bocznym zawiera zgłoszenia ze wszystkich projektów, które widzisz. Wybierz **Miesiąc**, **Tydzień** albo **Lista**.

- Wypełniony wpis ze znakiem zadania to zgłoszenie. Wpis z samym obrysem i znakiem kalendarza to wydarzenie.
- Naciśnij dzień, aby dodać zgłoszenie z terminem na ten dzień.
- Otwórz wydarzenie, aby zobaczyć, kiedy i gdzie się odbywa, i przejść do niego we własnym kalendarzu.

**Dziś i jutro** to krótka wersja, przygotowana na telefon: to, co spóźnione, i to, co ma termin dziś i jutro, razem z Twoimi wydarzeniami z tych dni. Pole do odhaczenia przy zgłoszeniu przenosi je do statusu zakończonego, a drugie naciśnięcie cofa tę zmianę. Zgłoszenie pokazuje godzinę, gdy jego projekt ma własne pole tekstowe o nazwie „Godzina”, „Hour” albo „Time”.

## Podłącz kalendarz

1. Otwórz Kalendarz Google na komputerze: **Ustawienia**, Twój kalendarz na liście po lewej, a potem **Integrowanie kalendarza**.
2. Skopiuj **Tajny adres w formacie iCal**. Kończy się na `/basic.ics`.
3. W Trackerze otwórz **Preferencje → Kalendarze**, nazwij kalendarz, wklej adres i naciśnij **Podłącz**.

:::caution
Kto ma tajny adres, może czytać cały Twój kalendarz. Wklej go tylko tutaj i nigdy nikomu go nie wysyłaj.
:::

- **Jak często.** Tracker czyta kalendarz co 10 minut i nigdy nic w nim nie zapisuje. **Odśwież teraz** czyta go od razu, najwyżej pięć razy w ciągu dziesięciu minut.
- **Które kalendarze.** Google, Outlook (`outlook.office365.com`, `outlook.live.com`) i iCloud (`*.icloud.com`). Inne adresy są odrzucane.
- **Kto to widzi.** Tylko Ty. Twoich wydarzeń nie widzi nawet administrator. Adres jest zapisany w postaci zaszyfrowanej i nigdy więcej nie jest pokazywany.
- **Nowy adres.** Gdy zresetujesz tajny adres w Google, naciśnij **Zmień** i wklej nowy.
- **Odłącz** usuwa wydarzenia i adres. Zgłoszenia utworzone z wydarzeń zostają.

## Utwórz zgłoszenie z wydarzenia

Otwórz wydarzenie, wybierz projekt i naciśnij **Utwórz zadanie**. Zgłoszenie dostaje tytuł, datę i godzinę wydarzenia oraz odnośnik z powrotem do niego. Z jednego wydarzenia powstaje tylko jedno zgłoszenie.

## Niech wpisy same stają się zgłoszeniami

Reguła jest wyłączona, dopóki jej nie włączysz, osobno dla każdego kalendarza: **Zmień → Zamieniaj wpisy na zadania**, a potem projekt.

| Tytuł zaczyna się od | Co tworzy Tracker |
| --- | --- |
| `ZROBIONE:` | Zakończone zgłoszenie, gdy wpis już się zaczął |
| `Agent:` | Otwarte zgłoszenie z etykietą `agent` |

Oba przedrostki możesz zmienić. Gdy zmienia się wpis, zmienia się też jego zgłoszenie. Gdy wpis zostanie usunięty, zgłoszenie zostaje.

- **Zaproszenia są zawsze pomijane**, więc nikt nie da zadania Twojemu agentowi, zapraszając Cię na spotkanie.
- **`Agent:` działa tylko z tajnym adresem Twojego własnego Kalendarza Google.** W każdym innym kalendarzu otwórz wpis i naciśnij **Utwórz zadanie**. Przedrostek zrobionej pracy działa z każdym kalendarzem.
- **Kto może zmieniać Twój kalendarz**, może też dodać wpis dla agenta.

## Zobacz swoje zgłoszenia w Kalendarzu Google

1. W **Preferencje → Kalendarze** wybierz zgłoszenia: przypisane do Ciebie oraz wszystkie z projektów, które wskażesz.
2. Naciśnij **Utwórz adres** i skopiuj go. Jest pokazywany tylko raz.
3. W Kalendarzu Google naciśnij **+** obok **Inne kalendarze**, wybierz **Z adresu URL** i wklej go.

Google czyta taki adres tylko kilka razy dziennie, więc zmiana może pokazać się tam nawet po dniu. W Trackerze widać ją od razu.

Adres działa bez logowania, więc traktuj go jak hasło. Nowy adres wyłącza stary, a **Usuń adres** wyłącza go całkiem. Adres przestaje też działać, gdy zmienisz hasło w Trackerze, gdy logowanie pokaże, że nie należysz już do organizacji, albo gdy zakończy go administrator w **Administracji**. Po 30 dniach bez logowania nic nie zwraca, a Twoje kalendarze nie są czytane, dopóki znowu się nie zalogujesz.

## Na własnym serwerze

- [Worker](/pl/tracker/self-hosting/) musi działać, bo to on czyta kalendarze.
- `TRACKER_ID_CLIENT_SECRET` musi być ustawiony, bo nim są szyfrowane adresy. Po zmianie sekretu każdy wkleja swój adres ponownie. Zobacz [Konfiguracja](/pl/tracker/configuration/).
- Wyłącz `/calendar/feed/` z dziennika dostępu swojego proxy, żeby prywatne adresy nie trafiały do pliku.

## Ze skryptu albo od agenta

`GET /calendar` zwraca zgłoszenia i Twoje wydarzenia między dwoma dniami, odległymi najwyżej o 62 dni, a narzędzie MCP `calendar.read-calendar` robi to samo. Token API nie podłączy kalendarza ani nie utworzy adresu: takie żądania zwracają `403`, bo token może mieć agent. Wszystkie wywołania są w [dokumentacji API](/pl/tracker/api/).

## Czytaj dalej

- [Planowanie wersji i czas pracy](/pl/tracker/planning/)
- [Podgląd pracy agenta i odpowiedzi](/pl/tracker/mission-control/)
- [Osobiste tokeny dostępu](/pl/tracker/tokens/)
