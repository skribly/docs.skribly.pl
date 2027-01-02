# Koszt w tokenach

> Ile tokenów kosztuje agenta każdy skill agent-skills: wpis na liście trzymany w każdej sesji, uruchomienie, budżet pilnowany przez sprawdzenie i opisy czytane na żądanie.

Każdy skill jest zmierzony i każdy ma budżet. Liczby to szacunek: liczba znaków / 4, praktyczna reguła skilla [`token-saver`](/pl/skills/skill/token-saver/). Pochodzą z agent-skills 0.7.0; `agent-skills tokens` podaje je dla wersji, którą masz zainstalowaną.

## Kolumny

- **Na liście**: nazwa i opis. Agent trzyma je w kontekście w każdej sesji, dla każdego zainstalowanego skilla. `agent-skills init` instaluje tylko skille pasujące do projektu, więc projekt płaci za mniej wpisów.
- **Uruchomienie**: `SKILL.md` i opisy, które skill wczytuje domyślnie, czytane przy każdym uruchomieniu. To, co uruchomienie pisze, zależy od zadania i nie jest liczone; skrypty ograniczają swój wynik do kilku wierszy.
- **Budżet**: górna granica uruchomienia. Sprawdzenie w repozytorium nie przechodzi, gdy skill ją przekroczy, więc skill nie może przypadkiem urosnąć.
- **Na żądanie**: pozostałe pliki z opisami, czytane tylko wtedy, gdy potrzebuje ich jakiś krok.

Wszystkie skille razem, a jest ich 65: wpisy na liście 8719 tokenów, uruchomienia 60695 tokenów, na żądanie 53908 tokenów.

## Dla każdego skilla

