# Wszystkie skille

> Każdy z 65 skilli agent-skills na osobnej stronie, generowanej z jego SKILL.md: co robi, kiedy go używać, jak go wywołać, jego skrypty, stosy, do których pasuje, i koszt w tokenach.

Każdy z 65 skilli jest w wydanym agent-skills 0.7.0. Każda strona powstaje z pliku `SKILL.md` skilla, więc mówi to samo co on.

## Przepływ pracy

| Skill | Co to jest | Stosy | Wydanie |
| --- | --- | --- | --- |
| [`ci-setup`](/pl/skills/skill/ci-setup/) | Konfiguracja CI | ogólny | 0.7.0 |
| [`commit`](/pl/skills/skill/commit/) | Commit w stylu projektu | ogólny | 0.7.0 |
| [`deps-update`](/pl/skills/skill/deps-update/) | Bezpieczne aktualizacje zależności | ogólny | 0.7.0 |
| [`estimate`](/pl/skills/skill/estimate/) | Oszacowanie zadania | ogólny | 0.7.0 |
| [`handoff`](/pl/skills/skill/handoff/) | Przekazanie pracy i wznowienie | ogólny | 0.7.0 |
| [`improve`](/pl/skills/skill/improve/) | Drobne poprawki na żywo | ogólny | 0.7.0 |
| [`incident`](/pl/skills/skill/incident/) | Awaria i analiza po niej | ogólny | 0.7.0 |
| [`merge`](/pl/skills/skill/merge/) | Domknięcie gałęzi do develop | ogólny | 0.7.0 |
| [`orchestrate`](/pl/skills/skill/orchestrate/) | Równoległe subagenty | ogólny | 0.7.0 |
| [`plan`](/pl/skills/skill/plan/) | Plan dużej inicjatywy | ogólny | 0.7.0 |
| [`plan-step`](/pl/skills/skill/plan-step/) | Plan pakietu pracy | ogólny | 0.7.0 |
| [`project`](/pl/skills/skill/project/) | Profil projektu | ogólny | 0.7.0 |
| [`release`](/pl/skills/skill/release/) | Lista kontrolna wydania | ogólny | 0.7.0 |
| [`run-step`](/pl/skills/skill/run-step/) | Wykonanie pakietu pracy | ogólny | 0.7.0 |
| [`seed`](/pl/skills/skill/seed/) | Dane startowe modułu | `skribly-app` | 0.7.0 |
| [`slice`](/pl/skills/skill/slice/) | Pionowy wycinek | `skribly-app` | 0.7.0 |
| [`spec`](/pl/skills/skill/spec/) | Specyfikacja gotowa do wdrożenia | ogólny | 0.7.0 |
| [`standard`](/pl/skills/skill/standard/) | Standard repozytorium | ogólny | 0.7.0 |
| [`task`](/pl/skills/skill/task/) | Przebieg zadania | ogólny | 0.7.0 |
| [`tracker-write`](/pl/skills/skill/tracker-write/) | Szkice tekstów do trackera i przeglądu | ogólny | 0.7.0 |
| [`upgrade`](/pl/skills/skill/upgrade/) | Aktualizacja do nowej wersji głównej | ogólny | 0.7.0 |

## Jakość i testy

