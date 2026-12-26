# Przykład: puls projektu

> Przykład krok po kroku wtyczki do Skribly Agent zbudowanej z życzenia - pomocnik projektu, który pokazuje gałąź i zmienione pliki jednego repozytorium i zapisuje notatkę z dzisiejszych commitów przez git, z życzeniem, plikami pisanymi przez agenta, przeglądem i użyciem.

Trzeci przykład pomaga przy jednym projekcie: element stanu pokazuje jego gałąź i liczbę zmienionych plików, a polecenie zapisuje krótką notatkę z dzisiejszych commitów. Wtyczka uruchamia `git` z listą argumentów, więc nie potrzebuje powłoki, a ścieżka projektu to ustawienie w jej własnym folderze danych. Idzie drogą z [przewodnika](/pl/agent/extend/guide/).

## Życzenie

Naciśnij **Opisz nowe rozszerzenie** i napisz:

```text
Pomocnik projektu dla jednego repozytorium git, którego folder to "path" w data/project.json.
Element stanu "Project pulse", który pokazuje bieżącą gałąź i liczbę zmienionych plików,
na przykład "main, 3 changed", uruchamiając program git z -C i ścieżką. Polecenie
"Note today's work", które zapisuje data/today.md z commitami od północy i krótkim statusem.
Każde wywołanie gita kończy się po 10 sekundach. Gdy nie ma data/project.json, powiedz to
w elemencie stanu. Testy przez node --test z udawanym kontekstem, nigdy prawdziwy git.
```

Nazwij ją `project-pulse`, wybierz agenta i naciśnij **Zbuduj**.

## Co buduje agent

Manifest deklaruje folder danych i `git`:

```json
{
  "name": "project-pulse",
  "displayName": "Project pulse",
  "version": "0.1.0",
  "description": "The branch and changes of one repository, and a note of today's commits.",
  "apiVersion": "^1.0",
  "main": "index.mjs",
  "permissions": [
    { "kind": "files", "paths": ["data"], "write": true },
    { "kind": "commands", "programs": ["git"] }
  ],
  "contributes": {
    "statusItems": [{ "id": "pulse.state", "title": "Project pulse" }],
    "commands": [{ "id": "pulse.note", "title": "Note today's work" }]
  }
}
```

Kod czyta ścieżkę projektu i pyta gita:

```js
const settings = async (context) => JSON.parse(await context.files.read('data/project.json'))

const git = async (context, folder, args) => {
  const result = await context.programs.run('git', ['-C', folder, ...args], { timeoutMs: 10000 })
  if (result.code !== 0) throw new Error(result.stderr.trim() || `git ${args[0]} failed`)
  return result.stdout
}

export default {
  activate(context) {
    return {
      statusItems: {
        'pulse.state': async () => {
          const project = await settings(context).catch(() => undefined)
          if (!project?.path) return 'Set "path" in data/project.json'
          const branch = (await git(context, project.path, ['branch', '--show-current'])).trim()
          const changed = (await git(context, project.path, ['status', '--porcelain'])).split('\n').filter(Boolean)
          return `${branch || 'detached'}, ${changed.length} changed`
        }
      },
      commands: {
        'pulse.note': async () => {
          const { path } = await settings(context)
          const commits = await git(context, path, ['log', '--since=midnight', '--format=- %h %s'])
          const status = await git(context, path, ['status', '--short'])
          const note = `# Today\n\n## Commits\n\n${commits || '- none yet\n'}\n## Not committed\n\n${status || 'nothing\n'}`
          await context.files.write('data/today.md', note)
        }
      }
    }
  }
}
```

## Przejrzyj i włącz

<Steps>

1. W **Uprawnieniach** wtyczka prosi o **Czytać i zapisywać pliki w** `data` oraz **Uruchamiać programy bez powłoki** `git`.

2. Przeczytaj zmianę i sprawdź, że każde wywołanie gita tylko czyta: `branch --show-current`, `status` i `log`.

3. Naciśnij **Uruchom testy wtyczki**, potem zaznacz oba uprawnienia i naciśnij **Włącz z zaznaczonymi**.

</Steps>

## Używaj

Wpisz folder projektu do `extensions/project-pulse/data/project.json` w katalogu danych:

```json
{ "path": "/Users/you/code/transit-board" }
```

W **Użyj wtyczki** **Project pulse** odpowiada gałęzią i liczbą zmian, a **Note today's work** zapisuje `data/today.md`.

<Aside type="caution">
git czyta ustawienia repozytorium, w którym pracuje. Wskazuj wtyczce tylko własne projekty i przeczytaj zmianę, która dodaje inne polecenie gita, zanim znów ją włączysz.
</Aside>

## Powiązane strony

<CardGrid>
  <LinkCard title="Przewodnik: rozbuduj agenta" href="/pl/agent/extend/guide/" description="Droga każdego rozszerzenia, dobre życzenie i to, do czego wtyczka ma dostęp." />
  <LinkCard title="Przykład: statystyki szkicu" href="/pl/agent/extend/word-count/" description="Narzędzie do plików bez uprawnień poza własnym folderem danych." />
  <LinkCard title="Przykład: lokalne podsumowanie notatek" href="/pl/agent/extend/local-summary/" description="Podsumowanie notatek z modelu na Twoim komputerze." />
</CardGrid>
