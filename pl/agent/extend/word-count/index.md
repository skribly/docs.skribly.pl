# Przykład: statystyki szkicu

> Przykład krok po kroku wtyczki do Skribly Agent zbudowanej z życzenia - narzędzie do plików, które pokazuje liczbę słów i czas czytania szkicu w Markdownie z własnego folderu danych, z życzeniem, plikami pisanymi przez agenta, przeglądem i użyciem.

Pierwszy przykład to narzędzie do plików: element stanu pokazuje, ile słów ma szkic w Markdownie i jak długo się go czyta, a polecenie zapisuje te liczby do pliku. Potrzebuje jednego uprawnienia, własnego folderu danych, i nic nie opuszcza Twojego komputera. Idzie drogą z [przewodnika](/pl/agent/extend/guide/).

## Życzenie

Naciśnij **Opisz nowe rozszerzenie** i napisz:

```text
Element stanu "Draft statistics", który pokazuje liczbę słów i czas czytania (200 słów na
minutę) pliku Markdown data/draft.md albo krótką wskazówkę, gdy pliku nie ma. Polecenie "Save
the draft statistics", które zapisuje liczbę słów, liczbę nagłówków i czas do data/stats.json.
Czytaj i zapisuj tylko w data/. Testy przez node --test z udawanym kontekstem.
```

Nazwa podpowiedziana z życzenia to kilka jego słów; zmień ją na `draft-stats`. Wybierz **Claude Code** albo **Codex**, zostaw limit czasu i budżet i naciśnij **Zbuduj**.

## Co buduje agent

Folder `extensions/draft-stats/` dostaje plan, manifest, kod, testy i README. Manifest deklaruje jedno uprawnienie i dwa elementy:

```json
{
  "name": "draft-stats",
  "displayName": "Draft statistics",
  "version": "0.1.0",
  "description": "Word count and reading time of data/draft.md.",
  "apiVersion": "^1.0",
  "main": "index.mjs",
  "permissions": [{ "kind": "files", "paths": ["data"], "write": true }],
  "contributes": {
    "statusItems": [{ "id": "draft.stats", "title": "Draft statistics" }],
    "commands": [{ "id": "draft.save", "title": "Save the draft statistics" }]
  }
}
```

Kod czyta szkic przez `context.files`, które sięga tylko do zadeklarowanego folderu:

```js
const words = (text) => text.split(/\s+/).filter(Boolean).length

export default {
  activate(context) {
    const draft = () => context.files.read('data/draft.md').catch(() => '')
    return {
      statusItems: {
        'draft.stats': async () => {
          const count = words(await draft())
          if (!count) return 'Put your draft in data/draft.md'
          return `${count} words, about ${Math.max(1, Math.round(count / 200))} min`
        }
      },
      commands: {
        'draft.save': async () => {
          const text = await draft()
          const headings = text.split('\n').filter((line) => line.startsWith('#')).length
          const stats = { words: words(text), headings, at: new Date().toISOString() }
          await context.files.write('data/stats.json', JSON.stringify(stats, null, 2))
        }
      }
    }
  }
}
```

Kod Twojego agenta będzie się różnił szczegółami; liczy się to, co pokazuje strona przeglądu.

## Przejrzyj i włącz

<Steps>

1. W **Co dodaje** sprawdź, że jest jeden **Element stanu** i jedno **Polecenie**.

2. W **Uprawnieniach** wtyczka prosi o **Czytać i zapisywać pliki w** `data`. Zaznacz to.

3. Przeczytaj pliki w **Zmiany od ostatniego włączenia**, potem naciśnij **Uruchom testy wtyczki** i odpowiedz na pytanie.

4. Naciśnij **Włącz z zaznaczonymi**.

</Steps>

## Używaj

Skopiuj szkic do `extensions/draft-stats/data/draft.md` w katalogu danych aplikacji (**Ustawienia → Aktualizacje → Katalog danych → Pokaż**). W **Użyj wtyczki** naciśnij **Draft statistics**: odpowiedź, na przykład „1240 words, about 6 min”, pojawia się pod przyciskami. **Save the draft statistics** zapisuje `data/stats.json`. Zmiana szkicu to dane, więc wtyczka zostaje włączona.

<Aside type="tip">
Aby liczyć coś więcej, naciśnij **Zmień to rozszerzenie** i opisz zmianę, na przykład „licz też zdania”. Wynik to nowy stan do przejrzenia.
</Aside>

## Powiązane strony

<CardGrid>
  <LinkCard title="Przewodnik: rozbuduj agenta" href="/pl/agent/extend/guide/" description="Droga każdego rozszerzenia, dobre życzenie i to, do czego wtyczka ma dostęp." />
  <LinkCard title="Przykład: lokalne podsumowanie notatek" href="/pl/agent/extend/local-summary/" description="Podsumowanie notatek z modelu na Twoim komputerze." />
  <LinkCard title="Przykład: puls projektu" href="/pl/agent/extend/project-pulse/" description="Gałąź i zmiany jednego repozytorium przez git." />
</CardGrid>
