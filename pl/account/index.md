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
  branch={{ from: 1, title: 'Brak organizacji', text: 'Aplikacja pokazuje „Brak dostępu” z przyciskiem utworzenia organizacji.' }}
/>

Należysz do kilku organizacji? Tracker otwiera pierwszą, która ma już swoją przestrzeń; Hub pokazuje każdą organizację, którą możesz zarządzać.

## Zapraszanie osób i role \{#invite-people\}

Właściciel albo administrator dodaje osoby na **stronie organizacji** w Skribly ID: na [stronie konta](https://id.skribly.pl/account), w części **Twoje organizacje**, wybierz **Otwórz** przy organizacji. Zarządzanie osobami wymaga logowania z drugim krokiem (aplikacja uwierzytelniająca albo klucz dostępu).

<FlowDiagram
  id="invite"
  title="Jak osoba dołącza do organizacji"
  steps={[
    { title: 'Zaproś osobę', text: 'Na stronie organizacji wybierz rolę, jak długo działa link i, jeśli chcesz, adres e-mail.' },
    { title: 'Skopiuj link', text: 'Link pokazuje się raz. Wyślij go sam; z adresem i skonfigurowaną pocztą Skribly ID wyśle go też mailem.' },
    { title: 'Otwórz link', text: 'Osoba loguje się albo zakłada konto i wraca do zaproszenia.' },
    { title: 'Członek', text: 'Dołącza z wybraną rolą, a Tracker i Hub ją wpuszczają.' }
  ]}
  branch={{ from: 2, title: 'Nie to konto', text: 'Link utworzony na adres działa tylko dla konta z tym adresem.' }}
/>

<Clip id="account-invite" />

1. Wybierz **Zaproś osobę**, wybierz rolę (**Administrator**, **Członek** albo **Obserwator**) i jak długo działa link (**1 godzinę**, **1 dzień** albo **7 dni**).
2. Wpisz adres e-mail, żeby link działał tylko dla tej osoby, albo zostaw pole puste, żeby powstał **otwarty link**, którego użyje pierwsza osoba, która go przyjmie.
3. Wybierz **Kopiuj link** i wyślij go. Działa raz; Skribly ID zapisuje tylko jego odcisk, więc nie pokaże go ponownie.
4. **Oczekujące zaproszenia** pokazują linki, których nikt jeszcze nie użył; **Unieważnij** wyłącza wybrany.

Ta sama strona pokazuje członków z ich rolami: właściciel albo administrator zmienia tam rolę albo usuwa członka. Wiersz właściciela nie ma przycisków, więc organizacja zawsze zachowuje właściciela.

### Co może każda rola \{#roles\}

| Rola | Skribly ID (strona organizacji) | Hub | Tracker |
| --- | --- | --- | --- |
| **Właściciel** | Zaprasza, zmienia role, usuwa członków, unieważnia zaproszenia. Jeden na organizację; jego roli nie da się zmienić ani usunąć | Zarządza osobami, zaproszeniami, zainstalowanymi aplikacjami, tokenami i dziennikiem audytu | Administrator przestrzeni |
| **Administrator** | To samo co właściciel, poza wierszem właściciela | To samo co właściciel | Administrator przestrzeni |
| **Członek** | Widzi organizację i swoją rolę | Otwiera Huba; bez stron administracyjnych | Pracuje: tworzy i zmienia projekty i zadania, komentuje i rejestruje czas |
| **Obserwator** | Widzi organizację i swoją rolę | Otwiera Huba; bez stron administracyjnych | Tylko odczyt |

## Gdy coś pójdzie nie tak

Każda strona błędu w Skribly ID, Trackerze i Hubie mówi, co się stało, co zrobić dalej, i ma mały link **i** do swojej sekcji w [opisie błędów](/pl/account/errors/), który wyjaśnia każdy błąd dokładniej.

<Clip id="account-error-help" />

## Skribly na własnym serwerze \{#self-hosting\}

Gdy uruchamiasz Skribly ID i aplikacje na własnym serwerze, zarejestruj Tracker i Hub w `OIDC_CLIENTS` Skribly ID z `"first_party": true` i `"organisations": "member"`. Każda z nich dowiaduje się wtedy o wszystkich organizacjach osoby, która się loguje, więc każdy, kto utworzy organizację, może z nich korzystać bez zmian na serwerze. Wpis z listą identyfikatorów organizacji wpuszcza tylko te organizacje.
