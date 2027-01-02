# Token cost

> How many tokens each agent-skills skill costs an agent: the listing kept in every session, a run, the budget the check enforces and the references read on demand.

Every skill is measured, and every skill has a budget. The numbers are an estimate, characters / 4, the rule of thumb of the [`token-saver`](/skills/skill/token-saver/) skill. They come from agent-skills 0.7.0; `agent-skills tokens` prints them for the version you have installed.

## The columns

- **Listing**: the name and description. An agent keeps them in context in every session, for every installed skill. `agent-skills init` installs only the skills that fit the project, so a project pays for fewer listings.
- **Run**: `SKILL.md` plus the references it loads by default, read each time the skill runs. What a run writes depends on the task and is not counted; scripts keep their output to a few lines.
- **Budget**: the ceiling of a run. The repository’s check fails when a skill grows past it, so a skill cannot get heavier by accident.
- **On demand**: the other reference files, read only when a step needs them.

All 65 skills together: listings 8719 tokens, runs 60695 tokens, on demand 53908 tokens.

## Per skill

| Skill | Stacks | Listing | Run | Budget | On demand |
| --- | --- | ---: | ---: | ---: | ---: |
| [`adr`](/skills/skill/adr/) | general | 116 | 1124 | 1300 | 0 |
| [`agent-config-audit`](/skills/skill/agent-config-audit/) | general | 180 | 1188 | 1400 | 0 |
| [`api-design`](/skills/skill/api-design/) | backend | 129 | 808 | 950 | 2005 |
| [`api-tests`](/skills/skill/api-tests/) | backend | 116 | 924 | 1050 | 1576 |
| [`backend-tests`](/skills/skill/backend-tests/) | backend | 131 | 944 | 1050 | 1693 |
| [`blast-radius`](/skills/skill/blast-radius/) | general | 120 | 530 | 600 | 800 |
| [`browser-check`](/skills/skill/browser-check/) | web | 116 | 670 | 800 | 0 |
| [`ci-setup`](/skills/skill/ci-setup/) | general | 124 | 962 | 1050 | 2284 |
| [`commit`](/skills/skill/commit/) | general | 125 | 771 | 900 | 1509 |
| [`correct`](/skills/skill/correct/) | general | 109 | 388 | 450 | 0 |
| [`data-modeling`](/skills/skill/data-modeling/) | database | 150 | 857 | 1000 | 2006 |
| [`db-migrations`](/skills/skill/db-migrations/) | database | 130 | 928 | 1050 | 2583 |
| [`debug`](/skills/skill/debug/) | general | 111 | 927 | 950 | 2004 |
| [`deps-update`](/skills/skill/deps-update/) | general | 109 | 904 | 1000 | 0 |
| [`design-review`](/skills/skill/design-review/) | web | 155 | 938 | 1050 | 0 |
| [`deslop`](/skills/skill/deslop/) | general | 131 | 483 | 600 | 0 |
| [`docker`](/skills/skill/docker/) | docker | 120 | 909 | 1050 | 1979 |
| [`docs-sync`](/skills/skill/docs-sync/) | general | 126 | 1088 | 1300 | 0 |
| [`e2e-check`](/skills/skill/e2e-check/) | web | 132 | 1081 | 1250 | 0 |
| [`e2e-tests`](/skills/skill/e2e-tests/) | web | 107 | 835 | 950 | 1371 |
| [`estimate`](/skills/skill/estimate/) | general | 117 | 672 | 750 | 0 |
| [`framework-guide`](/skills/skill/framework-guide/) | general | 175 | 782 | 850 | 7965 |
| [`gate-convention`](/skills/skill/gate-convention/) | general | 156 | 980 | 1150 | 0 |
| [`guide-tests`](/skills/skill/guide-tests/) | general | 145 | 1245 | 1400 | 0 |
| [`handoff`](/skills/skill/handoff/) | general | 99 | 856 | 900 | 0 |
| [`i18n`](/skills/skill/i18n/) | web | 115 | 805 | 950 | 0 |
| [`improve`](/skills/skill/improve/) | general | 111 | 488 | 500 | 0 |
| [`incident`](/skills/skill/incident/) | general | 138 | 876 | 1050 | 1550 |
| [`learn`](/skills/skill/learn/) | general | 157 | 883 | 1050 | 0 |
| [`load-test`](/skills/skill/load-test/) | backend | 121 | 807 | 950 | 0 |
| [`merge`](/skills/skill/merge/) | general | 129 | 545 | 650 | 0 |
| [`newsletter`](/skills/skill/newsletter/) | general | 187 | 1988 | 2250 | 1212 |
| [`observability`](/skills/skill/observability/) | backend | 144 | 847 | 1000 | 1977 |
| [`orchestrate`](/skills/skill/orchestrate/) | general | 153 | 1218 | 1400 | 0 |
| [`pagespeed`](/skills/skill/pagespeed/) | web | 118 | 845 | 1000 | 954 |
| [`perf-backend`](/skills/skill/perf-backend/) | backend | 132 | 995 | 1100 | 2288 |
| [`plan`](/skills/skill/plan/) | general | 107 | 661 | 750 | 832 |
| [`plan-step`](/skills/skill/plan-step/) | general | 133 | 1147 | 1350 | 0 |
| [`project`](/skills/skill/project/) | general | 138 | 771 | 900 | 0 |
| [`project-docs`](/skills/skill/project-docs/) | general | 161 | 1499 | 1500 | 996 |
| [`prompt-evals`](/skills/skill/prompt-evals/) | llm | 133 | 888 | 1050 | 1535 |
| [`prove-tests`](/skills/skill/prove-tests/) | general | 149 | 864 | 950 | 0 |
| [`record-docs`](/skills/skill/record-docs/) | general | 132 | 488 | 550 | 0 |
| [`refactor`](/skills/skill/refactor/) | general | 128 | 873 | 1050 | 1261 |
| [`release`](/skills/skill/release/) | general | 142 | 850 | 1000 | 0 |
| [`release-notes`](/skills/skill/release-notes/) | general | 119 | 732 | 850 | 0 |
| [`report`](/skills/skill/report/) | general | 112 | 486 | 500 | 0 |
| [`review`](/skills/skill/review/) | general | 166 | 1085 | 1100 | 2544 |
| [`run-step`](/skills/skill/run-step/) | general | 136 | 1354 | 1600 | 0 |
| [`security-audit`](/skills/skill/security-audit/) | general | 139 | 958 | 1850 | 3115 |
| [`seed`](/skills/skill/seed/) | skribly-app | 152 | 1232 | 1450 | 0 |
| [`seo-audit`](/skills/skill/seo-audit/) | web | 124 | 733 | 850 | 642 |
| [`slice`](/skills/skill/slice/) | skribly-app | 177 | 1527 | 1800 | 804 |
| [`spec`](/skills/skill/spec/) | general | 150 | 1164 | 1300 | 975 |
| [`standard`](/skills/skill/standard/) | general | 156 | 1367 | 1550 | 1762 |
| [`task`](/skills/skill/task/) | general | 138 | 2076 | 2200 | 1825 |
| [`test-loop`](/skills/skill/test-loop/) | general | 109 | 811 | 950 | 0 |
| [`token-saver`](/skills/skill/token-saver/) | general | 105 | 772 | 900 | 0 |
| [`tracker-write`](/skills/skill/tracker-write/) | general | 123 | 482 | 550 | 0 |
| [`train-skills`](/skills/skill/train-skills/) | general | 186 | 1012 | 1150 | 0 |
| [`upgrade`](/skills/skill/upgrade/) | general | 130 | 935 | 1100 | 0 |
| [`verify`](/skills/skill/verify/) | general | 135 | 669 | 700 | 0 |
| [`vet-dependency`](/skills/skill/vet-dependency/) | general | 167 | 962 | 1000 | 0 |
| [`wcag-audit`](/skills/skill/wcag-audit/) | web | 104 | 849 | 850 | 1281 |
| [`writing`](/skills/skill/writing/) | general | 134 | 1357 | 1600 | 580 |

How the skills save tokens beyond their own size, with measurements: [How it works](/skills/how-it-works/#cheap-on-tokens) and [Token saving](/agent/token-saving/).
