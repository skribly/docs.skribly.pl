# Testy promptów i agentów

> Skill prompt-evals z agent-skills: testuje prompt, wybór modelu albo agenta tak jak kod: zbiera przypadki z prawdziwych błędów, ocenia odpowiedzi sprawdzeniami, które nie potrzebują modelu, mówi, czy różnica między dwiema wersjami to coś więcej niż przypadek, i zachowuje zestaw jako test regresji.

`prompt-evals` to skill z [agent-skills](/pl/skills/). Ta strona powstaje z jego pliku `SKILL.md`.

| | |
| --- | --- |
| Polecenie | `/prompt-evals`, `$prompt-evals` w Codexie |
| Grupa | Jakość i testy |
| Stosy | `llm` |
| Wydanie | agent-skills 0.7.0 |
| Źródło | [skills/prompt-evals/SKILL.md](https://github.com/skribly/agent-skills/blob/main/skills/prompt-evals/SKILL.md) |

## Co robi

Testuje prompt, wybór modelu albo agenta tak jak kod: zbiera przypadki z prawdziwych błędów, ocenia odpowiedzi sprawdzeniami, które nie potrzebują modelu, mówi, czy różnica między dwiema wersjami to coś więcej niż przypadek, i zachowuje zestaw jako test regresji.

## Kiedy go używać

Gdy chcesz wiedzieć, czy nowy prompt jest lepszy, ocenić agenta, przejść na tańszy model albo zrozumieć, dlaczego asystent za każdym razem odpowiada inaczej.

Nie służy do skilli z tej biblioteki ani do zwykłych testów jednostkowych.

Możesz też opisać zadanie własnymi słowami, po polsku: agent dobiera skill po jego opisie.

## Jak go wywołać

| Agent | Wywołanie |
| --- | --- |
| Claude Code | `/prompt-evals` |
| Codex CLI | `$prompt-evals` albo wybór z `/skills` |
| Cursor | `/prompt-evals` w czacie Agent |
| Gemini CLI | `/prompt-evals` |
| OpenCode | `/prompt-evals` |
| GitHub Copilot | `/prompt-evals` w czacie VS Code albo w Copilot CLI |
| Devin | `/prompt-evals` |

Każdy agent wybiera też skill sam, gdy Twoja prośba pasuje do jego opisu.

## Skrypty

Pracę mechaniczną skill oddaje tym skryptom Node bez zależności, które wypisują kilka wierszy zamiast surowego wyniku:

- `grade.mjs`: `node scripts/grade.mjs <cases.jsonl> <answers.jsonl> [--against <old answers.jsonl>] [--json]`

## Gdzie pasuje

Pasuje do projektów ze znacznikiem stosu `llm` i tylko tam instaluje go `agent-skills init`.
`agent-skills project disable prompt-evals` usuwa go z projektu, a `project enable prompt-evals` przywraca. Więcej: [Dopasuj skille do projektu](/pl/skills/train/).

## Koszt w tokenach

| Na liście | Uruchomienie | Budżet | Na żądanie |
| ---: | ---: | ---: | ---: |
| 133 | 888 | 1050 | 1535 |

Szacunek: liczba znaków / 4. Co znaczą kolumny: [Koszt w tokenach](/pl/skills/token-cost/).
