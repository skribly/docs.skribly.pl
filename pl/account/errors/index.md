# Błędy logowania i konta

> Każdy błąd logowania, rejestracji i organizacji w Skribly ID, Skribly Tracker i Skribly Hub - co oznacza, skąd się bierze i jak go naprawić.

Strony błędów w Skribly ID, Trackerze i Hubie mają mały link **i**, który otwiera sekcję tej strony o danym błędzie. Każda sekcja mówi, co błąd oznacza, skąd się bierze i jak go naprawić. Jak działają konta i organizacje, przeczytasz w [Konto i organizacja](/pl/account/).

## Logowanie do aplikacji

### Brak dostępu {#no-access}

**Co oznacza.** Zalogowałeś się w Skribly ID, ale aplikacja nie znalazła Twojej organizacji, którą może otworzyć.

**Skąd się bierze.** Każda aplikacja działa wewnątrz organizacji, a nowe konto nie należy do żadnej. Zdarza się też, gdy usunięto Cię z ostatniej organizacji.

**Jak naprawić.** Wybierz **Utwórz organizację** na stronie błędu: Skribly ID utworzy organizację z Tobą jako właścicielem i odeśle Cię do aplikacji, która Cię wpuści. Możesz też poprosić właściciela albo administratora organizacji swojego zespołu o zaproszenie. Jeśli chciałeś użyć innego konta, wybierz **Zaloguj się innym kontem**. Zobacz [Utwórz organizację](/pl/account/#create-organisation).

### Logowanie nie powiodło się {#sign-in-failed}

**Co oznacza.** Logowanie przez Skribly ID się zaczęło, ale nie skończyło.

**Skąd się bierze.** Logowanie trwało dłużej niż dziesięć minut, zaczęło się w innej karcie albo przeglądarce, ciasteczka aplikacji są zablokowane albo aplikacja nie mogła sprawdzić odpowiedzi Skribly ID.

**Jak naprawić.** Wybierz **Spróbuj ponownie** i dokończ logowanie w tej samej karcie. Jeśli to się powtarza, zezwól na ciasteczka aplikacji i id.skribly.pl.

### Skribly ID jest nieosiągalne {#id-unavailable}

**Co oznacza.** Aplikacja nie mogła połączyć się ze Skribly ID.

**Skąd się bierze.** Skribly ID albo sieć między nimi na chwilę nie działa, albo połączenie aplikacji z nim jest dopiero konfigurowane.

**Jak naprawić.** Odczekaj minutę i wybierz **Spróbuj ponownie**. Jeśli to trwa, sprawdź stan usług albo powiadom osobę, która prowadzi serwer.

### Odmowa dostępu {#access-denied}

**Co oznacza.** Aplikacja poprosiła o dostęp i go nie dostała.

**Skąd się bierze.** Wybrałeś **Odmów** na ekranie Skribly ID z prośbą o zgodę albo Skribly ID odrzuciło żądanie.

**Jak naprawić.** Wybierz **Spróbuj ponownie** i zezwól na dostęp, gdy pojawi się pytanie. Aplikacje, którym dałeś dostęp, zobaczysz i odwołasz na stronie konta, w sekcji **Aplikacje z dostępem**.

### Za dużo prób {#too-many-attempts}

**Co oznacza.** W krótkim czasie przyszło za dużo prób, więc kolejne muszą poczekać.

**Skąd się bierze.** Błędne hasła albo wielokrotne prośby o linki lub zaproszenia. Limit chroni konto przed zgadywaniem.

**Jak naprawić.** Odczekaj tyle minut, ile podaje komunikat, i spróbuj ponownie. Jeśli nie pamiętasz hasła, użyj **Nie pamiętasz hasła?** zamiast zgadywać.

## Logowanie w Skribly ID

### Błędny adres e-mail albo hasło {#wrong-credentials}

**Co oznacza.** Żadne konto nie pasuje do tego adresu e-mail i hasła.

**Skąd się bierze.** Literówka, inny adres albo konto założone przez Google lub Microsoft, które nie ma hasła, dopóki go nie ustawisz.

**Jak naprawić.** Sprawdź adres i hasło. Wybierz **Nie pamiętasz hasła?**, żeby ustawić nowe linkiem z maila, albo zaloguj się przez Google lub Microsoft, jeśli tak zakładałeś konto.

### Logowanie wygasło {#session-expired}

**Co oznacza.** Strona logowania, której użyłeś, nie jest już ważna.

**Skąd się bierze.** Była otwarta zbyt długo, została już użyta albo wróciłeś do niej z historii przeglądarki.

**Jak naprawić.** Wróć do aplikacji i zacznij logowanie od nowa. Strona Twojego konta na id.skribly.pl zawsze działa samodzielnie.

### Formularz przyszedł z innego miejsca {#form-origin}

**Co oznacza.** Skribly ID odrzuciło formularz, który nie został wysłany z jego własnej strony logowania.

**Skąd się bierze.** Formularz wysłało rozszerzenie przeglądarki, serwer pośredniczący albo inna strona. Ta kontrola chroni Cię przed formularzami, które inna strona wypełnia za Ciebie.

**Jak naprawić.** Otwórz aplikację ponownie i zaloguj się na stronie samego id.skribly.pl. Jeśli to się powtarza, wyłącz rozszerzenia, które wypełniają albo ponownie wysyłają formularze.

### Drugi krok nie powiódł się {#second-step-failed}

**Co oznacza.** Kod z aplikacji uwierzytelniającej albo kod zapasowy był błędny, został już użyty albo przyszło za dużo błędnych kodów.

**Skąd się bierze.** Kod zmienia się co 30 sekund, zegar telefonu się spóźnia albo kod zapasowy został już wykorzystany.

**Jak naprawić.** Wpisz najnowszy kod albo jeden z niewykorzystanych kodów zapasowych. Po zbyt wielu błędnych kodach zaloguj się od początku. Z kluczem dostępu wybierz **Zaloguj się kluczem dostępu**.

### Logowanie przez Google albo Microsoft nie powiodło się {#federated-failed}

**Co oznacza.** Logowanie przez Google albo Microsoft się nie skończyło.

**Skąd się bierze.** Anulowałeś je u dostawcy, trwało zbyt długo albo nie dało się sprawdzić odpowiedzi dostawcy.

**Jak naprawić.** Spróbuj ponownie albo zaloguj się adresem e-mail i hasłem.

### Dostawca nie potwierdził adresu {#federated-unvouched}

**Co oznacza.** Google albo Microsoft nie potwierdził, że adres e-mail tego konta należy do Ciebie, więc samo to konto nie może założyć ani otworzyć konta Skribly.

**Skąd się bierze.** Niektóre konta Microsoft mają adres, którego właściciel nigdy nie potwierdził. Przyjęcie takiego adresu pozwoliłoby komuś innemu przejąć konto.

**Jak naprawić.** Załóż konto adresem e-mail (link z maila go potwierdza), potem zaloguj się hasłem i zaznacz pole, które łączy konto dostawcy. Od tej chwili przycisk dostawcy Cię loguje.

### Żądanie odrzucone {#request-refused}

**Co oznacza.** Skribly ID odrzuciło żądanie aplikacji; strona pokazuje kod błędu.

**Skąd się bierze.** Aplikacja nie jest zarejestrowana, jej adres powrotu się nie zgadza, żądanie zmieniło się po drodze albo konfiguracja aplikacji jest błędna.

**Jak naprawić.** Wróć do aplikacji i zacznij od nowa. Jeśli wraca ten sam kod, powiadom osobę, która prowadzi aplikację, i podaj jej kod błędu.

## Zakładanie konta

### Konto nie zostało założone {#sign-up-failed}

**Co oznacza.** Skribly ID nie mogło utworzyć konta.

**Skąd się bierze.** Nazwa była pusta albo dłuższa niż 200 znaków, w międzyczasie powstało konto z tym adresem albo logowanie u dostawcy przestało być ważne.

**Jak naprawić.** Zacznij od nowa od **Załóż konto**. Jeśli masz już konto, po prostu się zaloguj.

### Hasło jest za krótkie albo za długie {#weak-password}

**Co oznacza.** Hasło zostało odrzucone, zanim cokolwiek zapisano.

**Skąd się bierze.** Hasło ma od 12 do 1024 znaków.

**Jak naprawić.** Wybierz dłuższe hasło. Kilka słów, które zapamiętasz, to dobre hasło.

### Konto z tym adresem już istnieje {#account-exists}

**Co oznacza.** Adres, którego użyłeś, ma już konto Skribly.

**Skąd się bierze.** Założyłeś je wcześniej albo ktoś Cię zaprosił i przyjąłeś zaproszenie.

**Jak naprawić.** Zaloguj się. Jeśli nie znasz hasła, użyj **Nie pamiętasz hasła?**.

### Rejestracja i inne maile są niedostępne {#mail-off}

**Co oznacza.** Skribly ID nie może teraz wysyłać maili, więc linki do rejestracji, resetu hasła i potwierdzenia adresu są wyłączone, a zaproszenie powstaje bez maila.

**Skąd się bierze.** Serwer, na którym działa Skribly ID, nie ma jeszcze skonfigurowanej usługi pocztowej.

**Jak naprawić.** Załóż konto przez Google albo Microsoft, które nie potrzebują maila, albo wróć później. Zaproszenie i tak działa: skopiuj jego link na stronie organizacji i wyślij go sam. Na własnym serwerze skonfiguruj usługę pocztową Skribly ID.

## Linki z maili

### Link nie jest już ważny {#link-expired}

**Co oznacza.** Linku z maila (rejestracja, reset hasła, potwierdzenie adresu albo zaproszenie) nie da się użyć.

**Skąd się bierze.** Działa raz i przez ograniczony czas (15 minut dla Twojego własnego maila, czas wybrany przez zapraszającego dla zaproszenia, najwyżej 7 dni), nowszy link zastępuje starszy, a właściciel albo administrator mógł zaproszenie unieważnić.

**Jak naprawić.** Poproś o nowy link: zacznij rejestrację albo reset hasła od nowa, poproś o nowe potwierdzenie na stronie konta albo poproś osobę, która Cię zaprosiła, o nowe zaproszenie.

### Zaproszenie jest na inny adres {#invitation-other-account}

**Co oznacza.** Jesteś zalogowany kontem, którego adres nie jest adresem z zaproszenia.

**Skąd się bierze.** Zaproszenie utworzone na adres e-mail należy do tego adresu, więc nikt inny nie użyje przekazanego dalej linku. Tylko otwarty link, utworzony bez adresu, działa dla każdego konta.

**Jak naprawić.** Wyloguj się, a potem zaloguj zaproszonym adresem albo załóż z nim konto. Możesz też poprosić o zaproszenie na adres swojego konta.

### Już jesteś członkiem {#already-member}

**Co oznacza.** Konto jest już członkiem tej organizacji.

**Skąd się bierze.** Zaproszenie zostało przyjęte wcześniej albo osobę dodano w inny sposób.

**Jak naprawić.** Nic nie trzeba robić: otwórz aplikację. Rolę zmienia właściciel albo administrator na stronie organizacji w Skribly ID albo w Hubie.

### Coś poszło nie tak {#something-went-wrong}

**Co oznacza.** Nieoczekiwany błąd zatrzymał żądanie; nic nie zostało zmienione.

**Skąd się bierze.** Chwilowa awaria serwera albo połączenia.

**Jak naprawić.** Spróbuj ponownie za chwilę. Jeśli to się powtarza, powiadom osobę, która prowadzi serwer, kiedy to się stało.

## Organizacje i Hub

### Organizacja nie została utworzona {#organisation-not-created}

**Co oznacza.** Skribly ID nie utworzyło organizacji.

**Skąd się bierze.** Nazwa była pusta albo dłuższa niż 200 znaków, krótki adres zawierał inne znaki niż małe litery, cyfry i myślniki albo serwer na chwilę zawiódł.

**Jak naprawić.** Wpisz nazwę od 1 do 200 znaków, a krótki adres zostaw pusty albo użyj tylko `a-z`, `0-9` i `-`, i spróbuj ponownie.

### Za dużo nowych organizacji {#too-many-organisations}

**Co oznacza.** Skribly ID nie utworzyło organizacji, bo Twoje konto utworzyło dziś już 5 organizacji.

**Skąd się bierze.** Jedno konto może utworzyć najwyżej 5 organizacji dziennie, więc nikt nie zapełni Skribly ID pustymi organizacjami. Aplikacje, które proszą Skribly ID o organizację, dostają kod `too_many_organisations` z tą stroną jako typem błędu.

**Jak naprawić.** Spróbuj jutro. Żeby pracować z zespołem, który ma już organizację, poproś jej właściciela albo administratora o zaproszenie.

### Nie jesteś administratorem {#not-admin}

**Co oznacza.** Strona albo formularz są tylko dla właściciela i administratorów organizacji.

**Skąd się bierze.** Twoja rola w organizacji to członek albo obserwator.

**Jak naprawić.** Poproś właściciela albo administratora, żeby to zrobił albo nadał Ci rolę administratora.

### Formularz był nieprawidłowy {#form-invalid}

**Co oznacza.** Formularz został odrzucony, zanim cokolwiek trafiło do Skribly ID.

**Skąd się bierze.** Pole było puste, za długie albo w złym formacie.

**Jak naprawić.** Sprawdź pola i wyślij formularz ponownie.

### Potrzebny jest drugi krok {#second-factor-required}

**Co oznacza.** Skribly ID wymaga od właścicieli i administratorów logowania z drugim krokiem, zanim zarządzą organizacją albo utworzą tokeny.

**Skąd się bierze.** Te działania zmieniają, kto ma dostęp do organizacji, więc samo hasło nie wystarcza.

**Jak naprawić.** Dodaj aplikację uwierzytelniającą albo klucz dostępu na stronie konta na id.skribly.pl, wyloguj się i zaloguj ponownie z jej użyciem.

### Nie znaleziono {#not-found}

**Co oznacza.** Organizacja, osoba, zaproszenie, aplikacja albo token nie są dla Ciebie dostępne.

**Skąd się bierze.** Ktoś w międzyczasie to usunął, link należy do innej organizacji albo nie jesteś członkiem tej organizacji.

**Jak naprawić.** Otwórz stronę ponownie, żeby zobaczyć aktualną listę.

### Rola właściciela się nie zmienia {#owner-role-locked}

**Co oznacza.** Skribly ID odmówiło zmiany roli właściciela organizacji albo usunięcia właściciela.

**Skąd się bierze.** Każda organizacja zachowuje swojego właściciela, więc wiersz właściciela na stronie organizacji nie ma przycisków, a aplikacje też nie mogą zmienić ani usunąć tej roli.

**Jak naprawić.** Zmieniaj role pozostałych osób. Przekazanie własności nie jest jeszcze dostępne.

### Zaproszenie nie zostało utworzone {#invitation-not-created}

**Co oznacza.** Skribly ID nie utworzyło zaproszenia, więc nie ma linku do skopiowania.

**Skąd się bierze.** Formularz był nieprawidłowy (rola inna niż administrator, członek albo obserwator, czas inny niż proponowane, adres e-mail, który nim nie jest) albo serwer na chwilę zawiódł.

**Jak naprawić.** Sprawdź rolę, czas i adres (albo zostaw adres pusty, żeby powstał otwarty link) i wybierz ponownie **Zaproś osobę**.

### Zaproszenie administratora wymaga adresu e-mail {#admin-needs-email}

**Co oznacza.** Skribly ID nie utworzyło zaproszenia, bo dotyczyło roli administratora i nie miało adresu e-mail.

**Skąd się bierze.** Otwarty link (bez adresu) może dodać osobę tylko jako członka albo obserwatora. Otwartego linku może użyć każdy, kto go ma, więc link nadający rolę administratora mógłby oddać organizację każdemu, do kogo trafi. Aplikacje, które proszą Skribly ID o zaproszenie, dostają kod `admin_needs_email`.

**Jak naprawić.** Wpisz adres e-mail osoby, która ma zostać administratorem, żeby linku mogło użyć tylko jej konto. Albo wybierz **Członek** lub **Obserwator** dla otwartego linku i zmień rolę na stronie organizacji, gdy osoba dołączy.

### Członek nie został zmieniony {#member-not-changed}

**Co oznacza.** Nowa rola albo usunięcie członka nie zostały zapisane.

**Skąd się bierze.** Osoba w międzyczasie opuściła organizację albo ktoś inny ją usunął, albo serwer na chwilę zawiódł.

**Jak naprawić.** Otwórz stronę organizacji ponownie, żeby zobaczyć aktualną listę, i spróbuj jeszcze raz.

### Dostęp do Skribly ID wygasł {#access-expired}

**Co oznacza.** Dostęp Huba do Skribly ID dla Twojej sesji wygasł.

**Skąd się bierze.** Dostęp trwa krótko i odnawia się przy logowaniu.

**Jak naprawić.** Otwórz stronę ponownie; jeśli błąd zostaje, wyloguj się i zaloguj ponownie.