| Skill | Stosy | Na liście | Uruchomienie | Budżet | Na żądanie |
| --- | --- | ---: | ---: | ---: | ---: |
| [`adr`](/pl/skills/skill/adr/) | ogólny | 116 | 1124 | 1300 | 0 |
| [`agent-config-audit`](/pl/skills/skill/agent-config-audit/) | ogólny | 180 | 1188 | 1400 | 0 |
| [`api-design`](/pl/skills/skill/api-design/) | backend | 129 | 808 | 950 | 2005 |
| [`api-tests`](/pl/skills/skill/api-tests/) | backend | 116 | 924 | 1050 | 1576 |
| [`backend-tests`](/pl/skills/skill/backend-tests/) | backend | 131 | 944 | 1050 | 1693 |
| [`blast-radius`](/pl/skills/skill/blast-radius/) | ogólny | 120 | 530 | 600 | 800 |
| [`browser-check`](/pl/skills/skill/browser-check/) | web | 116 | 670 | 800 | 0 |
| [`ci-setup`](/pl/skills/skill/ci-setup/) | ogólny | 124 | 962 | 1050 | 2284 |
| [`commit`](/pl/skills/skill/commit/) | ogólny | 125 | 771 | 900 | 1509 |
| [`correct`](/pl/skills/skill/correct/) | ogólny | 109 | 388 | 450 | 0 |
| [`data-modeling`](/pl/skills/skill/data-modeling/) | database | 150 | 857 | 1000 | 2006 |
| [`db-migrations`](/pl/skills/skill/db-migrations/) | database | 130 | 928 | 1050 | 2583 |
| [`debug`](/pl/skills/skill/debug/) | ogólny | 111 | 927 | 950 | 2004 |
| [`deps-update`](/pl/skills/skill/deps-update/) | ogólny | 109 | 904 | 1000 | 0 |
| [`design-review`](/pl/skills/skill/design-review/) | web | 155 | 938 | 1050 | 0 |
| [`deslop`](/pl/skills/skill/deslop/) | ogólny | 131 | 483 | 600 | 0 |
| [`docker`](/pl/skills/skill/docker/) | docker | 120 | 909 | 1050 | 1979 |
| [`docs-sync`](/pl/skills/skill/docs-sync/) | ogólny | 126 | 1088 | 1300 | 0 |
| [`e2e-check`](/pl/skills/skill/e2e-check/) | web | 132 | 1081 | 1250 | 0 |
| [`e2e-tests`](/pl/skills/skill/e2e-tests/) | web | 107 | 835 | 950 | 1371 |
| [`estimate`](/pl/skills/skill/estimate/) | ogólny | 117 | 672 | 750 | 0 |
| [`framework-guide`](/pl/skills/skill/framework-guide/) | ogólny | 175 | 782 | 850 | 7965 |
| [`gate-convention`](/pl/skills/skill/gate-convention/) | ogólny | 156 | 980 | 1150 | 0 |
| [`guide-tests`](/pl/skills/skill/guide-tests/) | ogólny | 145 | 1245 | 1400 | 0 |
| [`handoff`](/pl/skills/skill/handoff/) | ogólny | 99 | 856 | 900 | 0 |
| [`i18n`](/pl/skills/skill/i18n/) | web | 115 | 805 | 950 | 0 |
| [`improve`](/pl/skills/skill/improve/) | ogólny | 111 | 488 | 500 | 0 |
| [`incident`](/pl/skills/skill/incident/) | ogólny | 138 | 876 | 1050 | 1550 |
| [`learn`](/pl/skills/skill/learn/) | ogólny | 157 | 883 | 1050 | 0 |
| [`load-test`](/pl/skills/skill/load-test/) | backend | 121 | 807 | 950 | 0 |
| [`merge`](/pl/skills/skill/merge/) | ogólny | 129 | 545 | 650 | 0 |
| [`newsletter`](/pl/skills/skill/newsletter/) | ogólny | 187 | 1988 | 2250 | 1212 |
| [`observability`](/pl/skills/skill/observability/) | backend | 144 | 847 | 1000 | 1977 |
| [`orchestrate`](/pl/skills/skill/orchestrate/) | ogólny | 153 | 1218 | 1400 | 0 |
| [`pagespeed`](/pl/skills/skill/pagespeed/) | web | 118 | 845 | 1000 | 954 |
| [`perf-backend`](/pl/skills/skill/perf-backend/) | backend | 132 | 995 | 1100 | 2288 |
| [`plan`](/pl/skills/skill/plan/) | ogólny | 107 | 661 | 750 | 832 |
| [`plan-step`](/pl/skills/skill/plan-step/) | ogólny | 133 | 1147 | 1350 | 0 |
| [`project`](/pl/skills/skill/project/) | ogólny | 138 | 771 | 900 | 0 |
| [`project-docs`](/pl/skills/skill/project-docs/) | ogólny | 161 | 1499 | 1500 | 996 |
| [`prompt-evals`](/pl/skills/skill/prompt-evals/) | llm | 133 | 888 | 1050 | 1535 |
| [`prove-tests`](/pl/skills/skill/prove-tests/) | ogólny | 149 | 864 | 950 | 0 |
| [`record-docs`](/pl/skills/skill/record-docs/) | ogólny | 132 | 488 | 550 | 0 |
| [`refactor`](/pl/skills/skill/refactor/) | ogólny | 128 | 873 | 1050 | 1261 |
| [`release`](/pl/skills/skill/release/) | ogólny | 142 | 850 | 1000 | 0 |
| [`release-notes`](/pl/skills/skill/release-notes/) | ogólny | 119 | 732 | 850 | 0 |
| [`report`](/pl/skills/skill/report/) | ogólny | 112 | 486 | 500 | 0 |
| [`review`](/pl/skills/skill/review/) | ogólny | 166 | 1085 | 1100 | 2544 |
| [`run-step`](/pl/skills/skill/run-step/) | ogólny | 136 | 1354 | 1600 | 0 |
| [`security-audit`](/pl/skills/skill/security-audit/) | ogólny | 139 | 958 | 1850 | 3115 |
| [`seed`](/pl/skills/skill/seed/) | skribly-app | 152 | 1232 | 1450 | 0 |
| [`seo-audit`](/pl/skills/skill/seo-audit/) | web | 124 | 733 | 850 | 642 |
| [`slice`](/pl/skills/skill/slice/) | skribly-app | 177 | 1527 | 1800 | 804 |
| [`spec`](/pl/skills/skill/spec/) | ogólny | 150 | 1164 | 1300 | 975 |
| [`standard`](/pl/skills/skill/standard/) | ogólny | 156 | 1367 | 1550 | 1762 |
| [`task`](/pl/skills/skill/task/) | ogólny | 138 | 2076 | 2200 | 1825 |
| [`test-loop`](/pl/skills/skill/test-loop/) | ogólny | 109 | 811 | 950 | 0 |
| [`token-saver`](/pl/skills/skill/token-saver/) | ogólny | 105 | 772 | 900 | 0 |
| [`tracker-write`](/pl/skills/skill/tracker-write/) | ogólny | 123 | 482 | 550 | 0 |
| [`train-skills`](/pl/skills/skill/train-skills/) | ogólny | 186 | 1012 | 1150 | 0 |
| [`upgrade`](/pl/skills/skill/upgrade/) | ogólny | 130 | 935 | 1100 | 0 |
| [`verify`](/pl/skills/skill/verify/) | ogólny | 135 | 669 | 700 | 0 |
| [`vet-dependency`](/pl/skills/skill/vet-dependency/) | ogólny | 167 | 962 | 1000 | 0 |
| [`wcag-audit`](/pl/skills/skill/wcag-audit/) | web | 104 | 849 | 850 | 1281 |
| [`writing`](/pl/skills/skill/writing/) | ogólny | 134 | 1357 | 1600 | 580 |

Jak skille oszczędzają tokeny poza własnym rozmiarem, z pomiarami: [Jak to działa](/pl/skills/how-it-works/#oszczędnie-z-tokenami) i [Oszczędzanie tokenów](/pl/agent/token-saving/).
