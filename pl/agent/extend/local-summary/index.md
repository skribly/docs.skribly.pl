# Przykład: lokalne podsumowanie notatek

> Przykład krok po kroku wtyczki do Skribly Agent zbudowanej z życzenia - podsumowanie notatek w Markdownie pisane przez model działający na Twoim komputerze przez Ollamę, bez uprawnienia do sieci, z życzeniem, plikami pisanymi przez agenta, przeglądem i użyciem.

Drugi przykład prosi model językowy o podsumowanie Twoich notatek, a model działa na Twoim komputerze. Wtyczka uruchamia program `ollama` z notatkami jako promptem i zapisuje odpowiedź; nie ma uprawnienia do sieci, więc notatki nie opuszczają przez nią komputera. Idzie drogą z [przewodnika](/pl/agent/extend/guide/).

## Zanim zaczniesz

- Zainstaluj [Ollamę](https://ollama.com/) i sam pobierz mały model, na przykład `ollama pull llama3.2:1b`. Wtyczka niczego nie pobiera.
- Sprawdź w terminalu, że `ollama run llama3.2:1b "Say hello"` odpowiada w kilka sekund. Wywołanie wtyczki ma 30 sekund, więc najlepiej sprawdza się mały model i krótkie notatki.

## Życzenie

Naciśnij **Opisz nowe rozszerzenie** i napisz:

```text
Polecenie "Summarise my notes", które czyta data/notes.md, uruchamia program ollama z
argumentami run, llama3.2:1b i promptem z prośbą o pięć krótkich punktów o notatkach
(najwyżej 6000 ich znaków), kończy po 25 sekundach i zapisuje odpowiedź do data/summary.md.
Gdy ollama zawiedzie, zapisz jej błąd w dzienniku i zgłoś prosty komunikat. Element stanu
"Last summary", który pokazuje pierwszą linię data/summary.md albo wskazówkę, gdy jej nie ma.
Bez uprawnienia do sieci. Testy przez node --test z udawanym kontekstem, nigdy prawdziwa ollama.
```

Nazwij ją `notes-summary`, wybierz agenta i naciśnij **Zbuduj**.

## Co buduje agent

Manifest deklaruje folder danych i jeden program:

```json
{
  "name": "notes-summary",
  "displayName": "Notes summary",
  "version": "0.1.0",
  "description": "A summary of data/notes.md from a local model through Ollama.",
  "apiVersion": "^1.0",
  "main": "index.mjs",
  "permissions": [
    { "kind": "files", "paths": ["data"], "write": true },
    { "kind": "commands", "programs": ["ollama"] }
  ],
  "contributes": {
    "commands": [{ "id": "summary.make", "title": "Summarise my notes" }],
    "statusItems": [{ "id": "summary.last", "title": "Last summary" }]
  }
}
```

Kod przekazuje prompt jako jeden argument; program nigdy nie przechodzi przez powłokę:

```js
const MODEL = 'llama3.2:1b'

export default {
  activate(context) {
    return {
      commands: {
        'summary.make': async () => {
          const notes = (await context.files.read('data/notes.md')).slice(0, 6000)
          const prompt = `Summarise these notes in five short bullet points:\n\n${notes}`
          const result = await context.programs.run('ollama', ['run', MODEL, prompt], { timeoutMs: 25000 })
          if (result.code !== 0) {
            context.log('error', result.stderr.slice(0, 500))
            throw new Error('The local model did not answer. Is Ollama running?')
          }
          await context.files.write('data/summary.md', `${result.stdout.trim()}\n`)
        }
      },
      statusItems: {
        'summary.last': async () => {
          const summary = await context.files.read('data/summary.md').catch(() => '')
          return summary.split('\n').find((line) => line.trim()) ?? 'No summary yet'
        }
      }
    }
  }
}
```

## Przejrzyj i włącz

<Steps>

1. W **Uprawnieniach** wtyczka prosi o **Czytać i zapisywać pliki w** `data` oraz **Uruchamiać programy bez powłoki** `ollama`. Nie ma **Łączyć się przez https z**.

2. Przeczytaj zmianę, potem naciśnij **Uruchom testy wtyczki**. Testy używają udawanego kontekstu, więc przechodzą bez Ollamy.

3. Zaznacz oba uprawnienia i naciśnij **Włącz z zaznaczonymi**.

</Steps>

## Używaj

Włóż notatki do `extensions/notes-summary/data/notes.md` w katalogu danych. W **Użyj wtyczki** naciśnij **Summarise my notes**, a potem **Last summary**: pierwszy punkt pojawia się pod przyciskami, a całe podsumowanie jest w `data/summary.md`. Gdy Ollama nie działa, wywołanie kończy się komunikatem wtyczki, a jej dziennik ma błąd.

<Aside type="note">
Model działa tam, gdzie działa Ollama. Trzymaj Ollamę na tym komputerze, a podsumowanie zostanie lokalne; sama wtyczka nie ma jak sięgnąć do sieci. Aby spróbować innego modelu, pobierz go i naciśnij **Zmień to rozszerzenie** z „użyj modelu qwen2.5:1.5b”.
</Aside>

## Powiązane strony

<CardGrid>
  <LinkCard title="Przewodnik: rozbuduj agenta" href="/pl/agent/extend/guide/" description="Droga każdego rozszerzenia, dobre życzenie i to, do czego wtyczka ma dostęp." />
  <LinkCard title="Przykład: statystyki szkicu" href="/pl/agent/extend/word-count/" description="Narzędzie do plików bez uprawnień poza własnym folderem danych." />
  <LinkCard title="Przykład: puls projektu" href="/pl/agent/extend/project-pulse/" description="Gałąź i zmiany jednego repozytorium przez git." />
</CardGrid>
