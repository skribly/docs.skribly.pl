# Przejście na Core 1.0

> Co zmienia aplikacja, która przechodzi z @skribly/core 0.3.0 albo z późniejszej kompilacji rozwojowej na 1.0. Ta wersja jest w przygotowaniu i nie została jeszcze wydana.

`@skribly/core` 1.0 jest planowane i nie zostało wydane. Ta strona wymienia, co się zmienia w aplikacji, która już używa pakietu, według stanu linii rozwojowej z 28 grudnia 2026. Przed wydaniem sprawdzimy ją jeszcze raz.

Nie znikła żadna nazwa, którą eksportuje 0.3.0. Kilka z nich działa za to ostrzej, więc większość aplikacji podnosi wersję i uruchamia swoje testy.

## Ustal punkt wyjścia

Ostatnie wydanie to 0.3.0 z 14 listopada 2026. Aplikacja, która trzyma spakowane archiwum pakietu w folderze `vendor/`, może mieć nowszą kompilację rozwojową, która też nazywa się 0.3.0, więc numer wersji ich nie odróżnia.

- Aplikacja z wydanym 0.3.0 czyta pierwszą listę.
- Aplikacja z kompilacją rozwojową, albo taka, która nie jest pewna, czyta obie listy.

## Z wersji 0.3.0

- **`ToolDefinition` z `server/mcp` wymaga `scope` i `output`.** Dotyczy serwera z narzędziami MCP. Dodaj `scope`, na przykład `notes.items:read`, i `output`, schemat Zod wyniku. Narzędzie w starym kształcie nadal się kompiluje i działa jako `LegacyToolDefinition`, a na liście nie ma zakresu ani schematu wyniku.
- **`buildWebhookRequest` wysyła tylko nagłówki `X-Skribly-Event` i `X-Skribly-Signature`.** Dotyczy odbiorcy, który czyta starsze nagłówki `X-Skryba-*`. Czytaj nagłówki `X-Skribly-*`, a najlepiej te ze [Standard Webhooks](/pl/core/events/#standard-webhooks). `verifyWebhookRequest` nadal przyjmuje starsze nagłówki.
- **Klient Trackera odrzuca identyfikator pusty, `.` albo `..`.** Dotyczy kodu, który przekazuje niesprawdzony identyfikator. Przekaż prawdziwy identyfikator. Obietnica kończy się błędem `TypeError` i nic nie jest wysyłane.
- **`apiPath` i `versionedApiPath` odrzucają segment pusty, `.` albo `..`.** Dotyczy kodu, który buduje ścieżkę z danych wejściowych. Najpierw sprawdź dane. Funkcje rzucają `Error`.
- **Transakcja zachowana po zakończeniu `db.tx` albo `db.system` rzuca błąd.** Dotyczy kodu, który zapamiętuje `tx` i używa go później. Wykonuj każde zapytanie wewnątrz funkcji zwrotnej.
- **`databaseSetupSql` tworzy też rolę `app_public`.** Dotyczy aplikacji, która otwiera publiczny zapis na istniejącej bazie danych. Uruchom SQL konfiguracji ponownie przed pierwszą migracją, która wymienia tę rolę. Można go bezpiecznie powtarzać.
- **Adres schematu profilu projektu to `https://core.skribly.pl/schemas/project.schema.json`.** Dotyczy pliku `.skribly/project.json`, który ma stary adres w `$schema`. Zamień adres.

## Z kompilacji rozwojowej

- **`createJwtVerifier` z `server/bearer` wymaga odbiorcy tokenu.** Dotyczy serwera, który tworzył weryfikator bez niego. Przekaż `audience` albo `resource` z adresem Twojego serwera. Z `resource` przechodzi tylko token przeznaczony dla tego jednego serwera.
- **`defineTool` odrzuca `confirmation: 'dry-run'` w narzędziu destrukcyjnym.** Dotyczy narzędzia zapisu, które pyta przebiegiem próbnym. Zostaw to tylko w narzędziu z `destructive: false`. Bez tego narzędzie prosi człowieka o potwierdzenie.
- **Zakres tras sesji agentów to `tracker.agent-sessions:write`.** Dotyczy aplikacji, która wymienia `tracker.agent_sessions:write`. Użyj nowej nazwy, z łącznikiem.
- **`startAgentSession` może odpowiedzieć 409.** Dotyczy aplikacji, która uruchamia sesje agentów. Pokaż powód i niczego nie uruchamiaj: projekt wykorzystał swój [miesięczny limit](/pl/tracker/agent-work/#ustaw-miesięczny-limit).

## Zmiany widoczne w wyjściu

- W kompilacji rozwojowej `toCsv` i `guardCsvCell` stawiają apostrof przed większą liczbą znaków, które arkusz uruchomiłby jako formułę, także wewnątrz komórki po przecinku, średniku, tabulatorze albo końcu wiersza. `a;-5` zmienia się w `a;'-5`.
- Schematy zgłoszeń, projektów, wersji i sesji agentów mają nowe pola opcjonalne. Starsze dane nadal przechodzą.
- `migrate()` wykonuje dwie nowe migracje platformy, które tylko dodają tabele.
- `jose` to nowa opcjonalna zależność peer. Zainstaluj ją tylko wtedy, gdy używasz `server/bearer`.

## Po 1.0

Nagłówki webhooków z 0.2.0, `X-Skribly-Event` i `X-Skribly-Signature`, są przestarzałe, a zastępuje je Standard Webhooks. Nadal działają i znikną najwcześniej 15 grudnia 2027.

Od 1.0 nazwa oznaczona jako stabilna znika dopiero wtedy, gdy była przestarzała przez co najmniej 12 miesięcy i dwa pociągi wydań. Nazwa oznaczona jako eksperymentalna może się zmienić w każdej wersji minor; są wśród nich sesje agentów i graf pracy.

## Czytaj dalej

- [Pakiety Core](/pl/core/): instalacja pakietu i jego punkty wejścia.
- [Zdarzenia](/pl/core/events/): nagłówki webhooków i ich weryfikacja.
- [Kontrakty](/pl/core/contracts/): schematy i klient Trackera.
