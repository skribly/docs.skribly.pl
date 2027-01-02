# Trackery

> Połącz agent-skills z Redmine, Jira, GitHub, GitLab, Linear lub Skribly Tracker i używaj poleceń tasks, które uruchamia skill task.

Skill `task` pobiera zgłoszenia skryptem (`agent-skills tasks`), więc model nie traci tokenów na HTTP, stronicowanie ani ponowne czytanie. Pierwsze pobranie zapisuje `.skribly/tasks/<klucz>/TASK.md`; kolejne wypisują tylko to, co się zmieniło: nowe komentarze, status, zmieniony opis, nowe załączniki.

## Poświadczenia

Umieść je w zmiennych środowiskowych albo w `~/.config/agent-skills/credentials.env` (Windows: `%USERPROFILE%\.config\agent-skills\credentials.env`). Zmienne środowiskowe mają pierwszeństwo przed plikiem. Zacznij od szablonu w repozytorium:

<Steps>

1. Skopiuj szablon ze swojego klonu agent-skills i ustaw plik jako prywatny:

   ```bash
   mkdir -p ~/.config/agent-skills
   cd ~/agent-skills
   cp templates/credentials.env.example ~/.config/agent-skills/credentials.env
   chmod 600 ~/.config/agent-skills/credentials.env     # doctor ostrzega, gdy inni mogą go czytać
   ```

2. W pliku usuń `#` przed liniami swojego trackera i uzupełnij wartości; sekcje poniżej mówią, skąd wziąć każdy token. Ustaw też `AGENT_SKILLS_TRACKER`, jeśli same numery, takie jak `123`, mają oznaczać jeden tracker.

3. Przetestuj tokeny; polecenie wypisuje, kim jesteś w każdym skonfigurowanym trackerze:

   ```bash
   agent-skills tasks check
   ```

4. Pobierz pierwsze zadanie:

   ```bash
   agent-skills tasks fetch 123
   ```

</Steps>

Nigdy nie umieszczaj tokenów w repozytorium, w folderze zadania ani w czacie. Wskaż inny plik przez `AGENT_SKILLS_CREDENTIALS`. W [Skribly Agent](/pl/agent/tasks/) sesje dostają te zmienne od aplikacji, więc plik nie jest potrzebny.

## Skribly Tracker

```bash
SKRIBLY_TRACKER_URL=http://localhost:8100   # bazowy adres URL instancji
SKRIBLY_TRACKER_TOKEN=...                   # Profil -> Tokeny API
```

Identyfikatory: `ABC-12` albo adres URL `/issues/ABC-12` na hoście `SKRIBLY_TRACKER_URL`. Klient korzysta z [REST API v1](/pl/tracker/rest-api/); opisy i komentarze są już w Markdown, a załączniki są pobierane tym samym tokenem. „Moje otwarte zadania” to `assignee=me&status=open&sort=-updated`.

## Redmine

```bash
REDMINE_URL=https://redmine.example.com
REDMINE_API_KEY=...        # Moje konto -> Klucz dostępu do API (administrator musi włączyć REST API)
```

Identyfikatory: `123`, `#123` albo adres URL `/issues/123`. Komentarze to notatki dziennika.

## Jira Cloud

```bash
JIRA_URL=https://your-team.atlassian.net
JIRA_EMAIL=you@example.com
JIRA_API_TOKEN=...         # w id.atlassian.com: Security -> API tokens
```

## Jira Server / Data Center

```bash
JIRA_URL=https://jira.example.com
JIRA_PAT=...               # Profil -> Personal Access Tokens
```

Identyfikatory: `ABC-123` albo adres URL `/browse/ABC-123`. Klient używa REST API v2 w obu edycjach, więc znaczniki wiki są zamieniane na Markdown. Pobiera wszystkie strony komentarzy, a `tasks list` próbuje nowszego endpointu `search/jql` przed klasycznym wyszukiwaniem.

## GitHub

```bash
GITHUB_TOKEN=...           # token fine-grained: Issues do odczytu (zapis tylko do publikowania komentarzy)
GITHUB_API_URL=https://github.example.com/api/v3   # tylko GitHub Enterprise Server
```

Bez tokena używane jest zalogowane GitHub CLI (`gh auth login`), a publiczne zgłoszenia działają anonimowo przy limicie 60 żądań na godzinę. Identyfikatory: `7` (repozytorium zdalnego `origin`), `owner/repo#7` albo adres URL zgłoszenia.

## GitLab

```bash
GITLAB_TOKEN=...           # read_api (api do publikowania komentarzy)
GITLAB_URL=https://gitlab.example.com   # domyślnie https://gitlab.com
```

Identyfikatory: `7`, `group/sub/project#7` albo adres URL `/-/issues/7`. Notatki systemowe są pomijane.

## Linear

```bash
LINEAR_API_KEY=lin_api_...  # w Linear: Settings -> Security & access -> Personal API keys
```

Identyfikatory: `ENG-12` albo adres URL `linear.app/.../issue/ENG-12/...`.

## Do którego trackera odnosi się identyfikator?

Kolejność: `--tracker`, wiersz `Tracker:` w `.tasks/workflow.md`, `AGENT_SKILLS_TRACKER`, a w końcu ten tracker, który jest skonfigurowany. Dla samych liczb wygrywa skonfigurowany Redmine; GitHub lub GitLab wygrywają, gdy wskazuje na nie zdalne `origin`. `ABC-12` może oznaczać Jira, Linear lub Skribly Tracker: rozstrzygają te same trzy ustawienia, a gdy ich nie ma, używany jest jedyny skonfigurowany tracker; jeśli jest kilka, zostaniesz zapytany. Raz pobrane zadanie pamięta swój tracker.

## Polecenia

```bash
agent-skills tasks fetch 123                 # TASK.md; przy ponownym pobraniu tylko zmiany
agent-skills tasks attachments 123 [name]    # domyślnie obrazy, --all dla każdego pliku
agent-skills tasks list                      # moje otwarte zadania we wszystkich skonfigurowanych trackerach (--json)
agent-skills tasks list --local              # zadania w .skribly/tasks/ ze statusem, gałęzią i następnym krokiem
agent-skills tasks comment-draft 123         # utwórz albo pokaż .skribly/tasks/123/COMMENT.md
agent-skills tasks comment-draft 123 --post --yes    # opublikuj, tylko po Twoim wyraźnym OK
agent-skills tasks detect                    # fakty z gita do napisania .tasks/workflow.md
agent-skills tasks check                     # test konfiguracji i tokenów
```

## Bezpieczeństwo

- Domyślnie tylko do odczytu. Zapis wymaga `--post --yes`, a ten sam tekst nigdy nie jest publikowany dwa razy.
- Tokeny są wysyłane wyłącznie na własny host trackera. Przekierowania na inny host, na przykład do CDN serwującego załącznik, są wykonywane bez poświadczeń.
- Za firmowym proxy, które powoduje błędy TLS, ustaw `NODE_EXTRA_CA_CERTS` na certyfikat CA tego proxy.

## Czytaj dalej

- [Commity bez stopek AI](/pl/skills/commits/)
- [Zadania i trackery w Skribly Agent](/pl/agent/tasks/)
- [Zainstaluj agent-skills](/pl/skills/install/)