| Skill | Co to jest | Stosy | Wydanie |
| --- | --- | --- | --- |
| [`api-design`](/pl/skills/skill/api-design/) | Projekt API i zmiany niezgodne wstecz | `backend` | 0.7.0 |
| [`api-tests`](/pl/skills/skill/api-tests/) | Testy kontraktowe API | `backend` | 0.7.0 |
| [`backend-tests`](/pl/skills/skill/backend-tests/) | Testy backendu | `backend` | 0.7.0 |
| [`blast-radius`](/pl/skills/skill/blast-radius/) | Co zmiana psuje poza diffem | ogólny | 0.7.0 |
| [`browser-check`](/pl/skills/skill/browser-check/) | Sprawdzenie w przeglądarce bez interfejsu | `web` | 0.7.0 |
| [`correct`](/pl/skills/skill/correct/) | Zabezpieczenie przed powtarzanym błędem | ogólny | 0.7.0 |
| [`data-modeling`](/pl/skills/skill/data-modeling/) | Model danych i przegląd schematu | `database` | 0.7.0 |
| [`db-migrations`](/pl/skills/skill/db-migrations/) | Bezpieczne migracje bazy danych | `database` | 0.7.0 |
| [`debug`](/pl/skills/skill/debug/) | Szukanie przyczyny błędu | ogólny | 0.7.0 |
| [`design-review`](/pl/skills/skill/design-review/) | Przegląd projektu graficznego strony | `web` | 0.7.0 |
| [`deslop`](/pl/skills/skill/deslop/) | Sprzątanie maszynowych naleciałości w diffie | ogólny | 0.7.0 |
| [`e2e-check`](/pl/skills/skill/e2e-check/) | Przejście funkcji w przeglądarce bez interfejsu | `web` | 0.7.0 |
| [`e2e-tests`](/pl/skills/skill/e2e-tests/) | Testy end-to-end w Playwright | `web` | 0.7.0 |
| [`framework-guide`](/pl/skills/skill/framework-guide/) | Kod frameworka dla zainstalowanej wersji | ogólny | 0.7.0 |
| [`gate-convention`](/pl/skills/skill/gate-convention/) | Bramka konwencji | ogólny | 0.7.0 |
| [`guide-tests`](/pl/skills/skill/guide-tests/) | Przewodnik po testach | ogólny | 0.7.0 |
| [`i18n`](/pl/skills/skill/i18n/) | Tłumaczenia i i18n | `web` | 0.7.0 |
| [`load-test`](/pl/skills/skill/load-test/) | Testy obciążeniowe | `backend` | 0.7.0 |
| [`observability`](/pl/skills/skill/observability/) | Logi, metryki, ślady i alerty | `backend` | 0.7.0 |
| [`perf-backend`](/pl/skills/skill/perf-backend/) | Wydajność backendu | `backend` | 0.7.0 |
| [`prompt-evals`](/pl/skills/skill/prompt-evals/) | Testy promptów i agentów | `llm` | 0.7.0 |
| [`prove-tests`](/pl/skills/skill/prove-tests/) | Dowód, że testy potrafią nie przejść | ogólny | 0.7.0 |
| [`refactor`](/pl/skills/skill/refactor/) | Refaktoryzacja bez zmiany działania | ogólny | 0.7.0 |
| [`review`](/pl/skills/skill/review/) | Samodzielny przegląd przed commitem | ogólny | 0.7.0 |
| [`test-loop`](/pl/skills/skill/test-loop/) | Skupiona pętla testów | ogólny | 0.7.0 |
| [`verify`](/pl/skills/skill/verify/) | Sprawdzenie zmiany w działającej aplikacji | ogólny | 0.7.0 |

## Audyty

| Skill | Co to jest | Stosy | Wydanie |
| --- | --- | --- | --- |
| [`agent-config-audit`](/pl/skills/skill/agent-config-audit/) | Audyt konfiguracji agentów | ogólny | 0.7.0 |
| [`docker`](/pl/skills/skill/docker/) | Przegląd Dockera i compose | `docker` | 0.7.0 |
| [`pagespeed`](/pl/skills/skill/pagespeed/) | PageSpeed i Web Vitals | `web` | 0.7.0 |
| [`security-audit`](/pl/skills/skill/security-audit/) | Audyt bezpieczeństwa | ogólny | 0.7.0 |
| [`seo-audit`](/pl/skills/skill/seo-audit/) | Techniczny audyt SEO | `web` | 0.7.0 |
| [`vet-dependency`](/pl/skills/skill/vet-dependency/) | Sprawdzenie nowej zależności | ogólny | 0.7.0 |
| [`wcag-audit`](/pl/skills/skill/wcag-audit/) | Audyt WCAG 2.2 AA | `web` | 0.7.0 |

## Dokumentacja

| Skill | Co to jest | Stosy | Wydanie |
| --- | --- | --- | --- |
| [`adr`](/pl/skills/skill/adr/) | Zapis decyzji architektonicznej | ogólny | 0.7.0 |
| [`docs-sync`](/pl/skills/skill/docs-sync/) | Dokumentacja idzie razem z kodem | ogólny | 0.7.0 |
| [`newsletter`](/pl/skills/skill/newsletter/) | Numer newslettera | ogólny | 0.7.0 |
| [`project-docs`](/pl/skills/skill/project-docs/) | Dokumentacja wiedzy o projekcie | ogólny | 0.7.0 |
| [`record-docs`](/pl/skills/skill/record-docs/) | Opis zbudowanej funkcji | ogólny | 0.7.0 |
| [`release-notes`](/pl/skills/skill/release-notes/) | Notatki do wydania | ogólny | 0.7.0 |
| [`report`](/pl/skills/skill/report/) | Raport z realizacji | ogólny | 0.7.0 |
| [`writing`](/pl/skills/skill/writing/) | Proste pisanie dla ludzi | ogólny | 0.7.0 |

## Meta

| Skill | Co to jest | Stosy | Wydanie |
| --- | --- | --- | --- |
| [`learn`](/pl/skills/skill/learn/) | Lekcje projektu | ogólny | 0.7.0 |
| [`token-saver`](/pl/skills/skill/token-saver/) | Oszczędzanie tokenów | ogólny | 0.7.0 |
| [`train-skills`](/pl/skills/skill/train-skills/) | Dopasowanie skilli do projektu | ogólny | 0.7.0 |
