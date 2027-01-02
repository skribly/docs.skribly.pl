# Konto i organizacja

> Jak łączą się konto Skribly ID, organizacja i aplikacje - rejestracja, utworzenie organizacji, wejście do Trackera i Huba, zapraszanie osób i uprawnienia każdej roli.

Jedno konto **Skribly ID** loguje Cię do wszystkich aplikacji Skribly na [id.skribly.pl](https://id.skribly.pl/account). Aplikacje, takie jak Skribly Tracker i Skribly Hub, działają wewnątrz **organizacji**: wspólnego miejsca zespołu, z własnymi osobami, rolami i danymi. Samo konto nie wystarczy, żeby otworzyć aplikację; musi należeć do co najmniej jednej organizacji. Własną utworzysz w minutę albo dołączysz do cudzej, gdy ktoś Cię zaprosi.

## Jak to się łączy

<FlowDiagram
  id="journey"
  title="Od nowego konta do pracy w aplikacji"
  steps={[
    { title: 'Załóż konto', text: 'Na id.skribly.pl, adresem e-mail, kontem Google albo Microsoft.' },
    { title: 'Utwórz organizację', text: 'Skribly ID ją tworzy, a Ty zostajesz jej właścicielem.' },
    { title: 'Otwórz aplikację', text: 'Zaloguj się do Trackera albo Huba tym samym kontem.' },
    { title: 'Aplikacja się szykuje', text: 'Tracker przy pierwszej wizycie tworzy przestrzeń Twojej organizacji.' },
    { title: 'Pracuj i zapraszaj', text: 'Twórz projekty i zadania, zaproś swój zespół.' }
  ]}
/>

Skribly ID przechowuje konta i organizacje. Każda aplikacja pyta Skribly ID, kim jesteś i do jakich organizacji należysz, z Twoją rolą w każdej z nich, a dane każdej organizacji trzyma osobno od pozostałych.

## Załóż konto \{#create-account\}

1. Otwórz [id.skribly.pl/account](https://id.skribly.pl/account) i wybierz **Załóż konto**.
2. Wpisz adres e-mail i wybierz **Wyślij mi link**. Link działa raz i przez 15 minut.
3. Otwórz link, wybierz nazwę widoczną dla innych i hasło od 12 do 1024 znaków.
4. Zaloguj się. Aplikację uwierzytelniającą albo klucz dostępu dodasz później na stronie konta.

Przyciski **Kontynuuj z Google** i **Kontynuuj z Microsoft** pomijają link w mailu: Skribly ID pyta tylko o nazwę widoczną dla innych. Działa to, gdy dostawca potwierdza Twój adres.

## Utwórz organizację \{#create-organisation\}

Nowe konto nie należy do żadnej organizacji, więc strona konta zaczyna się od kroku **Utwórz swoją organizację**. Ta sama strona otwiera się z aplikacji, która nie mogła Cię wpuścić: przycisk **Utwórz organizację** na jej stronie błędu.

1. Na stronie konta wybierz **Utwórz organizację** albo otwórz [id.skribly.pl/account/organisations/new](https://id.skribly.pl/account/organisations/new).
2. Wpisz nazwę organizacji, na przykład nazwę zespołu, firmy albo po prostu swoje imię i nazwisko.
3. Opcjonalnie wpisz krótki adres: małe litery, cyfry i myślniki. Zostaw puste, a Skribly ID utworzy go z nazwy.
4. Wybierz **Utwórz organizację**. Zostajesz jej **właścicielem**.

Jeśli przyszedłeś z aplikacji, Skribly ID od razu odsyła Cię z powrotem, a aplikacja loguje Cię ponownie, już z nową organizacją. W przeciwnym razie strona konta pokazuje organizację z Twoją rolą.

<Clip id="account-organisation" />

## Otwórz Tracker i Hub \{#open-an-app\}

Gdy logujesz się do aplikacji, Skribly ID przekazuje jej, do jakich organizacji należysz. Aplikacja wpuszcza Cię, gdy jest co najmniej jedna; Tracker tworzy przestrzeń Twojej organizacji przy pierwszym logowaniu kogokolwiek z tej organizacji, więc nigdy nie zakładasz jej ręcznie.

<FlowDiagram
  id="sign-in"
  title="Co sprawdza aplikacja, gdy się logujesz"
  steps={[
    { title: 'Logowanie w Skribly ID', text: 'Aplikacja kieruje Cię na id.skribly.pl i tam się logujesz.' },
    { title: 'Twoje organizacje', text: 'Skribly ID przekazuje aplikacji Twoje organizacje i rolę w każdej.' },
    { title: 'Przestrzeń gotowa', text: 'Tracker otwiera przestrzeń Twojej organizacji albo tworzy ją za pierwszym razem.' },
    { title: 'Jesteś w środku', text: 'Widzisz projekty organizacji zgodnie ze swoją rolą.' }
  ]}
  branch={{ from: 1, title: 'Brak organizacji', text: 'Aplikacja pisze, że Twoje konto nie należy jeszcze do żadnej organizacji, i pokazuje przycisk utworzenia organizacji.' }}
/>

Należysz do kilku organizacji? Tracker otwiera pierwszą, która ma już swoją przestrzeń; Hub pokazuje każdą organizację, którą możesz zarządzać.

## Zapraszanie osób i role \{#invite-people\}

Właściciel albo administrator dodaje osoby na **stronie organizacji** w Skribly ID: na [stronie konta](https://id.skribly.pl/account), w części **Twoje organizacje**, wybierz **Otwórz** przy organizacji. Zarządzanie osobami wymaga logowania z drugim krokiem (aplikacja uwierzytelniająca albo klucz dostępu).

<FlowDiagram
  id="invite"
  title="Jak osoba dołącza do organizacji"
  steps={[
    { title: 'Zaproś osobę', text: 'Na stronie organizacji wybierz rolę, jak długo działa link i adres e-mail (wymagany dla administratora).' },
    { title: 'Skopiuj link', text: 'Link pokazuje się raz. Wyślij go sam; z adresem i skonfigurowaną pocztą Skribly ID wyśle go też mailem.' },
    { title: 'Otwórz link', text: 'Osoba loguje się albo zakłada konto i wraca do zaproszenia.' },
    { title: 'Członek', text: 'Dołącza z wybraną rolą, a Tracker i Hub ją wpuszczają.' }
  ]}
  branch={{ from: 2, title: 'Nie to konto', text: 'Link utworzony na adres działa tylko dla konta z tym adresem.' }}
/>

<Clip id="account-invite" />

1. Wybierz **Zaproś osobę**, wybierz rolę (**Administrator**, **Członek** albo **Obserwator**) i jak długo działa link (**1 godzinę**, **1 dzień** albo **7 dni**).
2. Wpisz adres e-mail, żeby link działał tylko dla tej osoby, albo zostaw pole puste, żeby powstał **otwarty link**, którego użyje pierwsza osoba, która go przyjmie. Otwarty link dodaje osobę tylko jako **Członka** albo **Obserwatora**: żeby zaprosić **Administratora**, wpisz jego adres, aby nikt inny, kto zobaczy link, nie został administratorem (zobacz [Zaproszenie administratora wymaga adresu e-mail](/pl/account/errors/#admin-needs-email)).
3. Wybierz **Kopiuj link** i wyślij go. Działa raz; Skribly ID zapisuje tylko jego odcisk, więc nie pokaże go ponownie.
4. **Oczekujące zaproszenia** pokazują linki, których nikt jeszcze nie użył; **Unieważnij** wyłącza wybrany.

Ta sama strona pokazuje członków z ich rolami: właściciel albo administrator zmienia tam rolę albo usuwa członka. Wiersz właściciela nie ma przycisków, więc organizacja zawsze zachowuje właściciela.

### Co może każda rola \{#roles\}

| Rola | Skribly ID (strona organizacji) | Hub | Tracker |
| --- | --- | --- | --- |
| **Właściciel** | Zaprasza, zmienia role, usuwa członków, unieważnia zaproszenia. Jeden na organizację; jego roli nie da się zmienić ani usunąć | Zarządza osobami, zaproszeniami, zainstalowanymi aplikacjami, tokenami i dziennikiem audytu | Administrator przestrzeni |
| **Administrator** | To samo co właściciel, poza wierszem właściciela | To samo co właściciel | Administrator przestrzeni |
| **Członek** | Widzi organizację i swoją rolę | Otwiera Huba; bez stron administracyjnych | Pracuje: tworzy i zmienia zadania, komentuje i rejestruje czas |
| **Obserwator** | Widzi organizację i swoją rolę | Otwiera Huba; bez stron administracyjnych | Tylko odczyt |

## Zmień hasło \{#change-password\}

1. Na [stronie konta](https://id.skribly.pl/account#password) przejdź do części **Hasło** i wybierz **Zmień hasło**.
2. Wpisz obecne hasło i nowe, od 12 do 1024 znaków.
3. Jeśli konto ma aplikację uwierzytelniającą, a tutaj logowanie odbyło się bez niej, wpisz kod z aplikacji albo kod odzyskiwania. Gdy masz tylko klucz dostępu, najpierw wyloguj się i zaloguj ponownie kluczem.
4. Wybierz **Zapisz nowe hasło**.

W tej przeglądarce zostajesz w Skribly ID, a każde inne urządzenie wymaga ponownego logowania. Link do zmiany hasła z wcześniejszego maila przestaje działać, a Twoje tokeny osobiste działają dalej. Gdy poczta jest skonfigurowana, Skribly ID wyśle Ci też powiadomienie o zmianie.

Konto założone przez Google albo Microsoft nie ma na początku hasła. Wybierz w tym samym miejscu **Nie masz hasła albo go nie pamiętasz? Ustaw je przez e-mail**. Ustawienie hasła przez e-mail kończy też Twoje tokeny osobiste.

## Wyloguj się ze wszystkich innych urządzeń \{#sign-out-other-devices\}

1. Na stronie konta przejdź do części **Urządzenia i logowania**. Wymienia ona każdą przeglądarkę i aplikację zalogowaną teraz do Skribly ID.
2. Wybierz **Wyloguj ze wszystkich innych urządzeń** i potwierdź przyciskiem **Tak, wyloguj wszędzie indziej**. Aby zakończyć tylko jedno logowanie, wybierz przy nim **Wyloguj tam**.

:::note[Otwarta aplikacja jeszcze przez chwilę pozostaje zalogowana]
Zmiana hasła i ten przycisk kończą logowania w Skribly ID, ale nie w aplikacjach, które są już otwarte. Otwarta aplikacja zachowuje własną sesję, aż ta się skończy: w Hubie do 8 godzin, a w Trackerze tak długo, jak jest używany. Aby zakończyć ją od razu, wyloguj się w tej aplikacji.
:::

W Trackerze menu konta ma linki do obu miejsc w części **Konto Skribly**.

## Zdjęcie profilowe i katalog aplikacji

Na stronie **id.skribly.pl/account** możesz dodać zdjęcie profilowe (PNG, JPEG lub WebP, do 512 KiB) albo usunąć je w dowolnej chwili. Skribly ID sprawdza format pliku po nagłówku binarnym i przekazuje adres zdjęcia w polu OIDC `picture`, dzięki czemu Skribly Hub i Skribly Tracker pokazują ten sam awatar w pasku nawigacji po zalogowaniu.

Boczny panel na stronie konta zawiera także katalog aplikacji Skribly (Hub, Tracker, Dokumentacja, Status i Zaufanie) z krótkimi opisami i bezpośrednimi linkami.

## Gdy coś pójdzie nie tak

Każda strona błędu w Skribly ID, Trackerze i Hubie mówi, co się stało, co zrobić dalej, i ma mały link **i** do swojej sekcji w [opisie błędów](/pl/account/errors/), który wyjaśnia każdy błąd dokładniej.

<Clip id="account-error-help" />

## Skribly na własnym serwerze \{#self-hosting\}

Gdy uruchamiasz Skribly ID i aplikacje na własnym serwerze, zarejestruj Tracker i Hub w `OIDC_CLIENTS` Skribly ID z `"first_party": true` i `"organisations": "member"`. Każda z nich dowiaduje się wtedy o wszystkich organizacjach osoby, która się loguje, więc każdy, kto utworzy organizację, może z nich korzystać bez zmian na serwerze. Wpis z listą identyfikatorów organizacji wpuszcza tylko te organizacje.
