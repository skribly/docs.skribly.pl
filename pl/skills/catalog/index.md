# Katalog skilli

> Skille agent-skills pogrupowane według zadań, z opisem działania, zastosowania i sposobu wywołania; każdy z 65 skilli ma też własną stronę.

Wywołuj skill jako `/name` w Claude Code, Cursorze, Gemini CLI, OpenCode, Copilot i Devinie (także w Devin Desktop, dawniej Windsurf) albo `$name` w Codexie. Możesz też po prostu opisać, czego potrzebujesz: agenci wybierają skille na podstawie ich opisu.

Lista do odczytu maszynowego to plik `skills.json` w repozytorium, sprawdzany w CI względem schematu JSON. Skille można przeglądać i wyszukiwać na [skills.skribly.pl](https://skills.skribly.pl/pl/).

## Przepływ pracy

| Skill | Działanie | Przykład |
| --- | --- | --- |
| `task` | Prowadzi od zgłoszenia lub jednego zdania do zatwierdzonego commita: pobiera zgłoszenie skryptem, pisze krótką lub obszerną analizę (`SPEC.md` do zatwierdzenia), po zatwierdzeniu tworzy gałąź, pracuje etapami i po każdym etapie aktualizuje `STATE.md`, uruchamia sprawdzenia i po Twojej zgodzie robi commit. Dodatki: `estimate`, `plan`, `pr` (opis pull requesta) oraz `comment` (komentarz w trackerze). | `/task 482` · `$task WEB-42` · `/task fix the date sorting` · `/task`, aby wznowić zadanie bieżącej gałęzi |
| `project` | Wykrywa stos, polecenia install, dev, build, test, lint, typecheck i format, styl i język commitów, gałąź bazową, CI i kontenery, a wynik zapisuje w `.skribly/project.json`, który każdy skill czyta jako pierwszy. Wartości ustawione ręcznie nigdy nie są nadpisywane, a wartość usunięta ręcznie pozostaje usunięta. | `/project` · `$project` · „jakich poleceń używa to repozytorium?” |
| `commit` | Proponuje wiadomość zgodną z konwencją projektu, wykrytą z Twoich ostatnich commitów, i po Twojej akceptacji robi commit wskazanych plików. Nigdy nie dodaje stopek i nigdy nie robi push. | `/commit` · „podziel to na dwa commity” |
| `handoff` | Zapisuje lub odczytuje `STATE.md` w folderze zadania, aby inny agent lub świeża sesja mogły kontynuować pracę bez transkryptu. | `/handoff` · `$handoff resume 482` |
| `orchestrate` | Dzieli duże zadanie na niezależne podzadania z samodzielnymi opisami i przypisaniem plików, uruchamia je równolegle w subagentach lub worktree, a potem scala wyniki i je weryfikuje. | `/orchestrate migrate all forms to the new validation helper` |
| [`incident`](/pl/skills/skill/incident/) | Prowadzi przez awarię albo nieudane wydanie: ocena, jak jest źle, najpierw zatrzymanie szkód, jedna spisana oś czasu, komunikaty zrozumiałe dla ludzi i analiza bez szukania winnych. Wypisuje, co wydano przed awarią, i nigdy nie rusza produkcji bez zgody. Nowy w 0.7.0. | `/incident` · „czy wycofać wydanie?” |
| `estimate` | Oszacowanie pracochłonności, tylko do odczytu: elementy do dostarczenia, godziny optymistyczne, prawdopodobne i pesymistyczne, suma i przedział PERT, założenia, ryzyka i otwarte pytania. | `/estimate 482` |
| `plan-step` | Pisze lub rozszerza pakiet pracy planu dokładnie w kształcie, który plan definiuje: nagłówki w kolejności, zadania z plikami, opisem działań i sprawdzeniem, działania właściciela, weryfikacja, kryteria ukończenia i ryzyka. Identyfikatory zadań i odwołania do sekcji pozostają stałe. Pisze plan, ale nie wykonuje etapu. | `/plan-step` · „napisz pakiet pracy dla F9” · „dodaj zadanie do F5” |
| `run-step` | Wykonuje jeden pakiet pracy zadanie po zadaniu według protokołu etapów planu: krótka gałąź z `develop` dla każdego zadania, jego sprawdzenie, Conventional Commit z jawnymi ścieżkami, scalenie z `--no-ff`, push i dopiero potem odhaczenie. Działania, które należą do właściciela, są zapisywane jako zablokowane i nigdy nie są podejmowane. | `/run-step` · „uruchom etap F5” · „zrób następne zadanie z F5” |
| `release` | Przechodzi listę kontrolną wydania z planu i uruchamia sprawdzenia tylko do odczytu przed wydaniem: `develop` czysty, `package.json` i `VERSION` zgodne, wpis w `CHANGELOG.md` obecny, tag nadal wolny. Nigdy nie podnosi wersji, nie tworzy tagów, nie scala do `main` i niczego nie publikuje. | `/release` · „czy to jest gotowe do wydania?” · „uruchom cotygodniową rutynę” |
| `standard` | Sprawdza repozytorium względem standardu Skribly jednym skryptem tylko do odczytu (sprawdzenia z jego własnego `.tools/`, pliki dla agentów, nazwy skryptów npm i ścieżka hooków git), wypisuje jeden wiersz na sprawdzenie i prowadzi przez naprawę. | `/standard` · „sprawdź standard repozytorium” |
| `slice` | Tworzy szkielet wycinka polecenia lub zapytania albo nowego modułu w aplikacji zbudowanej z szablonu aplikacji Skribly, wyprowadzając go w chwili uruchomienia z modułu referencyjnego samej aplikacji zamiast z kopiowanych konwencji. | `/slice` · „dodaj endpoint do modułu” |
| `seed` | Pisze lub rozszerza deterministyczne seedy modułu w aplikacji zbudowanej z szablonu aplikacji Skribly: `seed:minimal` i `seed:demo`, stałe identyfikatory i stały zegar, dane demo po polsku i po angielsku. | `/seed` · „dodaj dane demo” |

## Jakość i testy

| Skill | Działanie | Przykład |
| --- | --- | --- |
| `test-loop` | Uruchamia tylko sprawdzenia, których dotyczy zmiana, naprawia w pętli ograniczonej do trzech prób, skraca logi i nigdy nie osłabia testów. | `/test-loop` · „napraw CI” |
| [`prove-tests`](/pl/skills/skill/prove-tests/) | Uruchamia testy zmiany w tymczasowej kopii ze zmianą (muszą przejść) i bez niej (muszą nie przejść) i wskazuje każdy zmieniony fragment, którego nie zauważa żaden test. Katalog roboczy zostaje nietknięty. Nowy w 0.5.0. | `/prove-tests` · „czy te testy naprawdę sprawdzają zmianę?” |
| `backend-tests` | Pisze i uruchamia testy backendu dla zmienionego kodu: pytest z Django i DRF, Laravel PHPUnit lub Pest, Node z supertest, Go, Spring. Obejmuje testową bazę danych, fabryki (factories), izolację, mockowane żądania HTTP i pokrycie zmienionych wierszy. | `/backend-tests` · „dodaj pokrycie dla nowego endpointu odjazdów” |
| [`api-design`](/pl/skills/skill/api-design/) | Projektuje API HTTP albo GraphQL, zanim powstanie, albo przegląda istniejące: zasoby, błędy, stronicowanie, idempotentne zapisy i wersje. Zapisuje kontrakt jako dokument OpenAPI i wymienia wszystko, co starszy klient straciłby między dwiema wersjami. Nowy w 0.7.0. | `/api-design` · „czy ta zmiana zepsuje klientów?” |
| [`data-modeling`](/pl/skills/skill/data-modeling/) | Projektuje tabele funkcji albo przegląda schemat, wychodząc od pytań, które zada aplikacja. Skrypt sprawdza w SQL brak klucza głównego, klucz obcy bez indeksu i kwoty zapisane jako float, a potem rysuje diagram Mermaid. Nowy w 0.7.0. | `/data-modeling` · „jakich tabel potrzebuję?” |
| `api-tests` | Testy kontraktowe i integracyjne REST i GraphQL na podstawie OpenAPI (Schemathesis, Dredd, Hurl, newman), z przepływami uwierzytelniania i przypadkami błędów. | „sprawdź API względem openapi.yaml” |
| `e2e-tests` | Specyfikacje Playwright dla zmienionych ścieżek użytkownika; uruchamia tylko dotknięte specyfikacje, zachowuje ślady (traces) i usuwa przyczynę niestabilnych testów. | `/e2e-tests` · „ten test nie przechodzi tylko w CI” |
| `load-test` | k6, autocannon lub Locust, od testów smoke po load, stress i spike, z progami i skróconymi wynikami. | `/load-test GET /api/departures at 20 users` |
| [`observability`](/pl/skills/skill/observability/) | Ustrukturyzowane logi bez danych osobowych, kilka metryk, które mają znaczenie, ślady, cele poziomu usługi z budżetem błędów i alerty, na które człowiek może zareagować. Znajduje w kodzie sekrety trafiające do logów i połknięte błędy. Nowy w 0.7.0. | `/observability` · „co warto monitorować?” |
| [`prompt-evals`](/pl/skills/skill/prompt-evals/) | Testuje prompt, wybór modelu albo agenta tak jak kod: przypadki z prawdziwych błędów, sprawdzenia bez modelu i odpowiedź, czy różnica między dwiema wersjami to coś więcej niż przypadek. Nowy w 0.7.0. | `/prompt-evals` · „czy nowy prompt jest lepszy?” |
| `review` | Samodzielny przegląd diffu przed commitem: najpierw znaleziska, z ważnością, `file:line` i poprawką. | `/review` · `/review src/auth` |
| `debug` | Odtwarza błąd, zawęża go, dowodzi przyczyny, wprowadza najmniejszą poprawkę i używa tego samego odtworzenia jako dowodu. | `/debug totals are wrong after applying a coupon` |
| `refactor` | Refaktoryzacja zachowująca działanie: najpierw testy charakteryzujące (characterisation tests), potem małe, zweryfikowane kroki. | `/refactor split OrderService` |
| `db-migrations` | Migracje bez przestoju dla Django, Laravel, Prisma, Alembic, Flyway i Rails, z linterem wykrywającym blokady i ryzyka. | „czy ta migracja jest bezpieczna?” |
| `i18n` | Wyszukuje brakujące, puste i nieużywane klucze tłumaczeń, niezgodne placeholdery, klucze użyte w kodzie, których brakuje w plikach, oraz wyodrębnia teksty. | `/i18n` · „sprawdź pliki lokalizacji” |
| `browser-check` | Zrzuty ekranu samego zmienionego elementu w Chromium bez interfejsu (headless), na desktopie i na telefonie, wraz z błędami konsoli. Tylko za Twoją zgodą. | `/browser-check the favourites badge on /stops` |
| `design-review` | Przegląda stronę lub komponent względem listy rzeczy, które nie przechodzą przeglądu projektu graficznego, i listy kontrolnej wspólnej dla wszystkich witryn, obu z planu. Skrypt wyszukuje ikony emoji, gradienty, efekty szkła, brakujący tekst alternatywny, landmarki oraz reguły nagłówków, tytułu, meta i hreflang; resztę ocenia się na zrzutach ekranu w szerokości telefonu i komputera w każdym motywie. Tylko do odczytu. | `/design-review` · „czy ta strona nie przejdzie przeglądu?” |

## Wydajność

| Skill | Działanie | Przykład |
| --- | --- | --- |
| `pagespeed` | Core Web Vitals przez PageSpeed Insights dla publicznych adresów URL albo lokalny Lighthouse dla localhost, na telefonie i na desktopie, skrócone do najważniejszych możliwości poprawy, z pętlą poprawka i pomiar dla Next.js, Vite, Django i Laravel. | `/pagespeed http://localhost:3000/products` |
| `perf-backend` | Wykrywanie N+1 z logów zapytań, indeksy na podstawie `EXPLAIN`, cache i profilowanie, potwierdzone liczbami przed zmianą i po niej. | `/perf-backend /api/departures is slow` |

## Bezpieczeństwo i dostępność

| Skill | Działanie | Przykład |
| --- | --- | --- |
| `agent-config-audit` | Konfiguracja agentów w repozytorium: pliki serwerów MCP, ustawienia uprawnień i hooków Claude Code, Codex i Gemini CLI oraz rozmiar `AGENTS.md`, `CLAUDE.md` i `GEMINI.md`; szuka sekretów wpisanych wprost, serwerów bez przypiętej wersji, zwykłego HTTP i reguł pozwalających na wszystko. Tylko do odczytu. Nowy w 0.5.0. | `/agent-config-audit` |
| [`vet-dependency`](/pl/skills/skill/vet-dependency/) | Nowy pakiet przed instalacją: czy nazwa istnieje w npm, PyPI lub Packagist, wiek, pobrania, podatne wersje, łudząco podobne nazwy, skrypty instalacyjne i licencja. Odpowiedź to OK, ASK albo STOP. Nowy w 0.5.0. | `/vet-dependency` · „czy ta biblioteka istnieje?” |
| `security-audit` | Skan sekretów z maskowaniem, podatnych zależności (npm, pnpm, Composer, pip lub OSV.dev) i niebezpiecznych wzorców w kodzie, z ważnością, dowodami i poprawkami. Tylko do odczytu. | `/security-audit` · `/security-audit full` |
| `wcag-audit` | Audyt WCAG 2.2 AA zmienionego interfejsu: axe-core przez Playwright, gdy jest dostępny, własne sprawdzenie wielkości celów i widocznego fokusu oraz celowana lista kontrolna i konkretne poprawki. | `/wcag-audit http://localhost:3000/settings` |

## DevOps

| Skill | Działanie | Przykład |
| --- | --- | --- |
| `docker` | Przegląd i poprawki Dockerfile i compose: kompilacje wieloetapowe, przypięte obrazy, użytkownicy inni niż root, cache, healthchecki, sekrety i wystawione bazy danych. Używa hadolint, jeśli jest zainstalowany. | `/docker` · „zmniejsz obraz” |
| `ci-setup` | Tworzy lub naprawia GitHub Actions albo GitLab CI dla wykrytego stosu oraz sprawdza workflow pod kątem wstrzyknięć i nieprzypiętych akcji. Używa actionlint, jeśli jest zainstalowany. | `/ci-setup` · „czy nasz workflow jest bezpieczny?” |
| `deps-update` | Nieaktualne pakiety pogrupowane według ryzyka, przeczytane changelogi wersji głównych, jedna grupa naraz z testami i osobnym commitem. | `/deps-update` · „zaktualizuj wszystkie wersje patch” |

## Dokumentacja i meta

| Skill | Działanie | Przykład |
| --- | --- | --- |
| `project-docs` | Folder wiedzy `.docs/` (przegląd, architektura, moduły, przepływ danych, rozwój i decyzje) oraz krótki `AGENTS.md` lub `CLAUDE.md`, który na niego wskazuje. | `/project-docs` · „odchudź nasz CLAUDE.md” |
| `seo-audit` | Techniczny audyt SEO: tagi meta, nagłówki, canonical, robots i mapa witryny, hreflang, Open Graph, JSON-LD i podstawy wydajności. | `/seo-audit https://example.com/product/1` |
| `release-notes` | Notatki do wydania i wpisy w `CHANGELOG.md` na podstawie historii git, w stylu projektu, bez stopek AI. | `/release-notes since v1.4.0` |
| `adr` | Pisze zapis decyzji architektonicznej w MADR 4.0.0 z czterema polami wymaganymi w Skribly (pewność, kiedy wrócić do decyzji, plan wyjścia i potwierdzenie z nazwanym sprawdzeniem), numeruje go i prowadzi indeks `.docs/adr`. Odmawia edycji przyjętego zapisu i zamiast tego zastępuje go nowym, połączonym linkiem. | `/adr` · „zapisz tę decyzję” · „zastąp ADR 0007” |
| `docs-sync` | Sprawdza, czy zmiana widoczna dla użytkownika zaktualizowała w tej samej zmianie polskie i angielskie pliki językowe z tymi samymi kluczami, `.docs/` repozytorium, `CHANGELOG.md` i odpowiednią stronę tej witryny. Tylko do odczytu: zgłasza, czego brakuje, a agent to uzupełnia. | `/docs-sync` · „czy zaktualizowałem dokumentację?” |
| `learn` | Zachowuje potwierdzone lekcje projektu (działające polecenie, konwencję, pułapkę) w `.skribly/lessons.md`, po jednym datowanym wierszu z nazwą skilla, z którego pochodzi, i tylko po Twojej zgodzie. Każdy skill czyta ten plik jako pierwszy. Odrzuca wszystko, co wygląda na sekret. | `/learn` · „zapamiętaj, że testy e2e wymagają bazy z danymi seed” |
| `token-saver` | Zasady pracy przy małym kontekście: szukaj przed czytaniem, zakresy wierszy, skrócone logi, skrypty zamiast modelu, `/clear` i `STATE.md`. | `/token-saver` · „zbliżam się do limitu” |
| `newsletter` | Przygotowuje szkic jednego numeru Skribly Newsletter po polsku i po angielsku: wiadomości o AI dla programistów, każda sprawdzona u pierwotnego źródła, oraz nowości w Skribly. Zapisuje szkic i nigdy nie wysyła. | `/newsletter` · „przygotuj newsletter” |

## Nowe w 0.4.0: osiemnaście skilli

Te skille przyszły z [agent-skills 0.4](/pl/releases/agent-skills-0-4/). [Wszystkie skille](/pl/skills/skill/) wymieniają każdy skill najnowszego wydania.

| Skill | Działanie | Przykład |
| --- | --- | --- |
| [`plan`](/pl/skills/skill/plan/) | Zamienia dużą lub niejasną inicjatywę w plik `.tasks/plans/<slug>.md`: cel, to, co jest poza zakresem, ryzyka i uporządkowaną listę małych zadań, każde z tym, co dostarcza, i sposobem sprawdzenia. | `/plan` · „rozbij ten epik na zadania” |
| [`verify`](/pl/skills/skill/verify/) | Dowodzi, że zmiana działa w uruchomionej aplikacji: uruchamia ją własnym poleceniem projektu, przechodzi zmienioną ścieżkę żądaniem albo przeglądarką bez interfejsu, uruchamia lint, typy i powiązane testy. | `/verify` · „czy to naprawdę działa?” |
| [`improve`](/pl/skills/skill/improve/) | Krótka sesja drobnych poprawek, gdy funkcja już działa: wskazujesz jedną rzecz, agent poprawia ją najmniejszą zmianą, pokazuje wynik i czeka na kolejną. | `/improve` · „drobne poprawki” |
| [`merge`](/pl/skills/skill/merge/) | Domyka skończoną gałąź do `develop` tak, jak scala projekt, robi push, a gałąź i jej worktree usuwa dopiero po Twojej zgodzie. Nigdy nie dotyka gałęzi wydań i nigdy nie robi force push. | `/merge` · „domknij gałąź” |
| [`blast-radius`](/pl/skills/skill/blast-radius/) | Szuka tego, co zmiana może zepsuć poza diffem (wywołania, trasy, zadania w tle, migracje, konfiguracja), i sprawdza jej kluczowe założenie uruchomionym kodem. | `/blast-radius` · „co to może zepsuć?” |
| [`deslop`](/pl/skills/skill/deslop/) | Czyści wiersze dodane przez agenta z maszynowych naleciałości: komentarzy powtarzających kod, niemożliwych zabezpieczeń, połykanych błędów, nieużywanych pomocników, napompowanego tekstu. Tylko na prośbę. | `/deslop` · „niech to wygląda jak nasz kod” |
| [`correct`](/pl/skills/skill/correct/) | Zamienia błąd, który agenci wciąż popełniają, w zabezpieczenie: typ, regułę lintera, test albo skrypt sprawdzający, dodane po Twojej zgodzie. Tylko na prośbę. | `/correct` · „agenci ciągle robią X” |
| [`report`](/pl/skills/skill/report/) | Raport z realizacji dla osoby, która o nią prosiła: każde wymaganie powiązane z kodem i sprawdzeniem, które go dowodzi, to, czego nie zrobiono, i pozostałe ryzyka. | `/report` · „co dostarczyliśmy?” |
| [`record-docs`](/pl/skills/skill/record-docs/) | Pisze stronę o zbudowanej ważnej funkcji lub decyzji: co robi, jak jest zbudowana, jakie decyzje zapadły, jak ją uruchomić i przetestować oraz jakie ma ograniczenia. | `/record-docs` · „opisz tę funkcję” |
| [`writing`](/pl/skills/skill/writing/) | Jeden prosty styl, po polsku albo po angielsku, dla każdego tekstu, który agent pisze dla ludzi, i przepisanie podanego tekstu na prośbę. | `/writing` · „popraw ten tekst” |
| [`tracker-write`](/pl/skills/skill/tracker-write/) | Przygotowuje zgłoszenie, komentarz w trackerze, opis pull requesta albo odpowiedź w przeglądzie do Twojego zatwierdzenia; nic nie zostaje wysłane bez Twojej zgody. | `/tracker-write` · „napisz opis PR” |
| [`spec`](/pl/skills/skill/spec/) | Pisze specyfikację jednego zadania gotową do wdrożenia jako `.tasks/specs/SPEC-<slug>.md`: cel, zakres, pliki i kontrakty, których dotyka, oraz fazy, z których każda kończy się dokładnym sprawdzeniem. Czeka na zatwierdzenie, a potem `task` realizuje ją faza po fazie. | `/spec` · „rozpisz to zadanie w specyfikację” |
| [`e2e-check`](/pl/skills/skill/e2e-check/) | Przechodzi gotową funkcję w przeglądarce bez interfejsu tak jak użytkownik: jeden scenariusz na każde kryterium akceptacji, na już działającej aplikacji, każdy zgłoszony jako zaliczony albo nie, ze zrzutem po każdym kroku. Nigdy nie otwiera widocznej przeglądarki i nie uruchamia drugiej kopii aplikacji. | `/e2e-check` · „przeklikaj tę funkcję” |
| [`gate-convention`](/pl/skills/skill/gate-convention/) | Bramka przeglądu dla konwencji samego projektu: reguły z `AGENTS.md`, `CLAUDE.md` i `.skribly/project.json` jako ponumerowana lista, diff sprawdzony względem każdej reguły, najpierw znaleziska z regułą i jej źródłem. Tylko do odczytu, chyba że poprosisz o poprawki. | `/gate-convention` · „czy to trzyma się AGENTS.md?” |
| [`guide-tests`](/pl/skills/skill/guide-tests/) | Decyduje, co zasługuje na test i gdzie ten test trafia: jednostkowy, integracyjny albo end-to-end, jeden folder na dziedzinę w `tests/`, odczytane z testów, które projekt już ma, skryptem mapującym je według poziomu i dziedziny. | `/guide-tests` · „jednostkowy czy integracyjny?” |
| [`framework-guide`](/pl/skills/skill/framework-guide/) | Pisze kod frameworka pod wersję zainstalowaną w projekcie: odczytuje tę wersję i jej dokumentację, potwierdza każde API w zainstalowanym pakiecie i sprawdza typowe błędy tej wersji głównej. | `/framework-guide` · „czy to dobre API dla naszego Next.js?” |
| [`upgrade`](/pl/skills/skill/upgrade/) | Przenosi projekt na nową wersję główną frameworka lub środowiska uruchomieniowego według przewodnika migracji wersji docelowej, jeden obszar naraz: każdy zaczyna się od testu, który nie przechodzi, a kolejny czeka na Twoją zgodę. Rutynowe aktualizacje zostają przy `deps-update`. | `/upgrade` · „przejdź na Next.js 16” |
| [`train-skills`](/pl/skills/skill/train-skills/) | Dopasowuje skille do nowego projektu w jednej pętli: `agent-skills init`, odczytany i potwierdzony profil, jednorazowe uruchomienie sprawdzeń, potwierdzone lekcje zapisane przez `learn` i małe skille projektu proponowane w `.agents/skills`, każde po Twojej zgodzie. | `/train-skills` · „ustaw tu agent-skills” |

## Pliki, które zostawiają skille

| Plik | Zapisuje | Co zawiera |
| --- | --- | --- |
| `.skribly/project.json` | `project`, instalacje w zakresie projektu, Ty | Profil projektu: stos, polecenia, styl i język commitów, gałąź bazowa i opcjonalnie projekt w Skribly Tracker. Jego schemat pochodzi z [`@skribly/core`](/pl/core/) |
| `.skribly/project.detected.json` | `project` | Wynik ostatniego wykrywania, dzięki któremu następne uruchomienie odróżni wartości wykryte od ustawionych ręcznie |
| `.skribly/lessons.md` | `learn`, po Twojej zgodzie | Datowane lekcje po jednym wierszu, każda z nazwą skilla, z którego pochodzi |
| `.skribly/tasks/<klucz>/TASK.md` | `task` | Pobrane zgłoszenie; przy kolejnych pobraniach odświeżane tylko o zmiany |
| `.skribly/tasks/<klucz>/SPEC.md` | `task` | Analiza większego zadania, do zatwierdzenia |
| `.skribly/tasks/<klucz>/STATE.md` | `task`, `handoff` | Około 30 wierszy: cel, co zrobiono, zmienione pliki, wyniki sprawdzeń, decyzje i jeden następny krok |
| `.skribly/tasks/<klucz>/COMMENT.md` | `task` | Szkic komentarza w trackerze, publikowany dopiero po Twojej wyraźnej zgodzie |
| `.tasks/workflow.md` | `task` | Konwencje projektu: tracker, gałąź bazowa, wzorce gałęzi i commitów, polecenia sprawdzające oraz adres URL środowiska deweloperskiego |

`<klucz>` to pełny klucz zgłoszenia, na przykład `482` albo `owner-repo-7`. Tego samego folderu używa Skribly Agent, więc zadanie zaczęte w jednym można dokończyć w drugim. Do wersji 0.6 folderem był `.tasks/<id>/`; zadanie, które już go ma, zostaje w nim, dopóki go nie zamkniesz.

`.skribly/tasks/` i `.tasks/` są dodane do `.git/info/exclude`, więc pobrane zgłoszenia nigdy nie trafią do commita, a plik `.gitignore` zespołu pozostaje nietknięty. Pozostałe pliki `.skribly/` mają trafiać do commita razem z projektem, żeby cały zespół i każdy agent czytali ten sam profil i te same lekcje.

## Czytaj dalej

- [Wszystkie skille](/pl/skills/skill/)
- [Jak to działa](/pl/skills/how-it-works/)
- [Koszt w tokenach](/pl/skills/token-cost/)
